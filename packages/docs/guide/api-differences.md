# 与 Vant 4 的 API 差异

首期以 uni-app X（Android / iOS / HarmonyOS next / Web / 微信小程序，HBuilderX >= 5.33 蒸汽模式）的可实现性为前提，对 Vant 4 的部分 API 做了有意识的取舍。

**唯一清单（细节、原因与后续计划以它为准）**：[`packages/components/README.md` → 与 Vant 4 的 API 差异（首期）](https://github.com/pangxieju/kite-ui/blob/main/packages/components/README.md#与-vant-4-的-api-差异首期)。本页只做索引，不重复维护细节；组件页、兼容性表按条目编号引用。

## 差异一览 {#diff-table}

| #   | 差异项                                | 一句话摘要                                                                                                                                                                                 |
| --- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Collapse `v-model`                    | 数组固定为 `string[]`；accordion 额外提供单值 `v-model:active`（两者并存，不引入联合类型）                                                                                                 |
| 2   | Tabs / Tabbar `v-model` 名称          | 固定为 `string`                                                                                                                                                                            |
| 3   | Tabs 布局与指示条                     | `scroll-view` 横向滚动（取消单屏限制）、支持 `type="card"` 与指示条位移过渡；测量不可用端降级固定静态指示条（B 级）；无 swipeable                                                          |
| 4   | Tabbar 模式                           | 仅 `v-model` 受控，无 `route` 模式；`fixed` 与 `placeholder` 默认 true                                                                                                                     |
| 5   | NavBar 高度                           | 固定 46px，不做动态测高与滚动渐变                                                                                                                                                          |
| 6   | Sticky                                | `position: sticky`，不支持端降级普通流式；新增节流 `scroll` 事件 `{ scrollTop, isFixed }`（异步观察器 + 轮询，B 级）                                                                       |
| 7   | Grid 方形模式与边框                   | `square` 用 `padding-top: 100%`（`min-height: 88px` 兜底）；边框为外框 + item 边框拼接                                                                                                     |
| 8   | Space 间距实现                        | flex + CSS `gap`，App 蒸汽模式需 HBuilderX >= 5.33 基线                                                                                                                                    |
| 9   | Typography 省略                       | 支持单行 `ellipsis` 与 `rows=2/3` 多行省略（原生 `max-lines`，不支持端降级单行）；`type` 为单值枚举                                                                                        |
| 10  | Empty 默认插画                        | 自绘 120×120 插画，按主题切换 light/dark 资源（不用 CSS filter）；`image` / `#image` 替换                                                                                                  |
| 11  | Tabs 手势切换（swipeable / animated） | 首期不做，仅点击切换                                                                                                                                                                       |
| 12  | Popup 关闭图标位置                    | 支持 closeable / close-icon；关闭图标固定右上角，不提供 close-icon-position                                                                                                                |
| 13  | Loading 类型与实现                    | 新增 `dots` 类型与 `text` 属性；`circular` 复用 kt-icon 圆环样式（边框旋转，不用 SVG）                                                                                                     |
| 14  | Skeleton 子组件形态                   | Title/Avatar/Paragraph/Image 合并为单组件 props 与插槽；`row-width` 仅单值；动画仅 opacity                                                                                                 |
| 15  | Notify 宿主与扩展属性                 | 函数式 API 需页面挂载宿主；新增 `safe-area-inset-top` 与可选 `overlay`；无 `lock-scroll`/`teleport`/`z-index`                                                                              |
| 16  | ActionSheet 实现与属性                | 复用 kt-popup；无 `teleport`/`lock-scroll`/`close-on-popstate`/`before-close`/`z-index`；`close-icon` 默认 close                                                                           |
| 17  | SwipeCell 滑动单元格                  | 面板宽度优先 left-width/right-width，未传时异步 createSelectorQuery 测量；纵向滚动方向锁定避让                                                                                             |
| 18  | PullRefresh 下拉刷新                  | 滚动位置经 selectViewport/scrollOffset 异步读取；无法读取的端降级为始终允许从顶部下拉                                                                                                      |
| 19  | Form 校验返回值与触发                 | `validate(name?)` 返回 `Promise<{ valid, errors }>` 不 reject；`name` 仅单字符串；无 `colon`/`scrollToErrorPosition`/`submitOnEnter`；`required` 仅 boolean；`scrollToError` 顶部余量 12px |
| 20  | Field rules 与自定义校验              | `rules` 纯数据（`pattern` 字符串无 flags、`message` 仅字符串、`trigger` 单枚举）；自定义校验拆 `validator`/`asyncValidator`；disabled/readonly 取 OR，showErrorMessage 取 AND              |
| 21  | Field modelValue / autosize / 事件    | `modelValue` 固定 string；`autosize` 仅 boolean + min/max 高度；`focus`/`blur` 传字符串值；`clearIcon` 默认 close                                                                          |
| 22  | Input 组件形态                        | `kt-input` 为 `kt-field` 薄封装，无 label/rules/校验/错误；只转发 input 子集 props 与事件                                                                                                  |

> 对某条差异有异议或希望二期支持：欢迎在 [GitHub Issues](https://github.com/pangxieju/kite-ui/issues) 提出（首期差异的二期跟进项见 issue #17–#22）。

## 相关 {#related}

- [组件总览](/components/)
- [兼容性表格](/compatibility)
- [主题定制](/guide/theming)
