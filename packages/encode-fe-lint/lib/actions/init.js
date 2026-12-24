import path from 'path';
import fs from 'fs-extra';
import inquirer from 'inquirer';
import spawn from 'cross-spawn';
import update from './update.js';
import npmType from '../utils/npm-type.js';
import log from '../utils/log.js';
import conflictResolve from '../utils/conflict-resolve.js';
import generateTemplate from '../utils/generate-template.js';
import { PROJECT_TYPES, ESLINT_CONFIG_FORMATS, PKG_NAME, } from '../utils/constants.js';
let step = 0;
const chooseEslintType = async () => {
    const { type } = await inquirer.prompt({
        type: 'list',
        name: 'type',
        message: `Step ${++step}. 请选择项目的语言（JS/TS）和框架（React/Vue）类型：`,
        choices: PROJECT_TYPES,
    });
    return type;
};
const chooseEslintConfigFormat = async () => {
    const { format } = await inquirer.prompt({
        type: 'list',
        name: 'format',
        message: `Step ${++step}. 请选择 ESLint 配置格式：`,
        choices: ESLINT_CONFIG_FORMATS,
    });
    return format;
};
const chooseEnableStylelint = async (defaultValue) => {
    const { enable } = await inquirer.prompt({
        type: 'confirm',
        name: 'enable',
        message: `Step ${++step}. 是否需要使用 stylelint（若没有样式文件则不需要）：`,
        default: defaultValue,
    });
    return enable;
};
const chooseEnableMarkdownLint = async () => {
    const { enable } = await inquirer.prompt({
        type: 'confirm',
        name: 'enable',
        message: `Step ${++step}. 是否需要使用 markdownlint（若没有 Markdown 文件则不需要）：`,
        default: true,
    });
    return enable;
};
const chooseEnablePrettier = async () => {
    const { enable } = await inquirer.prompt({
        type: 'confirm',
        name: 'enable',
        message: `Step ${++step}. 是否需要使用 Prettier 格式化代码：`,
        default: true,
    });
    return enable;
};
export default async (options) => {
    const cwd = options.cwd || process.cwd();
    const isTest = process.env.NODE_ENV === 'test';
    const checkVersionUpdate = options.checkVersionUpdate || false;
    const disableNpmInstall = options.disableNpmInstall || false;
    const config = {};
    const pkgPath = path.resolve(cwd, 'package.json');
    let pkg = fs.readJSONSync(pkgPath);
    if (!isTest && checkVersionUpdate) {
        await update(false);
    }
    if (typeof options.enableESLint === 'boolean') {
        config.enableESLint = options.enableESLint;
    }
    else {
        config.enableESLint = true;
    }
    const isValidEslintType = options.eslintType &&
        PROJECT_TYPES.find((choice) => choice.value === options.eslintType);
    const isValidEslintConfigFormat = options.eslintConfigFormat &&
        ESLINT_CONFIG_FORMATS.find((choice) => choice.value === options.eslintConfigFormat);
    if (isValidEslintType && isValidEslintConfigFormat) {
        config.eslintType = options.eslintType;
        config.eslintConfigFormat = options.eslintConfigFormat;
    }
    else {
        config.eslintType = isValidEslintType
            ? options.eslintType
            : await chooseEslintType();
        config.eslintConfigFormat = isValidEslintConfigFormat
            ? options.eslintConfigFormat
            : await chooseEslintConfigFormat();
    }
    if (typeof options.enableStylelint === 'boolean') {
        config.enableStylelint = options.enableStylelint;
    }
    else {
        config.enableStylelint = await chooseEnableStylelint(!/node/.test(config.eslintType));
    }
    if (typeof options.enableMarkdownlint === 'boolean') {
        config.enableMarkdownlint = options.enableMarkdownlint;
    }
    else {
        config.enableMarkdownlint = await chooseEnableMarkdownLint();
    }
    if (typeof options.enablePrettier === 'boolean') {
        config.enablePrettier = options.enablePrettier;
    }
    else {
        config.enablePrettier = await chooseEnablePrettier();
    }
    if (!isTest) {
        log.info(`Step ${++step}. 检查并处理项目中可能存在的依赖和配置冲突`);
        pkg = await conflictResolve(cwd, options.rewriteConfig);
        log.success(`Step ${step}. 已完成项目依赖和配置冲突检查处理 :D`);
        if (!disableNpmInstall) {
            log.info(`Step ${++step}. 安装依赖`);
            const npm = await npmType;
            spawn.sync(npm, ['i', '-D', PKG_NAME], { stdio: 'inherit', cwd });
            log.success(`Step ${step}. 安装依赖成功 :D`);
        }
    }
    pkg = fs.readJSONSync(pkgPath);
    if (!pkg.scripts) {
        pkg.scripts = {};
    }
    if (!pkg.scripts[`${PKG_NAME}-scan`]) {
        pkg.scripts[`${PKG_NAME}-scan`] = `${PKG_NAME} scan`;
    }
    if (!pkg.scripts[`${PKG_NAME}-fix`]) {
        pkg.scripts[`${PKG_NAME}-fix`] = `${PKG_NAME} fix`;
    }
    log.info(`Step ${++step}. 配置 git commit 卡点`);
    if (!pkg.husky)
        pkg.husky = {};
    if (!pkg.husky.hooks)
        pkg.husky.hooks = {};
    pkg.husky.hooks['pre-commit'] = `${PKG_NAME} commit-file-scan`;
    pkg.husky.hooks['commit-msg'] = `${PKG_NAME} commit-msg-scan`;
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
    log.success(`Step ${step}. 配置 git commit 卡点成功 :D`);
    log.info(`Step ${++step}. 写入配置文件`);
    generateTemplate(cwd, config);
    log.success(`Step ${step}. 写入配置文件成功 :D`);
    const logs = [`${PKG_NAME} 初始化完成 :D`].join('\r\n');
    log.success(logs);
};
