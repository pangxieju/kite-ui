# 更新日志

本页同步仓库根目录 `CHANGELOG.md` 的重要变更。版本号遵循语义化版本，由 [Changesets](https://github.com/changesets/changesets) 在发布时生成；完整历史请查看 [GitHub Releases](https://github.com/kite-ui/kite-ui/releases) 或仓库 `CHANGELOG.md`。

## 0.0.0（骨架初始化）

### 仓库与工程

- 初始化 monorepo：pnpm workspace（`packages/*`）、根配置（Prettier / ESLint / EditorConfig / .npmrc / .gitignore）。
- 新增脚本：`pnpm sync:demo`（uni_modules → demo 同步）、`pnpm build:npm`（npm 包产物）、`pnpm tokens:build`（token → `vars.scss` / `kt-tokens.css`）。
- 新增 Changesets 配置与分支/发布流程文档。

### 文档与协作

- 新增 VitePress 文档站骨架（中文为主，`/en/` 为英文占位）：快速开始、主题定制、暗黑模式、国际化、组件分组占位、兼容性表格、FAQ、更新日志、贡献指南。
- 新增 Issue 模板（Bug / 功能需求 / 组件需求 / 文档）、PR 模板与标签体系导入文件。
- 新增 GitHub Actions：`lint.yml`、`docs.yml`、`release.yml`（以及经实测后决定是否启用的 `build-web.yml`）。

### 组件

- 首期 20 个组件（`kt-*`）规划中，尚未发布；见 [组件总览](/components/) 与 [兼容性表格](/compatibility)。
