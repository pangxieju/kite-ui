---
demoRoute: action-sheet
demoGroup: action-sheet
---

# ActionSheet

Bottom action sheet with option icon/subname/disabled/loading, title/description, cancel button, overlay close and bottom safe area, built on kt-popup.

Tags: `<kt-action-sheet>` · Group: Feedback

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
<kt-action-sheet
  v-model:show="show"
  :actions="actions"
  description="选择操作"
  cancel-text="取消"
  close-on-click-action
  @select="onSelect"
/>
```

## Demos {#demos}

### Basic usage {#demo-basic}

actions renders the options; close-on-click-action closes after click; select returns action and index.

<KtDemo title="Basic usage" route="action-sheet" group="action-sheet" block="basic">

```vue
<kt-action-sheet v-model:show="show" :actions="actions" close-on-click-action @select="onSelect" />
```

</KtDemo>

### Cancel button and description {#demo-cancel}

description appears above the options with a divider; cancel-text shows the cancel button and triggers cancel.

<KtDemo title="Cancel button and description" route="action-sheet" group="action-sheet" block="cancel">

```vue
<kt-action-sheet
  v-model:show="show"
  :actions="actions"
  description="描述文字"
  cancel-text="取消"
  close-on-click-action
  @select="onSelect"
  @cancel="onCancel"
/>
```

</KtDemo>

### Option status {#demo-status}

Supports icon, subname, color, disabled and loading; disabled or loading options ignore clicks.

<KtDemo title="Option status" route="action-sheet" group="action-sheet" block="status">

```vue
<kt-action-sheet
  v-model:show="show"
  :actions="[
    { name: '分享', icon: 'star', subname: '描述文字' },
    { name: '收藏', icon: 'delete', color: 'var(--kt-danger-color)' },
    { name: '禁用选项', disabled: true },
    { name: '加载中选项', loading: true },
  ]"
  cancel-text="取消"
/>
```

</KtDemo>

### Custom content and round {#demo-component}

title + default slot customize the panel; round defaults to true and safe-area-inset-bottom adapts the bottom inset.

<KtDemo title="Custom content and round" route="action-sheet" group="action-sheet" block="component">

```vue
<kt-action-sheet v-model:show="show" title="自定义内容" cancel-text="取消">
  <view style="padding: 16px">面板内容</view>
</kt-action-sheet>
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop                     | Description                                                     | Type                    | Default                                |
| ------------------------ | --------------------------------------------------------------- | ----------------------- | -------------------------------------- |
| `show`                   | Visibility, supports v-model:show.                              | `boolean`               | `false`                                |
| `title`                  | Header title; when empty the header (and close icon) is hidden. | `string`                | `''`                                   |
| `description`            | Description shown above the options.                            | `string`                | `''`                                   |
| `actions`                | Option list.                                                    | `KtActionSheetAction[]` | `() =&gt; [] as KtActionSheetAction[]` |
| `cancel-text`            | Cancel button text; when empty the cancel button is hidden.     | `string`                | `''`                                   |
| `closeable`              | Show the close icon in the header. Default true.                | `boolean`               | `true`                                 |
| `close-icon`             | Close icon name from the Kite icon set. Default 'close'.        | `string`                | `'close'`                              |
| `round`                  | Rounded top corners. Default true.                              | `boolean`               | `true`                                 |
| `overlay`                | Render the overlay behind the sheet. Default true.              | `boolean`               | `true`                                 |
| `close-on-click-overlay` | Close when the overlay is clicked. Default true.                | `boolean`               | `true`                                 |
| `close-on-click-action`  | Close the sheet after an option is clicked. Default false.      | `boolean`               | `false`                                |
| `safe-area-inset-bottom` | Add bottom safe-area padding. Default true.                     | `boolean`               | `true`                                 |
| `duration`               | Transition duration in seconds. Default 0.3.                    | `number`                | `0.3`                                  |
| `overlay-style`          | Custom overlay style.                                           | `string`                | `''`                                   |

All components also accept `custom-class` and `custom-style` (prefer uni-app X style isolation 2.0 `externalClass` for style extensions).

### Events {#events}

| Event            | Callback params                                           | Description                              |
| ---------------- | --------------------------------------------------------- | ---------------------------------------- |
| `update:show`    | `(value: boolean) =&gt; void`                             | v-model:show update                      |
| `select`         | `(action: KtActionSheetAction, index: number) =&gt; void` | Option clicked                           |
| `cancel`         | `() =&gt; void`                                           | Cancel button or close icon clicked      |
| `open / opened`  | `() =&gt; void`                                           | Opening starts / finishes                |
| `close / closed` | `() =&gt; void`                                           | Closing starts / finishes                |
| `clickOverlay`   | `() =&gt; void`                                           | Overlay clicked (close-on-click-overlay) |

### Slots {#slots}

| Name          | Scope                                         | Description |
| ------------- | --------------------------------------------- | ----------- |
| `default`     | Extra panel content after the option list     |
| `title`       | Custom title                                  |
| `description` | Custom description                            |
| `action`      | Custom option content (scope: action / index) |
| `cancel`      | Custom cancel button content                  |

