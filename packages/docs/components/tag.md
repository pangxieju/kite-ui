---
demoRoute: display
demoGroup: tag
---

# Tag 标签

标签：`<kt-tag>` · 分组：展示组件

标签用于标记与分类，支持类型、朴素、圆角、大号与可关闭。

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
<kt-tag type="primary" text="primary" />
<kt-tag type="primary" plain round text="plain round" />
<kt-tag type="success" closeable text="closeable" @close="onClose" />
```

## 代码演示 {#demos}

### 类型与 plain {#demo-tag-types}

default / primary / success / warning / danger；实心与 plain 两态。

<KtDemo title="类型与 plain" route="display" group="tag" block="tag-types">

```vue
<kt-tag text="default" />
<kt-tag type="primary" text="primary" />
<kt-tag type="primary" plain text="plain primary" />
<kt-tag type="danger" plain text="plain danger" />
```

</KtDemo>

### 尺寸 {#demo-tag-sizes}

large：高 32、字号 14。

<KtDemo title="尺寸" route="display" group="tag" block="tag-sizes">

```vue
<kt-tag type="success" size="large" text="large" />
```

</KtDemo>

### 胶囊圆角 {#demo-tag-round}

round 使用 --kt-radius-max。

<KtDemo title="胶囊圆角" route="display" group="tag" block="tag-round">

```vue
<kt-tag type="primary" round text="round" />
```

</KtDemo>

### 可关闭 {#demo-tag-closeable}

closeable 显示 12px 关闭图标并触发 close 事件。

<KtDemo title="可关闭" route="display" group="tag" block="tag-closeable">

```vue
<kt-tag type="primary" closeable text="closeable" @close="onClose" />
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数        | 说明                                                                   | 类型        | 默认值      |
| ----------- | ---------------------------------------------------------------------- | ----------- | ----------- |
| `type`      | 颜色类型：default / primary / success / warning / danger，默认 default | `KtTagType` | `'default'` |
| `size`      | 尺寸：default 高 20px / large 高 32px，默认 default                    | `KtTagSize` | `'default'` |
| `plain`     | 镂空样式：透明底 + 1px 类型色边框与文字                                | `boolean`   | `false`     |
| `round`     | 胶囊圆角                                                               | `boolean`   | `false`     |
| `closeable` | 显示 12px 关闭图标，点击触发 close 事件                                | `boolean`   | `false`     |
| `clickable` | 可按压（透明度反馈）并派发 click 事件，默认 false                      | `boolean`   | `false`     |
| `text`      | 标签文字（默认插槽的替代写法）                                         | `string`    | `''`        |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名  | 回调参数          | 说明                         |
| ------- | ----------------- | ---------------------------- |
| `click` | `(event) => void` | clickable 为 true 时点击标签 |
| `close` | `(event) => void` | 点击关闭图标（closeable）    |

### Slots {#slots}

| 名称      | 作用域参数 | 说明                         |
| --------- | ---------- | ---------------------------- |
| `default` | -          | 标签文本（优先于 text 属性） |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型         | 来源文件          |
| ------------ | ----------------- |
| `KtTagType`  | `kt-tag/types.ts` |
| `KtTagSize`  | `kt-tag/types.ts` |
| `KtTagProps` | `kt-tag/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明 |
| -------------- | ---------------------- | ----------- |
| Android        | 代码已实现，待真机验收 | —           |
| iOS            | 代码已实现，待真机验收 | —           |
| HarmonyOS next | 代码已实现，待真机验收 | —           |
| Web / H5       | 已验收 A（87fcdb4）    | —           |
| 微信小程序     | 代码已实现，待真机验收 | —           |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

本组件与 Vant 4 的差异均在首期通用差异清单内，详见 [与 Vant 4 的 API 差异](/guide/api-differences)。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
