---
demoRoute: skeleton
demoGroup: skeleton
---

# Skeleton

Tags: `<kt-skeleton>` · Group: Display

Skeleton placeholder with title, avatar, image, paragraph rows, round corners and opacity blink; loading reveals real content.

> Five platforms: Implemented, pending device acceptance (documentation verified · device testing pending). [Acceptance criteria](/en/compatibility)

## Import {#import}

Kite UI is distributed as a uni_modules package; components are registered automatically through easycom.

### uni_modules (recommended) {#import-uni}

```text
your-uni-app-x-project/
  uni_modules/
    kite-ui/
      components/  # easycom auto-registers <kt-*>
      theme/       # tokens.json -> vars.scss / tokens.ts
      locale/      # 39 language packs
      index.ts
```

```vue
<style>
@import "./uni_modules/kite-ui/theme/vars.scss";
</style>
```

### easycom (pages.json) {#import-easycom}

```json
{ "easycom": { "autoscan": true } }
```

### npm (experimental) {#import-npm}

```bash
pnpm add @kite-ui/uni
```

### Usage {#import-usage}

```vue
<kt-skeleton title :row="3"></kt-skeleton>
<kt-skeleton avatar title :row="2" round></kt-skeleton>
<kt-skeleton :loading="false"><view>Real content</view></kt-skeleton>
```

## Demos {#demos}

### Basic usage {#demo-basic}

title + row=3 makes the last row 60% wide by default; round enables pill corners.

<KtDemo title="Basic usage" route="skeleton" group="skeleton" block="basic">

```vue
<kt-skeleton title :row="3"></kt-skeleton>
<kt-skeleton title :row="2" round></kt-skeleton>
```

</KtDemo>

### Avatar and rows {#demo-avatar}

avatar + avatar-size + avatar-shape; content gets 8px top padding when an avatar is shown.

<KtDemo title="Avatar and rows" route="skeleton" group="skeleton" block="avatar">

```vue
<kt-skeleton avatar title :row="2" :avatar-size="40"></kt-skeleton>
<kt-skeleton avatar avatar-shape="square" title :row="2"></kt-skeleton>
```

</KtDemo>

### Image placeholder {#demo-image}

image shows a 96×96 image placeholder with the built-in icon; image-shape=round uses 24px radius.

<KtDemo title="Image placeholder" route="skeleton" group="skeleton" block="image">

```vue
<kt-skeleton image image-shape="round" title :row="2"></kt-skeleton>
<kt-skeleton image :image-size="64" :row="2"></kt-skeleton>
```

</KtDemo>

### Loading switch {#demo-loading}

loading=true shows the skeleton, loading=false renders the default slot; animate can be toggled.

<KtDemo title="Loading switch" route="skeleton" group="skeleton" block="loading">

