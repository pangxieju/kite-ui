---
demoRoute: pull-refresh
demoGroup: pull-refresh
---

# PullRefresh

Tags: `<kt-pull-refresh>` · Group: Feedback

Pull-to-refresh container; v-model controls loading, with pulling/loosing/loading/success text, pull displacement and rebound, and refresh / success events.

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
<kt-pull-refresh v-model="loading" @refresh="onRefresh" @success="onSuccess">
  <view>Pull to refresh (page scroll)</view>
</kt-pull-refresh>
```

## Demos {#demos}

### Basic usage {#demo-basic}

v-model controls loading; releasing emits `refresh` and rebounds with the success text.

<KtDemo title="Basic usage" route="pull-refresh" group="pull-refresh" block="basic">

```vue
<kt-pull-refresh v-model="loading" @refresh="onRefresh" @success="onSuccess">
  <view class="content">Pull to refresh (page scroll)</view>
</kt-pull-refresh>
```

</KtDemo>

### Inside a scroll-view {#demo-scroll-view}

Pass a `scroll-target` selector so the scroll offset can be read inside a scroll-view.

<KtDemo title="Inside a scroll-view" route="pull-refresh" group="pull-refresh" block="scroll-view">

```vue
<scroll-view class="scroll" scroll-y style="height: 220px">
  <kt-pull-refresh v-model="loading" scroll-target=".scroll" @refresh="onRefresh">
    <view style="padding: 16px">List item</view>
  </kt-pull-refresh>
</scroll-view>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop                 | Description                                                                                                                      | Type      | Default                   |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------- |
| `model-value`        | Loading state, supports v-model. Set false from the parent to finish a refresh.                                                  | `boolean` | `false`                   |
| `pulling-text`       | Text shown while pulling but before the threshold is reached.                                                                    | `string`  | `'Pull to refresh...'`    |
| `loosing-text`       | Text shown once the pull passes the threshold (release to refresh).                                                              | `string`  | `'Release to refresh...'` |
| `loading-text`       | Text shown while refreshing.                                                                                                     | `string`  | `'Loading...'`            |
| `success-text`       | Text shown briefly after the refresh finished.                                                                                   | `string`  | `'Refresh success'`       |
| `head-height`        | Height of the head area / resting offset in px. Default 50.                                                                      | `number`  | `50`                      |
| `threshold`          | Pull distance (px) required to trigger a refresh. Default 50.                                                                    | `number`  | `50`                      |
| `animation-duration` | Rebound animation duration in ms. Default 300.                                                                                   | `number`  | `300`                     |
| `success-duration`   | How long the success text stays visible in ms. Default 500.                                                                      | `number`  | `500`                     |
| `scroll-target`      | Selector of the scroll container when used inside a &lt;scroll-view&gt;; when omitted the page (viewport) scroll offset is used. | `string`  | `''`                      |
| `disabled`           | Disable pulling. Default false.                                                                                                  | `boolean` | `false`                   |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event               | Callback params            | Description                                 |
| ------------------- | -------------------------- | ------------------------------------------- |
| `update:modelValue` | `(value: boolean) => void` | v-model loading state update                |
| `refresh`           | `() => void`               | Released past the threshold, refresh starts |
| `success`           | `() => void`               | Success animation finished                  |

### Slots {#slots}

| Name      | Scope | Description             |
| --------- | ----- | ----------------------- |
| `default` | -     | Pull-to-refresh content |
| `head`    | -     | Custom head content     |

### Methods {#methods}

| Method      | Type | Description                        |
| ----------- | ---- | ---------------------------------- |
| `refresh()` | -    | Programmatically trigger a refresh |

### Type definitions {#types}

| Type                  | Source file                |
| --------------------- | -------------------------- |
| `KtPullRefreshStatus` | `kt-pull-refresh/types.ts` |
| `KtPullRefreshProps`  | `kt-pull-refresh/types.ts` |
| `KtPullRefreshExpose` | `kt-pull-refresh/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

| Name                                | Default                  | Description         |
| ----------------------------------- | ------------------------ | ------------------- |
| `--kt-pull-refresh-head-font-size`  | `var(--kt-font-size-sm)` | Head text font size |
| `--kt-pull-refresh-head-text-color` | `var(--kt-gray-6)`       | Head text color     |

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. This is a newly added component; all five platforms are "implemented, pending device acceptance" and must not be marked accepted before device testing.

| Platform            | Status                                 | Differences / Notes                                                                                                                                                                                                                        |
| ------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Android             | Implemented, pending device acceptance | Page scroll uses selectViewport().scrollOffset to check the top position asynchronously; inside a scroll-view pass scroll-target. Platforms that cannot report the scroll offset degrade to always allowing a pull from the top (grade B). |
| iOS                 | Implemented, pending device acceptance | Page scroll uses selectViewport().scrollOffset to check the top position asynchronously; inside a scroll-view pass scroll-target. Platforms that cannot report the scroll offset degrade to always allowing a pull from the top (grade B). |
| HarmonyOS next      | Implemented, pending device acceptance | Page scroll uses selectViewport().scrollOffset to check the top position asynchronously; inside a scroll-view pass scroll-target. Platforms that cannot report the scroll offset degrade to always allowing a pull from the top (grade B). |
| Web / H5            | Implemented, pending device acceptance | Page scroll uses selectViewport().scrollOffset to check the top position asynchronously; inside a scroll-view pass scroll-target. Platforms that cannot report the scroll offset degrade to always allowing a pull from the top (grade B). |
| WeChat Mini Program | Implemented, pending device acceptance | Page scroll offset is hard to read on mini programs; use a scroll-view + scroll-target to detect the top accurately (grade B).                                                                                                             |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                                                                                                                                                |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| #18 | PullRefresh reads the scroll offset asynchronously via selectViewport / scrollOffset (page or scroll-view); platforms that cannot report it degrade to always allowing a pull from the top |

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
