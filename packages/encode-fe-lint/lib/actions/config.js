import inquirer from 'inquirer';
import { PROJECT_TYPES, ESLINT_CONFIG_FORMATS } from '../utils/constants.js';
import { isBoolean } from 'basix-utils';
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
const findTarget = (arr, value) => {
    if (!value)
        return false;
    return arr.find((item) => item.value === value);
};
export default async function getConfig(options, config) {
    if (typeof options.enableESLint === 'boolean') {
        config.enableESLint = options.enableESLint;
    }
    else {
        config.enableESLint = true;
    }
    const isValidEslintType = findTarget(PROJECT_TYPES, options.eslintType);
    const isValidEslintConfigFormat = findTarget(ESLINT_CONFIG_FORMATS, options.eslintConfigFormat);
    config.eslintType = isValidEslintType
        ? options.eslintType
        : await chooseEslintType();
    config.eslintConfigFormat = isValidEslintConfigFormat
        ? options.eslintConfigFormat
        : await chooseEslintConfigFormat();
    const defaultValue = !/node/.test(config.eslintType);
    const configMap = {
        enableStylelint: () => chooseEnableStylelint(defaultValue),
        enableMarkdownlint: chooseEnableMarkdownLint,
        enablePrettier: chooseEnablePrettier,
    };
    const getConfig = async (key) => {
        return isBoolean(options[key]) ? options[key] : await configMap[key]();
    };
    Object.keys(configMap).forEach(async (key) => (config[key] = await getConfig(key)));
}
