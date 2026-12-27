---
demoRoute: form
demoGroup: field
---

# Field 输入框

标签：`<kt-field>` · 分组：表单组件

表单输入行：原生 input/textarea，label / 必填 / clear / 字数 / 错误 / rules 校验，ref 暴露 validate / resetValidation，#extra 行尾插槽。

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
<kt-field v-model="username" label="用户名" placeholder="请输入用户名" clearable />
<kt-field
  v-model="remark"
  type="textarea"
  label="备注"
  :maxlength="50"
  show-word-limit
  :autosize="true"
/>
```

## 代码演示 {#demos}

### 基础用法 {#demo-basic}

原生输入框，支持 v-model 双向绑定与 clear 清除

<KtDemo title="基础用法" route="form" group="field" block="basic">

```vue
<kt-field v-model="basic" label="Username" placeholder="Enter your username" clearable />
<text>Current input: {{ basic }}</text>
```

</KtDemo>

### 表单校验 {#demo-rules}

kt-form + rules 校验：required / pattern；submit 通过派发 submit，失败派发 failed

<KtDemo title="表单校验" route="form" group="field" block="rules">

```vue
<kt-form ref="formRef" :show-error="true" @submit="onSubmit" @failed="onFailed">
  <kt-field v-model="name" name="name" label="Username" placeholder="Enter your username" :rules="nameRules" />
  <kt-field v-model="phone" name="phone" label="Phone" placeholder="Enter phone number" :rules="phoneRules" />
  <kt-button type="primary" size="small" @click="submitForm">Submit</kt-button>
  <kt-button size="small" @click="resetForm">Reset</kt-button>
</kt-form>
```

</KtDemo>

### 密码输入 {#demo-password}

type=password，右侧 clear 清除

<KtDemo title="密码输入" route="form" group="field" block="password">

```vue
<kt-field
  v-model="password"
  type="password"
  label="Password"
  placeholder="Enter your password"
  clearable
/>
```

</KtDemo>

### 文本域与字数 {#demo-textarea}

type=textarea，maxlength=50 与 show-word-limit 字数统计

<KtDemo title="文本域与字数" route="form" group="field" block="textarea">

```vue
<kt-field
  v-model="remark"
  type="textarea"
  label="Remark"
  placeholder="Enter a remark"
  :maxlength="50"
  show-word-limit
  :autosize="true"
/>
```

</KtDemo>

### 错误态 {#demo-error}

error 受控错误态：输入变红并显示 error-message

<KtDemo title="错误态" route="form" group="field" block="error">

```vue
<kt-field
  v-model="email"
  label="Email"
  placeholder="Enter your email"
  error
  error-message="Invalid email address"
/>
```

</KtDemo>

### 行尾插槽 {#demo-extra}

\#extra 插槽在行尾追加操作（如发送验证码），不挤压输入区

<KtDemo title="行尾插槽" route="form" group="field" block="extra">

```vue
<kt-field v-model="code" label="Code" placeholder="Enter the code">
  <template v-slot:extra>
    <kt-button type="primary" size="small" @click="sendCode">Send</kt-button>
  </template>
