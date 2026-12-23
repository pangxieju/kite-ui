# Getting Started

This page shows how to use Kite UI in a uni-app X project. The component source of truth is `packages/components/uni_modules/kite-ui`. All 21 phase-1 components (including ConfigProvider) are implemented and pass the static checks; **Web / H5 is accepted against build `06ed65c` (2026-12-23), while Android / iOS / HarmonyOS next / WeChat Mini Program still need device acceptance**, so every page uses the same status label: **implemented, pending device acceptance (documentation verified · device testing pending)**. See the [component overview](/en/components/) and the single status source `packages/components/COMPATIBILITY.md`.

## Requirements {#requirements}

- **HBuilderX >= 5.33 (steam mode)** with the uni-app X compiler. Versions below 5.33 (including 5.26) are not supported; `kt-space` CSS `gap` on App requires 5.33+.
- **WeChat Mini Program**: the platform requires HBuilderX 4.41+, but the Kite UI baseline stays >= 5.33; only WeChat / Alipay mini programs are supported by uni-app X, Skyline is experimental.
- **Node.js >= 22** for the monorepo tooling, docs site and scripts (not needed by apps).
- Devices and run bases for Android / iOS / HarmonyOS next device testing.

> Five-platform compatibility and known risks: [Compatibility](/en/compatibility).

## Installation {#install}

### uni_modules (recommended, single source of truth) {#install-uni}

Copy `packages/components/uni_modules/kite-ui` into your project `uni_modules/` directory:

```text
your-uni-app-x-project/
  uni_modules/
    kite-ui/
      components/  # easycom auto-registers <kt-*>
      theme/       # tokens.json -> vars.scss / tokens.ts
      locale/      # 39 language packs
      index.ts
```

1. Import the theme variables in `App.uvue`:

```vue
<style>
@import "./uni_modules/kite-ui/theme/vars.scss";
</style>
```

2. Enable easycom autoscan in `pages.json`:

```json
{
  "easycom": {
    "autoscan": true
  }
}
```

If your directory layout is customized, add an explicit rule:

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

### npm package (experimental, secondary distribution) {#install-npm}

The npm package `@kite-ui/uni` maps to `packages/components`; its `files` packs `uni_modules/kite-ui` and `README.md` directly. `pnpm build:npm` validates the package manifest and runs `npm pack --dry-run`.

**Note:** compiling `.vue` / `.uvue` from an npm dependency is not verified for uni-app X yet, so prefer the uni_modules approach until that is validated.

## Usage {#usage}

Components use the `kt-` prefix (kebab-case), props are kebab-case, events are emitted, and style extensions should prefer uni-app X style isolation 2.0 `externalClass`.

```vue
<template>
  <kt-config-provider theme="auto" locale="zh-CN">
    <view class="page">
      <kt-cell-group>
        <kt-cell title="User" value="Kite" />
      </kt-cell-group>
      <kt-button type="primary" @click="onClick">Primary</kt-button>
    </view>
    <kt-toast></kt-toast>
    <kt-dialog></kt-dialog>
  </kt-config-provider>
</template>

<script setup lang="ts">
const onClick = () => {
  // handle click
};
</script>
```

> Functional APIs (`showToast` / `showDialog` / `showConfirmDialog`) require their host component (`<kt-toast>` / `<kt-dialog>`) on the current page; see `packages/components/README.md`.

## Repository development {#development}

```bash
pnpm install          # install workspace + docs dependencies
pnpm docs:dev         # run the docs site locally
pnpm docs:build       # build the docs site (VitePress; prebuild generates tokens)
pnpm format:check     # Prettier check
pnpm lint             # Prettier + ESLint
pnpm check:locales    # 39 locale packs: key parity / no empty values / exports
pnpm sync:demo        # sync uni_modules/kite-ui into packages/demo (idempotent)
pnpm build:npm        # validate the @kite-ui/uni package manifest
pnpm tokens:build     # regenerate vars.scss / tokens.ts / kt-tokens.css
```

## Next steps {#next}

- Theming: [Theming](/en/guide/theming)
- Dark mode: [Dark mode](/en/guide/dark-mode)
- i18n: [Internationalization](/en/guide/i18n)
- Components: [Components](/en/components/)
