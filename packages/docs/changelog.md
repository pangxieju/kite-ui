# 更新日志

本页同步仓库根目录 `CHANGELOG.md` 的重要变更。后续版本号与条目由 [Changesets](https://github.com/changesets/changesets) 在发布时维护；完整历史请查看 [GitHub Releases](https://github.com/pangxieju/kite-ui/releases) 或仓库 `CHANGELOG.md`。

## 0.1.0（基座 + 阶段 A）

### 组件与基座

- P0 基座：设计 token 真源 `theme/tokens.json`，生成 `theme/vars.scss`、`theme/tokens.ts`（`KT_TOKENS_LIGHT` / `KT_TOKENS_DARK` / `ktThemeStyle`）与文档站 `kt-tokens.css`。
- `<kt-config-provider>` 统一主题（`light | dark | auto`）、`theme-vars`、`locale` 与 `z-index-base`。
- 图标集 `@kite-ui/icons` + 内置图标字体加载 `loadKtIconFont()`；国际化内置 `zh-CN` / `en-US`。
- 阶段 A 6 个组件：`kt-button`、`kt-cell` / `kt-cell-group`、`kt-icon`、`kt-popup`、`kt-toast`、`kt-dialog`（含 `showToast` / `showDialog` / `showConfirmDialog` 等命令式 API）。
- 状态：仅完成静态检查，尚未真机验证，统一标记「待真机验证（代码已实现）」，不得写“已通过”；阶段 B/C 14 个组件规划中。
- HBuilderX 基线统一为 **>= 5.33（蒸汽模式）**；低于 5.33（含 5.26）不在支持范围（`kt-space` CSS `gap` 在 App 端需 5.33+）。

### 分发与工程

- 真源 `packages/components/uni_modules/kite-ui`；`pnpm sync:demo` 幂等同步到 `packages/demo/uni_modules/kite-ui`（gitignore）。
- `@kite-ui/uni` npm 为**实验性次要分发**：`files` 直接打包 `uni_modules/kite-ui` 与 `README.md`（`LICENSE` 自动包含），不再生成 `dist-npm` 镜像；uni-app x 中 npm 内 `.vue`/`.uvue` 编译尚未实测，推荐 uni_modules 接入。
- `pnpm build:npm` 校验包清单必需文件并执行 `npm pack --dry-run`。
- 文档站（VitePress 中文为主 + `/en/` 占位）、协作模板（Issue/PR/标签）、Changesets、GitHub Actions（`lint.yml`、`docs.yml`、`release.yml`）与架构/验收文档。
