# 主题定制

Kite UI 的设计变量统一使用 `--kt-*` 前缀，视觉体系对齐 Vant 4：主色 `#1989fa`、成功 `#07c160`、危险 `#ee0a24`、警告 `#ff976a`，以及圆角 2/4/8/999px、字号 10/12/14/16/18/20/24/28、间距 4/8/12/16/20/24/32。完整取值与设计规范见仓库 `docs/design/kite-ui-design-spec.md`。

## 变量真源与产物 {#tokens}

主题变量只有一个真源：

```text
packages/components/uni_modules/kite-ui/theme/tokens.json
```

结构为亮/暗两组（`light` 为完整变量组，`dark` 为对亮色的覆盖组；顶层可带 `$comment` / `version`）：

```json
{
  "version": "0.1.0",
  "light": {
    "--kt-primary-color": "#1989fa",
    "--kt-success-color": "#07c160"
  },
  "dark": {
    "--kt-primary-color": "#3b9bff",
    "--kt-success-color": "#2bc17a"
  }
}
```

执行 `pnpm tokens:build`（或由文档站 `prebuild` 自动触发）会从真源生成三份产物：

| 产物                                                      | 用途                                                                                                                          |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `packages/components/uni_modules/kite-ui/theme/vars.scss` | 组件侧样式：`page` / `.kt-theme-light` 亮色，`.kt-theme-dark` 暗色，并含 `@media (prefers-color-scheme: dark)` 的 `page` 兜底 |
| `packages/components/uni_modules/kite-ui/theme/tokens.ts` | 类型与运行时：`KT_TOKENS_LIGHT` / `KT_TOKENS_DARK` / `ktThemeStyle(theme, overrides)`，供 ConfigProvider 注入内联变量使用     |
| `packages/docs/.vitepress/theme/kt-tokens.css`            | 文档站与 VitePress 主题：`:root` 亮色，`.dark` / `[data-theme="dark"]` 暗色                                                   |

文档站主题通过 `.vitepress/theme/index.ts` 引入生成的 `kt-tokens.css`：

```ts
// packages/docs/.vitepress/theme/index.ts
import "./kt-tokens.css";
```

## 覆盖主题变量 {#override}

### 组件侧（uni-app X） {#override-app}

在页面或容器上覆盖 `--kt-*` 变量即可，无需修改组件源码：

```vue
<template>
  <view class="custom-theme">
    <kt-button type="primary">按钮</kt-button>
  </view>
</template>

<style lang="scss">
.custom-theme {
  --kt-primary-color: #07c160;
  --kt-radius-lg: 8px;
}
</style>
```

也可以通过 `<kt-config-provider :theme-vars="{ 'primary-color': '#07c160' }">` 在运行时覆盖（键可带或不带 `--kt-` 前缀）；`theme="auto"` 跟随宿主系统主题，`light` / `dark` 强制指定。

### 文档站 / Web {#override-web}

在 VitePress 自定义主题样式中覆盖 `:root` 变量，或为根元素添加 `data-theme="dark"` / `.dark` 切换暗色组。

## 常用设计 token {#token-table}

| 类别 | 示例变量                                    | 设计规范值            |
| ---- | ------------------------------------------- | --------------------- |
| 主色 | `--kt-primary-color`                        | `#1989fa`             |
| 状态 | `--kt-success-color` / `--kt-danger-color`  | `#07c160` / `#ee0a24` |
| 文字 | `--kt-text-color` / `--kt-text-color-2`     | `#323233` / `#646566` |
| 背景 | `--kt-background` / `--kt-background-2`     | `#ffffff` / `#f7f8fa` |
| 边框 | `--kt-border-color`                         | `#ebedf0`             |
| 圆角 | `--kt-radius-md` / `--kt-radius-lg`         | `4px` / `8px`         |
| 字号 | `--kt-font-size-sm` / `--kt-font-size-md`   | `12px` / `14px`       |
| 动效 | `--kt-duration-base` / `--kt-duration-fast` | `0.3s` / `0.2s`       |

> 完整变量清单以 `tokens.json` 与各组件页的 CSS 变量表格为准。样式扩展请优先使用 uni-app X 样式隔离 2.0 的 `externalClass`，避免直接依赖浏览器专属 CSS 能力。

## 相关 {#related}

- [暗黑模式](/guide/dark-mode)
- [快速开始](/guide/getting-started)
- [兼容性表格](/compatibility)
