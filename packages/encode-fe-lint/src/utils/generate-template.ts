import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs-extra';
import _ from 'lodash';
import { glob } from 'glob';
import ejs from 'ejs';
import log from './log.js';
import {
  ESLINT_IGNORE_PATTERN,
  STYLELINT_FILE_EXT,
  STYLELINT_IGNORE_PATTERN,
  MARKDOWN_LINT_IGNORE_PATTERN,
} from './constants.js';

// ESM 下没有 __dirname，用 import.meta.url 推导配置模板目录
const templatePath = fileURLToPath(new URL('../config', import.meta.url));

// 用户已有的配置文件，仅在不存在时写入
const keepIfExistsFiles = ['encode-cli-lint.config.js', '.editorconfig'];

const mergeVSCodeConfig = (filepath: string, content: string) => {
  if (!fs.existsSync(filepath)) return content;
  try {
    const targetData = fs.readJSONSync(filepath);
    const sourceData = JSON.parse(content);
    return JSON.stringify(
      _.mergeWith(targetData, sourceData, (target, source) => {
        if (Array.isArray(target) && Array.isArray(source)) {
          return [...new Set(source.concat(target))];
        }
      }),
      null,
      2,
    );
  } catch (error) {
    // 已有配置可能带注释（JSONC）无法解析，此时保留原文件，避免被覆盖成空
    log.warn(`解析 ${path.basename(filepath)} 失败，将保留原有内容`);
    return fs.readFileSync(filepath, 'utf8');
  }
};

export default (
  cwd: string,
  data: Record<string, any> = {},
  vscode?: boolean,
) => {
  const templates = glob.sync(`${vscode ? '_vscode' : '**'}/*.ejs`, {
    cwd: templatePath,
  });

  // 根据 ESLint 配置格式决定生成哪个配置文件
  const eslintConfigFormat = data.eslintConfigFormat || 'legacy';

  for (const name of templates) {
    // 根据配置格式过滤模板文件
    if (name.includes('eslintrc') && eslintConfigFormat === 'flat') {
      // 如果是 flat 格式，跳过传统的 eslintrc 模板
      continue;
    }
    if (name.includes('eslint.config') && eslintConfigFormat === 'legacy') {
      // 如果是 legacy 格式，跳过 flat config 模板
      continue;
    }

    const filename = name.replace(/\.ejs$/, '').replace(/^_/, '.');
    const filepath = path.resolve(cwd, filename);
    if (keepIfExistsFiles.includes(filename) && fs.existsSync(filepath)) {
      // 用户已有的配置文件不覆盖
      continue;
    }

    const content = ejs.render(
      fs.readFileSync(path.resolve(templatePath, name), 'utf8'),
      {
        ...data,
        eslintIgnores: ESLINT_IGNORE_PATTERN,
        stylelintExt: STYLELINT_FILE_EXT,
        stylelintIgnores: STYLELINT_IGNORE_PATTERN,
        markdownLintIgnores: MARKDOWN_LINT_IGNORE_PATTERN,
      },
    );
    fs.outputFileSync(
      filepath,
      /^_vscode/.test(name) ? mergeVSCodeConfig(filepath, content) : content,
      'utf8',
    );
  }
};
