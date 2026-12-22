# 贡献指南

感谢你愿意为 Kite UI 做贡献！仓库根目录的 `CONTRIBUTING.md`（英文版 `CONTRIBUTING.en-US.md`）是完整的贡献流程说明，本页为文档站内的摘要。

## 行为准则 {#code-of-conduct}

- 缺陷与需求统一走 GitHub Issues，先搜索是否已有相同 issue。
- 提交 PR 前请先开 issue 对齐范围，避免大改动方向不一致。
- 尊重每一位贡献者，技术讨论对事不对人。

## 分支与提交 {#branches}

- 分支：`main`（受保护）+ `feature/*`、`fix/*`、`docs/*`。
- 提交信息遵循 Conventional Commits：`feat:`、`fix:`、`docs:`、`chore:`、`refactor:`、`ci:` 等。
- 用户可见变更需附带 Changeset（`pnpm changeset`），说明变更包与版本级别。

## PR 要求 {#pr}

- 通过 `pnpm lint`（Prettier + ESLint）与 `pnpm docs:build`。
- 按 `.github/PULL_REQUEST_TEMPLATE.md` 填写变更类型、关联 issue、五端兼容性勾选与截图/录屏。
- 新增或修改组件需更新对应文档页与五端兼容性表格。

## 组件开发约定 {#component-dev}

- 组件真源位于 `packages/components/uni_modules/kite-ui`，组件目录 `components/kt-*/kt-*.uvue`。
- 标签前缀 `kt-`，CSS 变量前缀 `--kt-*`，Props 使用 kebab-case。
- 不依赖浏览器 DOM 或 Web 专属能力；样式优先使用 `--kt-*` token 与 `externalClass`。
- demo 工程位于 `packages/demo`，通过 `pnpm sync:demo` 从真源同步，不要直接编辑镜像目录。

## 五端验收 {#acceptance}

每个组件需要在 Android、iOS、HarmonyOS next、Web/H5、微信小程序五端真机验证主流程（HBuilderX 基线 **>= 5.33 蒸汽模式**；低于 5.33 含 5.26 不支持），并按 [兼容性表格](/compatibility) 中的 A/B/C 级口径填写结果。真机未验收前统一标记「待真机验证（代码已实现）」，不得写“已通过”。自动化部分见 `docs/architecture/ci.md`，本地验收清单见 `docs/compatibility/acceptance.md`。

## 相关 {#related}

- [快速开始](/guide/getting-started)
- [组件总览](/components/)
- [兼容性表格](/compatibility)
