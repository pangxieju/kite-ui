# Typography Text 文本

语义色与字重的文本呈现组件，支持字号档位与单行省略。

标签：`<kt-text>` · 分组：展示组件

> 五端：代码已实现，待真机验收（文档核实 · 真机待测）。[查看验收口径](/compatibility)

## 代码演示

<KtDemo title="类型与样式" route="display" block="text-basic" desc="type 支持 default / primary / success / warning / danger / secondary / plain / strong / italic。">

```vue
<kt-text type="primary" text="primary 主色文本" />
<kt-text type="secondary" text="secondary 次要文本" />
<kt-text type="strong" size="xl" text="strong 强调标题" />
```

</KtDemo>

<KtDemo title="字号" route="display" block="text-sizes" desc="xs~display 档位或数字 px。">

```vue
<kt-text size="xs" text="xs 10" />
<kt-text size="lg" text="lg 16" />
<kt-text size="xxl" text="xxl 20" />
<kt-text :size="24" text="24px" />
```

</KtDemo>

<KtDemo title="单行省略" route="display" block="text-clamp" desc="ellipsis 单行省略；多行按原样换行不截断。">

```vue
<kt-text ellipsis text="这是一段很长很长很长很长很长很长的文本，用于验证单行省略号效果" />
```

</KtDemo>

<KtDemo title="禁用" route="display" block="text-disabled" desc="type=disabled 使用 --kt-text-color-4。">

```vue
<kt-text type="disabled" text="disabled 禁用文本" />
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供实时预览，真机截图与验收结论待五端验收后回填。

## API

### Props

| 参数       | 说明                                                                                                                       | 类型         | 默认值      |
| ---------- | -------------------------------------------------------------------------------------------------------------------------- | ------------ | ----------- |
| `type`     | 语义色/字重：default / primary / success / warning / danger / secondary / plain / disabled / strong / italic，默认 default | `KtTextType` | `'default'` |
| `size`     | 字号档位（xs~display）或数字 px，默认 md（14px）                                                                           | `KtTextSize` | `'md'`      |
| `ellipsis` | 单行省略（首期不支持多行 line-clamp）                                                                                      | `boolean`    | `false`     |
| `text`     | 文本内容（默认插槽的替代写法）                                                                                             | `string`     | `''`        |

所有组件还支持 `custom-class` 与 `custom-style`（样式扩展优先使用 uni-app X 样式隔离 2.0 的 `externalClass`）。

### Events

_无_

### Slots

| 名称    | 说明                         |
| ------- | ---------------------------- |
| default | 文本内容（优先于 text 属性） |

### 方法

_无_

### CSS 变量

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

## 五端兼容性

| 平台           | 状态                   | 差异 / 说明                                           |
| -------------- | ---------------------- | ----------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 首期仅单行省略，多行按原样换行；italic 斜体待真机验证 |
| iOS            | 代码已实现，待真机验收 | 首期仅单行省略，多行按原样换行；italic 斜体待真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 首期仅单行省略，多行按原样换行；italic 斜体待真机验证 |
| Web / H5       | 代码已实现，待真机验收 | 首期仅单行省略，多行按原样换行；italic 斜体待真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 首期仅单行省略，多行按原样换行；italic 斜体待真机验证 |

级别定义与完整验收口径见 [兼容性表格](/compatibility)；真机验收前统一标记「代码已实现，待真机验收」，不得写“已通过”。

## 与 Vant 4 的 API 差异

- [`#9`](https://github.com/pangxieju/kite-ui/blob/main/packages/components/README.md#与-vant-4-的-api-差异首期)：仅单行 ellipsis；多行按原样换行不截断；type 为单值枚举

完整清单（含原因与后续计划）见仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」，本页只列本组件相关条目。

## 相关

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
