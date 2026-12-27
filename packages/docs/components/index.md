# 组件总览

Kite UI 提供 **30 个文档组件**（29 个组件含子组件 + ConfigProvider），视觉与命名对齐 Vant 4，统一使用 `kt-` 标签前缀与 `--kt-*` CSS 变量。真源位于 `packages/components/uni_modules/kite-ui`，**30 个组件代码已全部实现**。

> 状态说明：全站统一口径 **代码已实现，待真机验收（文档核实 · 真机待测）**。首期要求五端（Android / iOS / HarmonyOS next / Web H5 / 微信小程序）全部达到 A 或 B 级；真机验收前不得写“已通过”。状态定义、能力实测单（C1–C19）与逐组件待测项唯一来源：仓库 `packages/components/COMPATIBILITY.md`；验收结果回填到 [兼容性表格](/compatibility)。

## 组件卡片 {#cards}

<ComponentGrid />

## 分组入口 {#groups}

| 分组     | 组件                                                                                            |
| -------- | ----------------------------------------------------------------------------------------------- |
| 基础组件 | Button、Cell / CellGroup、ConfigProvider、Icon、Image、Layout（Row / Col）、Popup、Space、Toast |
| 表单组件 | Form / Field、Input                                                                             |
| 反馈组件 | ActionSheet、Dialog、Loading、Notify                                                            |
| 展示组件 | Badge、Collapse / CollapseItem、Divider、Empty、Skeleton、Sticky、Tag、Typography（Text）       |
| 导航组件 | Grid / GridItem、NavBar、Tabs / Tab、Tabbar / TabbarItem                                        |
| 业务组件 | 二期（AddressEdit、ContactCard、Coupon 等）                                                     |

## 逐组件文档 {#component-pages}

每个组件一页（侧栏按分组逐组件列出）：引入 + 代码示例 + Props / Events / Slots / 方法 / 类型定义表 + CSS 变量表 + 五端兼容性表 + 与 Vant 4 的 API 差异 + FAQ。示例：[Button 按钮](/components/button)、[Popup 弹出层](/components/popup)、[Tabs 标签页](/components/tabs)。

> 真机截图与逐端验收结果待五端验收后回填（见 issue #15、#9）。

## P0 基座能力（不计入组件） {#base}

- 设计 token / 主题变量（`--kt-*`）、暗黑模式（`theme/tokens.json` → `vars.scss` / `tokens.ts`）
- ConfigProvider 全局配置（`<kt-config-provider>`，`theme` / `locale` / `theme-vars` / `z-index-base`）
- 图标集（`@kite-ui/icons` + 内置图标字体，由 `<kt-icon>` 消费）
- 国际化（39 个语言包，`Locale.use` / `Locale.add` / `useCurrentLang`）
- easycom 配置、构建与类型产物（`@kite-ui/uni`）

## API 约定 {#api-conventions}

- 标签：`kt-` 前缀，kebab-case，easycom 自动引入。
- Props：kebab-case；双向绑定使用 `v-model` / `v-model:xxx`。
- 事件：通过 `emit` 暴露；插槽：具名 slot。
- 样式：`custom-class` / `custom-style`（模板中 kebab 属性归一为 `customClass` / `customStyle`；`externalClass` 需样式隔离 2.0，首期不支持）；不依赖浏览器 DOM 或 Web 专属能力。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [与 Vant 4 的 API 差异](/guide/api-differences)
- [快速开始](/guide/getting-started)
- [主题定制](/guide/theming)
