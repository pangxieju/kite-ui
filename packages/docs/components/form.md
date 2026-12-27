---
demoRoute: form
demoGroup: form
---

# Form 表单

标签：`<kt-form>` · 分组：表单组件

表单容器：provide 上下文、Field 注册、统一 validate / resetValidation / submit / getValues / scrollToField，并派发 submit / failed。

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
<kt-form ref="formRef" :show-error="true" @submit="onSubmit" @failed="onFailed">
  <kt-field v-model="name" name="name" label="用户名" :rules="nameRules" />
  <kt-field v-model="phone" name="phone" label="手机号" :rules="phoneRules" />
</kt-form>
<kt-button type="primary" @click="submit">提交</kt-button>
```

## 代码演示 {#demos}

### 基础用法 {#demo-basic}

原生输入框，支持 v-model 双向绑定与 clear 清除

<KtDemo title="基础用法" route="form" group="form" block="basic">

```vue
<kt-field v-model="basic" label="Username" placeholder="Enter your username" clearable />
<text>Current input: {{ basic }}</text>
```

</KtDemo>

### 表单校验 {#demo-rules}

kt-form + rules 校验：required / pattern；submit 通过派发 submit，失败派发 failed

<KtDemo title="表单校验" route="form" group="form" block="rules">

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

<KtDemo title="密码输入" route="form" group="form" block="password">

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

<KtDemo title="文本域与字数" route="form" group="form" block="textarea">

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

<KtDemo title="错误态" route="form" group="form" block="error">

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

<KtDemo title="行尾插槽" route="form" group="form" block="extra">

```vue
<kt-field v-model="code" label="Code" placeholder="Enter the code">
  <template v-slot:extra>
    <kt-button type="primary" size="small" @click="sendCode">Send</kt-button>
  </template>
</kt-field>
```

</KtDemo>

### kt-input 输入框 {#demo-input}

kt-input 为 kt-field 的薄封装，无 label / 校验 / 错误

<KtDemo title="kt-input 输入框" route="form" group="form" block="input">

```vue
<kt-input v-model="keyword" placeholder="Search content" left-icon="search" clearable />
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数                  | 说明                                                                                                | 类型                     | 默认值       |
| --------------------- | --------------------------------------------------------------------------------------------------- | ------------------------ | ------------ |
| `disabled`            | 禁用所有 Field（与 Field 的 disabled 取 OR）；校验跳过                                              | `boolean`                | `false`      |
| `readonly`            | 只读所有 Field（与 Field 的 readonly 取 OR）；校验跳过                                              | `boolean`                | `false`      |
| `required`            | 为所有 Field 显示必填星号（不替代 rules 校验）                                                      | `boolean`                | `false`      |
| `label-width`         | 默认标签宽 '87px'（6.2em@14）；数值 px，字符串 px / em；Field 可覆盖                                | `string \| number`       | `'87px'`     |
| `label-align`         | 默认标签对齐 left/center/right/top；Field 可覆盖                                                    | `KtFieldLabelAlign`      | `'left'`     |
| `input-align`         | 子 Field 继承的输入文字对齐；Field 可覆盖                                                           | `KtFieldTextAlign`       | `'left'`     |
| `error-message-align` | 子 Field 继承的错误文案对齐；Field 可覆盖                                                           | `KtFieldTextAlign`       | `'left'`     |
| `show-error`          | true 时校验失败在 Field 下方显示红色输入/文案；false 仍阻止提交但不显示                             | `boolean`                | `false`      |
| `show-error-message`  | false 时任何 Field 不渲染错误文案（与 Field 的 showErrorMessage 取 AND）                            | `boolean`                | `true`       |
| `scroll-to-error`     | submit 失败时滚动到首个错误 Field（顶部留 12px，异步，无支持端 no-op）                              | `boolean`                | `false`      |
| `validate-trigger`    | 自动校验时机 onChange/onBlur/onSubmit/all（all = onChange + onBlur；submit/手动 validate 总是全量） | `KtFieldValidateTrigger` | `'onChange'` |
| `validate-first`      | true 时按注册顺序串行校验，遇首个失败即停止                                                         | `boolean`                | `false`      |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名   | 回调参数                                   | 说明                                              |
| -------- | ------------------------------------------ | ------------------------------------------------- |
| `submit` | `(values: Record<string, string>) => void` | 全部校验通过后派发，values 只含 name 非空的 Field |
| `failed` | `(payload: { values, errors }) => void`    | 校验失败后派发，errors 按 Field 注册顺序          |

