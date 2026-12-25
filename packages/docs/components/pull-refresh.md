---
demoRoute: pull-refresh
demoGroup: pull-refresh
---

# PullRefresh 下拉刷新

标签：`<kt-pull-refresh>` · 分组：反馈组件

下拉刷新容器，v-model 控制加载态，支持拉下/松开/加载/成功文案、下拉位移与松手回弹、refresh 与 success 事件。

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
<kt-pull-refresh v-model="loading" @refresh="onRefresh" @success="onSuccess">
  <view>下拉刷新 (页面滚动)</view>
</kt-pull-refresh>
```

## 代码演示 {#demos}

### 基础用法 {#demo-basic}

v-model 控制加载态，松手触发 refresh，完成后回弹显示 success。

<KtDemo title="基础用法" route="pull-refresh" group="pull-refresh" block="basic">

```vue
<kt-pull-refresh v-model="loading" @refresh="onRefresh" @success="onSuccess">
  <view class="content">下拉刷新 (页面滚动)</view>
</kt-pull-refresh>
```

</KtDemo>

### scroll-view 内使用 {#demo-scroll-view}

滚动容器为 scroll-view 时传入 scroll-target 选择器。

<KtDemo title="scroll-view 内使用" route="pull-refresh" group="pull-refresh" block="scroll-view">

```vue
<scroll-view class="scroll" scroll-y style="height: 220px">
  <kt-pull-refresh v-model="loading" scroll-target=".scroll" @refresh="onRefresh">
    <view style="padding: 16px">列表项</view>
  </kt-pull-refresh>
</scroll-view>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数                 | 说明                                                   | 类型      | 默认值              |
| -------------------- | ------------------------------------------------------ | --------- | ------------------- |
| `model-value`        | 加载态，支持 v-model；父级置为 false 结束刷新          | `boolean` | `false`             |
| `pulling-text`       | 下拉但未达阈值时展示的文案                             | `string`  | `'下拉即可刷新...'` |
| `loosing-text`       | 越过阈值、可松手刷新时展示的文案                       | `string`  | `'释放即可刷新...'` |
| `loading-text`       | 刷新中展示的文案                                       | `string`  | `'加载中...'`       |
| `success-text`       | 刷新完成后短暂展示的文案                               | `string`  | `'刷新成功'`        |
| `head-height`        | 头部高度与停留位移（px），默认 50                      | `number`  | `50`                |
| `threshold`          | 触发刷新所需的下拉距离（px），默认 50                  | `number`  | `50`                |
| `animation-duration` | 回弹动画时长（ms），默认 300                           | `number`  | `300`               |
| `success-duration`   | success 文案展示时长（ms），默认 500                   | `number`  | `500`               |
| `scroll-target`      | scroll-view 内使用时滚动容器的选择器；不传则读页面滚动 | `string`  | `''`                |
| `disabled`           | 禁用下拉，默认 false                                   | `boolean` | `false`             |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名              | 回调参数                   | 说明                   |
| ------------------- | -------------------------- | ---------------------- |
| `update:modelValue` | `(value: boolean) => void` | v-model 加载态更新     |
| `refresh`           | `() => void`               | 松手越过阈值，开始刷新 |
| `success`           | `() => void`               | 刷新成功动画结束       |

### Slots {#slots}

| 名称      | 作用域参数 | 说明             |
| --------- | ---------- | ---------------- |
| `default` | -          | 可下拉刷新的内容 |
| `head`    | -          | 自定义头部内容   |

### 方法 {#methods}

| 方法名      | 类型 | 说明                   |
| ----------- | ---- | ---------------------- |
| `refresh()` | -    | 以编程方式触发一次刷新 |

### 类型定义 {#types}

| 类型                  | 来源文件                   |
| --------------------- | -------------------------- |
| `KtPullRefreshStatus` | `kt-pull-refresh/types.ts` |
| `KtPullRefreshProps`  | `kt-pull-refresh/types.ts` |
| `KtPullRefreshExpose` | `kt-pull-refresh/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

| 名称                                | 默认值                   | 说明         |
| ----------------------------------- | ------------------------ | ------------ |
| `--kt-pull-refresh-head-font-size`  | `var(--kt-font-size-sm)` | 头部文案字号 |
| `--kt-pull-refresh-head-text-color` | `var(--kt-gray-6)`       | 头部文案颜色 |

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。本组件为新增组件，五端均为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                                                                                         |
| -------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 页面滚动用 selectViewport().scrollOffset 异步判断是否在顶部；scroll-view 内需传 scroll-target；无法读取滚动位置的端降级为始终允许从顶部下拉（B 级） |
| iOS            | 代码已实现，待真机验收 | 页面滚动用 selectViewport().scrollOffset 异步判断是否在顶部；scroll-view 内需传 scroll-target；无法读取滚动位置的端降级为始终允许从顶部下拉（B 级） |
| HarmonyOS next | 代码已实现，待真机验收 | 页面滚动用 selectViewport().scrollOffset 异步判断是否在顶部；scroll-view 内需传 scroll-target；无法读取滚动位置的端降级为始终允许从顶部下拉（B 级） |
| Web / H5       | 代码已实现，待真机验收 | 页面滚动用 selectViewport().scrollOffset 异步判断是否在顶部；scroll-view 内需传 scroll-target；无法读取滚动位置的端降级为始终允许从顶部下拉（B 级） |
| 微信小程序     | 代码已实现，待真机验收 | 小程序页面滚动位置读取受限，需用 scroll-view + scroll-target 才能准确判断顶部（B 级）                                                               |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                                                      |
| --- | ------------------------------------------------------------------------------------------------------------------------- |
| #18 | PullRefresh 通过 selectViewport/scrollOffset 异步读取滚动位置（页面或 scroll-view）；无法读取的端降级为始终允许从顶部下拉 |

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
