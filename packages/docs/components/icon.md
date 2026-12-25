---
demoRoute: icon
demoGroup: icon
---

# Icon 图标

标签：`<kt-icon>` · 分组：基础组件

基于内置图标字体（30 个首期图标），可任意着色，支持加载圆环与图片回退。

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
<kt-icon name="star-filled" :size="22" color="var(--kt-warning-color)" />
<kt-icon name="loading" :size="22" />
<kt-icon name="image" src="/static/fallback.png" />
```

## 代码演示 {#demos}

### 全部图标 {#demo-basic}

首期 30 个语义图标，默认 16px，颜色继承正文文本色。

<KtDemo title="全部图标" route="icon" group="icon" block="basic">

```vue
<kt-icon name="star-filled" :size="22" color="var(--kt-warning-color)" />
<kt-icon name="success" :size="22" color="var(--kt-success-color)" />
<kt-icon name="loading" :size="22" />
```

</KtDemo>

### 尺寸档位 {#demo-sizes}

12 / 16 / 22 / 28 / 32。

<KtDemo title="尺寸档位" route="icon" group="icon" block="sizes">

```vue
<kt-icon name="star-filled" :size="12" />
<kt-icon name="star-filled" :size="16" />
<kt-icon name="star-filled" :size="22" />
<kt-icon name="star-filled" :size="28" />
<kt-icon name="star-filled" :size="32" />
```

</KtDemo>

### 着色与角标 {#demo-color-badge}

color 任意 CSS 颜色；dot 显示 8px 红点。

<KtDemo title="着色与角标" route="icon" group="icon" block="color-badge">

```vue
<kt-icon name="fail" :size="22" color="var(--kt-danger-color)" />
<kt-icon name="cart" :size="22" dot color="var(--kt-text-color)" />
```

</KtDemo>

### 图片回退 {#demo-src}

未知图标名或字体不可用时，用 src 渲染图片。

<KtDemo title="图片回退" route="icon" group="icon" block="src">

```vue
<kt-icon name="custom" src="/static/demo-image.png" :size="28" />
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数    | 说明                                                            | 类型               | 默认值          |
| ------- | --------------------------------------------------------------- | ------------------ | --------------- |
| `name`  | 图标名称（30 个首期图标之一，如 arrow-right）                   | `KtIconName`       | `'arrow-right'` |
| `color` | 任意 CSS 颜色，默认继承当前文字颜色                             | `string`           | `''`            |
| `size`  | 数字（px）或 CSS 长度，默认 16；设计档位 12 / 16 / 22 / 28 / 32 | `string \| number` | `16`            |
| `dot`   | 右上角显示红点                                                  | `boolean`          | `false`         |
| `src`   | 图片回退：图标字体不可用或图标名未知时渲染该图片                | `string`           | `''`            |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

_无_

### Slots {#slots}

_无_

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型          | 来源文件           |
| ------------- | ------------------ |
| `KtIconName`  | `kt-icon/types.ts` |
| `KtIconProps` | `kt-icon/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                     |
| -------------- | ---------------------- | ------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | —                                                                               |
| iOS            | 代码已实现，待真机验收 | —                                                                               |
| HarmonyOS next | 代码已实现，待真机验收 | 图标字体加载待真机验证                                                          |
| Web / H5       | 已验收 A（87fcdb4）    | —                                                                               |
| 微信小程序     | 代码已实现，待真机验收 | 图标字体经 uni.loadFontFace(base64 ttf) 加载，需真机验证；失败时用 src 图片回退 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

本组件与 Vant 4 的差异均在首期通用差异清单内，详见 [与 Vant 4 的 API 差异](/guide/api-differences)。

## 常见问题 {#faq}

### 图标显示为空白方块怎么办？ {#faq-1}

该端图标字体可能未加载。请尽早调用 `loadKtIconFont()`（ConfigProvider 会调用），或传入 `src` 用图片回退。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
