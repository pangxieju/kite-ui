---
demoRoute: business
demoGroup: address-list
---

# AddressList 地址列表

标签：`<kt-address-list>` · 分组：业务组件

地址列表：逐项展示收货人 / 电话 / 地区 / 详细地址，支持选择、编辑、删除与底部新增按钮。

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
<kt-address-list
  :list="list"
  :show-delete="true"
  @select="onSelect"
  @edit="onEdit"
  @del="onDel"
  @add="onAdd"
/>
```

## 代码演示 {#demos}

### 地址列表 {#demo-address-list}

列表项选择、编辑与删除，底部新增按钮。

<KtDemo title="地址列表" route="business" group="address-list" block="address-list">

```vue
<kt-address-list
  :list="list"
  :show-delete="true"
  :add-button-text="addText"
  @select="onListSelect"
  @edit="onListEdit"
  @del="onListDelete"
  @add="onListAdd"
/>
```

</KtDemo>

非 H5 端（Android / iOS / HarmonyOS next / 微信小程序）不提供浏览器实时预览，真机截图与验收结论待五端验收后回填。

## API {#api}

### Props {#props}

| 参数              | 说明                                         | 类型              | 默认值                        |
| ----------------- | -------------------------------------------- | ----------------- | ----------------------------- |
| `list`            | 地址列表数据                                 | `KtAddressInfo[]` | `() => [] as KtAddressInfo[]` |
| `selectable`      | 列表项是否可点击选择                         | `boolean`         | `true`                        |
| `show-edit`       | 是否显示编辑图标                             | `boolean`         | `true`                        |
| `show-delete`     | 是否显示删除图标                             | `boolean`         | `false`                       |
| `show-add-button` | 是否显示底部新增按钮                         | `boolean`         | `true`                        |
| `add-button-text` | 新增按钮文案；为空时使用语言包「新增联系人」 | `string`          | `''`                          |

所有组件还支持 `custom-class` 与 `custom-style`（模板中的 kebab-case 属性会归一为 `customClass` / `customStyle`；`externalClass` 依赖 uni-app X 样式隔离 2.0，首期不支持）。

### Events {#events}

| 事件名   | 回调参数                                       | 说明                                   |
| -------- | ---------------------------------------------- | -------------------------------------- |
| `select` | `(item: KtAddressInfo, index: number) => void` | 点击列表项（selectable 为 true 时）    |
| `edit`   | `(item: KtAddressInfo, index: number) => void` | 点击编辑图标                           |
| `del`    | `(item: KtAddressInfo, index: number) => void` | 点击删除图标（show-delete 为 true 时） |
| `add`    | `() => void`                                   | 点击底部新增按钮                       |

### Slots {#slots}

_无_

### 方法 {#methods}

_无_

### 类型定义 {#types}

| 类型                 | 来源文件                   |
| -------------------- | -------------------------- |
| `KtAddressListProps` | `kt-address-list/types.ts` |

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

## API 差异说明 {#api-diff}

首期的有意识 API 取舍统一维护在仓库 `packages/components/README.md`「API 差异（首期）」一节，组件页只引用条目号。

本组件无组件级差异，首期通用差异清单见 [API 差异说明](/guide/api-differences)。

## 相关 {#related}

- [兼容性表格](/compatibility)
- [主题定制](/guide/theming) · [暗黑模式](/guide/dark-mode) · [国际化](/guide/i18n)
- 缺陷与需求：[GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
