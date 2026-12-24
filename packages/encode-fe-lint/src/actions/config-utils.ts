import inquirer from 'inquirer';
import type { InitOptions } from '../types.ts';
import { PROJECT_TYPES, ESLINT_CONFIG_FORMATS } from '../utils/constants.ts';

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

const chooseEnableStylelint = async (
  defaultValue: boolean
): Promise<boolean> => {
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

const chooseEnableCommitlint = async (): Promise<boolean> => {
  const { enable } = await inquirer.prompt({
    type: 'confirm',
    name: 'enable',
    message: `Step ${++step}. 是否需要使用 commitlint（若没有 commit 文件则不需要）：`,
    default: true,
  });
  return enable;
};

const findTarget = (arr: any[], value: string) => {
  if (!value) return false;
  return arr.find((item) => item.value === value);
};

export const setEslintType = async (
  options: InitOptions,
  config: Record<string, any>
) => {
  const isValidEslintType = findTarget(PROJECT_TYPES, options.eslintType);
  if (isValidEslintType) {
    config.eslintType = options.eslintType;
  } else {
    config.eslintType = await chooseEslintType();
  }
};

export const setEslintConfigFormat = async (
  options: InitOptions,
  config: Record<string, any>
) => {
  const isValidEslintConfigFormat = findTarget(
    ESLINT_CONFIG_FORMATS,
    options.eslintConfigFormat
  );
  if (isValidEslintConfigFormat) {
    config.eslintConfigFormat = options.eslintConfigFormat;
  } else {
    config.eslintConfigFormat = await chooseEslintConfigFormat();
  }
};

export const setPrettierConfig = async (
  options: InitOptions,
  config: Record<string, any>
) => {
  if (typeof options.enablePrettier === 'boolean') {
    config.enablePrettier = options.enablePrettier;
  } else {
    config.enablePrettier = await chooseEnablePrettier();
  }
};

export const setStylelintConfig = async (
  options: InitOptions,
  config: Record<string, any>
) => {
  if (typeof options.enableStylelint === 'boolean') {
    config.enableStylelint = options.enableStylelint;
  } else {
    const defaultValue = !/node/.test(config.eslintType);
    config.enableStylelint = await chooseEnableStylelint(defaultValue);
  }
};

export const setCommitlintConfig = async (
  options: InitOptions,
  config: Record<string, any>
) => {
  if (typeof options.enableCommitlint === 'boolean') {
    config.enableCommitlint = options.enableCommitlint;
  } else {
    config.enableCommitlint = await chooseEnableCommitlint();
  }
};

export const setMarkdownlintConfig = async (
  options: InitOptions,
  config: Record<string, any>
) => {
  if (typeof options.enableMarkdownlint === 'boolean') {
    config.enableMarkdownlint = options.enableMarkdownlint;
  } else {
    config.enableMarkdownlint = await chooseEnableMarkdownLint();
  }
};