### Slots {#slots}

| 名称      | 作用域参数 | 说明                                                           |
| --------- | ---------- | -------------------------------------------------------------- |
| `default` | -          | 放置 kt-field 等子内容（Form 不渲染额外容器 / 卡片 / padding） |

### 方法 {#methods}

| 方法名                                          | 类型 | 说明                                           |
| ----------------------------------------------- | ---- | ---------------------------------------------- |
| `validate(name?): Promise<{ valid, errors }>`   | -    | 校验全部或指定 name 的 Field（不 reject）      |
| `resetValidation(name?): void`                  | -    | 清除指定 / 全部 Field 的校验状态与错误         |
| `submit(): Promise<void>`                       | -    | 收集 values → 校验 → 派发 submit / failed      |
| `getValues(): Record<string, string>`           | -    | 获取所有具名 Field 的当前值                    |
| `scrollToField(name): void`                     | -    | 滚动到指定 Field（异步，unsupported 端 no-op） |
| `getValidationStatus(): Record<string, string>` | -    | 按 name 返回校验状态                           |

### 类型定义 {#types}

| 类型                   | 来源文件           |
| ---------------------- | ------------------ |
| `KtFormValues`         | `kt-form/types.ts` |
| `KtFormValidateResult` | `kt-form/types.ts` |
| `KtFormFailedPayload`  | `kt-form/types.ts` |
| `KtFormProps`          | `kt-form/types.ts` |
| `KtFieldHandle`        | `kt-form/types.ts` |
| `KtFormContext`        | `kt-form/types.ts` |

## 主题定制 {#theming}

组件级 CSS 变量（全部为 `--kt-*` token）；完整 token 表见主题定制指南。

本组件仅消费语义 token（`--kt-*`，见 [主题定制](/guide/theming)），未定义组件级 CSS 变量。

完整变量表见 [主题定制](/guide/theming)。

## 五端兼容性 {#compatibility}

状态唯一来源为 `packages/components/COMPATIBILITY.md`。本组件为新增组件，五端均为「代码已实现，待真机验收」，真机验收前不得写“已通过”。

| 端             | 状态                   | 差异 / 说明                                                                     |
| -------------- | ---------------------- | ------------------------------------------------------------------------------- |
| Android        | 代码已实现，待真机验收 | 异步校验 Promise 与 scrollToField 的 selector query / pageScrollTo 逐端真机验证 |
| iOS            | 代码已实现，待真机验收 | 异步校验 Promise 与 scrollToField 的 selector query / pageScrollTo 逐端真机验证 |
| HarmonyOS next | 代码已实现，待真机验收 | 异步校验 Promise 与 scrollToField 的 selector query / pageScrollTo 逐端真机验证 |
| Web / H5       | 代码已实现，待真机验收 | 异步校验 Promise 与 scrollToField 的 selector query / pageScrollTo 逐端真机验证 |
| 微信小程序     | 代码已实现，待真机验收 | 异步校验 Promise 与 scrollToField 的 selector query / pageScrollTo 逐端真机验证 |

级别定义与验收口径见 [兼容性表格](/compatibility)。

## 与 Vant 4 的 API 差异 {#vant-diff}

首期对 Vant 4 的有意识取舍统一维护在仓库 `packages/components/README.md`「与 Vant 4 的 API 差异（首期）」一节，组件页只引用条目号。

| #   | 说明                                                                                                                                                                                                                                                               |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| #19 | Form `validate(name?)` 返回 `Promise<{ valid, errors }>` 且不 reject；`name` 仅支持单字符串（不支持 `string[]`）；无 `colon` / `scrollToErrorPosition` / `submitOnEnter`；`required` 仅 boolean（星号由 `rules.required` 推导）；`scrollToError` 固定顶部余量 12px |

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
