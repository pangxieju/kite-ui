# Theming

Kite UI design variables use the `--kt-*` prefix and follow a unified spec: primary `#1989fa`, success `#07c160`, danger `#ee0a24`, warning `#ff976a`, radii 2/4/8/999px, font sizes 10/12/14/16/18/20/24/28 and spacing 4/8/12/16/20/24/32. See `docs/design/kite-ui-design-spec.md` for the full spec.

## Token source and artifacts {#tokens}

There is exactly one source of truth:

```text
packages/components/uni_modules/kite-ui/theme/tokens.json
```

It contains two groups (`light` is the complete set, `dark` overrides it):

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

`pnpm tokens:build` (also triggered by the docs `prebuild`) generates three artifacts:

| Artifact                              | Purpose                                                                                                                   |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `theme/vars.scss`                     | Component styles: `page` / `.kt-theme-light` for light, `.kt-theme-dark` for dark, plus a `prefers-color-scheme` fallback |
| `theme/tokens.ts`                     | `KT_TOKENS_LIGHT` / `KT_TOKENS_DARK` / `ktThemeStyle(theme, overrides)` used by ConfigProvider                            |
| `docs/.vitepress/theme/kt-tokens.css` | Docs site: `:root` light, `.dark` / `[data-theme="dark"]` dark                                                            |

## Overriding tokens {#override}

### Component side (uni-app X) {#override-app}

Override `--kt-*` variables on a page or container without touching component source:

```vue
<template>
  <view class="custom-theme">
    <kt-button type="primary">Button</kt-button>
  </view>
</template>

<style lang="scss">
.custom-theme {
  --kt-primary-color: #07c160;
  --kt-radius-lg: 8px;
}
</style>
```

You can also use `<kt-config-provider :theme-vars="{ 'primary-color': '#07c160' }">` at runtime (keys may omit the `--kt-` prefix); `theme="auto"` follows the host system theme, `light` / `dark` force one.

### Docs site / web {#override-web}

Override `:root` variables in the VitePress theme CSS, or add `data-theme="dark"` / `.dark` on the root element to switch to the dark set.

## Common design tokens {#token-table}

| Category   | Example token                               | Value                 |
| ---------- | ------------------------------------------- | --------------------- |
| Primary    | `--kt-primary-color`                        | `#1989fa`             |
| Status     | `--kt-success-color` / `--kt-danger-color`  | `#07c160` / `#ee0a24` |
| Text       | `--kt-text-color` / `--kt-text-color-2`     | `#323233` / `#646566` |
| Background | `--kt-background` / `--kt-background-2`     | `#ffffff` / `#f7f8fa` |
| Border     | `--kt-border-color`                         | `#ebedf0`             |
| Radius     | `--kt-radius-md` / `--kt-radius-lg`         | `4px` / `8px`         |
| Font size  | `--kt-font-size-sm` / `--kt-font-size-md`   | `12px` / `14px`       |
| Motion     | `--kt-duration-base` / `--kt-duration-fast` | `0.3s` / `0.2s`       |

> The full list lives in `tokens.json` and the CSS variable tables on each component page. Prefer uni-app X style isolation 2.0 `externalClass` for style extensions.

## Related {#related}

- [Dark mode](/en/guide/dark-mode)
- [Getting started](/en/guide/getting-started)
- [Compatibility](/en/compatibility)
