# Kite UI (kite-ui)

面向 uni-app X 的移动端 UI 组件库，Vant 4 设计语言，覆盖 Android / iOS / HarmonyOS next / Web(H5) / 微信小程序。

- 组件标签前缀：`kt-`（easycom 自动引入，`<kt-button>`）
- CSS 变量前缀：`--kt-*`
- 首期范围：P0 基座 + 阶段 A 6 个组件（Button、Cell/CellGroup、Icon、Popup、Toast、Dialog）

## 快速开始

1. 将 `uni_modules/kite-ui` 复制到项目 `uni_modules/`（或安装 `@kite-ui/uni`）。
2. `App.uvue` 引入主题变量：`@import './uni_modules/kite-ui/theme/vars.scss';`
3. `pages.json` 开启 easycom：`"easycom": { "autoscan": true }`
4. 页面根部包一层 `<kt-config-provider theme="auto">`（暗黑/多语言/主题覆盖入口）。

完整文档见仓库 `packages/docs`，组件与兼容性说明见 `packages/components/README.md`、`packages/demo/README.md`。
