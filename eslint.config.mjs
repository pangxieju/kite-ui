// ESLint flat config（ESLint 9）
// 覆盖 .js/.mjs、.ts、.json 与 .md；.uvue/.uts 无官方解析器，交由 Prettier 与 HBuilderX 诊断处理。
import js from "@eslint/js";
import json from "@eslint/json";
import markdown from "@eslint/markdown";
import globals from "globals";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

const tsFiles = ["**/*.{ts,mts,cts}"];

export default defineConfig([
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/dist-npm/**",
      "**/unpackage/**",
      "**/.vitepress/cache/**",
      "**/.vitepress/dist/**",
      ".agents/**",
      "packages/demo/uni_modules/**",
      "packages/demo/**",
      "packages/components/uni_modules/**",
      "packages/components/README.md",
      "packages/icons/**",
      "docs/design/**",
      "pnpm-lock.yaml",
      "**/*.uvue",
      "**/*.uts",
    ],
  },
  { ...js.configs.recommended, files: ["**/*.{js,mjs,cjs}"] },
  ...tseslint.configs.recommended.map((config) => ({ ...config, files: tsFiles })),
  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node,
        ...globals.es2024,
      },
    },
    rules: {
      "no-console": "off",
    },
  },
  {
    files: tsFiles,
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node,
        ...globals.es2024,
      },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
  {
    files: ["**/*.json"],
    plugins: { json },
    language: "json/json",
    extends: ["json/recommended"],
  },
  {
    files: ["**/*.md"],
    plugins: { markdown },
    language: "markdown/gfm",
    extends: ["markdown/recommended"],
  },
]);
