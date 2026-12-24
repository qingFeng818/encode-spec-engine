import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs-extra';
import _ from 'lodash';
import { glob } from 'glob';
import ejs from 'ejs';
import log from './log.js';
import { ESLINT_IGNORE_PATTERN, STYLELINT_FILE_EXT, STYLELINT_IGNORE_PATTERN, MARKDOWN_LINT_IGNORE_PATTERN, } from './constants.js';
const templatePath = fileURLToPath(new URL('../config', import.meta.url));
const keepIfExistsFiles = ['encode-cli-lint.config.js', '.editorconfig'];
const mergeVSCodeConfig = (filepath, content) => {
    if (!fs.existsSync(filepath))
        return content;
    try {
        const targetData = fs.readJSONSync(filepath);
        const sourceData = JSON.parse(content);
        return JSON.stringify(_.mergeWith(targetData, sourceData, (target, source) => {
            if (Array.isArray(target) && Array.isArray(source)) {
                return [...new Set(source.concat(target))];
            }
        }), null, 2);
    }
    catch (error) {
        log.warn(`解析 ${path.basename(filepath)} 失败，将保留原有内容`);
        return fs.readFileSync(filepath, 'utf8');
    }
};
export default (cwd, data = {}, vscode) => {
    const templates = glob.sync(`${vscode ? '_vscode' : '**'}/*.ejs`, {
        cwd: templatePath,
    });
    const eslintConfigFormat = data.eslintConfigFormat || 'legacy';
    for (const name of templates) {
        if (name.includes('eslintrc') && eslintConfigFormat === 'flat') {
            continue;
        }
        if (name.includes('eslint.config') && eslintConfigFormat === 'legacy') {
            continue;
        }
        const filename = name.replace(/\.ejs$/, '').replace(/^_/, '.');
        const filepath = path.resolve(cwd, filename);
        if (keepIfExistsFiles.includes(filename) && fs.existsSync(filepath)) {
            continue;
        }
        const content = ejs.render(fs.readFileSync(path.resolve(templatePath, name), 'utf8'), {
            ...data,
            eslintIgnores: ESLINT_IGNORE_PATTERN,
            stylelintExt: STYLELINT_FILE_EXT,
            stylelintIgnores: STYLELINT_IGNORE_PATTERN,
            markdownLintIgnores: MARKDOWN_LINT_IGNORE_PATTERN,
        });
        fs.outputFileSync(filepath, /^_vscode/.test(name) ? mergeVSCodeConfig(filepath, content) : content, 'utf8');
    }
};
