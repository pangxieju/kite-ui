---
demoRoute: display
demoGroup: badge
---

# Badge 徽标

标签：`<kt-badge>` · 分组：展示组件

徽标用于展示数字、红点或包裹子元素显示右上角角标。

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
<kt-badge content="3" />
<kt-badge content="120" :max="99" />
<kt-badge dot><view class="box"><kt-icon name="cart" :size="22" /></view></kt-badge>
```

## 代码演示 {#demos}

### 数字与上限 {#demo-badge-basic}

max 默认 99，超出显示 99+；content=0 且 showZero=false 时隐藏。

<KtDemo title="数字与上限" route="display" group="badge" block="badge-basic">

```vue
<kt-badge content="3" />
<kt-badge content="120" :max="99" />
<kt-badge content="0" :show-zero="false" />
```

</KtDemo>

### 圆点 {#demo-badge-dot}

dot 显示 8×8 红点。

<KtDemo title="圆点" route="display" group="badge" block="badge-dot">

```vue
<kt-badge dot />
```

</KtDemo>

### 颜色 {#demo-badge-color}

color 覆盖背景色（默认 --kt-danger-color）。

<KtDemo title="颜色" route="display" group="badge" block="badge-color">

```vue
<kt-badge content="new" color="var(--kt-primary-color)" />
```

</KtDemo>

### 独立展示 {#demo-badge-standalone}

无子元素时直接展示徽标。

<KtDemo title="独立展示" route="display" group="badge" block="badge-standalone">

```vue
<kt-badge content="独立徽标" />
<kt-badge content="99+" />
```

</KtDemo>

### 包裹角标 {#demo-badge-wrapper}

包裹子元素时角标绝对定位到右上角（absolute + translate(50%,-50%)）。

<KtDemo title="包裹角标" route="display" group="badge" block="badge-wrapper">

```vue
<kt-badge content="5"><view class="box"><kt-icon name="cart" :size="22" /></view></kt-badge>
<kt-badge dot><view class="box"><kt-icon name="user" :size="22" /></view></kt-badge>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数        | 说明                                                      | 类型      | 默认值  |
| ----------- | --------------------------------------------------------- | --------- | ------- |
| `content`   | 徽标内容（文字/数字）；为空时隐藏徽标（dot 为 true 除外） | `string`  | `''`    |
| `max`       | 数字上限，超出显示为 max+，默认 99                        | `number`  | `99`    |
| `dot`       | 显示 8px 红点而非内容                                     | `boolean` | `false` |
| `color`     | 自定义背景色（CSS 颜色），默认 --kt-danger-color          | `string`  | `''`    |
| `show-zero` | content 为 0 时是否显示，默认 true                        | `boolean` | `true`  |
| `visible`   | 显隐开关，默认 true                                       | `boolean` | `true`  |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

_无_

### Slots {#slots}

| 名称      | 作用域参数 | 说明                                     |
| --------- | ---------- | ---------------------------------------- |
| `default` | -          | 被包裹的子元素（传入后角标定位到右上角） |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型           | 来源文件            |
| -------------- | ------------------- |
| `KtBadgeProps` | `kt-badge/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                           |
| -------------- | ---------------------- | --------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 角标使用 position: absolute + translate(50%, -50%) 定位，逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | 角标使用 position: absolute + translate(50%, -50%) 定位，逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 角标使用 position: absolute + translate(50%, -50%) 定位，逐端真机验证 |
| Web / H5       | 已验收 A（87fcdb4）    | 角标使用 position: absolute + translate(50%, -50%) 定位，逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 角标使用 position: absolute + translate(50%, -50%) 定位，逐端真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

本组件与 Vant 4 的差异均在首期通用差异清单内，详见 [与 Vant 4 的 API 差异](/guide/api-differences)。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
