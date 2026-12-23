# Compatibility

Kite UI lets you see **five-platform support** before choosing a component. This page defines the acceptance levels, the phase-1 component matrix and known platform risks.

> Status: all 20 phase-1 components are **implemented**, pass the static checks (`pnpm check:components`) and the demo compiles for WeChat Mini Program. **Five-platform device acceptance is in progress**; before acceptance every cell is **implemented, pending device acceptance (documentation verified · device testing pending)** and must never say "passed". After acceptance the component team updates each cell to **A / B / C**. The single source for acceptance criteria and per-component items is `packages/components/COMPATIBILITY.md`.

## Platforms {#platforms}

Android · iOS · HarmonyOS next · Web / H5 · WeChat Mini Program

## Acceptance levels {#levels}

| Level | Criteria                                                                                      | Allowed                                             |
| ----- | --------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| A     | Compiles on all five platforms and core interactions pass on device with no known differences | Phase-1 target                                      |
| B     | Usable on all five platforms, with documented differences and mitigations on some platforms   | Phase-1 target                                      |
| C     | Unusable on a platform or blocked by a defect                                                 | Not allowed unlabelled in phase 1; needs a fallback |

**Phase-1 requirement**: all 20 phase-1 components (plus the 4 phase-2 widgets in this PR) reach A or B; any unlabelled C or difference fails acceptance.

## Component matrix {#matrix}

| #   | Component               | Tag                                    | Status                                 |
| --- | ----------------------- | -------------------------------------- | -------------------------------------- |
| 1   | Button                  | `<kt-button>`                          | Implemented, pending device acceptance |
| 2   | Cell / CellGroup        | `<kt-cell>` / `<kt-cell-group>`        | Implemented, pending device acceptance |
| 3   | Icon                    | `<kt-icon>`                            | Implemented, pending device acceptance |
| 4   | Popup                   | `<kt-popup>`                           | Implemented, pending device acceptance |
| 5   | Toast                   | `<kt-toast>`                           | Implemented, pending device acceptance |
| 6   | Dialog                  | `<kt-dialog>`                          | Implemented, pending device acceptance |
| 21  | ActionSheet             | `<kt-action-sheet>`                    | Implemented, pending device acceptance |
| 22  | Loading                 | `<kt-loading>`                         | Implemented, pending device acceptance |
| 23  | Notify                  | `<kt-notify>`                          | Implemented, pending device acceptance |
| 7   | Layout (Row / Col)      | `<kt-row>` / `<kt-col>`                | Implemented, pending device acceptance |
| 8   | Space                   | `<kt-space>`                           | Implemented, pending device acceptance |
| 9   | Typography (Text)       | `<kt-text>`                            | Implemented, pending device acceptance |
| 10  | Divider                 | `<kt-divider>`                         | Implemented, pending device acceptance |
| 11  | Tag                     | `<kt-tag>`                             | Implemented, pending device acceptance |
| 12  | Badge                   | `<kt-badge>`                           | Implemented, pending device acceptance |
| 13  | Image                   | `<kt-image>`                           | Implemented, pending device acceptance |
| 14  | Empty                   | `<kt-empty>`                           | Implemented, pending device acceptance |
| 24  | Skeleton                | `<kt-skeleton>`                        | Implemented, pending device acceptance |
| 15  | Grid / GridItem         | `<kt-grid>` / `<kt-grid-item>`         | Implemented, pending device acceptance |
| 16  | Collapse / CollapseItem | `<kt-collapse>` / `<kt-collapse-item>` | Implemented, pending device acceptance |
| 17  | Sticky                  | `<kt-sticky>`                          | Implemented, pending device acceptance |
| 18  | NavBar                  | `<kt-navbar>`                          | Implemented, pending device acceptance |
| 19  | Tabs / Tab              | `<kt-tabs>` / `<kt-tab>`               | Implemented, pending device acceptance |
| 20  | Tabbar / TabbarItem     | `<kt-tabbar>` / `<kt-tabbar-item>`     | Implemented, pending device acceptance |
| 21  | ConfigProvider          | `<kt-config-provider>`                 | Implemented, pending device acceptance |

## Known platform risks {#risks}

| Platform              | Risk                                                                                                                                                   | Mitigation                                                                |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| WeChat Mini Program   | Platform requires HBuilderX 4.41+ but the Kite UI baseline is >= 5.33; only WeChat/Alipay supported; Skyline experimental; logic/view layers separated | No synchronous DOM measurement; Skyline not the default acceptance path   |
| Toolchain / HBuilderX | Baseline >= 5.33 (steam mode); 5.26 and below unsupported; `kt-space` CSS `gap` on App requires 5.33+                                                  | Upgrade to 5.33+ and record the version in PRs                            |
| kt-empty illustration | Custom 120×120 illustration (`static/empty/empty-{light,dark}@3x.png`, theme-aware, no CSS filter), not Vant artwork                                   | Verify rendering, dark switching and `image` / `#image` replacement       |
| HarmonyOS next        | Separate platform track; some components/APIs are still being aligned                                                                                  | Verify per component; mark B or provide a fallback                        |
| App (Android/iOS)     | Native rendering, **ucss is a CSS subset**, default flex; no browser-only selectors                                                                    | Use the supported ucss subset and `--kt-*` variables; use `externalClass` |
| Web / H5              | Full browser capability; risk of using DOM/Web APIs that break other platforms                                                                         | No browser-only DOM APIs in components; CI and review enforce this        |
| Dark mode             | System-theme support differs per platform                                                                                                              | Consume `--kt-*` tokens; explicit `.kt-theme-dark` fallback               |
| i18n                  | Fonts and text lengths differ per platform                                                                                                             | Built-in `zh-CN` / `en-US` + 39 packs; no absolute pixel assumptions      |

## Related {#related}

- Acceptance checklist: `docs/compatibility/acceptance.md`
- Version and release: `docs/architecture/branching-and-release.md`
- Architecture: `docs/architecture/engineering-spec.md`
- API differences vs Vant 4: [API differences](/en/guide/api-differences)
