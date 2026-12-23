---
layout: doc
pageClass: kt-home-doc
aside: false
outline: false
prev: false
next: false
editLink: false
lastUpdated: false
hero:
  name: Kite UI
  text: Component library for uni-app X
  tagline: Vant 4 design · five platforms · typed UTS
  image:
    src: /logo/logo-mark.svg
    alt: Kite UI
    width: 72
    height: 72
  actions:
    - theme: brand
      text: Get started
      link: /en/guide/getting-started
    - theme: alt
      text: Components
      link: /en/components/
    - theme: alt
      text: Compatibility
      link: /en/compatibility
features:
  - title: Five platforms
    details: One UTS/Vue codebase targeting Android, iOS, HarmonyOS next, Web/H5 and WeChat Mini Program, with per-component compatibility.
  - title: Vant 4 aligned
    details: Component naming, Props/Events/Slots and design tokens follow Vant 4, keeping migration cheap.
  - title: Typed UTS
    details: Components are written in UTS with type artifacts and editor diagnostics.
  - title: 30 component pages
    details: 30 components, each with demos, API, CSS variables and five-platform compatibility.
  - title: 39 language packs
    details: Switch with Locale.use / add; import per language, only zh-CN is bundled by default.
  - title: Open source
    details: MIT licensed, issues-driven, semantic versioning via Changesets.
---

<KtHomeIntro />

## Overview {#overview}

Kite UI is a mobile UI component library for <span class="kt-nowrap">uni-app X</span>. It gives teams a **Vant 4 style**, **type friendly**, **five-platform** set of components and design tokens.

> Status: all **30 components** are implemented and pass `pnpm check:components`; the demo compiles for WeChat Mini Program. **Web / H5 is accepted against build `7efd8ea` (2026-12-23); Android / iOS / HarmonyOS next / WeChat Mini Program device acceptance is still in progress.** The status label across the site is **implemented, pending device acceptance (documentation verified · device testing pending)**; the single source is `packages/components/COMPATIBILITY.md`.

## Features {#features}

- **One codebase, five platforms**: Android / iOS / HarmonyOS next / Web(H5) / WeChat Mini Program, tracked per component in the compatibility matrix.
- **Vant 4 aligned**: tags, APIs, CSS variables and token names match Vant 4 for easy migration.
- **Typed UTS**: type artifacts and editor diagnostics reduce platform runtime differences.
- **i18n**: 39 language packs with `Locale.use/add`; only zh-CN is bundled by default.

## Quick start {#quick-start}

```bash
# copy uni_modules then enable easycom
# pages.json -> "easycom": { "autoscan": true }
```

```vue
<template>
  <kt-config-provider theme="auto" locale="zh-CN">
    <kt-button type="primary">Primary</kt-button>
  </kt-config-provider>
</template>
```

Full steps: [Getting started](/en/guide/getting-started) and [Advanced usage](/en/guide/advanced).

## Status {#status}

| Item           | Value                                                                                    |
| -------------- | ---------------------------------------------------------------------------------------- |
| Version        | `v0.1.0`                                                                                 |
| Status         | Implemented, pending device acceptance (documentation verified · device testing pending) |
| Components     | 30 components                                                                            |
| Docs languages | 简体中文 / English                                                                       |
| Language packs | 39 (aligned with Vant 4)                                                                 |
| License        | MIT                                                                                      |

## Five platforms {#platforms}

| Platform            | Notes                                                                              |
| ------------------- | ---------------------------------------------------------------------------------- |
| Android             | Native App rendering; ucss is a CSS subset with flex layout                        |
| iOS                 | Native App rendering, shares the Android implementation                            |
| HarmonyOS next      | Separate platform track; some components/APIs are still being aligned              |
| Web / H5            | Browser rendering; docs demos and H5 acceptance                                    |
| WeChat Mini Program | Supported since HBuilderX 4.41+, Kite UI baseline >= 5.33; Skyline is experimental |

## Links {#links}

- [Getting started](/en/guide/getting-started)
- [Components](/en/components/)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- [Compatibility](/en/compatibility) · [API differences](/en/guide/api-differences)
- [Design resources](/en/guide/design-resources) · [Contributing](/en/guide/contributing)
- [GitHub](https://github.com/pangxieju/kite-ui) · [Issues](https://github.com/pangxieju/kite-ui/issues)

## License {#license}

Kite UI is released under the [MIT License](https://github.com/pangxieju/kite-ui/blob/main/LICENSE).