</kt-field>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数                  | 说明                                                                                   | 类型                      | 默认值     |
| --------------------- | -------------------------------------------------------------------------------------- | ------------------------- | ---------- |
| `model-value`         | 输入值（v-model），总是字符串                                                          | `string`                  | `''`       |
| `name`                | 字段名（校验错误 / submit values 的 key）                                              | `string`                  | `''`       |
| `label`               | 左侧标签文字（或 #label 插槽）                                                         | `string`                  | `''`       |
| `label-width`         | 标签宽；'' 继承 Form（默认 '87px'）；数值 px，字符串 px / em                           | `string \| number`        | `''`       |
| `label-align`         | 标签对齐；'' 继承 Form；top 时标签 100% 宽 + mb 4                                      | `KtFieldLabelAlign \| ''` | `''`       |
| `required`            | 显示必填 *（有效值 = field \| form \| rules 含 required）；不替代 rules 校验           | `boolean`                 | `false`    |
| `rules`               | 纯数据校验规则数组（KtFieldRule[]）                                                    | `KtFieldRule[]`           | `() => []` |
| `validator`           | 同步自定义校验：(value) =&gt; string，'' 通过 / 非空错误（rules 全部通过后运行）       | `KtFieldValidator`        | `—`        |
| `async-validator`     | 异步自定义校验：(value) =&gt; Promise&lt;string&gt;，'' 通过 / 非空错误                | `KtFieldAsyncValidator`   | `—`        |
| `type`                | 输入类型 text/number/digit/tel/password/textarea/email/url/search                      | `KtFieldType`             | `'text'`   |
| `placeholder`         | 占位文案（错误态变为危险色）                                                           | `string`                  | `''`       |
| `maxlength`           | 最大长度；-1 不限；showWordLimit 且 &gt;0 时显示 n/maxlength                           | `number`                  | `-1`       |
| `show-word-limit`     | 显示字数统计 n/maxlength                                                               | `boolean`                 | `false`    |
| `clearable`           | 显示清除图标                                                                           | `boolean`                 | `false`    |
| `clear-trigger`       | focus = 聚焦且非空显示；always = 非空即显示                                            | `KtFieldClearTrigger`     | `'focus'`  |
| `clear-icon`          | 清除图标名（首期默认 close）                                                           | `string`                  | `'close'`  |
| `left-icon`           | 左图标名（18px，颜色继承输入文字）                                                     | `string`                  | `''`       |
| `right-icon`          | 右图标名（18px，text-2 色）                                                            | `string`                  | `''`       |
| `border`              | 底部 1px 分割线（从 16px 缩进）                                                        | `boolean`                 | `true`     |
| `size`                | 尺寸档位 normal / large（padding 12、16px 字号、22 行高）                              | `KtFieldSize`             | `'normal'` |
| `disabled`            | 禁用（有效值 = field OR form）；仅颜色表达，不校验 / 不显示错误                        | `boolean`                 | `false`    |
| `readonly`            | 只读（有效值 = field OR form）；外观同正常态，不校验 / 不显示错误                      | `boolean`                 | `false`    |
| `input-align`         | 输入文字对齐；'' 继承 Form（默认 left）                                                | `KtFieldTextAlign \| ''`  | `''`       |
| `autosize`            | textarea 自动增高（非 textarea 忽略）                                                  | `boolean`                 | `false`    |
| `autosize-min-height` | 自动增高最小高度 px；0 用 min-height 60                                                | `number`                  | `0`        |
| `autosize-max-height` | 自动增高最大高度 px；0 不限                                                            | `number`                  | `0`        |
| `rows`                | textarea 初始行数；0 用组件默认                                                        | `number`                  | `0`        |
| `autocapitalize`      | 透传 H5 原生 autocapitalize；非 H5 忽略                                                | `string`                  | `''`       |
| `error`               | 受控错误态（手动 true：红色输入 / 占位 + 显示 errorMessage；不受 form.showError 限制） | `boolean`                 | `false`    |
| `error-message`       | 手动错误文案（优先于校验文案）                                                         | `string`                  | `''`       |
| `error-message-align` | 错误文案对齐；'' 继承 Form（默认 left）                                                | `KtFieldTextAlign \| ''`  | `''`       |
| `show-error-message`  | 与 Form.showErrorMessage 取 AND；false 时本 Field 不显示错误文案                       | `boolean`                 | `true`     |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名              | 回调参数                  | 说明                  |
| ------------------- | ------------------------- | --------------------- |
| `update:modelValue` | `(value: string) => void` | 输入变化 / 清除后派发 |
| `focus`             | `(value: string) => void` | 聚焦（传当前值）      |
| `blur`              | `(value: string) => void` | 失焦（传当前值）      |
| `clear`             | `() => void`              | 点击清除后派发        |
| `clickLeftIcon`     | `(value: string) => void` | 点击左图标            |
| `clickRightIcon`    | `(value: string) => void` | 点击右图标            |

