# Collapse 折叠面板

折叠面板，支持手风琴、多开、禁用与自定义标题插槽。

标签：`<kt-collapse>` · `<kt-collapse-item>` · 分组：展示组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。状态定义、能力实测单（C1–C19）与待测项见仓库 packages/components/COMPATIBILITY.md。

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

| 参数          | 说明                                                                                           | 类型       | 默认值                    |
| ------------- | ---------------------------------------------------------------------------------------------- | ---------- | ------------------------- |
| `model-value` | Active item names, supports v-model. Always an array; in accordion mode only one name is kept. | `string[]` | `() =&gt; [] as string[]` |
| `accordion`   | Accordion mode: only one item open at a time. Default false.                                   | `boolean`  | `false`                   |
| `border`      | Draw separators (top border on the container, bottom border on each item). Default true.       | `boolean`  | `true`                    |
| `name`        | Unique name of this item (required).                                                           | `string`   | `''`                      |
| `title`       | Title text.                                                                                    | `string`   | `''`                      |
| `label`       | Secondary label under the title.                                                               | `string`   | `''`                      |
| `value`       | Right-side value text.                                                                         | `string`   | `''`                      |
| `icon`        | Left icon name.                                                                                | `string`   | `''`                      |
| `is-link`     | Show the expand arrow. Default true.                                                           | `boolean`  | `true`                    |
| `disabled`    | Disable toggling: opacity 0.5, no events.                                                      | `boolean`  | `false`                   |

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

首期对 Vant 4 的有意识取舍（类型收敛、Tabs 布局、Tabbar 无 route、Text 单行省略、Space gap 基线等）统一维护在仓库 `packages/components/README.md` 的「与 Vant 4 的 API 差异（首期）」一节，组件页不重复维护细节。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
