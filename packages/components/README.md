# Kite UI components (uni-app x)

`packages/components/uni_modules/kite-ui/` is the single source of truth for the library. The npm package `@kite-ui/uni` is a generated mirror (owned by the root build scripts).

## Current scope

P0 foundation:

- Design tokens: `theme/tokens.json` (single source) → `theme/vars.scss` (global CSS variables) + `theme/tokens.ts` (inline style helper used by ConfigProvider).
- Theme + dark mode: `<kt-config-provider>` is the only entry (`theme="light | dark | auto"`, `theme-vars`, `locale`, `z-index-base`).
- Icon font: `theme/icon-font.ts` (base64 ttf + `loadKtIconFont()`), glyph map in `components/kt-icon/glyphs.ts`.
- i18n: `locale/` (`zh-CN`, `en-US`, `ktTranslate`, `useKtLocale`).
- easycom: components live at `uni_modules/kite-ui/components/kt-<name>/kt-<name>.uvue`, so `<kt-button>` etc. resolve automatically with `"easycom": { "autoscan": true }`.

Stage A components:

| Tag | Folder | Functional API |
| --- | --- | --- |
| `<kt-button>` | `components/kt-button` | — |
| `<kt-cell>` / `<kt-cell-group>` | `components/kt-cell`, `components/kt-cell-group` | — |
| `<kt-icon>` | `components/kt-icon` | — |
| `<kt-popup>` | `components/kt-popup` | — |
| `<kt-toast>` | `components/kt-toast` | `showToast` / `showLoadingToast` / `showSuccessToast` / `showFailToast` / `closeToast` |
| `<kt-dialog>` | `components/kt-dialog` | `showDialog` / `showConfirmDialog` / `closeDialog` |
| `<kt-config-provider>` | `components/kt-config-provider` | `ktGlobalConfig` |

Stage B components:

| Tag | Folder | Notes |
| --- | --- | --- |
| `<kt-row>` / `<kt-col>` | `components/kt-row`, `components/kt-col` | 24-column flex grid, `gutter` via provide/inject + negative row margins, percentage widths |
| `<kt-space>` | `components/kt-space` | flex container using CSS `gap` (Web all versions; App vapor needs HBuilderX 5.33+, otherwise gap = 0 — B-level difference) |
| `<kt-text>` | `components/kt-text` | semantic colors/weights, size tokens, single-line / multi-line ellipsis (`rows`) |
| `<kt-divider>` | `components/kt-divider` | horizontal/vertical, content left/center/right, dashed |
| `<kt-tag>` | `components/kt-tag` | types, plain, round, large, closeable, optional click |
| `<kt-badge>` | `components/kt-badge` | standalone or wrapping (`#default` slot), max/99+, dot, custom color |
| `<kt-image>` | `components/kt-image` | fit modes, radius/round, loading + error placeholders, lazyLoad |
| `<kt-empty>` | `components/kt-empty` | built-in 160px light/dark illustration (switches with ConfigProvider theme), description (i18n), `image` prop / `#image` slot override, bottom slot |

Stage C components:

| Tag | Folder | Notes |
| --- | --- | --- |
| `<kt-grid>` / `<kt-grid-item>` | `components/kt-grid`, `components/kt-grid-item` | `column-num`, `gutter`, `border`, `clickable`, `square` (percentage padding, verify on device), item `icon`/`text`/`dot`/`badge` |
| `<kt-collapse>` / `<kt-collapse-item>` | `components/kt-collapse`, `components/kt-collapse-item` | `v-model` is `string[]`; `accordion`; arrow rotate; content is `v-if` show/hide (no height animation) |
| `<kt-sticky>` | `components/kt-sticky` | `position: sticky` + `offset-top`/`z-index`/`background`; verify per platform, degrade to normal flow |
| `<kt-navbar>` | `components/kt-navbar` | slots left/title/right, `fixed` + placeholder, `safe-area-inset-top`, border, z-index 100 |
| `<kt-tabs>` / `<kt-tab>` | `components/kt-tabs`, `components/kt-tab` | tabs register metadata; `lazyRender`; `sticky`; custom `color`; equal-width labels (no sliding indicator), dot/disabled |
| `<kt-tabbar>` / `<kt-tabbar-item>` | `components/kt-tabbar`, `components/kt-tabbar-item` | fixed bottom + placeholder, `safe-area-inset-bottom`, `beforeChange`, `dot`/`badge`; no route mode in v1 |

