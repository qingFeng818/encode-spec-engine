/**
 * 验证 @babel/eslint-parser 在 ESLint v10 下可以正常解析 React / Vue 文件
 */

import assert from "assert";
import { ESLint } from "eslint";
import path from "path";
import { fileURLToPath } from "url";

import baseConfig from "../index.js";
import { reactConfig, vueConfig } from "../flat.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function lint(config, filePath) {
  const cli = new ESLint({
    overrideConfigFile: true,
    overrideConfig: config,
    ignore: false,
  });

  const [result] = await cli.lintFiles([filePath]);
  return result;
}

describe("test/use-babel-eslint.test.js", () => {
  it("babel-eslint parser run well for react", async () => {
    const filePath = path.join(__dirname, "./fixtures/use-babel-eslint.jsx");
    const result = await lint([...baseConfig, reactConfig], filePath);

    assert.equal(result.fatalErrorCount, 0);

    const errorReportedByReactPlugin = result.messages.filter((message) => {
      return message.ruleId && message.ruleId.indexOf("react/") !== -1;
    });
    assert.notEqual(errorReportedByReactPlugin.length, 0);
  });

  it("babel-eslint parser run well for vue", async () => {
    const filePath = path.join(__dirname, "./fixtures/vue.vue");
    const result = await lint([...baseConfig, vueConfig], filePath);

    assert.equal(result.fatalErrorCount, 0);

    const errorReportedByVuePlugin = result.messages.filter((message) => {
      return message.ruleId && message.ruleId.indexOf("vue/") !== -1;
    });
    assert.notEqual(errorReportedByVuePlugin.length, 0);
  });
});
