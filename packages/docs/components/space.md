---
demoRoute: layout
demoGroup: space
---

# Space 间距

标签：`<kt-space>` · 分组：基础组件

控制子元素间距的 flex 容器，支持行/列方向、三档尺寸与对齐。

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
<kt-space size="large">
  <kt-button size="small">一</kt-button>
  <kt-button size="small">二</kt-button>
</kt-space>
```

## 代码演示 {#demos}

### 尺寸档位 {#demo-sizes}

small 4 / default 8 / large 12。

<KtDemo title="尺寸档位" route="layout" group="space" block="sizes">

```vue
<kt-space size="small"><view>A</view><view>B</view></kt-space>
<kt-space><view>A</view><view>B</view></kt-space>
<kt-space size="large"><view>A</view><view>B</view></kt-space>
```

</KtDemo>

### 方向与对齐 {#demo-direction}

direction=column 纵向排列，align 控制交叉轴对齐，wrap 允许换行。

<KtDemo title="方向与对齐" route="layout" group="space" block="direction">

```vue
<kt-space direction="column" align="start">
  <kt-tag type="primary">纵向 A</kt-tag>
  <kt-tag type="success">纵向 B</kt-tag>
</kt-space>
<kt-space :size="8" wrap align="center">...</kt-space>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数        | 说明                                                          | 类型               | 默认值      |
| ----------- | ------------------------------------------------------------- | ------------------ | ----------- |
| `direction` | 排列方向：row / column，默认 row                              | `KtSpaceDirection` | `'row'`     |
| `size`      | 子元素间距：small 4 / default 8 / large 12，或数字 px，默认 8 | `KtSpaceSize`      | `'default'` |
| `align`     | 交叉轴对齐：start / center / end / baseline，默认 center      | `KtSpaceAlign`     | `'center'`  |
| `wrap`      | 是否自动换行（row 方向），默认 false                          | `boolean`          | `false`     |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

_无_

### Slots {#slots}

| 名称      | 作用域参数 | 说明             |
| --------- | ---------- | ---------------- |
| `default` | -          | 间距容器的子元素 |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型               | 来源文件            |
| ------------------ | ------------------- |
| `KtSpaceDirection` | `kt-space/types.ts` |
| `KtSpaceSize`      | `kt-space/types.ts` |
| `KtSpaceAlign`     | `kt-space/types.ts` |
| `KtSpaceProps`     | `kt-space/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                             | 差异 / 说明                                                                                                                                                                                                                         |
| -------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收           | 基于 CSS gap：Web 全版本可用；App 蒸汽模式需 HBuilderX &gt;= 5.33 基线，低版本间距为 0（用 Row/Col gutter 或 margin 替代）                                                                                                          |
| iOS            | 代码已实现，待真机验收           | 基于 CSS gap：Web 全版本可用；App 蒸汽模式需 HBuilderX &gt;= 5.33 基线，低版本间距为 0（用 Row/Col gutter 或 margin 替代）                                                                                                          |
| HarmonyOS next | 代码已实现，待真机验收           | 基于 CSS gap：Web 全版本可用；App 蒸汽模式需 HBuilderX &gt;= 5.33 基线，低版本间距为 0（用 Row/Col gutter 或 margin 替代）                                                                                                          |
| Web / H5       | 已验收 B（87fcdb4；P2 已知差异） | P2 已知差异：容器 computed=flex（源码 CSS 为 inline-flex，父 flex 块化，H5 视觉等价，历史遗留，待跟进）；基于 CSS gap：Web 全版本可用；App 蒸汽模式需 HBuilderX &gt;= 5.33 基线，低版本间距为 0（用 Row/Col gutter 或 margin 替代） |
| 微信小程序     | 代码已实现，待真机验收           | 基于 CSS gap：Web 全版本可用；App 蒸汽模式需 HBuilderX &gt;= 5.33 基线，低版本间距为 0（用 Row/Col gutter 或 margin 替代）                                                                                                          |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                               |
| --- | ------------------------------------------------------------------ |
| #8  | Space 间距用 flex + CSS `gap`，App 蒸汽模式需 HBuilderX &gt;= 5.33 |

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
