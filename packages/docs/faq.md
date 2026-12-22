# FAQ

## 为什么 npm 包名是 `@kite-ui/uni`，而不是 `kite-ui`？

`kite-ui` 这个 npm 包名已被占用，因此 Kite UI 使用 scope 包名 `@kite-ui/uni`。代码仓库当前托管在个人账号下（`https://github.com/pangxieju/kite-ui`），后续如迁移到组织再更新地址。发布前 npm scope 需要由 owner 注册。

## 为什么推荐 uni_modules 方式接入？

`packages/components/uni_modules/kite-ui` 是唯一真源，组件通过 easycom 自动引入，也便于在 HBuilderX 中直接调试。npm 包 `@kite-ui/uni` 是实验性次要分发形态（`files` 直接包含 `uni_modules/kite-ui` 与 `README.md`，不再生成镜像目录），`.uvue`/`.vue` 文件在 npm 依赖中的编译行为尚未实测。

## 支持哪些端？微信小程序有什么限制？

目标五端：Android、iOS、HarmonyOS next、Web/H5、微信小程序。Kite UI 的 HBuilderX 基线统一为 **>= 5.33（蒸汽模式）**；微信小程序平台要求 4.41+，但整体基线仍为 5.33+，5.26 及低于 5.33 不在支持范围。官方 uni-app x 目前仅支持微信/支付宝小程序，Skyline 为实验特性；逻辑层/视图层分离，不能依赖同步 DOM 测量。详见 [兼容性表格](/compatibility)。

## 为什么项目里还有 HBuilderX 版本要求？CI 能编译 uni-app X 吗？

uni-app X 的 `.uvue`/`.ts` 依赖 HBuilderX **>= 5.33（蒸汽模式）** 自带的编译器与运行基座（5.26 等旧版本不支持，`kt-space` 的 CSS `gap` 在 App 端需 5.33+ 才生效）。仓库 CI 能自动化 lint、文档站构建、changesets 发布与产物校验；CLI/无头构建的真实可行性结论记录在仓库 `docs/architecture/ci.md`，未验证可行的链路不会接入 CI。真机验收需在本地 HBuilderX 按清单执行。

## 组件为什么不能使用浏览器 DOM API？

App 端为原生渲染，样式仅支持 ucss 子集且默认 flex；小程序端逻辑层与视图层分离。依赖 `document`、`window` 等 Web 专属能力的实现会在其他端失效，因此组件库明确不实现依赖浏览器 DOM 的组件。

## 如何定制主题与暗黑模式？

设计变量真源是 `theme/tokens.json`，执行 `pnpm tokens:build` 生成 `theme/vars.scss` 与文档站 `kt-tokens.css`；业务侧通过覆盖 `--kt-*` CSS 变量或使用 `.kt-theme-light` / `.kt-theme-dark` 容器切换主题。见 [主题定制](/guide/theming) 与 [暗黑模式](/guide/dark-mode)。

## 空状态组件为什么不用 Vant 的图片？

`kt-empty` 首期使用 **Kite UI 自绘默认插画**（`static/empty/empty-{light,dark}@3x.png`，120×120，按 ConfigProvider 解析后的主题切换 light/dark 资源，不用 CSS filter），不使用 Vant 空态图，以保持品牌视觉一致并避免外部资源版权/路径问题；传入 `image` 属性或 `#image` 插槽可完全替换为业务自定义内容。

## 组件兼容性表为什么都写「代码已实现，待真机验收」？

首期 20 个组件的代码已全部实现并通过静态检查（`pnpm check:components`），demo 的微信小程序编译已通过，但五端逐项真机验收尚未完成。真机验收前，兼容性表、组件页与 PR 一律标记 **代码已实现，待真机验收（文档核实 · 真机待测）**，不得写“已通过”或 A/B 级；状态定义、能力实测单（C1–C19）与逐组件待测项见仓库 `packages/components/COMPATIBILITY.md`，验收后更新为 A/B/C 并填写差异说明。

## 文档站如何本地预览？

在仓库根目录执行 `pnpm install` 后执行 `pnpm docs:dev`；生产构建使用 `pnpm docs:build`。

## 如何反馈问题或提需求？

请使用 GitHub Issues 对应模板（Bug / 功能需求 / 组件需求 / 文档）。提交前请先搜索是否已有相同 issue，并尽量按模板填写版本、端与复现步骤。

## 相关

- [快速开始](/guide/getting-started)
- [贡献指南](/guide/contributing)
- [更新日志](/changelog)
