# 主题定制

Kite UI 的设计变量统一使用 `--kt-*` 前缀，视觉体系对齐 Vant 4：主色 `#1989fa`、成功 `#07c160`、危险 `#ee0a24`、警告 `#ff976a`，以及圆角 2/4/8/999px、字号 10/12/14/16/18/20/24/28、间距 4/8/12/16/20/24/32。

## 变量真源与产物

主题变量只有一个真源：

```text
packages/components/uni_modules/kite-ui/theme/tokens.json
```

结构为亮/暗两组：

```json
{
  "light": {
    "--kt-color-primary": "#1989fa",
    "--kt-color-success": "#07c160"
  },
  "dark": {
    "--kt-color-primary": "#3c8edb",
    "--kt-background": "#1c1c1e"
  }
}
```

执行 `pnpm tokens:build`（或由文档站 `prebuild` 自动触发）会生成两份产物：

| 产物                                                      | 用途                                                                        |
| --------------------------------------------------------- | --------------------------------------------------------------------------- |
| `packages/components/uni_modules/kite-ui/theme/vars.scss` | 组件侧样式：`page` / `.kt-theme-light` 为亮色，`.kt-theme-dark` 为暗色      |
| `packages/docs/.vitepress/theme/kt-tokens.css`            | 文档站与 VitePress 主题：`:root` 亮色，`.dark` / `[data-theme="dark"]` 暗色 |

文档站主题通过 `.vitepress/theme/index.ts` 引入生成的 `kt-tokens.css`：

```ts
// packages/docs/.vitepress/theme/index.ts
import "./kt-tokens.css";
```

> 当前 `tokens.json` 尚未由组件库团队写入，脚本会友好跳过并保留占位样式；写入后重新执行 `pnpm tokens:build` 即会覆盖生成。

## 覆盖主题变量

### 组件侧（uni-app X）

在页面或容器上覆盖 `--kt-*` 变量即可，无需修改组件源码：

```vue
<template>
  <view class="kt-theme-light custom-theme">
    <kt-button type="primary">按钮</kt-button>
  </view>
</template>

<style lang="scss">
.custom-theme {
  --kt-color-primary: #07c160;
  --kt-button-border-radius: 8px;
}
</style>
```

也可直接使用生成的暗色容器类 `.kt-theme-dark`，详见 [暗黑模式](/guide/dark-mode)。

### 文档站 / Web

在 VitePress 自定义主题样式中覆盖 `:root` 变量，或为根元素添加 `data-theme="dark"` 切换暗色组。

## 常用设计 token 约定

| 类别 | 示例变量                                   | 设计规范值            |
| ---- | ------------------------------------------ | --------------------- |
| 主色 | `--kt-color-primary`                       | `#1989fa`             |
| 状态 | `--kt-color-success` / `--kt-color-danger` | `#07c160` / `#ee0a24` |
| 文字 | `--kt-text-color` / `--kt-text-color-weak` | `#323233` / `#969799` |
| 背景 | `--kt-background` / `--kt-background-page` | `#ffffff` / `#f7f8fa` |
| 边框 | `--kt-border-color`                        | `#ebedf0`             |
| 圆角 | `--kt-radius-sm` / `--kt-radius-md`        | `2px` / `4px`         |
| 动效 | `--kt-duration-base`                       | `0.2s`                |

> 具体变量清单以 `tokens.json` 与各组件页的 CSS 变量表格为准。样式扩展请优先使用 uni-app x 样式隔离 2.0 的 `externalClass`，避免直接依赖浏览器专属 CSS 能力。

## 相关

- [暗黑模式](/guide/dark-mode)
- [快速开始](/guide/getting-started)
- [兼容性表格](/compatibility)
