import { defineConfig } from "eslint";

export default defineConfig([
  {
    extends: ["./index.js", "./rules/vue.js"],
    parserOptions: {
      parser: "@babel/eslint-parser",
    },
  },
]);
