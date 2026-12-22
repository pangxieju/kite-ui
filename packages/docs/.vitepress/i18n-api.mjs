// Chinese descriptions for component Props (generated pages use these instead of the English JSDoc in types.ts).
// Key format: "<componentId>.<propName>". Missing entries fall back to the JSDoc text.
export const PROP_ZH = {
  "button.type": "按钮类型：default / primary / success / warning / danger / text，默认 default",
  "button.size": "尺寸档位：mini 24px / small 32px / default 44px / large 56px，默认 default",
  "button.plain": "朴素按钮：透明底 + 当前类型色边框与文字",
  "button.round": "胶囊圆角（--kt-radius-max）",
  "button.square": "直角（无圆角）",
  "button.block": "通栏宽度 100%",
  "button.icon-only": "仅图标方形按钮（不渲染文字与默认插槽）",
  "button.icon": "前置图标名称（内置图标集）",
  "button.text": "按钮文案；提供默认插槽时以插槽为准",
  "button.loading": "加载中：显示加载指示并忽略点击",
  "button.loading-text": "加载中显示的文案（默认沿用 text）",
  "button.disabled": "禁用态：不透明度 0.5，不派发 click",

  "cell.title": "左侧标题文字",
  "cell.label": "标题下方的描述文字",
  "cell.value": "右侧内容文字；提供默认插槽时以插槽为准",
  "cell.icon": "左侧图标名称（内置图标集）",
  "cell.is-link": "显示右侧箭头（clickable 时自动显示）",
  "cell.clickable": "可点击：带按压反馈、右侧箭头并派发 click",
  "cell.border": "底部分割线，默认 true",
  "cell.center": "内容垂直居中，默认 false（顶部对齐，标题可换行）",
  "cell.size": "尺寸档位：normal（最小高 44）/ large（更大内边距），默认 normal",
  "cell.disabled": "禁用交互：不透明度 0.5，不派发 click",
  "cell.inset": "inset 卡片样式：左右 16px 边距、圆角 8、裁剪内容",

  "cell-group.title": "分组标题",
  "cell-group.inset": "inset 卡片样式：左右 16px 边距、圆角 8、裁剪内容",
  "cell-group.border": "组内最后一项的分割线控制，默认 true",

  "icon.name": "图标名称（30 个首期图标之一，如 arrow-right）",
  "icon.color": "任意 CSS 颜色，默认 var(--kt-text-color-3)",
  "icon.size": "数字（px）或 CSS 长度，默认 16；设计档位 12 / 16 / 22 / 28 / 32",
  "icon.dot": "右上角显示红点",
  "icon.src": "图片回退：图标字体不可用或图标名未知时渲染该图片",

  "popup.show": "是否显示，支持 v-model:show",
  "popup.position": "弹层位置：center / bottom / top / left / right，默认 center",
  "popup.round": "面板圆角，默认 false",
  "popup.overlay": "是否渲染遮罩，默认 true",
  "popup.close-on-click-overlay": "点击遮罩是否关闭，默认 true",
  "popup.duration": "动效时长（秒），0 为立即显隐，默认 0.3",
  "popup.overlay-style": "遮罩自定义样式（如背景色），默认使用 --kt-overlay-color",

  "row-col.gutter": "列间距（px），默认 0",
  "row-col.justify":
    "列的水平分布：start / center / end / space-around / space-between，默认 start",
  "row-col.align": "列的垂直对齐：top / center / bottom，默认 top",
  "row-col.wrap": "列是否换行，默认 true",
  "row-col.span": "占 24 栅格中的列数（0..24），0 为自适应宽度，默认 0",
  "row-col.offset": "左侧偏移列数（0..24），默认 0",

  "space.direction": "排列方向：row / column，默认 row",
  "space.size": "子元素间距：small 4 / default 8 / large 12，或数字 px，默认 8",
  "space.align": "交叉轴对齐：start / center / end / baseline，默认 center",
  "space.wrap": "是否自动换行（row 方向），默认 false",

  "text.type":
    "语义色/字重：default / primary / success / warning / danger / secondary / plain / disabled / strong / italic，默认 default",
  "text.size": "字号档位（xs~display）或数字 px，默认 md（14px）",
  "text.ellipsis": "单行省略（首期不支持多行 line-clamp）",
  "text.text": "文本内容（默认插槽的替代写法）",

  "divider.vertical": "竖向分割线（1px 宽、1em 高、左右 8px 间距），默认 false",
  "divider.dashed": "虚线分割线；若某端不渲染虚线边框则回退为实线",
  "divider.content-position": "带文字时的内容位置：left / center / right，默认 center",
  "divider.content": "分割线文字内容（默认插槽的替代写法）",

  "tag.type": "颜色类型：default / primary / success / warning / danger，默认 default",
  "tag.size": "尺寸：default 高 20px / large 高 32px，默认 default",
  "tag.plain": "镂空样式：透明底 + 1px 类型色边框与文字",
  "tag.round": "胶囊圆角",
  "tag.closeable": "显示 12px 关闭图标，点击触发 close 事件",
  "tag.clickable": "可按压（透明度反馈）并派发 click 事件，默认 false",
  "tag.text": "标签文字（默认插槽的替代写法）",

  "badge.content": "徽标内容（文字/数字）；为空时隐藏徽标（dot 为 true 除外）",
  "badge.max": "数字上限，超出显示为 max+，默认 99",
  "badge.dot": "显示 8px 红点而非内容",
  "badge.color": "自定义背景色（CSS 颜色），默认 --kt-danger-color",
  "badge.show-zero": "content 为 0 时是否显示，默认 true",
  "badge.visible": "显隐开关，默认 true",

  "image.src": "图片地址",
  "image.width": "宽度：数字（px）或 CSS 长度，默认 100%",
  "image.height": "高度：数字（px）或 CSS 长度，默认 160px",
  "image.fit":
    "裁剪模式：fill / contain / cover / none / scale-down，默认 fill（none→center、scale-down→aspectFit 近似映射）",
  "image.radius": "圆角：数字（px）或 CSS 长度，或 max 表示胶囊，默认 0",
  "image.round": "圆形图片（50% 圆角）",
  "image.lazy-load": "懒加载（仅在支持平台的 page / scroll-view 内生效）",
  "image.show-loading": "加载中显示占位指示，默认 true",
  "image.show-error": "加载失败显示错误占位，默认 true",
  "image.alt": "无障碍文本（支持的平台用作 alt）",

  "empty.description": "插画下方描述文字；为空时使用国际化默认文案（暂无数据 / No data）",
  "empty.image": "自定义插画地址，完全替换内置亮/暗插画",
  "empty.image-size": "插画尺寸：数字（px）或 CSS 长度，默认 120",

  "collapse.model-value": "展开项名称数组（v-model）；始终为数组，accordion 模式下只保留一项",
  "collapse.accordion": "手风琴模式：同时只展开一项，默认 false",
  "collapse.border": "绘制分隔线（容器顶边 + 每项底边），默认 true",
  "collapse-item.name": "该项唯一名称（必填）",
  "collapse-item.title": "标题文字",
  "collapse-item.label": "标题下方描述文字",
  "collapse-item.value": "右侧内容文字",
  "collapse-item.icon": "左侧图标名称",
  "collapse-item.is-link": "显示展开箭头，默认 true",
  "collapse-item.disabled": "禁用切换：不透明度 0.5，不触发事件",

  "dialog.show": "是否显示，支持 v-model:show",
  "dialog.title": "标题文字；为空时不显示标题区",
  "dialog.message": "正文内容；为空时渲染默认插槽",
  "dialog.message-align": "正文对齐：left / center / right，默认 center",
  "dialog.show-cancel-button": "显示取消按钮，默认 false（showConfirmDialog 下默认 true）",
  "dialog.show-confirm-button": "显示确认按钮，默认 true",
  "dialog.confirm-button-text": "确认按钮文案，默认取语言包 confirm",
  "dialog.cancel-button-text": "取消按钮文案，默认取语言包 cancel",
  "dialog.confirm-button-color": "确认按钮文字颜色，默认 --kt-primary-color",
  "dialog.cancel-button-color": "取消按钮文字颜色，默认 --kt-text-color-2",
  "dialog.close-on-click-overlay": "点击遮罩是否可关闭，默认 false",
  "dialog.before-close":
    "关闭前拦截：返回 false（或 resolve false）保持打开，支持返回 Promise 进入确认加载态",

  "grid.column-num": "列数，默认 4",
  "grid.gutter": "间距（px，作为宫格项左右 padding），默认 0",
  "grid.border": "绘制 1px 宫格线（外框 + 内线），默认 true",
  "grid.clickable": "默认让全部宫格项可点击，默认 false",
  "grid.square": "方形宫格（高度等于宽度，依赖百分比 padding，需真机验证），默认 false",
  "grid-item.icon": "图标名称（内置图标集）",
  "grid-item.text": "图标下方文字",
  "grid-item.dot": "图标右上角红点",
  "grid-item.badge": "图标右上角角标内容",

  "sticky.offset-top": "吸顶时距离顶部偏移（px），默认 0",
  "sticky.z-index": "吸顶层级，默认 99",
  "sticky.background": "吸顶滚动时使用的不透明背景色（可选）",

  "navbar.title": "居中标题文字",
  "navbar.left-text": "左侧返回箭头旁的文字",
  "navbar.left-arrow": "显示左侧箭头，默认 true",
  "navbar.left-icon": "左侧图标名称（默认 arrow-left）",
  "navbar.right-text": "右侧文字",
  "navbar.right-icon": "右侧图标名称",
  "navbar.fixed": "固定到页面顶部，默认 false",
  "navbar.placeholder": "fixed 时渲染等高清占位，默认 true",
  "navbar.border": "底部 1px 边框，默认 true",
  "navbar.safe-area-inset-top": "顶部安全区内边距（padding-top），默认 false",
  "navbar.background": "背景色，默认 --kt-background",
  "navbar.z-index": "fixed 时层级，默认 100",

  "tabs.model-value": "当前标签 name，支持 v-model（名称为字符串）",
  "tabs.border": "标题栏底部边框，默认 true",
  "tabs.sticky": "标题栏滚动吸顶，默认 false",
  "tabs.offset-top": "吸顶偏移（px，仅 sticky 时生效），默认 0",
  "tabs.lazy-render": "内容首次激活后才渲染，默认 true",
  "tabs.color": "选中主色，默认 --kt-primary-color",
  "tabs.background": "标题栏背景色，默认 --kt-background",
  "tab.name": "标签唯一名称（必填，需与 v-model 值一致）",
  "tab.title": "标题栏文字",
  "tab.disabled": "禁用点击该标签",
  "tab.dot": "标题右侧显示红点",

  "tabbar.model-value": "当前项 name，支持 v-model（名称为字符串）",
  "tabbar.border": "顶部 1px 边框，默认 true",
  "tabbar.fixed": "固定到底部，默认 true",
  "tabbar.placeholder": "fixed 时渲染等高清占位，默认 true",
  "tabbar.safe-area-inset-bottom": "底部安全区内边距（padding-bottom），默认 true",
  "tabbar.z-index": "fixed 时层级，默认 200",
  "tabbar.active-color": "选中图标/文字颜色，默认 --kt-primary-color",
  "tabbar.inactive-color": "未选中图标/文字颜色，默认 --kt-text-color",
  "tabbar.before-change": "切换前拦截：返回 false（或 resolve false）取消切换",
  "tabbar-item.name": "项唯一名称（必填）",
  "tabbar-item.icon": "图标名称（内置图标集）",
  "tabbar-item.text": "文字标签",
  "tabbar-item.dot": "图标上红点",
  "tabbar-item.badge": "图标上角标内容",
  "loading.type": "加载样式：circular（默认）/ spinner / dots",
  "loading.size": "加载图标宽高（数字为 px），默认 30",
  "loading.color": "加载图标颜色，默认 --kt-loading-spinner-color",
  "loading.text": "加载文案；提供默认插槽时以插槽为准",
  "loading.text-color": "文案颜色，默认 --kt-loading-text-color；设置 color 时沿用 color",
  "loading.text-size": "文案字号（数字为 px），默认 14",
  "loading.vertical": "图标与文案纵向排列，默认 false",
};

