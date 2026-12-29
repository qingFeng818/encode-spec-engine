import { defineConfig } from "eslint";
export default defineConfig([
  {
    extends: ["./index.js", "../rules/node.js"],
  },
]);
