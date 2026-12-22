# Kite UI components (uni-app x)

`packages/components/uni_modules/kite-ui/` is the single source of truth for the library. The npm package `@kite-ui/uni` is a generated mirror (owned by the root build scripts).

## Current scope

P0 foundation:

- Design tokens: `theme/tokens.json` (single source) → `theme/vars.scss` (global CSS variables) + `theme/tokens.ts` (inline style helper used by ConfigProvider).
- Theme + dark mode: `<kt-config-provider>` is the only entry (`theme="light | dark | auto"`, `theme-vars`, `locale`, `z-index-base`).
- Icon font: `theme/icon-font.ts` (base64 ttf + `loadKtIconFont()`), glyph map in `components/kt-icon/glyphs.ts`.
- i18n: `locale/` (`zh-CN`, `en-US`, `ktTranslate`, `useKtLocale`).
- easycom: components live at `uni_modules/kite-ui/components/kt-<name>/kt-<name>.uvue`, so `<kt-button>` etc. resolve automatically with `"easycom": { "autoscan": true }`.

Stage A components:

| Tag | Folder | Functional API |
| --- | --- | --- |
| `<kt-button>` | `components/kt-button` | — |
| `<kt-cell>` / `<kt-cell-group>` | `components/kt-cell`, `components/kt-cell-group` | — |
| `<kt-icon>` | `components/kt-icon` | — |
| `<kt-popup>` | `components/kt-popup` | — |
| `<kt-toast>` | `components/kt-toast` | `showToast` / `showLoadingToast` / `showSuccessToast` / `showFailToast` / `closeToast` |
| `<kt-dialog>` | `components/kt-dialog` | `showDialog` / `showConfirmDialog` / `closeDialog` |
| `<kt-config-provider>` | `components/kt-config-provider` | `ktGlobalConfig` |

## Usage

1. Copy `packages/components/uni_modules/kite-ui` into your project's `uni_modules/` (or install `@kite-ui/uni` once the npm mirror is verified on your HBuilderX version).
2. Import the theme variables once in `App.uvue`:

```vue
<style>
@import './uni_modules/kite-ui/theme/vars.scss';
</style>
```

3. Wrap page content in `<kt-config-provider>`:

```vue
<template>
  <kt-config-provider theme="auto" locale="zh-CN">
    <view class="page">...</view>
    <kt-toast></kt-toast>
    <kt-dialog></kt-dialog>
  </kt-config-provider>
</template>
```

4. Style with tokens only (`var(--kt-*)`), never hard-coded colors/radius/font sizes.

### Functional Toast / Dialog

uni-app x has no app-wide view layer, so there is no implicit global mount point. Mount one `<kt-toast></kt-toast>` and/or `<kt-dialog></kt-dialog>` on every page that calls `showToast()` / `showDialog()` / `showConfirmDialog()`. Both hosts read the shared reactive state in `composables/toast.ts` and `composables/dialog.ts`; component mode (`v-model:show`) and functional mode can share the same `<kt-dialog>` tag (`props.show` wins when bound).

### Icons

`loadKtIconFont()` is called by ConfigProvider on mount; calling it once in `App.uvue` `onLaunch` as well is recommended (the demo does). Icon colors accept any CSS color; pass `src` to fall back to an image.

## Web / H5 vs native build notes

- Scripts use the uni-app x TS SFC style (`<script setup lang="ts">`, `defineOptions`, `withDefaults(defineProps<T>())`), matching HBuilderX 5.26 蒸汽模式 defaults (see `packages/demo`).
- App CSS is a ucss subset: only class selectors, no pseudo-elements, no descendant combinators in component styles; `var()` with fallback is used (`var(--kt-safe-area-bottom, 0px)`).
- Safe-area tokens: `--kt-safe-area-top` / `--kt-safe-area-bottom` default to `var(--uni-safe-area-inset-*, env(safe-area-inset-*, 0px))`. A page shell can override them with a fixed px value when `env()` is unavailable.

## Verification status (honest)

Static checks done in this pass:

- `@vue/compiler-sfc` parse + template compile and esbuild TS transform over all 35 files in `packages/` — 0 errors.
- JSON validation (`tokens.json`, `icons.json`, `manifest.json`, `pages.json`, `theme.json`).

Not done yet (requires HBuilderX GUI/CLI with project open and real devices):

- H5 build, Android / iOS / HarmonyOS next builds, WeChat mini-program build.
- Device checks: `var(--kt-*)`, inline style variable sets, `page` / `.kt-theme-*` class switching, system theme listeners (`onAppThemeChange` / `onHostThemeChange`), `loadFontFace` base64 ttf, `position: fixed` layering against native navbar/tabbar, `transform` sheet animations, `env()` safe-area, `prefers-color-scheme` in App, `@touch*` press feedback.

The HBuilderX CLI in this environment reported "未检测到已打开的HBuilderX", so builds are deferred to a machine/session where HBuilderX can open `packages/demo` (see `packages/demo/README.md`).

## Directory map

```
packages/components/uni_modules/kite-ui/
  package.json                  uni_modules plugin metadata
  index.ts                      public exports (types + runtime helpers)
  theme/
    tokens.json                 token source (light / dark)
    tokens.ts                   generated: KT_TOKENS_LIGHT / KT_TOKENS_DARK / ktThemeStyle()
    vars.scss                   generated: page + .kt-theme-light / .kt-theme-dark + media fallback
    icon-font.ts                generated: base64 ttf + loadKtIconFont()
  locale/
    index.ts                    ktTranslate / useKtLocale
    lang/zh-CN.ts, lang/en-US.ts
  composables/
    config.ts                   global reactive config (theme / locale / zIndexBase)
    toast.ts                    reactive toast state + showToast(...) / closeToast()
    dialog.ts                   reactive dialog state + showDialog(...) / showConfirmDialog()
  components/
    kt-config-provider/
    kt-button/
    kt-cell/
    kt-cell-group/
    kt-icon/                    + glyphs.ts (generated)
    kt-popup/
    kt-toast/
    kt-dialog/
  static/fonts/kt-icon.ttf
```

## Known limitations (v1)

- `<kt-config-provider>` updates a module-level global config, so one provider per app is the expected setup.
- Popup/Dialog do not implement scroll locking or focus trapping (not reliable across uni-app x platforms); document per-platform behavior.
- Toast/Dialog close timers rely on `setTimeout`; verify when the page is backgrounded.
- `z-index` values are literals matching the token table (`--kt-z-index-*` documents intent); CSS `var()` in `z-index` is not used because support is uncertain.