// --- v2 additions: template strings, FAQ and Vant-diff rows (zh) ---

export const TEMPLATE_ZH = {
  tagsLabel: "标签",
  groupLabel: "分组",
  statusCallout: (status) => `五端：${status}。[查看验收口径](/compatibility)`,
  importTitle: "引入 {#import}",
  importIntro: "Kite UI 以 uni_modules 提供，组件通过 easycom 自动注册，无需手动 import。",
  importUni: "uni_modules（推荐）",
  importEasycom: "easycom（pages.json）",
  importNpm: "npm（实验性）",
  importFunctional: "函数式 API",
  importFunctionalNote: "函数式 API（Toast / Dialog）需要在当前页面挂载对应宿主组件。",
  demosTitle: "代码演示 {#demos}",
  demosNote: "每个示例都在 playground 中渲染真实组件；代码块即预览源码。",
  nonH5Note:
    "非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。",
  apiTitle: "API {#api}",
  propsTitle: "Props {#props}",
  eventsTitle: "Events {#events}",
  slotsTitle: "Slots {#slots}",
  methodsTitle: "方法 {#methods}",
  typesTitle: "类型定义 {#types}",
  themingTitle: "主题定制 {#theming}",
  themingIntro: "组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。",
  themingLink: "完整变量表见 [主题定制](/guide/theming)。",
  compatTitle: "五端兼容性 {#compatibility}",
  compatIntro:
    "状态唯一来源为 `packages/components/COMPATIBILITY.md`；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。",
  compatLink: "级别定义与验收口径见 [兼容性表格](/compatibility)。",
  diffTitle: "与 Vant 4 的 API 差异 {#vant-diff}",
  diffIntro:
    "首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。",
  faqTitle: "常见问题 {#faq}",
  relatedTitle: "相关 {#related}",
  param: "参数",
  description: "说明",
  type: "类型",
  default: "默认值",
  event: "事件名",
  callback: "回调参数",
  slotName: "名称",
  scope: "作用域参数",
  method: "方法名",
  methodDesc: "说明",
  platform: "端",
  status: "状态",
  notes: "差异 / 说明",
  none: "_无_",
  customClassNote:
    "所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。",
  noCssVars:
    "本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。",
  relatedLinks: [
    "[兼容性表格](/compatibility)",
    "[主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)",
    "缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)",
  ],
};

