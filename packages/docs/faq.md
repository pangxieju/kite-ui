# FAQ

## 为什么 npm 包名是 `@kite-ui/uni`，而不是 `kite-ui`？

`kite-ui` 这个 npm 包名已被占用，因此 Kite UI 使用 scope 包名 `@kite-ui/uni`。GitHub 组织使用 `kite-ui`（`https://github.com/kite-ui/kite-ui`）。发布前 npm scope 需要由 owner 注册。

## 为什么推荐 uni_modules 方式接入？

`packages/components/uni_modules/kite-ui` 是唯一真源，组件通过 easycom 自动引入，也便于在 HBuilderX 中直接调试。npm 包 `@kite-ui/uni` 是次要分发形态，`.uvue` 文件在 npm 依赖中的编译行为仍在验证中，标注为实验性。

## 支持哪些端？微信小程序有什么限制？

目标五端：Android、iOS、HarmonyOS next、Web/H5、微信小程序。微信小程序端需要 HBuilderX **4.41+**，官方 uni-app x 目前仅支持微信/支付宝小程序，Skyline 为实验特性；逻辑层/视图层分离，不能依赖同步 DOM 测量。详见 [兼容性表格](/compatibility)。

## 为什么项目里还有 HBuilderX 版本要求？CI 能编译 uni-app X 吗？

uni-app X 的 `.uvue` / `.uts` 依赖 HBuilderX 5.x 自带的编译器与运行基座。仓库 CI 能自动化 lint、文档站构建、changesets 发布与产物校验；CLI/无头构建的真实可行性结论记录在仓库 `docs/architecture/ci.md`，未验证可行的链路不会接入 CI。真机验收需在本地 HBuilderX 按清单执行。

## 组件为什么不能使用浏览器 DOM API？

App 端为原生渲染，样式仅支持 ucss 子集且默认 flex；小程序端逻辑层与视图层分离。依赖 `document`、`window` 等 Web 专属能力的实现会在其他端失效，因此组件库明确不实现依赖浏览器 DOM 的组件。

## 如何定制主题与暗黑模式？

设计变量真源是 `theme/tokens.json`，执行 `pnpm tokens:build` 生成 `theme/vars.scss` 与文档站 `kt-tokens.css`；业务侧通过覆盖 `--kt-*` CSS 变量或使用 `.kt-theme-light` / `.kt-theme-dark` 容器切换主题。见 [主题定制](/guide/theming) 与 [暗黑模式](/guide/dark-mode)。

## 文档站如何本地预览？

在仓库根目录执行 `pnpm install` 后执行 `pnpm docs:dev`；生产构建使用 `pnpm docs:build`。

## 如何反馈问题或提需求？

请使用 GitHub Issues 对应模板（Bug / 功能需求 / 组件需求 / 文档）。提交前请先搜索是否已有相同 issue，并尽量按模板填写版本、端与复现步骤。

## 相关

- [快速开始](/guide/getting-started)
- [贡献指南](/guide/contributing)
- [更新日志](/changelog)
