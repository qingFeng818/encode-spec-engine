import { defineConfig } from "eslint";
export default defineConfig([
  {
    extends: ["./index.js", "./rules/react.js"],
    parserOptions: {
      babelOptions: {
        presets: ["@babel/preset-react"],
      },
    },
  },
]);