export const FAQ_ZH = {
  button: [
    [
      "如何自定义按钮颜色？",
      '首期没有 `color` 属性，可用 `custom-style="background-color: ..."`，或在容器上覆盖 `--kt-primary-color`。',
    ],
  ],
  icon: [
    [
      "图标显示为空白方块怎么办？",
      "该端图标字体可能未加载。请尽早调用 `loadKtIconFont()`（ConfigProvider 会调用），或传入 `src` 用图片回退。",
    ],
  ],
  text: [
    [
      "`kt-text` 支持多行 line-clamp 吗？",
      "不支持。首期仅单行 `ellipsis`，多行文本按原样换行（Vant TextEllipsis 在 Kite 中没有直接对应组件）。",
    ],
  ],
  image: [
    [
      "为什么 playground 中本地图片不显示？",
      "H5 playground 只能访问自身 static 目录下的资源，请使用网络图片或把图片放进 demo 工程的 `static/` 目录。",
    ],
  ],
  empty: [
    [
      "为什么空状态不使用 Vant 的图片？",
      "Kite UI 自带 120×120 亮/暗插画以保持品牌一致；传入 `image` 或使用 `#image` 插槽可完全替换。",
    ],
  ],
  toast: [
    [
      "调用 `showToast` 没有反应？",
      "请确保当前页面挂载了唯一的 `<kt-toast></kt-toast>`。uni-app X 没有全局视图层，不存在隐式全局挂载点。",
    ],
  ],
  dialog: [
    [
      "如何异步关闭弹窗？",
      "给 `showConfirmDialog` 传 `beforeClose` 并返回 Promise：确认按钮进入加载态，resolve false 保持打开。",
    ],
  ],
  sticky: [
    [
      "吸顶容器不吸顶怎么办？",
      "滚动容器裁剪或该端不支持 `position: sticky`。Kite UI 会降级为普通流式，可改用 fixed NavBar。",
    ],
  ],
  tabs: [
    [
      "标签很多时可以横向滚动吗？",
      "首期等宽均分、不支持横向滚动；请控制标签数量，或改用 Grid 宫格入口。",
    ],
  ],
  "config-provider": [
    [
      "ConfigProvider 应该放在哪里？",
      "放在应用或页面根节点，并且只放一个，包裹全部 Kite UI 组件，以保证主题、语言与层级同步。",
    ],
  ],
  loading: [
    [
      "circular 为什么没有使用 SVG 圆环？",
      "为了五端一致，circular 复用 kt-icon 的 spinner 边框圆环样式（宽高 100%、边框色 currentColor、透明顶边），不依赖 SVG；大小与描边随 size 自适应。",
    ],
    [
      "dots 是 Vant 4 的类型吗？",
      "不是。dots 是按 issue #1 要求新增的 Kite 扩展类型；Vant 4.10.2 仅提供 circular / spinner。",
    ],
  ],
};

