---
demoRoute: business
demoGroup: contact-card
---

# ContactCard

Tags: `<kt-contact-card>` · Group: Business

Contact info card: name / tel / note with edit affordance, plus an add-contact placeholder card.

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
<kt-contact-card name="Wang Xiaoming" tel="13800000000" info="wangxm@example.com" @edit="onEdit" />
<kt-contact-card type="add" @click="onAdd" />
```

## Demos {#demos}

### Contact card {#demo-contact}

Editable contact card and an add-contact placeholder; emits edit / click respectively.

<KtDemo title="Contact card" route="business" group="contact-card" block="contact">

```vue
<kt-contact-card
  name="Wang Xiaoming"
  tel="13800000000"
  info="wangxm@example.com"
  @edit="onContactEdit"
/>
<kt-contact-card type="add" @click="onContactClick" />
```

</KtDemo>

Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.

## API {#api}

### Props {#props}

| Prop       | Description                                                                           | Type              | Default  |
| ---------- | ------------------------------------------------------------------------------------- | ----------------- | -------- |
| `type`     | Contact type: "add" renders an add-contact placeholder card. Default "edit".          | `'edit' \| 'add'` | `'edit'` |
| `name`     | Contact name.                                                                         | `string`          | `''`     |
| `tel`      | Contact phone number.                                                                 | `string`          | `''`     |
| `info`     | Extra info line, e.g. "123456@example.com".                                           | `string`          | `''`     |
| `editable` | Card is editable: shows the edit icon and emits edit/click. Default true (edit type). | `boolean`         | `true`   |

All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).

### Events {#events}

| Event   | Callback params   | Description                                 |
| ------- | ----------------- | ------------------------------------------- |
| `click` | `(event) => void` | Card tapped (both add and editable cards)   |
| `edit`  | `(event) => void` | Tapped in editable mode (card or edit icon) |

### Slots {#slots}

| Name      | Scope | Description                                              |
| --------- | ----- | -------------------------------------------------------- |
| `default` | -     | Add-card label (takes precedence over the built-in text) |
| `info`    | -     | Note line content (takes precedence over the info prop)  |

### Methods {#methods}

None

### Type definitions {#types}

| Type                 | Source file                |
| -------------------- | -------------------------- |
| `KtContactCardProps` | `kt-contact-card/types.ts` |

## Theming {#theming}

Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.

This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.

See [Theming](/en/guide/theming) for the complete token table.

## Five-platform compatibility {#compatibility}

The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.

| Platform            | Status                                 | Differences / Notes |
| ------------------- | -------------------------------------- | ------------------- |
| Android             | Implemented, pending device acceptance | —                   |
| iOS                 | Implemented, pending device acceptance | —                   |
| HarmonyOS next      | Implemented, pending device acceptance | —                   |
| Web / H5            | Accepted A (87fcdb4)                   | —                   |
| WeChat Mini Program | Implemented, pending device acceptance | —                   |

Status definitions and acceptance criteria: [Compatibility](/en/compatibility).

## API differences {#api-diff}

Deliberate phase-1 API decisions are maintained in the repository (`packages/components/README.md`, section "API differences (phase 1)"). Component pages only reference the entry numbers.

This component has no component-specific differences beyond the shared phase-1 list; see [API differences](/en/guide/api-differences).

## Related {#related}

- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)
- Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)
