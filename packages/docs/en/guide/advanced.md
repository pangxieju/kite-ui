# Advanced Usage

Conventions for integrating Kite UI: registration and imports, easycom, style isolation (`externalClass`), functional components and theming.

## Registration and imports {#register}

The component source of truth is `packages/components/uni_modules/kite-ui`. Three ways to use it:

| Method      | Usage                                       | Notes                                                        |
| ----------- | ------------------------------------------- | ------------------------------------------------------------ |
| uni_modules | Copy `uni_modules/kite-ui` into the project | Recommended, single source of truth, debuggable in HBuilderX |
| easycom     | Enable `autoscan` in `pages.json`           | No imports; `<kt-*>` tags resolve automatically              |
| npm         | `pnpm add @kite-ui/uni`                     | Experimental; compiling `.uvue` from npm is not verified yet |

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

- `autoscan` already resolves `components/kt-*/kt-*.uvue`; the `custom` rule is only needed for customized layouts.
- Subcomponents such as `kt-cell-group` and `kt-collapse-item` are separate directories and follow the same rule.

## Style isolation and externalClass {#style-isolation}

- Component styles use `--kt-*` tokens plus `custom-class` / `custom-style`. Prefer uni-app X **style isolation 2.0** `externalClass` for external overrides.
- App-side ucss is a CSS subset: components do not rely on `:hover`, `position: sticky` (they degrade where unsupported) or synchronous DOM measurement.
- Customize themes by overriding `--kt-*` variables instead of rewriting internal classes.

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

## Functional components {#functional}

Toast / Dialog expose functional APIs and require their host component on the current page (uni-app X has no global view layer, so there is no implicit global mount):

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

## Theme and dark mode {#theme}

- `<kt-config-provider>` is the single entry for theme and locale: `theme` (`light | dark | auto`), `locale`, `theme-vars`, `z-index-base`.
- Design tokens come from `theme/tokens.json`; `pnpm tokens:build` generates `vars.scss`, `tokens.ts` and the docs `kt-tokens.css`.
- Dark mode uses two `--kt-*` token sets; `auto` follows the host system theme, platforms without system theme events keep explicit switching.

## Related {#related}

- [Theming](/en/guide/theming)
- [Dark mode](/en/guide/dark-mode)
- [Internationalization](/en/guide/i18n)
- [API differences vs Vant 4](/en/guide/api-differences)