export const VANT_DIFF_ZH = {
  1: "Collapse `v-model` 固定为 `string[]`（accordion 也只保留一项，仍传数组）",
  2: "Tabs / Tabbar `v-model` 名称固定为 `string`",
  3: "Tabs 布局与指示条：等宽均分、无横向滚动、无指示条位移动画（0.2s 透明度淡入），仅 line 风格",
  4: "Tabbar 仅 `v-model` 受控，无 `route` 模式；`fixed` 与 `placeholder` 默认 true",
  5: "NavBar 高度固定 46px，不做动态测高与滚动渐变",
  6: "Sticky 基于 `position: sticky`，不支持端降级普通流式（B 级）",
  7: "Grid `square` 用 `padding-top: 100%`（`min-height: 88px` 兜底）；边框为外框 + item 边框拼接",
  8: "Space 间距用 flex + CSS `gap`，App 蒸汽模式需 HBuilderX >= 5.33",
  9: "Typography 省略仅单行 `ellipsis`；多行按原样换行；`type` 为单值枚举",
  10: "Empty 默认自绘 120×120 插画，按主题切换 light/dark 资源（不用 CSS filter）",
  11: "Tabs 手势切换（swipeable / animated）首期不做，仅点击切换",
  12: "Loading 新增 `dots` 类型与 `text` 属性；`circular` 复用 kt-icon 圆环样式（边框旋转，不用 SVG）",
};

