# Collapse 折叠面板

折叠面板，支持手风琴、多开、禁用与自定义标题插槽。

标签：`<kt-collapse>` · `<kt-collapse-item>` · 分组：展示组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。[查看验收口径](/compatibility)

## 代码演示

<KtDemo title="基础用法" route="collapse" block="basic" desc="v-model 为 string[]，点击标题切换。">

```vue
<kt-collapse v-model="active">
  <kt-collapse-item name="1" title="标题一" value="内容">内容</kt-collapse-item>
  <kt-collapse-item name="2" title="带描述" label="描述信息">内容</kt-collapse-item>
</kt-collapse>
```

</KtDemo>

<KtDemo title="默认展开" route="collapse" block="default-open" desc="v-model 初值 ['1'] 即可默认展开。">

```vue
<kt-collapse v-model="activeDefault">
  <kt-collapse-item name="1" title="默认展开项" value="内容">初始即展开</kt-collapse-item>
</kt-collapse>
```

</KtDemo>

<KtDemo title="禁用" route="collapse" block="disabled" desc="disabled 项不透明度 0.5 且不响应点击。">

```vue
<kt-collapse-item name="d1" title="禁用项" disabled>不会展开</kt-collapse-item>
```

</KtDemo>

<KtDemo title="手风琴模式" route="collapse" block="accordion" desc="accordion：同时只展开一项（v-model 仍为数组）。">

```vue
<kt-collapse v-model="active2" accordion>
  <kt-collapse-item name="a" title="手风琴 1">内容</kt-collapse-item>
  <kt-collapse-item name="b" title="手风琴 2">内容</kt-collapse-item>
</kt-collapse>
```

</KtDemo>

<KtDemo title="多开 + 无边框 + 图标" route="collapse" block="multi" desc="border=false，左侧 icon。">

```vue
<kt-collapse v-model="active3" :border="false">
  <kt-collapse-item name="a" title="项 A" icon="setting">A 内容</kt-collapse-item>
  <kt-collapse-item name="b" title="项 B" icon="user">B 内容</kt-collapse-item>
</kt-collapse>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

| 参数          | 说明                                                              | 类型       | 默认值                    |
| ------------- | ----------------------------------------------------------------- | ---------- | ------------------------- |
| `model-value` | 展开项名称数组（v-model）；始终为数组，accordion 模式下只保留一项 | `string[]` | `() =&gt; [] as string[]` |
| `accordion`   | 手风琴模式：同时只展开一项，默认 false                            | `boolean`  | `false`                   |
| `border`      | 绘制分隔线（容器顶边 + 每项底边），默认 true                      | `boolean`  | `true`                    |
| `name`        | 该项唯一名称（必填）                                              | `string`   | `''`                      |
| `title`       | 标题文字                                                          | `string`   | `''`                      |
| `label`       | 标题下方描述文字                                                  | `string`   | `''`                      |
| `value`       | 右侧内容文字                                                      | `string`   | `''`                      |
| `icon`        | 左侧图标名称                                                      | `string`   | `''`                      |
| `is-link`     | 显示展开箭头，默认 true                                           | `boolean`  | `true`                    |
| `disabled`    | 禁用切换：不透明度 0.5，不触发事件                                | `boolean`  | `false`                   |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events

| 事件              | 回调参数                                   | 说明                               |
| ----------------- | ------------------------------------------ | ---------------------------------- |
| update:modelValue | (value: string[]) =&gt; void               | kt-collapse：v-model（始终为数组） |
| change            | (name: string, active: boolean) =&gt; void | kt-collapse：展开状态变化          |
| open              | (name: string) =&gt; void                  | kt-collapse：某项展开              |
| close             | (name: string) =&gt; void                  | kt-collapse：某项收起              |
| clickTitle        | (name: string) =&gt; void                  | kt-collapse-item：点击标题         |

### Slots

| 名称    | 说明                         |
| ------- | ---------------------------- |
| default | kt-collapse-item：折叠内容   |
| title   | kt-collapse-item：标题插槽   |
| value   | kt-collapse-item：右侧值插槽 |

### 方法

_无_

### CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                                        |
| -------------- | ---------------------- | ------------------------------------------------------------------ |
| Android        | 代码已实现，待真机验收 | 箭头 rotate(180deg) 与内容 0.2s 透明度渐显逐端真机验证；无高度动画 |
| iOS            | 代码已实现，待真机验收 | 箭头 rotate(180deg) 与内容 0.2s 透明度渐显逐端真机验证；无高度动画 |
| HarmonyOS next | 代码已实现，待真机验收 | 箭头 rotate(180deg) 与内容 0.2s 透明度渐显逐端真机验证；无高度动画 |
| Web / H5       | 代码已实现，待真机验收 | 箭头 rotate(180deg) 与内容 0.2s 透明度渐显逐端真机验证；无高度动画 |
| 微信小程序     | 代码已实现，待真机验收 | 箭头 rotate(180deg) 与内容 0.2s 透明度渐显逐端真机验证；无高度动画 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

- [`#1`](https://github.com/pangxieju/kite-ui/blob/main/packages/components/README.md#与-vant-4-的-api-差异首期)：v-model 固定为 string[]（accordion 也只保留一项，仍传数组）

完整清单（含原因与后续计划）见仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」，本页只列本组件相关条目。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
