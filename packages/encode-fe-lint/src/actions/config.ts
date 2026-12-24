import type { InitOptions } from '../types.ts';
import {
  setEslintType,
  setEslintConfigFormat,
  setPrettierConfig,
  setStylelintConfig,
  setCommitlintConfig,
  setMarkdownlintConfig,
} from './config-utils.js';

/**
 * @description: 初始化配置
 * @param options 初始化选项
 * @param config 配置对象
 * @item eslintType 选择 ESLint 项目类型
 * @item eslintConfigFormat 选择 ESLint 配置格式
 * @item enableStylelint 是否需要使用 stylelint
 * @item enableMarkdownlint 是否需要使用 markdownlint
 * @item enablePrettier 是否需要使用 Prettier 格式化代码
 * @item enableCommitlint 是否需要使用 commitlint 格式化 commit 消息
 */
export default async function getConfig(
  options: InitOptions,
  config: Record<string, any>
) {
  if (typeof options.enableESLint === 'boolean') {
    config.enableESLint = options.enableESLint;
  } else {
    config.enableESLint = true;
  }

  await setEslintType(options, config);

  await setEslintConfigFormat(options, config);

  await setPrettierConfig(options, config);

  await setStylelintConfig(options, config);

  await setCommitlintConfig(options, config);

  await setMarkdownlintConfig(options, config);
}