export const VANT_DIFF_EN = {
  1: "Collapse `v-model` is a `string[]` (accordion keeps only one entry but still uses an array)",
  2: "Tabs / Tabbar `v-model` names are always `string`",
  3: "Tabs layout: equal widths, no horizontal scroll and no sliding indicator (0.2s opacity fade), line style only",
  4: "Tabbar is controlled by `v-model` only; no `route` mode; `fixed` and `placeholder` default to true",
  5: "NavBar has a fixed 46px height, no dynamic measurement or scroll gradient",
  6: "Sticky uses `position: sticky`; unsupported platforms degrade to normal flow (B level)",
  7: "Grid `square` uses `padding-top: 100%` (`min-height: 88px` fallback); borders are the frame plus item borders",
  8: "Space uses flex + CSS `gap`; App steam mode requires HBuilderX >= 5.33",
  9: "Typography supports single-line `ellipsis` only; multiple lines wrap as-is; `type` is a single value",
  10: "Empty ships a 120×120 illustration that switches light/dark assets with the theme (no CSS filter)",
  11: "No swipeable / animated gesture switching for Tabs in phase 1",
  12: "Loading adds a `dots` type and a `text` prop; `circular` reuses the kt-icon ring style (border rotation, no SVG)",
};

export const VANT_DIFF_BY_COMPONENT = {
  collapse: [1],
  tabs: [2, 3, 11],
  tabbar: [2, 4],
  navbar: [5],
  sticky: [6],
  grid: [7],
  space: [8],
  text: [9],
  empty: [10],
  loading: [12],
};
