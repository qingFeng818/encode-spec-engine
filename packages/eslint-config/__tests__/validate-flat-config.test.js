/**
 * 验证 Flat Config 配置（ESLint v10 版本）
 */

import assert from "assert";
import { ESLint } from "eslint";
import path from "path";
import { fileURLToPath } from "url";

import defaultConfigs, {
  reactConfigs,
  typescriptConfigs,
  vueConfigs,
} from "../flat.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * ESLint v10 不再读取 eslintrc 与 .eslintignore，配置完全通过 overrideConfig 注入
 */
async function lint(config, filePath) {
  const cli = new ESLint({
    overrideConfigFile: true,
    overrideConfig: config,
    ignore: false,
  });

  const [result] = await cli.lintFiles([filePath]);
  return result;
}

describe("Validate Flat Config", () => {
  it("Validate default config", async () => {
    const filePath = path.join(__dirname, "./fixtures/index.js");
    const result = await lint(defaultConfigs, filePath);

    assert.equal(result.fatalErrorCount, 0);
    assert.notEqual(result.errorCount, 0);
    assert.notEqual(result.warningCount, 0);
  });

  it("Validate react config", async () => {
    const filePath = path.join(__dirname, "./fixtures/react.jsx");
    const result = await lint(reactConfigs, filePath);

    assert.equal(result.fatalErrorCount, 0);
    assert.notEqual(result.errorCount, 0);

    const errorReportedByReactPlugin = result.messages.filter((message) => {
      return message.ruleId && message.ruleId.indexOf("react/") !== -1;
    });
    assert.notEqual(errorReportedByReactPlugin.length, 0);
  });

  it("Validate vue config", async () => {
    const filePath = path.join(__dirname, "./fixtures/vue.vue");
    const result = await lint(vueConfigs, filePath);

    assert.equal(result.fatalErrorCount, 0);
    assert.notEqual(result.errorCount, 0);

    const errorReportedByVuePlugin = result.messages.filter((message) => {
      return message.ruleId && message.ruleId.indexOf("vue/") !== -1;
    });
    assert.notEqual(errorReportedByVuePlugin.length, 0);
  });

  it("Validate typescript config", async () => {
    const filePath = path.join(__dirname, "./fixtures/ts.ts");
    const result = await lint(
      [
        ...typescriptConfigs,
        {
          name: "encode/typescript-project",
          files: ["**/*.{ts,tsx}"],
          languageOptions: {
            parserOptions: {
              project: path.join(__dirname, "./fixtures/tsconfig.json"),
            },
          },
        },
      ],
      filePath,
    );

    assert.equal(result.fatalErrorCount, 0);
    assert.notEqual(result.errorCount, 0);

    const errorReportedByTSPlugin = result.messages.filter((message) => {
      return (
        message.ruleId && message.ruleId.indexOf("@typescript-eslint/") !== -1
      );
    });
    assert.notEqual(errorReportedByTSPlugin.length, 0);
  });
});
