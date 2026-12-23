# Versions & upgrading

This page explains how Kite UI maps to Vant 4 versions and what to watch for when migrating from Vant 2 / Vant 3 to Kite UI. Kite UI is currently at `v0.1.0` and has aligned with the **Vant 4** design language and naming since its first release, so Kite itself has no "v2 → v3 → v4" legacy. The "What's new in 4.0 / Upgrading from v2 / Upgrading from v3" sections below refer to **Vant ecosystem** milestones, so teams migrating from older Vant projects can read them side by side.

## What's new in 4.0 {#whats-new}

Vant 4 is the design baseline for Kite UI. Key changes and how Kite maps them:

- **Naming and structure**: Kite components use the `kt-` prefix (for example `<kt-button>`), with Props / Events / Slots aligned to Vant 4; see [API differences from Vant 4](/en/guide/api-differences).
- **Style variables**: A `--kt-*` CSS variable system (one-to-one with Vant 4's `--van-*`), supporting runtime theming and dark mode; see [Theming](/en/guide/theming) and [Dark Mode](/en/guide/dark-mode).
- **Functional components**: Imperative APIs such as `showToast`, `showNotify` and `showDialog` follow Vant 4.
- **i18n**: 39 built-in locales switched through `Locale`; see [Internationalization](/en/guide/i18n).

## Upgrading from v2 {#from-v2}

Vant 2 is based on Vue 2; when migrating to Kite UI (Vue 3 + Vant 4 style) note the following:

- **Framework baseline**: Move to the Vue 3 Composition API and `<script setup>`; Kite components auto-register via easycom, so no per-component imports are needed.
- **Component tags**: `van-*` → `kt-*`, and adjust renamed or removed Props / Events per [API differences from Vant 4](/en/guide/api-differences).
- **Styles**: `--van-*` theme variables are renamed to `--kt-*`; see [Theming](/en/guide/theming).
- **Acceptance**: Five-platform capabilities and differences follow the [compatibility matrix](/en/compatibility).

## Upgrading from v3 {#from-v3}

Vant 3 is based on Vue 3, so migrating to Kite UI is a smaller step than from v2:

- **Tags and naming**: `van-*` → `kt-*`; most Props / Events match Vant 3, with renamed items listed in [API differences from Vant 4](/en/guide/api-differences).
- **Style variables**: Switch from `--van-*` to `--kt-*`; dark mode uses `html.dark` plus variable overrides, see [Dark Mode](/en/guide/dark-mode).
- **Imperative calls**: `Toast` / `Dialog` become standalone functions such as `showToast` / `showDialog`, matching Vant 4.
- **Cross-platform**: uni-app X uses UTS; the App side uses ucss (a CSS subset), so some web-only styles do not apply; see [Compatibility](/en/compatibility).

## Kite versioning {#versioning}

- Kite UI follows semantic versioning (SemVer) and manages changelogs with Changesets; see [Changelog](/en/changelog).
- Because Kite starts at `v0.x` and aligns directly with Vant 4, it does not ship its own v2 / v3 migration guides; if your project comes from Vant 2 / Vant 3, use the two sections above.
- The single source for concrete Vant API differences is [API differences from Vant 4](/en/guide/api-differences) and the [compatibility matrix](/en/compatibility).
