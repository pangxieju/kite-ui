# API Differences vs Vant 4

Phase 1 takes uni-app X (Android / iOS / HarmonyOS next / Web / WeChat Mini Program, HBuilderX >= 5.33 steam mode) feasibility into account and makes deliberate trade-offs versus Vant 4.

**Single source (details, reasons and future plans)**: [`packages/components/README.md` → API differences vs Vant 4 (phase 1)](https://github.com/pangxieju/kite-ui/blob/main/packages/components/README.md#与-vant-4-的-api-差异首期). This page is an index only; component pages reference the entry numbers.

## Differences {#diff-table}

| #   | Difference                           | Summary                                                                                                                                                                                                           |
| --- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Collapse `v-model`                   | Array is always `string[]`; accordion also offers a single-value `v-model:active` alongside it (no union type)                                                                                                    |
| 2   | Tabs / Tabbar `v-model` names        | Always `string`                                                                                                                                                                                                   |
| 3   | Tabs layout and indicator            | Horizontally scrollable `scroll-view` tab bar (no per-screen limit), `type="card"` and sliding indicator; falls back to a static indicator where measurement is unavailable (B level); no swipeable               |
| 4   | Tabbar mode                          | `v-model` controlled only, no `route` mode; `fixed` and `placeholder` default to true                                                                                                                             |
| 5   | NavBar height                        | Fixed 46px, no dynamic measurement or scroll gradient                                                                                                                                                             |
| 6   | Sticky                               | `position: sticky`; unsupported platforms degrade to normal flow; adds a throttled `scroll` event `{ scrollTop, isFixed }` (async observer + polling, B level)                                                    |
| 7   | Grid square and borders              | `square` uses `padding-top: 100%` (`min-height: 88px` fallback); borders are a frame plus item borders                                                                                                            |
| 8   | Space spacing                        | flex + CSS `gap`; App steam mode requires HBuilderX >= 5.33                                                                                                                                                       |
| 9   | Typography ellipsis                  | Supports single-line `ellipsis` and rows>1 multi-line ellipsis via native `max-lines`; unsupported platforms degrade to single-line (B level); `type` single value                                                |
| 10  | Empty illustration                   | Custom 160×160 illustration that switches light/dark assets with the theme (no CSS filter); replace with `image` / `#image`                                                                                       |
| 11  | Tabs gesture switching               | Not implemented in phase 1 (tap only)                                                                                                                                                                             |
| 12  | Popup close icon position            | Supports closeable / close-icon; the close icon is fixed to the top-right corner without close-icon-position                                                                                                      |
| 13  | Loading types and implementation     | Adds `dots` and `text`; `circular` reuses the kt-icon ring style (border rotation, no SVG)                                                                                                                        |
| 14  | Skeleton component shape             | Merges Title/Avatar/Paragraph/Image into one component's props and slots; `row-width` single value; opacity animation only                                                                                        |
| 15  | Notify host and extensions           | Functional API needs a page host; adds `safe-area-inset-top` and optional `overlay`; no `lock-scroll`/`teleport`/`z-index`                                                                                        |
| 16  | ActionSheet implementation           | Reuses kt-popup; no `teleport`/`lock-scroll`/`close-on-popstate`/`before-close`/`z-index`; `close-icon` defaults to close                                                                                         |
| 17  | SwipeCell slide cell                 | Action widths use left-width / right-width when provided, otherwise measured asynchronously with createSelectorQuery; vertical scroll uses direction locking                                                      |
| 18  | PullRefresh                          | Reads scroll offset asynchronously via selectViewport / scrollOffset; platforms that cannot report it degrade to always allow a pull from the top                                                                 |
| 19  | Form validate return and triggers    | `validate(name?)` returns `Promise<{ valid, errors }>` and never rejects; `name` single string only; no `colon`/`scrollToErrorPosition`/`submitOnEnter`; `required` boolean only; `scrollToError` 12px top margin |
| 20  | Field rules and custom validation    | `rules` are pure data (`pattern` string no flags, `message` string only, `trigger` single enum); custom validation uses separate `validator`/`asyncValidator`; disabled/readonly OR, showErrorMessage ANDs        |
| 21  | Field modelValue / autosize / events | `modelValue` always string; `autosize` boolean only plus min/max height; `focus`/`blur` pass a string value; `clearIcon` defaults to close                                                                        |
| 22  | Input component shape                | `kt-input` is a thin `kt-field` wrapper with no label/rules/validation/error; forwards only a subset of input props and events                                                                                    |

> Disagree with an entry or want it in phase 2? Open a [GitHub issue](https://github.com/pangxieju/kite-ui/issues) (phase-2 follow-ups are tracked in issues #17–#22).

## Related {#related}

- [Components](/en/components/)
- [Compatibility](/en/compatibility)
- [Theming](/en/guide/theming)
