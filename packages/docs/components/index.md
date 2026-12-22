# 组件总览

Kite UI 首期精做 **20 个基础组件**（含子组件），视觉与命名对齐 Vant 4，统一使用 `kt-` 标签前缀与 `--kt-*` CSS 变量。当前真源位于 `packages/components/uni_modules/kite-ui`：P0 基座与阶段 A 6 个组件已实现，其余组件规划中。

> 状态说明：**待真机验证（代码已实现）** = 代码已落地并通过静态检查，等待五端真机验收；**规划中** = 接口与实现落地中；**已交付** = 五端验收结果已登记到 [兼容性表格](/compatibility)。组件页会在交付时补充多端演示、Props / Events / Slots / 方法 / CSS 变量表格。

## 分组导航

| 分组     | 页面                               | 首期组件                                                                       |
| -------- | ---------------------------------- | ------------------------------------------------------------------------------ |
| 基础组件 | [基础组件](/components/basic)      | Button、Icon、Cell / CellGroup、Layout（Row/Col）、Space、Popup                |
| 反馈组件 | [反馈组件](/components/feedback)   | Toast、Dialog                                                                  |
| 展示组件 | [展示组件](/components/display)    | Typography（Text）、Divider、Tag、Badge、Image、Empty、Collapse / CollapseItem |
| 导航组件 | [导航组件](/components/navigation) | Grid / GridItem、Sticky、NavBar、Tabs / Tab、Tabbar / TabbarItem               |
| 表单组件 | [表单组件](/components/form)       | 首期暂无（候补：Form / Field、Input 等）                                       |
| 业务组件 | [业务组件](/components/business)   | 首期暂无（候补：AddressEdit、ContactCard、Coupon 等）                          |

## 首期 20 个组件清单

| 序号 | 组件                    | 标签                                   | 分组 | 阶段   | 状态                     |
| ---- | ----------------------- | -------------------------------------- | ---- | ------ | ------------------------ |
| 1    | Button                  | `<kt-button>`                          | 基础 | 阶段 A | 待真机验证（代码已实现） |
| 2    | Cell / CellGroup        | `<kt-cell>` / `<kt-cell-group>`        | 基础 | 阶段 A | 待真机验证（代码已实现） |
| 3    | Icon                    | `<kt-icon>`                            | 基础 | 阶段 A | 待真机验证（代码已实现） |
| 4    | Popup                   | `<kt-popup>`                           | 基础 | 阶段 A | 待真机验证（代码已实现） |
| 5    | Toast                   | `<kt-toast>`                           | 反馈 | 阶段 A | 待真机验证（代码已实现） |
| 6    | Dialog                  | `<kt-dialog>`                          | 反馈 | 阶段 A | 待真机验证（代码已实现） |
| 7    | Layout（Row / Col）     | `<kt-row>` / `<kt-col>`                | 基础 | 阶段 B | 规划中                   |
| 8    | Space                   | `<kt-space>`                           | 基础 | 阶段 B | 规划中                   |
| 9    | Typography（Text）      | `<kt-text>`                            | 展示 | 阶段 B | 规划中                   |
| 10   | Divider                 | `<kt-divider>`                         | 展示 | 阶段 B | 规划中                   |
| 11   | Tag                     | `<kt-tag>`                             | 展示 | 阶段 B | 规划中                   |
| 12   | Badge                   | `<kt-badge>`                           | 展示 | 阶段 B | 规划中                   |
| 13   | Image                   | `<kt-image>`                           | 展示 | 阶段 B | 规划中                   |
| 14   | Empty                   | `<kt-empty>`                           | 展示 | 阶段 B | 规划中                   |
| 15   | Grid / GridItem         | `<kt-grid>` / `<kt-grid-item>`         | 导航 | 阶段 C | 规划中                   |
| 16   | Collapse / CollapseItem | `<kt-collapse>` / `<kt-collapse-item>` | 展示 | 阶段 C | 规划中                   |
| 17   | Sticky                  | `<kt-sticky>`                          | 导航 | 阶段 C | 规划中                   |
| 18   | NavBar                  | `<kt-nav-bar>`                         | 导航 | 阶段 C | 规划中                   |
| 19   | Tabs / Tab              | `<kt-tabs>` / `<kt-tab>`               | 导航 | 阶段 C | 规划中                   |
| 20   | Tabbar / TabbarItem     | `<kt-tabbar>` / `<kt-tabbar-item>`     | 导航 | 阶段 C | 规划中                   |

## P0 基座能力（不计入 20 个组件）

- 设计 token / 主题变量（`--kt-*`）、暗黑模式（`theme/tokens.json` → `vars.scss` / `tokens.ts`）
- ConfigProvider 全局配置（`<kt-config-provider>`，`theme` / `locale` / `theme-vars` / `z-index-base`）
- 图标集（`@kite-ui/icons` + 内置图标字体，由 `<kt-icon>` 消费）
- 国际化（内置 `zh-CN` / `en-US`，`ktTranslate` / `useKtLocale`）
- easycom 配置、构建与类型产物（`@kite-ui/uni`）

## API 约定

- 标签：`kt-` 前缀，kebab-case，easycom 自动引入。
- Props：kebab-case；双向绑定使用 `v-model` / `v-model:xxx`。
- 事件：通过 `emit` 暴露；插槽：具名 slot。
- 样式：`custom-class` / `custom-style`，扩展优先使用样式隔离 2.0 的 `externalClass`；不依赖浏览器 DOM 或 Web 专属能力。

## 相关

- [兼容性表格](/compatibility)
- [快速开始](/guide/getting-started)
- [主题定制](/guide/theming)
