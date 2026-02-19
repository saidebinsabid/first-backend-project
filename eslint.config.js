import js from "@eslint/js";
import tseslint from "typescript-eslint";
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');

module.exports = [
  // Any other config imports go at the top
  eslintPluginPrettierRecommended,
];
export default [
  // Ignore folders
  {
    ignores: ["dist", "node_modules"],
  },

  // Base JavaScript recommended rules
  js.configs.recommended,

  // TypeScript recommended rules
  ...tseslint.configs.recommended,

  {
    files: ["**/*.ts"],
    languageOptions: {
      parserOptions: {
        project: "./tsconfig.json",
      },
      globals: {
        process: "readonly",
      },
    },
    rules: {
      // Disable base rules that conflict with TS
      "no-unused-vars": "off",
      "no-unused-expressions": "off",
      "no-console": "warn",
      "prefer-const": "error",

      // Enable TS versions
      "@typescript-eslint/no-unused-vars": "error",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-expressions": "error",
    },
  },
];