### Slots {#slots}

| 名称         | 作用域参数 | 说明                                                        |
| ------------ | ---------- | ----------------------------------------------------------- |
| `label`      | -          | 替换标签内容                                                |
| `input`      | -          | 替换默认输入控件（输入区 14/24 与错误色由使用方负责）       |
| `left-icon`  | -          | 自定义左图标区域                                            |
| `right-icon` | -          | 自定义右图标区域                                            |
| `button`     | -          | 输入区右侧按钮（左内边距 8px）                              |
| `extra`      | -          | 行尾附加区域（value 列之后，垂直居中，与 value 列间距 8px） |

### 方法 {#methods}

| 方法名                                         | 类型 | 说明                                                         |
| ---------------------------------------------- | ---- | ------------------------------------------------------------ |
| `validate(rules?): Promise<string>`            | -    | 执行 rules/validator/asyncValidator，返回错误文案（'' 通过） |
| `resetValidation(): void`                      | -    | 清除校验状态与错误                                           |
| `getValidationStatus(): KtFieldValidateStatus` | -    | 当前校验状态 unvalidated / passed / failed                   |
| `getValue(): string`                           | -    | 当前值                                                       |

### 类型定义 {#types}

| 类型                     | 来源文件            |
| ------------------------ | ------------------- |
| `KtFieldSize`            | `kt-field/types.ts` |
| `KtFieldLabelAlign`      | `kt-field/types.ts` |
| `KtFieldTextAlign`       | `kt-field/types.ts` |
| `KtFieldClearTrigger`    | `kt-field/types.ts` |
| `KtFieldValidateTrigger` | `kt-field/types.ts` |
| `KtFieldType`            | `kt-field/types.ts` |
| `KtFieldValidateStatus`  | `kt-field/types.ts` |
| `KtFieldRule`            | `kt-field/types.ts` |
| `KtFieldValidateError`   | `kt-field/types.ts` |
| `KtFieldValidator`       | `kt-field/types.ts` |
| `KtFieldAsyncValidator`  | `kt-field/types.ts` |
| `KtFieldProps`           | `kt-field/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。本组件为新增组件，五端均为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                                   |
| -------------- | ---------------------- | --------------------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 原生 input/textarea 键盘类型、placeholder 错误色与 asyncValidator（Promise prop）逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | 原生 input/textarea 键盘类型、placeholder 错误色与 asyncValidator（Promise prop）逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 原生 input/textarea 键盘类型、placeholder 错误色与 asyncValidator（Promise prop）逐端真机验证 |
| Web / H5       | 代码已实现，待真机验收 | 原生 input/textarea 键盘类型、placeholder 错误色与 asyncValidator（Promise prop）逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 原生 input/textarea 键盘类型、placeholder 错误色与 asyncValidator（Promise prop）逐端真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                                                                                                                                                                                                                                                             |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #20 | Field `rules` 为纯数据规则：`pattern` 用字符串（无 flags）、`message` 仅字符串、`trigger` 单枚举或 `'all'`、无 `formatter`；自定义校验拆为独立 `validator`（同步 string→string）与 `asyncValidator`（Promise&lt;string&gt;）props，返回 `''` 通过 / 非空错误文案；`disabled`/`readonly` 与 Form 取 OR，`showErrorMessage` 取 AND |
| #21 | Field `modelValue` 固定 `string`；`autosize` 仅 boolean + `autosizeMinHeight` / `autosizeMaxHeight`；`focus`/`blur` 事件传当前 string 值而非原生 Event；`clearIcon` 默认 `close`（Vant `clear` 为圆形×，Kite 图标集暂无 clear，首期用 close 可覆盖）；不实现 `keypress` / `startValidate` / `endValidate` / `clickInput`         |

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