```vue
<kt-skeleton :loading="loading" title :row="3">
  <text>Real content: list item title</text>
</kt-skeleton>
<kt-button type="primary" @click="loading = !loading">Toggle loading state</kt-button>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop           | Description                                                               | Type                    | Default    |
| -------------- | ------------------------------------------------------------------------- | ----------------------- | ---------- |
| `row`          | Number of paragraph placeholder rows. Default 0.                          | `number \| string`      | `0`        |
| `row-width`    | Width of each paragraph row. Number is px; default '100%' (last row 60%). | `KtSkeletonRowWidth`    | `'100%'`   |
| `round`        | Rounded corners on title and paragraph rows. Default false.               | `boolean`               | `false`    |
| `title`        | Show the title placeholder. Default false.                                | `boolean`               | `false`    |
| `title-width`  | Title width. Number is px; defaults to --kt-skeleton-title-width (40%).   | `string \| number`      | `'40%'`    |
| `avatar`       | Show the avatar placeholder. Default false.                               | `boolean`               | `false`    |
| `avatar-size`  | Avatar size. Number is px; default 32.                                    | `string \| number`      | `32`       |
| `avatar-shape` | Avatar shape: round (default) \| square.                                  | `KtSkeletonAvatarShape` | `'round'`  |
| `image`        | Show the image placeholder. Default false.                                | `boolean`               | `false`    |
| `image-size`   | Image size. Number is px; default 96.                                     | `string \| number`      | `96`       |
| `image-shape`  | Image shape: square (default) \| round.                                   | `KtSkeletonImageShape`  | `'square'` |
| `paragraph`    | Render paragraph rows when row &gt; 0. Default true.                      | `boolean`               | `true`     |
| `loading`      | Show the skeleton. When false, renders the default slot. Default true.    | `boolean`               | `true`     |
| `animate`      | Blink opacity animation. Default true.                                    | `boolean`               | `true`     |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

None

### Slots {#slots}

| Name       | Scope | Description                                        |
| ---------- | ----- | -------------------------------------------------- |
| `default`  | -     | Real content rendered when loading is false        |
| `loading`  | -     | Replaces the default skeleton when loading is true |
| `template` | -     | Replaces the avatar + content skeleton template    |
| `avatar`   | -     | Custom avatar placeholder                          |
| `title`    | -     | Custom title placeholder                           |
| `image`    | -     | Custom image placeholder                           |
| `row`      | -     | Custom paragraph row (scope: index)                |

### Methods {#methods}

None

### Type definitions {#types}

| Type                    | Source file            |
| ----------------------- | ---------------------- |
| `KtSkeletonAvatarShape` | `kt-skeleton/types.ts` |
| `KtSkeletonImageShape`  | `kt-skeleton/types.ts` |
| `KtSkeletonRowWidth`    | `kt-skeleton/types.ts` |
| `KtSkeletonProps`       | `kt-skeleton/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

| Name                                 | Default                  | Description                      |
| ------------------------------------ | ------------------------ | -------------------------------- |
| `--kt-skeleton-duration`             | `1.2s`                   | Blink animation duration         |
| `--kt-skeleton-paragraph-height`     | `16px`                   | Title and paragraph row height   |
| `--kt-skeleton-paragraph-background` | `var(--kt-active-color)` | Title and paragraph background   |
| `--kt-skeleton-paragraph-margin-top` | `var(--kt-padding-sm)`   | Gap between paragraph rows       |
| `--kt-skeleton-title-width`          | `40%`                    | Default title width              |
| `--kt-skeleton-avatar-size`          | `32px`                   | Default avatar size              |
| `--kt-skeleton-avatar-background`    | `var(--kt-active-color)` | Avatar background                |
| `--kt-skeleton-image-size`           | `96px`                   | Default image placeholder size   |
| `--kt-skeleton-image-radius`         | `24px`                   | Radius when image-shape is round |

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                                                           |
| ------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | Opacity animation and plain view styles only, no pseudo-elements or DOM measurement; per-platform rendering details need device verification. |
| iOS                 | Implemented, pending device acceptance | Opacity animation and plain view styles only, no pseudo-elements or DOM measurement; per-platform rendering details need device verification. |
| HarmonyOS next      | Implemented, pending device acceptance | Opacity animation and plain view styles only, no pseudo-elements or DOM measurement; per-platform rendering details need device verification. |
| Web / H5            | Accepted A (87fcdb4)                   | Opacity animation and plain view styles only, no pseudo-elements or DOM measurement; per-platform rendering details need device verification. |
| WeChat Mini Program | Implemented, pending device acceptance | Opacity animation and plain view styles only, no pseudo-elements or DOM measurement; per-platform rendering details need device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description |
| --- | ----------- |
| #14 |             |

## FAQ {#faq}

### Why are Title / Avatar / Paragraph / Image merged into one component? {#faq-1}

uni-app X does not have a global subcomponent registration mechanism; one kt-skeleton composes title / avatar / image / row / row-width and named slots with less setup. The difference from Vant's split components is documented in API differences #14.

### Can row-width be an array? {#faq-2}

Phase 1 supports a single width value (string | number) and defaults the last row to 60%; use the #row slot when rows need different widths.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
