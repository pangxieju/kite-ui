# 进阶用法

本页汇总接入 Kite UI 时的进阶约定：注册与引入、easycom、样式隔离（externalClass）、函数式组件、主题与暗黑。

## 注册与引入 {#register}

Kite UI 的组件真源位于 `packages/components/uni_modules/kite-ui`，三种引入方式：

| 方式        | 用法                              | 说明                                      |
| ----------- | --------------------------------- | ----------------------------------------- |
| uni_modules | 复制 `uni_modules/kite-ui` 到工程 | 推荐，唯一真源，HBuilderX 内可直接调试    |
| easycom     | `pages.json` 开启 `autoscan`      | 组件零 import，标签 `<kt-*>` 自动解析     |
| npm         | `pnpm add @kite-ui/uni`           | 实验性；`.uvue` 在 npm 依赖中的编译待实测 |

```vue
<template>
  <kt-config-provider theme="auto" locale="zh-CN">
    <kt-button type="primary">Primary</kt-button>
  </kt-config-provider>
</template>
```

## easycom {#easycom}

```json
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "^kt-(.*)": "@/uni_modules/kite-ui/components/kt-$1/kt-$1.uvue"
    }
  }
}
```

- `autoscan` 已能识别 `components/kt-*/kt-*.uvue`；`custom` 仅用于目录被定制的工程。
- 组件目录内 `kt-cell-group`、`kt-collapse-item` 等子组件同样是独立目录，遵循同一规则。

## 样式隔离与 externalClass {#style-isolation}

- 组件内样式使用 `--kt-*` token 与 `custom-class` / `custom-style` 扩展；推荐使用 uni-app X **样式隔离 2.0** 的 `externalClass` 做外部覆盖。
- App 端 ucss 是 CSS 子集，组件不依赖 `:hover`、`position: sticky`（不支持端降级）、同步 DOM 测量等浏览器能力。
- 自定义主题优先覆盖 `--kt-*` 变量，而不是重写组件内部 class。

```vue
<template>
  <view class="brand-scope">
    <kt-button type="primary">Brand</kt-button>
  </view>
</template>

<style>
.brand-scope {
  --kt-primary-color: #0f766e;
}
</style>
```

## 函数式组件 {#functional}

Toast / Dialog 提供函数式 API，需要在当前页面挂载宿主组件（uni-app X 没有全局视图层，因此不存在隐式全局挂载）：

```vue
<template>
  <view class="page">
    <kt-button type="primary" @click="onClick">Show toast</kt-button>
    <kt-toast></kt-toast>
    <kt-dialog></kt-dialog>
  </view>
</template>

<script setup lang="ts">
import { showToast, showConfirmDialog } from "@/uni_modules/kite-ui/index";

const onClick = () => {
  showToast({ message: "Saved" });
};

const confirm = () => {
  showConfirmDialog({ title: "Confirm", message: "Continue?" }).then((action) => {
    // 'confirm' | 'cancel'
  });
};
</script>
```

## 主题与暗黑 {#theme}

- 主题与语言的唯一入口是 `<kt-config-provider>`：`theme`（`light | dark | auto`）、`locale`、`theme-vars`、`z-index-base`。
- 设计 token 真源 `theme/tokens.json`，`pnpm tokens:build` 生成 `vars.scss`、`tokens.ts` 与文档站 `kt-tokens.css`。
- 暗黑模式基于两套 `--kt-*` token，`auto` 跟随宿主系统主题；不支持的系统主题事件端只保留显式切换。

## 相关 {#related}

- [主题定制](/guide/theming)
- [暗黑模式](/guide/dark-mode)
- [国际化](/guide/i18n)
- [与 Vant 4 的 API 差异](/guide/api-differences)
