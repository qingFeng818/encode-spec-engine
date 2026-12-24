import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs-extra';
import { glob } from 'glob';
import inquirer from 'inquirer';
import log from './log.js';
import { PKG_NAME } from './constants.js';
const packageNamesToRemove = [
    '@babel/eslint-parser',
    '@commitlint/cli',
    '@iceworks/spec',
    'babel-eslint',
    'eslint',
    'husky',
    'markdownlint',
    'prettier',
    'stylelint',
    'tslint',
    'lint-staged',
    'simple-git-hooks',
];
const packagePrefixesToRemove = [
    '@commitlint/',
    '@eslint/',
    '@prettier/',
    '@typescript-eslint/',
    'eslint-',
    'stylelint-',
    'markdownlint-',
    'commitlint-',
    'prettier-plugin-',
];
const uselessConfigPatterns = [
    '.eslintrc?(.@(js|cjs|mjs|yaml|yml|json))',
    'eslint.config.@(js|cjs|mjs|ts)',
    '.stylelintrc?(.@(js|cjs|mjs|yaml|yml|json))',
    'stylelint.config.@(js|cjs|mjs|ts)',
    '.markdownlint@(rc|.@(json|jsonc|yaml|yml))',
    '.prettierrc?(.@(js|cjs|mjs|ts|yaml|yml|json|json5|toml))',
    'prettier.config.@(js|cjs|mjs|ts)',
    '.commitlintrc?(.@(js|cjs|mjs|json|yaml|yml))',
    'tslint.@(yaml|yml|json)',
    '.kylerc?(.@(yaml|yml|json))',
];
const checkUselessConfig = (cwd) => {
    return uselessConfigPatterns.flatMap((pattern) => glob.sync(pattern, { cwd }));
};
const checkReWriteConfig = (cwd) => {
    return (glob
        .sync('**/*.ejs', {
        cwd: fileURLToPath(new URL('../config', import.meta.url)),
    })
        .map((name) => name.replace(/^_/, '.').replace(/\.ejs$/, ''))
        .filter((filename) => !filename.startsWith('.vscode/'))
        .filter((filename) => !['encode-cli-lint.config.js', '.editorconfig'].includes(filename))
        .filter((filename) => fs.existsSync(path.resolve(cwd, filename))));
};
export default async (cwd, rewriteConfig) => {
    const pkgPath = path.resolve(cwd, 'package.json');
    const pkg = fs.readJSONSync(pkgPath);
    const dependencies = [].concat(Object.keys(pkg.dependencies || {}), Object.keys(pkg.devDependencies || []));
    const willRemovePackage = dependencies.filter((name) => packageNamesToRemove.includes(name) ||
        packagePrefixesToRemove.some((prefix) => name.startsWith(prefix)));
    const uselessConfig = checkUselessConfig(cwd);
    const willRewriteConfig = checkReWriteConfig(cwd);
    const willChangeCount = willRemovePackage.length + uselessConfig.length + willRewriteConfig.length;
    if (willChangeCount > 0) {
        log.warn(`检测到项目中存在可能与 ${PKG_NAME} 冲突的依赖和配置，为保证正常运行将`);
        if (willRemovePackage.length > 0) {
            log.warn('删除以下依赖：');
            log.warn(JSON.stringify(willRemovePackage, null, 2));
        }
        if (uselessConfig.length > 0) {
            log.warn('删除以下配置文件：');
            log.warn(JSON.stringify(uselessConfig, null, 2));
        }
        if (willRewriteConfig.length > 0) {
            log.warn('覆盖以下配置文件：');
            log.warn(JSON.stringify(willRewriteConfig, null, 2));
        }
        if (typeof rewriteConfig === 'undefined') {
            const { isOverWrite } = await inquirer.prompt({
                type: 'confirm',
                name: 'isOverWrite',
                message: '请确认是否继续：',
            });
            if (!isOverWrite)
                process.exit(0);
        }
        else if (!rewriteConfig)
            process.exit(0);
    }
    for (const name of uselessConfig)
        fs.removeSync(path.resolve(cwd, name));
    delete pkg.eslintConfig;
    delete pkg.eslintIgnore;
    delete pkg.stylelint;
    delete pkg.prettier;
    delete pkg.markdownlint;
    delete pkg.commitlint;
    delete pkg.husky;
    for (const name of willRemovePackage) {
        delete (pkg.dependencies || {})[name];
        delete (pkg.devDependencies || {})[name];
    }
    fs.writeFileSync(path.resolve(cwd, 'package.json'), JSON.stringify(pkg, null, 2), 'utf8');
    return pkg;
};
