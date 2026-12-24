import inquirer from 'inquirer';
import type { InitOptions } from '../types.ts';
import { PROJECT_TYPES, ESLINT_CONFIG_FORMATS } from '../utils/constants.js';
let step = 0;

const chooseEslintType = async (): Promise<string> => {
  const { type } = await inquirer.prompt({
    type: 'list',
    name: 'type',
    message: `Step ${++step}. 请选择项目的语言（JS/TS）和框架（React/Vue）类型：`,
    choices: PROJECT_TYPES,
  });

  return type;
};

const chooseEslintConfigFormat = async (): Promise<string> => {
  const { format } = await inquirer.prompt({
    type: 'list',
    name: 'format',
    message: `Step ${++step}. 请选择 ESLint 配置格式：`,
    choices: ESLINT_CONFIG_FORMATS,
  });
  return format;
};

const chooseEnableStylelint = async (defaultValue: boolean): Promise<boolean> => {
  const { enable } = await inquirer.prompt({
    type: 'confirm',
    name: 'enable',
    message: `Step ${++step}. 是否需要使用 stylelint（若没有样式文件则不需要）：`,
    default: defaultValue,
  });
  return enable;
};

const chooseEnableMarkdownLint = async (): Promise<boolean> => {
  const { enable } = await inquirer.prompt({
    type: 'confirm',
    name: 'enable',
    message: `Step ${++step}. 是否需要使用 markdownlint（若没有 Markdown 文件则不需要）：`,
    default: true,
  });

  return enable;
};

const chooseEnablePrettier = async (): Promise<boolean> => {
  const { enable } = await inquirer.prompt({
    type: 'confirm',
    name: 'enable',
    message: `Step ${++step}. 是否需要使用 Prettier 格式化代码：`,
    default: true,
  });
  return enable;
};

const findTarget = (arr: any[], value: string) => {
  if (!value) return false;
  return arr.find((item) => item.value === value);
};
/**
 * @description: 初始化配置
 * @param options 初始化选项
 * @param config 配置对象
 * @item eslintType 选择 ESLint 项目类型
 * @item eslintConfigFormat 选择 ESLint 配置格式
 * @item enableStylelint 是否需要使用 stylelint
 * @item enableMarkdownlint 是否需要使用 markdownlint
 * @item enablePrettier 是否需要使用 Prettier 格式化代码
 */
export default async function getConfig(options: InitOptions, config: Record<string, any>) {
  if (typeof options.enableESLint === 'boolean') {
    config.enableESLint = options.enableESLint;
  } else {
    config.enableESLint = true;
  }

  // ESLint 项目类型配置
  const isValidEslintType = findTarget(PROJECT_TYPES, options.eslintType);

  // ESLint 配置格式配置
  const isValidEslintConfigFormat = findTarget(ESLINT_CONFIG_FORMATS, options.eslintConfigFormat);

  config.eslintType = isValidEslintType ? options.eslintType : await chooseEslintType();

  config.eslintConfigFormat = isValidEslintConfigFormat
    ? options.eslintConfigFormat
    : await chooseEslintConfigFormat();

  if (typeof options.enableStylelint === 'boolean') {
    config.enableStylelint = options.enableStylelint;
  } else {
    const defaultValue = !/node/.test(config.eslintType);
    config.enableStylelint = await chooseEnableStylelint(defaultValue);
  }

  if (typeof options.enableMarkdownlint === 'boolean') {
    config.enableMarkdownlint = options.enableMarkdownlint;
  } else {
    config.enableMarkdownlint = await chooseEnableMarkdownLint();
  }

  if (typeof options.enablePrettier === 'boolean') {
    config.enablePrettier = options.enablePrettier;
  } else {
    config.enablePrettier = await chooseEnablePrettier();
  }
}
