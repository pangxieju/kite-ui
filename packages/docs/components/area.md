---
demoRoute: business
demoGroup: area
---

# Area 省市区选择

标签：`<kt-area>` · 分组：业务组件

省市区三级联动选择：底部弹层三列滚动，内置常用地区数据，可用 area-list 换成完整地区树。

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
<kt-area v-model:show="show" v-model="area" @confirm="onConfirm" />
```

## 代码演示 {#demos}

### 省市区选择 {#demo-area}

底部弹层三列选择，v-model 返回 { province, city, district }。

<KtDemo title="省市区选择" route="business" group="area" block="area">

```vue
<kt-area v-model:show="areaShow" v-model="area" @confirm="onAreaConfirm" />
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数                     | 说明                                   | 类型             | 默认值                                             |
| ------------------------ | -------------------------------------- | ---------------- | -------------------------------------------------- |
| `show`                   | 是否显示弹层，支持 v-model:show        | `boolean`        | `false`                                            |
| `model-value`            | 选中的省市区值，支持 v-model           | `KtAreaValue`    | `() => ({ province: '', city: '', district: '' })` |
| `area-list`              | 省市区地区树，默认使用内置常用地区数据 | `KtAreaOption[]` | `() => KT_AREA_DATA`                               |
| `title`                  | 弹层标题；为空时使用语言包「选择地区」 | `string`         | `''`                                               |
| `confirm-button-text`    | 确认按钮文案；为空时使用语言包「确认」 | `string`         | `''`                                               |
| `cancel-button-text`     | 取消按钮文案；为空时使用语言包「取消」 | `string`         | `''`                                               |
| `overlay`                | 是否渲染遮罩                           | `boolean`        | `true`                                             |
| `close-on-click-overlay` | 点击遮罩是否关闭                       | `boolean`        | `true`                                             |
| `round`                  | 面板是否为圆角                         | `boolean`        | `true`                                             |
| `safe-area-inset-bottom` | 面板底部是否预留安全区                 | `boolean`        | `true`                                             |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名              | 回调参数                       | 说明                                          |
| ------------------- | ------------------------------ | --------------------------------------------- |
| `update:modelValue` | `(value: KtAreaValue) => void` | 确认后更新选中的省市区                        |
| `update:show`       | `(value: boolean) => void`     | v-model:show 更新                             |
| `confirm`           | `(value: KtAreaValue) => void` | 点击确认，返回 { province, city, district }   |
| `cancel`            | `() => void`                   | 点击取消或遮罩关闭                            |
| `open / opened`     | `() => void`                   | 打开开始 / 结束                               |
| `close / closed`    | `() => void`                   | 关闭开始 / 结束                               |
| `clickOverlay`      | `() => void`                   | 点击遮罩（close-on-click-overlay 为 true 时） |

### Slots {#slots}

_无_

### 方法 {#methods}

| 方法名    | 类型 | 说明                         |
| --------- | ---- | ---------------------------- |
| `open()`  | -    | 请求打开（emit update:show） |
| `close()` | -    | 请求关闭（emit update:show） |

### 类型定义 {#types}

| 类型           | 来源文件           |
| -------------- | ------------------ |
| `KtAreaValue`  | `kt-area/types.ts` |
| `KtAreaOption` | `kt-area/types.ts` |
| `KtAreaProps`  | `kt-area/types.ts` |
| `KtAreaExpose` | `kt-area/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。Web/H5 已按构建 `87fcdb4` 验收（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）：16 项用例 15 A + 1 P2、无 FAIL（0 P0/0 P1）；Android / iOS / 鸿蒙 next / 微信小程序仍为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                   |
| -------------- | ---------------------- | --------------------------------------------- |
| Android        | 代码已实现，待真机验收 | —                                             |
| iOS            | 代码已实现，待真机验收 | —                                             |
| HarmonyOS next | 代码已实现，待真机验收 | —                                             |
| Web / H5       | 已验收 A（87fcdb4）    | —                                             |
| 微信小程序     | 代码已实现，待真机验收 | 三列 scroll-view 嵌套滚动与惯性滚动需真机确认 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## API 差异说明 {#api-diff}

首期的有意识 API 取舍统一维护在仓库 `packages/components/README.md`「API 差异（首期）」一节，组件页只引用条目号。

本组件无组件级差异，首期通用差异清单见 [API 差异说明](/guide/api-differences)。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