Phase 2 widgets:

| Tag | Folder | Functional API | Notes |
| --- | --- | --- | --- |
| `<kt-loading>` | `components/kt-loading` | — | `circular` / `spinner` / `dots`, `size`/`color`/`text`, `vertical`; reuses the kt-icon ring style for `circular` |
| `<kt-skeleton>` | `components/kt-skeleton` | — | merges Skeleton/Title/Avatar/Paragraph/Image into props and slots; opacity-only animation |
| `<kt-notify>` | `components/kt-notify` | `showNotify` / `closeNotify` / `setNotifyDefaultOptions` / `resetNotifyDefaultOptions` | top/bottom bar; functional API needs a page-mounted host like Toast |
| `<kt-action-sheet>` | `components/kt-action-sheet` | — | bottom sheet built on `<kt-popup>`; options, description, cancel, overlay and bottom safe area |

Form components (issues #7 / #8):

| Tag | Folder | Notes |
| --- | --- | --- |
| `<kt-form>` | `components/kt-form` | provide context + field registration; `validate(name?)` / `resetValidation(name?)` / `submit()` / `getValues()` / `scrollToField(name)`; `submit` / `failed` events; inherited disabled/readonly/showError/validateTrigger |
| `<kt-field>` | `components/kt-field` | native input/textarea with label / required / clear / word limit / error; pure-data `rules` plus separate `validator` / `asyncValidator` props; ref `validate` / `resetValidation`; `#extra` row-end slot |
| `<kt-input>` | `components/kt-input` | thin `kt-field` wrapper: forwards input subset props + `update:modelValue` / `focus` / `blur` / `clear` / left-right icon clicks; no label / rules / validation / error |

Business components:

| Tag | Folder | Notes |
| --- | --- | --- |
| `<kt-area>` | `components/kt-area` | province/city/district three-column picker in a bottom popup; bundled common region data, `area-list` prop replaces it; `v-model` is `{ province, city, district }` |
| `<kt-contact-card>` | `components/kt-contact-card` | contact card (name/tel/info, editable) and `type="add"` placeholder card |
| `<kt-coupon>` | `components/kt-coupon` | coupon card: value/unit/condition/description/reason, `usable` / `selected` / `show-select` |
| `<kt-address-edit>` | `components/kt-address-edit` | address form built on `kt-field` + `kt-cell` + `kt-area`; `save` / `remove` events and exposed methods |
| `<kt-address-list>` | `components/kt-address-list` | address list with `select` / `edit` / `del` / `add` events |

## Usage

1. Copy `packages/components/uni_modules/kite-ui` into your project's `uni_modules/` (or install `@kite-ui/uni` once the npm mirror is verified on your HBuilderX version).
2. Import the theme variables once in `App.uvue`:

```vue
<style>
@import './uni_modules/kite-ui/theme/vars.scss';
</style>
```

3. Wrap page content in `<kt-config-provider>`:

```vue
<template>
  <kt-config-provider theme="auto" locale="zh-CN">
    <view class="page">...</view>
    <kt-toast></kt-toast>
    <kt-dialog></kt-dialog>
  </kt-config-provider>
</template>
```

4. Style with tokens only (`var(--kt-*)`), never hard-coded colors/radius/font sizes.

### Functional Toast / Dialog / Notify

uni-app x has no app-wide view layer, so there is no implicit global mount point. Mount one `<kt-toast></kt-toast>`, `<kt-dialog></kt-dialog>` and/or `<kt-notify></kt-notify>` on every page that calls `showToast()` / `showDialog()` / `showConfirmDialog()` / `showNotify()`. The hosts read shared reactive state in `composables/toast.ts`, `composables/dialog.ts` and `composables/notify.ts`; component mode (`v-model:show`) and functional mode can share the same tag (`props.show` wins when bound).

### Icons

`loadKtIconFont()` is called by ConfigProvider on mount; calling it once in `App.uvue` `onLaunch` as well is recommended (the demo does). Icon colors accept any CSS color; pass `src` to fall back to an image.

## Web / H5 vs native build notes

- Scripts use the uni-app x TS SFC style (`<script setup lang="ts">`, `defineOptions`, `withDefaults(defineProps<T>())`), matching HBuilderX >= 5.33 蒸汽模式 defaults (see `packages/demo`).
- App CSS is a ucss subset: only class selectors, no pseudo-elements, no descendant combinators in component styles; `var()` with fallback is used (`var(--kt-safe-area-bottom, 0px)`).
- Safe-area tokens: `--kt-safe-area-top` / `--kt-safe-area-bottom` default to `var(--uni-safe-area-inset-*, env(safe-area-inset-*, 0px))`. A page shell can override them with a fixed px value when `env()` is unavailable.

## Toolchain baseline

HBuilderX >= 5.33 in uni-app x 蒸汽模式 (required for CSS `gap` used by `kt-space` on App). Older 5.26 installs only support Web; see the design spec section 6.

## Static checks

Run before every commit (no HBuilderX required; borrows `@vue/compiler-sfc` + `esbuild` from the local HBuilderX install, override with `HBUILDERX_HOME`):

```bash
node packages/components/scripts/check.mjs
```

It parses every `.uvue` (SFC + template compile), type-strips every script/`.ts` with esbuild, validates JSON files and checks that `theme/vars.scss` / `theme/tokens.ts` cover every token in `theme/tokens.json`.

## 兼容性验收

回填口径、全局能力实测单（C1–C19）、逐组件必测项与结果回贴模板见 [COMPATIBILITY.md](./COMPATIBILITY.md)；五端矩阵与验收记录见 `packages/docs/compatibility.md`、`docs/compatibility/acceptance.md`。真机未验收前状态统一为「待真机验证（代码已实现）」。

## API 差异（首期）

首期以 uni-app x（Android / iOS / HarmonyOS next / Web / 微信小程序，HBuilderX >= 5.33 蒸汽模式）的可实现性为前提，对部分通用移动端组件 API 做了有意识的取舍。文档站与兼容性表统一引用本节；后续变更一律走 GitHub issues。

| # | 行为项 | 通用做法 | Kite 首期 | 原因 | 后续计划 |
| --- | --- | --- | --- | --- | --- |
| 1 | Collapse / CollapseItem 的 `v-model` | `string \| number \| (string \| number)[]`，accordion 时为单值 | 数组 `v-model` 固定 `string[]`（accordion 也只保留一项，仍传数组）；accordion 模式额外提供 `active` / `update:active`（`v-model:active`）绑定单个 string，非空 `active` 优先，空字符串表示全部收起，不引入联合类型 | 避免 uni-app x props 联合类型（string/array）编译与运行时风险；同时满足 accordion 单值绑定诉求 | 保持；单值与数组并存，互不依赖 DOM 测量 |
| 2 | Tabs / Tabbar 的 `v-model` 名称 | `string \| number` | 固定 `string` | 同 1，props 类型单一；首期组件 name 一律字符串 | 保持；如需 number 用 `String(n)` |
| 3 | Tabs 布局与指示条 | 可横向滚动、`swipe-threshold` 滚动到可视区、指示条位移过渡、`type="card"`、`swipeable` 手势切换 | 标题栏为 `scroll-view` 横向滚动（取消单屏标签数限制），选中项经 `scroll-into-view` 自动滚入；支持 `line`（异步测量 + transform 位移指示条，0.3s 过渡）与 `card`（分段卡片）两种风格；指示条测量不可用端降级为 active 项内固定静态指示条；无 `swipe-threshold` 居中与 swipeable 手势 | 仍不依赖同步 DOM 测量；`scroll-into-view`/`scroll-view` 与位移过渡跨端表现需逐端真机验收，测量不可用端降级（B 级） | 保持；手势切换留待后续评估 |
| 4 | Tabbar 模式 | 支持 `route` 路由模式与 `v-model` 受控模式，`fixed`/`placeholder` 默认 true | 仅 `v-model` 受控切换；无 `route` 模式；`fixed` 与 `placeholder` 默认 true | `route` 依赖各端路由与页面栈差异，首期先保证受控模式五端一致；fixed+placeholder 避免动态测高 | 二期 issue：`route` 模式（H5/小程序/App 分别验证后提供） |
| 5 | NavBar 高度 | 高度 46px，支持标题超长滚动渐变等细节 | 高度固定 46px；不做动态测量与滚动透明渐变；`fixed` 时 placeholder 高 46px + `--kt-safe-area-top` | 避免运行时测高与滚动联动带来的跨端不一致 | 保持；高度可用 `custom-style` 覆盖 |
| 6 | Sticky | 基于 `position: sticky`，带容器边界、吸顶状态事件 | 基于 `position: sticky` + `offset-top`/`z-index`/`background`；不支持该属性的端降级为普通流式；新增节流 `scroll` 事件 `{ scrollTop, isFixed }`：`isFixed` 仅由异步 `uni.createIntersectionObserver`（1px 哨兵 + `relativeToViewport`）计算，`scrollTop` 由约 200ms 节流的异步 `selectorQuery.scrollOffset` 读取，API 不可用端保持 `isFixed=false` 且不触发事件（B 级） | uni-app x 各端对 `position: sticky` 与观察器 API 支持不一致；不使用同步 DOM 测量 | 真机逐端验收观察器与 scroll 载荷行为；无 `scroll-container` 自定义参照 |
| 7 | Grid 方形模式与边框 | `.van-grid--square` 用 `padding-top` 百分比，边框用伪元素，`gutter` 用负边距 | `square` 用 `padding-top: 100%` 并以 `min-height: 88px` 兜底；边框为容器外框 + item 右边框/底边框拼接；`gutter` 为 item 左右 padding | uni-app x App 端不支持伪元素；负边距各端表现待验证，改用 item padding 更稳 | 真机验证百分比 padding 与边框拼接；若个别端不解析百分比 padding，square 改用固定高度步进（issue） |
| 8 | Space 间距实现 | flex + `margin`/`gap` | flex + CSS `gap`；App 蒸汽模式需 HBuilderX >= 5.33（Web 全版本可用）；低于 5.33 或 VDOM 间距为 0 | uni-app x 不支持 render 函数/JSX，无法给默认插槽子项逐个包一层；`gap` 官方兼容表 Web 全版本、App 蒸汽 5.33+ | 工具链基线统一 >= 5.33；低版本用 Row/Col `gutter` 或自加 margin。保持 |
| 9 | Typography 省略 | `line-clamp` 多行省略，type 支持数组（primary + strong 组合） | 支持单行 `ellipsis` 与 `ellipsis + rows>1` 多行省略（原生 text `max-lines`，固定行高 + overflow hidden，不用 `-webkit-line-clamp`）；不支持端降级为单行省略（B 级）；`type` 为单值枚举 | uni-app X 原生 `max-lines` 在 Web/App 可用，微信小程序/HarmonyOS 支持待验证；type 数组在 uvue 模板绑定风险高 | `rows` 保持单值 number，非法值归一为 1；type 保持单值，可叠加 custom-style |
| 10 | Empty 默认插画 | 内置空态插画 | 内置自绘默认插画 160×160（`static/empty/empty-light/dark@3x.png`），按 ConfigProvider 解析后的亮/暗主题切换，不用 CSS filter；`image` 属性 / `#image` 插槽完全替换 | 产品/设计要求自有默认插画，不沿用第三方空态图；暗色需换图而非滤镜（filter 跨端不可靠） | 保持；新增插画走 issue |
| 11 | Tabs 手势切换（swipeable） | 支持左右滑动手势切换标签与内容 | 首期不做，仅点击切换；`animated` 过渡未实现 | 手势冲突与跨端事件差异大，首期保证点击切换稳定 | 二期 issue：swipeable + animated（配合 scroll-view 标题栏一起评估） |
| 12 | Popup 关闭图标位置 | 支持 `closeable` / `close-icon` / `close-icon-position` | 支持 `closeable` / `close-icon`（默认 `close`）；关闭图标固定右上角，不提供 `close-icon-position` | 首个 UI 验收版本按设计固定右上角，减少跨端绝对定位差异 | 二期如需自定义关闭图标位置再评估 |
| 13 | Loading 类型与实现 | `type` 仅 `circular` / `spinner`，`circular` 用 SVG 圆环，文案仅默认插槽 | 新增 `dots` 类型与 `text` 属性；`circular` 复用 kt-icon 圆环样式（边框旋转，不用 SVG） | issue #1 要求 dots 与 text；uni-app X 各端 SVG 动画一致性风险高，边框圆环五端更稳 | 保持；如需 SVG 圆环可后续按端评估 |
| 14 | Skeleton 子组件形态 | Title / Avatar / Paragraph / Image 为独立子组件，`row-width` 支持数组 | 合并为单个 `kt-skeleton` 的 props（title / avatar / image / paragraph / row-width 等）与具名插槽；`row-width` 仅单值；动画仅 opacity | uni-app X 无全局子组件注册机制，单组件接入成本低且避免数组/标量联合 props 风险；issue #2 要求 opacity 动效 | 保持；需要逐行不同宽度可用 `#row` 插槽 |
| 15 | Notify 宿主与扩展属性 | 函数式全局挂载实例，`lock-scroll` / `teleport` / `z-index` 等属性 | 函数式 API 需当前页面挂载 `<kt-notify></kt-notify>` 宿主；新增 `safe-area-inset-top` 与可选 `overlay` / `close-on-click-overlay`；不提供 `lock-scroll` / `teleport` / `z-index` | uni-app X 无全局视图层，与 Toast/Dialog 统一采用页面宿主；issue #3 要求安全区适配 | 保持；安全区需真机实测后按端微调 |
| 16 | ActionSheet 实现与属性 | 独立 Popup/Overlay，支持 `teleport` / `lock-scroll` / `close-on-popstate` / `before-close` / `z-index` | 复用 `<kt-popup>` 实现底部面板；不提供 `teleport` / `lock-scroll` / `close-on-popstate` / `before-close` / `z-index`；`close-icon` 默认 `close`（Kite 图标集） | issue #4 要求复用 Popup/Overlay；uni-app X 无 teleport/全局滚动锁能力，页面内宿主更稳 | 保持；需要的属性通过 ConfigProvider / custom-style 兜底 |
| 17 | SwipeCell 滑动单元格 | `left-width` / `right-width`、`before-close`、`name`、`open(position)` / `close()` 方法 | 面板宽度优先 `left-width` / `right-width`，未传时异步 `createSelectorQuery` 测量；纵向滚动由方向锁定避让 | 不依赖同步 DOM 测量，保证跨端 | 保持 |
| 18 | PullRefresh 下拉刷新 | `loading` / `success` 事件、`success-text`、`success-duration` | 滚动位置经 `selectViewport` / `scrollOffset` 异步读取；无法读取的端降级为始终允许从顶部下拉 | 不依赖同步 DOM 测量 | 保持 |
| 19 | Form 校验返回值与触发 | `validate(name?)` 返回 Promise，校验失败 reject errors 数组；支持 `name` 为 `string[]`、`colon`、`scrollToErrorPosition`、`submitOnEnter`、`required='auto'` | `validate(name?)` 返回 `Promise<{ valid, errors }>` 且不 reject；`name` 仅支持单字符串；无 `colon` / `scrollToErrorPosition` / `submitOnEnter`；`required` 仅 boolean（星号由 `rules.required` 推导）；`scrollToError` 固定顶部余量 12px | 避免 Promise reject 与 `string \| string[]` 联合类型在 uvue 的编译/运行时风险；固定余量避免 `ScrollLogicalPosition` 联合 | 保持；多字段批量校验用循环或全量 `validate()` |
| 20 | Field rules 与自定义校验 | `rules` 可含函数 validator、RegExp、`string \| string[]`、`boolean \| string`；有 `formatter` / `format-trigger` | `rules` 为纯数据（`pattern` 字符串无 flags、`message` 仅字符串、`trigger` 单枚举或 `'all'`）；自定义校验拆为独立 `validator`（同步 string→string）与 `asyncValidator`（Promise<string>）props，返回 `''` 通过 / 非空错误；disabled/readonly 与 Form 取 OR，showErrorMessage 取 AND | 规避 props 内函数/RegExp/联合类型风险；自定义校验独立 props 更易逐端验证 | `asyncValidator` 需五端真机确认（Promise prop 参考 kt-dialog `beforeClose` 先例）；不支持端仅同步校验（B 级） |
| 21 | Field modelValue / autosize / 事件 / clear 图标 | `modelValue` 为 `string \| number`；`autosize` 支持对象；`focus`/`blur` 传原生 Event；`clear-icon` 默认 `clear`（圆形×） | `modelValue` 固定 string；`autosize` 仅 boolean + `autosizeMinHeight` / `autosizeMaxHeight`；`focus`/`blur` 传当前 string 值；`clearIcon` 默认 `close`（Kite 图标集暂无圆形× 图标，首期用 close 可覆盖）；不实现 `keypress` / `startValidate` / `endValidate` / `clickInput` | 单值 string 更稳；autosize 对象形态避免联合；事件 payload 避免原生 Event 联合；图标集暂无圆形× | 保持；P1 补 `clear` 图标（圆形× 实心 18px）后切换默认并更新文档 |
| 22 | Input 组件形态 | 独立 Input 组件（无 label / 校验） | `kt-input` 为 `kt-field` 薄封装：只转发 input 子集 props 与 `update:modelValue` / `focus` / `blur` / `clear` / 左右图标点击；无 label / rules / 校验 / 错误；不暴露 name / label / rules / error / validator | 避免第二套输入实现与行为分叉；#8 依赖 #7 设计 | 保持；表单内直接用 `kt-field` |

## Verification status (honest)

Static checks done in this pass:

- `@vue/compiler-sfc` parse + template compile and esbuild TS transform over all files in `packages/` (`packages/components/scripts/check.mjs`) — 0 errors.
- JSON validation (`tokens.json`, `icons.json`, `manifest.json`, `pages.json`, `theme.json`).

Not done yet (requires HBuilderX GUI/CLI with project open and real devices):

- H5 build, Android / iOS / HarmonyOS next builds, WeChat mini-program build.
- Device checks: `var(--kt-*)`, inline style variable sets, `page` / `.kt-theme-*` class switching, system theme listeners (`onAppThemeChange` / `onHostThemeChange`), `loadFontFace` base64 ttf, `position: fixed` layering against native navbar/tabbar, `transform` sheet animations, `env()` safe-area, `prefers-color-scheme` in App, `@touch*` press feedback.

The HBuilderX CLI in this environment reported "未检测到已打开的HBuilderX", so builds are deferred to a machine/session where HBuilderX can open `packages/demo` (see `packages/demo/README.md`). Stage B/C components are additionally marked "代码已实现，待真机验收" in their demo pages.

## Directory map

```
packages/components/uni_modules/kite-ui/
  package.json                  uni_modules plugin metadata
  index.ts                      public exports (types + runtime helpers)
  theme/
    tokens.json                 token source (light / dark)
    tokens.ts                   generated: KT_TOKENS_LIGHT / KT_TOKENS_DARK / ktThemeStyle()
    vars.scss                   generated: page + .kt-theme-light / .kt-theme-dark + media fallback
    icon-font.ts                generated: base64 ttf + loadKtIconFont()
  locale/
    index.ts                    ktTranslate / useKtLocale
    lang/zh-CN.ts, lang/en-US.ts
  composables/
    config.ts                   global reactive config (theme / locale / zIndexBase)
    toast.ts                    reactive toast state + showToast(...) / closeToast()
    dialog.ts                   reactive dialog state + showDialog(...) / showConfirmDialog()
    notify.ts                   reactive notify state + showNotify(...) / closeNotify()
  components/
    kt-config-provider/
    kt-button/
    kt-cell/
    kt-cell-group/
    kt-form/
    kt-field/
    kt-input/
    kt-icon/                    + glyphs.ts (generated)
    kt-popup/
    kt-toast/
    kt-dialog/
    kt-loading/
    kt-skeleton/
    kt-notify/
    kt-action-sheet/
  static/fonts/kt-icon.ttf
```

## Known limitations (v1)

- `<kt-config-provider>` updates a module-level global config, so one provider per app is the expected setup.
- Popup/Dialog do not implement scroll locking or focus trapping (not reliable across uni-app x platforms); document per-platform behavior.
- Toast/Dialog/Notify close timers rely on `setTimeout`; verify when the page is backgrounded.
- `z-index` values are literals matching the token table (`--kt-z-index-*` documents intent); CSS `var()` in `z-index` is not used because support is uncertain.
