---
demoRoute: media
demoGroup: empty
---

# Empty 空状态

标签：`<kt-empty>` · 分组：展示组件

空状态占位，内置 160×160 亮/暗双套插画，可按主题切换，支持替换图片与底部操作插槽。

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
<kt-empty />
<kt-empty description="没有搜索结果" :image-size="160">
  <kt-button type="primary" size="small">刷新重试</kt-button>
</kt-empty>
<kt-empty image="/static/custom-empty.png" />
```

## 代码演示 {#demos}

### 默认插画 {#demo-empty-basic}

默认 160×160 自绘插画，按 ConfigProvider 解析后的主题切换 light/dark 资源。

<KtDemo title="默认插画" route="media" group="empty" block="empty-basic">

```vue
<kt-empty />
```

</KtDemo>

### 自定义图片 {#demo-empty-custom-image}

image 属性或 #image 插槽完全替换默认插画。

<KtDemo title="自定义图片" route="media" group="empty" block="empty-custom-image">

```vue
<kt-empty image="/static/demo-image.png" description="使用 image 属性替换" />
```

</KtDemo>

### 底部操作 {#demo-empty-action}

description 覆盖描述（默认走 i18n）；底部默认插槽放操作按钮。

<KtDemo title="底部操作" route="media" group="empty" block="empty-action">

```vue
<kt-empty description="没有搜索结果">
  <kt-button type="primary" size="small">刷新重试</kt-button>
</kt-empty>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数          | 说明                                                             | 类型               | 默认值 |
| ------------- | ---------------------------------------------------------------- | ------------------ | ------ |
| `description` | 插画下方描述文字；为空时使用国际化默认文案（暂无数据 / No data） | `string`           | `''`   |
| `image`       | 自定义插画地址，完全替换内置亮/暗插画                            | `string`           | `''`   |
| `image-size`  | 插画尺寸：数字（px）或 CSS 长度，默认 160                        | `string \| number` | `160`  |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

_无_

### Slots {#slots}

| 名称      | 作用域参数 | 说明                                      |
| --------- | ---------- | ----------------------------------------- |
| `image`   | -          | 自定义插画（优先于 image 属性与默认插画） |
| `default` | -          | 底部操作区（如按钮）                      |

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型           | 来源文件            |
| -------------- | ------------------- |
| `KtEmptyProps` | `kt-empty/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                                                                 |
| -------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 默认插画按 ConfigProvider 解析后的亮/暗主题切换 static/empty/empty-{light,dark}@3x.png，uni_modules static 路径逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | 默认插画按 ConfigProvider 解析后的亮/暗主题切换 static/empty/empty-{light,dark}@3x.png，uni_modules static 路径逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 默认插画按 ConfigProvider 解析后的亮/暗主题切换 static/empty/empty-{light,dark}@3x.png，uni_modules static 路径逐端真机验证 |
| Web / H5       | 已验收 A（87fcdb4）    | 默认插画按 ConfigProvider 解析后的亮/暗主题切换 static/empty/empty-{light,dark}@3x.png，uni_modules static 路径逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 默认插画按 ConfigProvider 解析后的亮/暗主题切换 static/empty/empty-{light,dark}@3x.png，uni_modules static 路径逐端真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                       |
| --- | -------------------------------------------------------------------------- |
| #10 | Empty 默认自绘 160×160 插画，按主题切换 light/dark 资源（不用 CSS filter） |

## 常见问题 {#faq}

### 为什么空状态不使用 Vant 的图片？ {#faq-1}

Kite UI 自带 160×160 亮/暗插画以保持品牌一致；传入 `image` 或使用 `#image` 插槽可完全替换。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