### Methods {#methods}

_None_

### Type definitions {#types}

| Type                  | Source file                |
| --------------------- | -------------------------- |
| `KtActionSheetAction` | `kt-action-sheet/types.ts` |
| `KtActionSheetProps`  | `kt-action-sheet/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

| Name                                         | Default                    | Description                            |
| -------------------------------------------- | -------------------------- | -------------------------------------- |
| `--kt-action-sheet-max-height`               | `80%`                      | Panel maximum height                   |
| `--kt-action-sheet-header-height`            | `48px`                     | Header height                          |
| `--kt-action-sheet-header-font-size`         | `var(--kt-font-size-lg)`   | Header font size                       |
| `--kt-action-sheet-description-color`        | `var(--kt-text-color-2)`   | Description text color                 |
| `--kt-action-sheet-description-font-size`    | `var(--kt-font-size-md)`   | Description font size                  |
| `--kt-action-sheet-description-line-height`  | `var(--kt-line-height-md)` | Description line height                |
| `--kt-action-sheet-item-background`          | `var(--kt-background-2)`   | Option and cancel background           |
| `--kt-action-sheet-item-font-size`           | `var(--kt-font-size-lg)`   | Option font size                       |
| `--kt-action-sheet-item-line-height`         | `var(--kt-line-height-lg)` | Option line height                     |
| `--kt-action-sheet-item-text-color`          | `var(--kt-text-color)`     | Option text color                      |
| `--kt-action-sheet-item-disabled-text-color` | `var(--kt-text-color-3)`   | Disabled / loading option text color   |
| `--kt-action-sheet-item-icon-size`           | `18px`                     | Option icon size                       |
| `--kt-action-sheet-item-icon-margin-right`   | `var(--kt-padding-xs)`     | Option icon right margin               |
| `--kt-action-sheet-subname-color`            | `var(--kt-text-color-2)`   | Option subname color                   |
| `--kt-action-sheet-subname-font-size`        | `var(--kt-font-size-sm)`   | Option subname font size               |
| `--kt-action-sheet-subname-line-height`      | `var(--kt-line-height-sm)` | Option subname line height             |
| `--kt-action-sheet-close-icon-size`          | `22px`                     | Close icon size                        |
| `--kt-action-sheet-close-icon-color`         | `var(--kt-gray-5)`         | Close icon color                       |
| `--kt-action-sheet-close-icon-padding`       | `0 var(--kt-padding-md)`   | Close icon horizontal padding          |
| `--kt-action-sheet-cancel-text-color`        | `var(--kt-gray-7)`         | Cancel button text color               |
| `--kt-action-sheet-cancel-padding-top`       | `var(--kt-padding-xs)`     | Gap height above the cancel button     |
| `--kt-action-sheet-cancel-padding-color`     | `var(--kt-background)`     | Gap background above the cancel button |
| `--kt-action-sheet-loading-icon-size`        | `22px`                     | Loading option icon size               |

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Before device acceptance every platform uses the same status label; never write "passed".

| Platform            | Status                                 | Differences / Notes                                                                                                                                         |
| ------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android             | Implemented, pending device acceptance | Reuses kt-popup for fixed layering, transform motion, overlay and bottom safe area; scroll-view 80% max height and pressed states need device verification. |
| iOS                 | Implemented, pending device acceptance | Reuses kt-popup for fixed layering, transform motion, overlay and bottom safe area; scroll-view 80% max height and pressed states need device verification. |
| HarmonyOS next      | Implemented, pending device acceptance | Reuses kt-popup for fixed layering, transform motion, overlay and bottom safe area; scroll-view 80% max height and pressed states need device verification. |
| Web / H5            | Implemented, pending device acceptance | Reuses kt-popup for fixed layering, transform motion, overlay and bottom safe area; scroll-view 80% max height and pressed states need device verification. |
| WeChat Mini Program | Implemented, pending device acceptance | Reuses kt-popup for fixed layering, transform motion, overlay and bottom safe area; scroll-view 80% max height and pressed states need device verification. |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences from Vant 4 {#vant-diff}

Deliberate phase-1 decisions versus Vant 4 are maintained in the repository (`packages/components/README.md`, section "API differences vs Vant 4"). Component pages only reference the entry numbers.

| #   | Description                                                                                                                                                                       |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #15 | Reuses `&lt;kt-popup&gt;`; no `teleport` / `lock-scroll` / `close-on-popstate` / `before-close` / `z-index`; `close-icon` defaults to `close` (Kite icon set) instead of `cross`. |

## FAQ {#faq}

### Why is there no cancel button? {#faq-1}

Like Vant 4, the cancel button only renders when cancel-text or the #cancel slot is provided; an 8px gap (using --kt-action-sheet-cancel-padding-color) is rendered between options and the cancel button.

### Why is the default close icon close instead of cross? {#faq-2}

The Kite icon set names the close glyph close; pass close-icon with any built-in icon name to replace it. See API differences #15.

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
