/**
 * 本文件用于覆盖掉个别 ES5 与 ES6 不同的规则
 */
import { defineConfig } from "eslint";
export default defineConfig([
  {
    rules: {
      "comma-dangle": ["error", "never"],
    },
  },
]);
