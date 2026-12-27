---
demoRoute: display
demoGroup: divider
---

# Divider 分割线

标签：`<kt-divider>` · 分组：展示组件

分割线，支持带内容、内容位置、虚线与竖线。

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
<kt-divider content="居中文字" />
<kt-divider content="左侧文字" content-position="left" dashed />
<kt-divider vertical />
```

## 代码演示 {#demos}

### 基础用法 {#demo-divider-basic}

水平分割线，左右外边距 16。

<KtDemo title="基础用法" route="display" group="divider" block="divider-basic">

```vue
<kt-divider />
```

</KtDemo>

### 内容位置 {#demo-divider-content}

content 或默认插槽提供文字，content-position 控制左 / 中 / 右。

<KtDemo title="内容位置" route="display" group="divider" block="divider-content">

```vue
<kt-divider content="居中文字" />
<kt-divider content="左侧文字" content-position="left" />
<kt-divider content="右侧文字" content-position="right" />
```

</KtDemo>

### 虚线 {#demo-divider-dashed}

dashed 使用 border-style: dashed（逐端验证）。

<KtDemo title="虚线" route="display" group="divider" block="divider-dashed">

```vue
<kt-divider dashed content="虚线分割线" />
```

</KtDemo>

### 竖线 {#demo-divider-vertical}

vertical：1px 宽、1em 高、左右 8px 间距。

<KtDemo title="竖线" route="display" group="divider" block="divider-vertical">

```vue
<kt-divider vertical />
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数               | 说明                                                    | 类型                       | 默认值     |
| ------------------ | ------------------------------------------------------- | -------------------------- | ---------- |
| `vertical`         | 竖向分割线（1px 宽、1em 高、左右 8px 间距），默认 false | `boolean`                  | `false`    |
| `dashed`           | 虚线分割线；若某端不渲染虚线边框则回退为实线            | `boolean`                  | `false`    |
| `content-position` | 带文字时的内容位置：left / center / right，默认 center  | `KtDividerContentPosition` | `'center'` |
| `content`          | 分割线文字内容（默认插槽的替代写法）                    | `string`                   | `''`       |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

_无_

### Slots {#slots}

| 名称      | 作用域参数 | 说明                                  |
| --------- | ---------- | ------------------------------------- |
| `default` | -          | 分割线文字内容（优先于 content 属性） |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型                       | 来源文件              |
| -------------------------- | --------------------- |
| `KtDividerContentPosition` | `kt-divider/types.ts` |
| `KtDividerProps`           | `kt-divider/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                       |
| -------------- | ---------------------- | ----------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | dashed 使用 border-style: dashed、竖线使用 1px 宽度，逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | dashed 使用 border-style: dashed、竖线使用 1px 宽度，逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | dashed 使用 border-style: dashed、竖线使用 1px 宽度，逐端真机验证 |
| Web / H5       | 已验收 A（87fcdb4）    | dashed 使用 border-style: dashed、竖线使用 1px 宽度，逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | dashed 使用 border-style: dashed、竖线使用 1px 宽度，逐端真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

本组件与 Vant 4 的差异均在首期通用差异清单内，详见 [与 Vant 4 的 API 差异](/guide/api-differences)。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
