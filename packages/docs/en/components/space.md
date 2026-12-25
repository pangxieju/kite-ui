---
demoRoute: layout
demoGroup: space
---

# Space

Tags: `<kt-space>` · Group: Basic

Flex container controlling child spacing, with row/column direction, three sizes and alignment.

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
<kt-space size="large">
  <kt-button size="small">1</kt-button>
  <kt-button size="small">2</kt-button>
</kt-space>
```

## Demos {#demos}

### Size scale {#demo-sizes}

small 4 / default 8 / large 12.

<KtDemo title="Size scale" route="layout" group="space" block="sizes">

```vue
<kt-space size="small"><view>A</view><view>B</view></kt-space>
<kt-space><view>A</view><view>B</view></kt-space>
<kt-space size="large"><view>A</view><view>B</view></kt-space>
```

</KtDemo>

### Direction and alignment {#demo-direction}

`direction=column` stacks vertically, `align` controls cross-axis alignment, `wrap` allows wrapping.

<KtDemo title="Direction and alignment" route="layout" group="space" block="direction">

```vue
<kt-space direction="column" align="start">
  <kt-tag type="primary">Vertical A</kt-tag>
  <kt-tag type="success">Vertical B</kt-tag>
</kt-space>
<kt-space :size="8" wrap align="center">...</kt-space>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop        | Description                                                                             | Type               | Default     |
| ----------- | --------------------------------------------------------------------------------------- | ------------------ | ----------- |
| `direction` | Layout direction. Default "row".                                                        | `KtSpaceDirection` | `'row'`     |
| `size`      | Gap between children: small 4px, default 8px, large 12px, or a number in px. Default 8. | `KtSpaceSize`      | `'default'` |
| `align`     | Cross-axis alignment. Default "center".                                                 | `KtSpaceAlign`     | `'center'`  |
| `wrap`      | Allow wrapping (row direction). Default false.                                          | `boolean`          | `false`     |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

None

### Slots {#slots}

| Name      | Scope | Description    |
| --------- | ----- | -------------- |
| `default` | -     | Space children |

### Methods {#methods}

None

### Type definitions {#types}

| Type               | Source file         |
| ------------------ | ------------------- |
| `KtSpaceDirection` | `kt-space/types.ts` |
| `KtSpaceSize`      | `kt-space/types.ts` |
| `KtSpaceAlign`     | `kt-space/types.ts` |
| `KtSpaceProps`     | `kt-space/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                    | Differences / Notes                                                                                                                                                                                                                                                                                       |
| ------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance    | Based on CSS `gap`: available on the web; App steam mode requires HBuilderX &gt;= 5.33, otherwise spacing is 0 (use Row/Col gutter or margins).                                                                                                                                                           |
| iOS                 | Implemented, pending device acceptance    | Based on CSS `gap`: available on the web; App steam mode requires HBuilderX &gt;= 5.33, otherwise spacing is 0 (use Row/Col gutter or margins).                                                                                                                                                           |
| HarmonyOS next      | Implemented, pending device acceptance    | Based on CSS `gap`: available on the web; App steam mode requires HBuilderX &gt;= 5.33, otherwise spacing is 0 (use Row/Col gutter or margins).                                                                                                                                                           |
| Web / H5            | Accepted B (87fcdb4; P2 known difference) | P2 known difference: container computes to flex (source CSS is inline-flex; parent flex block-sifies it; visually equivalent on H5; historical, tracked); Based on CSS `gap`: available on the web; App steam mode requires HBuilderX &gt;= 5.33, otherwise spacing is 0 (use Row/Col gutter or margins). |
| WeChat Mini Program | Implemented, pending device acceptance    | Based on CSS `gap`: available on the web; App steam mode requires HBuilderX &gt;= 5.33, otherwise spacing is 0 (use Row/Col gutter or margins).                                                                                                                                                           |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description |
| --- | ----------- |
| #8  |             |

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
