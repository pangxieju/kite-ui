---
demoRoute: nav
demoGroup: sticky
---

# Sticky 吸顶

标签：`<kt-sticky>` · 分组：展示组件

吸顶容器，基于 position: sticky 提供顶部偏移、层级与背景色，并通过异步 IntersectionObserver 暴露吸顶状态与节流 scroll 事件。

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。[查看验收口径](/compatibility)

## 引入 {#import}

Kite UI 以 uni_modules 提供，组件通过 easycom 自动注册，无需手动 import。

### uni_modules（推荐） {#import-uni}

```text
your-uni-app-x-project/
  uni_modules/
    kite-ui/
      components/  # easycom auto-registers <kt-*>
      theme/       # tokens.json -> vars.scss / tokens.ts
      locale/      # 39 language packs
      index.ts
```

```vue
<style>
@import "./uni_modules/kite-ui/theme/vars.scss";
</style>
```

### easycom（pages.json） {#import-easycom}

```json
{ "easycom": { "autoscan": true } }
```

### npm（实验性） {#import-npm}

```bash
pnpm add @kite-ui/uni
```

### 使用 {#import-usage}

```vue
<kt-sticky :offset-top="0" background="var(--kt-background)" @scroll="onStickyScroll">
  <view>{{ isFixed ? '已吸顶' : '未吸顶' }} · scrollTop = {{ scrollTop }}</view>
</kt-sticky>
```

## 代码演示 {#demos}

### 吸顶 {#demo-sticky-basic}

基于 position: sticky，z-index 99，background 设置不透明底色。

<KtDemo title="吸顶" route="nav" group="sticky" block="sticky-basic">

```vue
<kt-sticky :offset-top="0" :z-index="99" background="var(--kt-background)">
  <view>我是吸顶栏</view>
</kt-sticky>
```

</KtDemo>

### 顶部偏移 {#demo-sticky-offset}

offset-top 设置吸顶距顶距离（px）。

<KtDemo title="顶部偏移" route="nav" group="sticky" block="sticky-offset">

```vue
<kt-sticky :offset-top="8" background="var(--kt-background)">
  <view>offset-top = 8</view>
</kt-sticky>
```

</KtDemo>

### 吸顶状态事件 {#demo-sticky-event}

监听节流 `scroll` 事件返回 `{ scrollTop, isFixed }`：`isFixed` 仅由异步 `uni.createIntersectionObserver`（1px 哨兵 + relativeToViewport）计算，`scrollTop` 通过约 200ms 节流的异步 selectorQuery 读取；API 不可用端保持 `isFixed=false` 且不触发事件（B 级）。

<KtDemo title="吸顶状态事件" route="nav" group="sticky" block="sticky-event">

