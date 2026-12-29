import babelParser from "@babel/eslint-parser";
import { fixupPluginRules } from "@eslint/compat";
import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import importPlugin from "eslint-plugin-import";
import vuePlugin from "eslint-plugin-vue";
import vueParser from "vue-eslint-parser";

import bestPractices from "./rules/base/best-practices.js";
import possibleErrors from "./rules/base/possible-errors.js";
import style from "./rules/base/style.js";
import variables from "./rules/base/variables.js";
import es6 from "./rules/base/es6.js";
import strict from "./rules/base/strict.js";
import imports from "./rules/imports.js";
import vue from "./rules/vue.js";

// @babel/eslint-parser 需要显式开启 jsx 语法插件才能解析 JSX
const babelParserOptions = {
  requireConfigFile: false,
  babelOptions: {
    babelrc: false,
    configFile: false,
    parserOpts: {
      plugins: ["jsx"],
    },
  },
};

export default defineConfig([
  {
    name: "encode/ignores",
    ignores: [
      "**/*.spec.js", // 所有测试文件
      "**/*.test.js", // 所有测试文件
      "dist/**", // 构建输出目录
      "build/**", // 构建输出目录
      "lib/**", // 构建输出目录
      "static/**", // 静态资源目录
      "node_modules/**", // Node.js 模块（默认忽略）
      "coverage/**", // 测试覆盖率报告
      ".git/**", // Git 目录
      "*.min.js", // 压缩文件
      "**/*-min.js", // 压缩文件
      "**/*.bundle.js", // 打包产物
      "vendor/**", // 第三方库目录
      "public/**", // 公共资源目录
      "demo/**", // 示例目录
      "zip/**", // 压缩包目录
      "sea-modules/**", // sea 模块目录
      "APP-META/**", // 应用元信息目录
      "test/fixtures/**", // 测试夹具
    ],
  },
  js.configs.recommended,
  {
    name: "encode/base",
    files: ["**/*.{js,mjs,cjs,jsx}"],
    languageOptions: {
      parser: babelParser,
      parserOptions: babelParserOptions,
    },
    plugins: {
      // eslint-plugin-import 2.x 仍在读取 ESLint v10 已移除的 context.parserOptions，
      // 通过官方兼容工具修复后再注册
      import: fixupPluginRules(importPlugin),
      vue: vuePlugin,
    },
    extends: [
      bestPractices,
      possibleErrors,
      style,
      variables,
      es6,
      strict,
      imports,
    ],
  },
  {
    name: "encode/vue",
    files: ["**/*.vue"],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: babelParser,
        ...babelParserOptions,
      },
    },
    plugins: {
      vue: vuePlugin,
    },
    extends: [vue],
  },
]);
