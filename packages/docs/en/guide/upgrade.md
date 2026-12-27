# Versions & upgrading

This page explains Kite UI versioning and upgrade notes. Kite UI is currently at `v0.1.0` and has followed common mobile component-library conventions since its first release, so Kite itself has no "v2 → v3 → v4" legacy. The "What's new in 4.0 / Upgrading from v2 / Upgrading from v3" sections below are organized around common ecosystem milestones, so teams migrating from other component libraries can read them side by side.

## What's new in 4.0 {#whats-new}

The design baseline and key conventions of Kite UI:

- **Naming and structure**: Kite components use the `kt-` prefix (for example `<kt-button>`), with Props / Events / Slots following unified naming conventions; see [API differences](/en/guide/api-differences).
- **Style variables**: A `--kt-*` CSS variable system supporting runtime theming and dark mode; see [Theming](/en/guide/theming) and [Dark Mode](/en/guide/dark-mode).
- **Functional components**: Imperative APIs such as `showToast`, `showNotify` and `showDialog` work out of the box.
- **i18n**: 39 built-in locales switched through `Locale`; see [Internationalization](/en/guide/i18n).

## Upgrading from v2 {#from-v2}

When migrating a Vue 2 codebase to Kite UI (Vue 3) note the following:

- **Framework baseline**: Move to the Vue 3 Composition API and `<script setup>`; Kite components auto-register via easycom, so no per-component imports are needed.
- **Component tags**: replace the source library's tags with `kt-*`, and adjust renamed or removed Props / Events per [API differences](/en/guide/api-differences).
- **Styles**: theme variables are migrated to the `--kt-*` prefix; see [Theming](/en/guide/theming).
- **Acceptance**: Five-platform capabilities and differences follow the [compatibility matrix](/en/compatibility).

## Upgrading from v3 {#from-v3}

Migrating a Vue 3 component library to Kite UI is a smaller step than from v2:

- **Tags and naming**: unify tags to `kt-*`; → `kt-*`; renamed items are listed in [API differences](/en/guide/api-differences).
- **Style variables**: switch to the `--kt-*` prefix; dark mode uses `html.dark` plus variable overrides, see [Dark Mode](/en/guide/dark-mode).
- **Imperative calls**: `Toast` / `Dialog` become standalone functions such as `showToast` / `showDialog`.
- **Cross-platform**: uni-app X uses UTS; the App side uses ucss (a CSS subset), so some web-only styles do not apply; see [Compatibility](/en/compatibility).

## Kite versioning {#versioning}

- Kite UI follows semantic versioning (SemVer) and manages changelogs with Changesets; see [Changelog](/en/changelog).
- Kite starts at `v0.x`, so it does not ship its own v2 / v3 migration guides; when migrating from other component libraries, use the two sections above.
- The single source for concrete API differences is [API differences](/en/guide/api-differences) and the [compatibility matrix](/en/compatibility).