```vue
<kt-sticky :offset-top="0" background="var(--kt-background)" @scroll="onStickyScroll">
  <view>{{ fixed ? '已吸顶' : '未吸顶' }} · scrollTop = {{ scrollTop }}</view>
</kt-sticky>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数         | 说明                                 | 类型     | 默认值 |
| ------------ | ------------------------------------ | -------- | ------ |
| `offset-top` | 吸顶时距离顶部偏移（px），默认 0     | `number` | `0`    |
| `z-index`    | 吸顶层级，默认 99                    | `number` | `99`   |
| `background` | 吸顶滚动时使用的不透明背景色（可选） | `string` | `''`   |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名   | 回调参数                                                     | 说明                                                    |
| -------- | ------------------------------------------------------------ | ------------------------------------------------------- |
| `scroll` | `(payload: { scrollTop: number; isFixed: boolean }) => void` | 节流滚动事件（约 200ms），载荷为 { scrollTop, isFixed } |

### Slots {#slots}

| 名称      | 作用域参数 | 说明     |
| --------- | ---------- | -------- |
| `default` | -          | 吸顶内容 |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型                    | 来源文件             |
| ----------------------- | -------------------- |
| `KtStickyProps`         | `kt-sticky/types.ts` |
| `KtStickyScrollPayload` | `kt-sticky/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                                    | 差异 / 说明                                                                                                                                                                                                                                                                                                                                                       |
| -------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收                  | 依赖 position: sticky，不支持端降级为普通流式；祖先链上任意 `overflow: hidden/auto/scroll` 会破坏 position: sticky（需滚动容器不裁剪）；isFixed 仅由异步 createIntersectionObserver（1px 哨兵 + relativeToViewport）计算，scrollTop 通过约 200ms 节流的异步 selectorQuery.scrollOffset 读取；API 不可用端保持 isFixed=false 且不触发 scroll（B 级，逐端真机验证） |
| iOS            | 代码已实现，待真机验收                  | 依赖 position: sticky，不支持端降级为普通流式；祖先链上任意 `overflow: hidden/auto/scroll` 会破坏 position: sticky（需滚动容器不裁剪）；isFixed 仅由异步 createIntersectionObserver（1px 哨兵 + relativeToViewport）计算，scrollTop 通过约 200ms 节流的异步 selectorQuery.scrollOffset 读取；API 不可用端保持 isFixed=false 且不触发 scroll（B 级，逐端真机验证） |
| HarmonyOS next | 代码已实现，待真机验收                  | 依赖 position: sticky，不支持端降级为普通流式；祖先链上任意 `overflow: hidden/auto/scroll` 会破坏 position: sticky（需滚动容器不裁剪）；isFixed 仅由异步 createIntersectionObserver（1px 哨兵 + relativeToViewport）计算，scrollTop 通过约 200ms 节流的异步 selectorQuery.scrollOffset 读取；API 不可用端保持 isFixed=false 且不触发 scroll（B 级，逐端真机验证） |
| Web / H5       | 已验收 A（87fcdb4 基线）；P2 新增待验收 | P2 新增（#22）isFixed / scroll 事件未随 87fcdb4 基线重新验收，按代码已实现待验收；页面/祖先 overflow:hidden 会破坏 position:sticky，需滚动容器不裁剪；其余差异同上                                                                                                                                                                                                |
| 微信小程序     | 代码已实现，待真机验收                  | 依赖 position: sticky，不支持端降级为普通流式；祖先链上任意 `overflow: hidden/auto/scroll` 会破坏 position: sticky（需滚动容器不裁剪）；isFixed 仅由异步 createIntersectionObserver（1px 哨兵 + relativeToViewport）计算，scrollTop 通过约 200ms 节流的异步 selectorQuery.scrollOffset 读取；API 不可用端保持 isFixed=false 且不触发 scroll（B 级，逐端真机验证） |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                                                                                                                                                                    |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #6  | Sticky 基于 `position: sticky`，不支持端降级普通流式；新增 `isFixed` 状态与节流 `scroll` 事件（仅异步 createIntersectionObserver 计算 isFixed，scrollTop 约 200ms 节流轮询 selectViewport.scrollOffset 读取，API 不可用端不触发，B 级） |

## 常见问题 {#faq}

### 吸顶容器不吸顶怎么办？ {#faq-1}

滚动容器裁剪或该端不支持 `position: sticky`。`position: sticky` 只有在其与滚动容器之间的所有祖先都没有 `overflow: hidden/auto/scroll`（未被裁剪）时才会生效；页面或任一祖先设了 `overflow: hidden/auto`（uni-app H5 的基础样式默认给 `uni-view` 设 `overflow: hidden`）都会让 sticky 失效。请让滚动路径上的容器保持 `overflow: visible`（或改用页面级滚动 + 不裁剪的容器）；不支持 sticky 的端会降级为普通流式，可改用 fixed NavBar。

### isFixed / scroll 事件有哪些跨端风险？ {#faq-2}

`isFixed` 仅由异步 `uni.createIntersectionObserver`（1px 哨兵 + `relativeToViewport`）计算；`scrollTop` 由约 200ms 节流的异步 `selectorQuery.scrollOffset` 读取，组件销毁时自动清理。不支持这些 API 的端保持 `isFixed=false` 且不触发 `scroll`（B 级）；请以视觉吸顶为准，不要强依赖事件做关键逻辑。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
