# Compatibility

Kite UI lets you see **five-platform support** before choosing a component. This page defines the acceptance levels, the component matrix and known platform risks.

> Status: all 35 components (`KITE_COMPONENTS`) are **implemented**, pass the static checks (`pnpm check:components`) and the demo compiles for WeChat Mini Program. **Web / H5 is accepted against build `87fcdb4` (2026-12-23)**; **Android / iOS / HarmonyOS next / WeChat Mini Program remain implemented, pending device acceptance (documentation verified · device testing pending)** and must never say "passed". The single source for acceptance criteria and per-component items is `packages/components/COMPATIBILITY.md`.

## Platforms {#platforms}

Android · iOS · HarmonyOS next · Web / H5 · WeChat Mini Program

## Acceptance levels {#levels}

| Level | Criteria                                                                                      | Allowed                                  |
| ----- | --------------------------------------------------------------------------------------------- | ---------------------------------------- |
| A     | Compiles on all five platforms and core interactions pass on device with no known differences | Phase-1 target                           |
| B     | Usable on all five platforms, with documented differences and mitigations on some platforms   | Phase-1 target                           |
| C     | Unusable on a platform or blocked by a defect                                                 | Not allowed unlabelled; needs a fallback |

**Acceptance requirement**: all components reach A or B; any unlabelled C or difference fails acceptance.

## Component matrix {#matrix}

| #   | Component               | Tag                                    | Status                                                                  |
| --- | ----------------------- | -------------------------------------- | ----------------------------------------------------------------------- |
| 1   | Button                  | `<kt-button>`                          | Implemented, pending device acceptance                                  |
| 2   | Cell / CellGroup        | `<kt-cell>` / `<kt-cell-group>`        | Implemented, pending device acceptance                                  |
| 3   | Icon                    | `<kt-icon>`                            | Implemented, pending device acceptance                                  |
| 4   | Popup                   | `<kt-popup>`                           | Implemented, pending device acceptance                                  |
| 5   | Toast                   | `<kt-toast>`                           | Implemented, pending device acceptance                                  |
| 6   | Dialog                  | `<kt-dialog>`                          | Implemented, pending device acceptance                                  |
| 21  | ActionSheet             | `<kt-action-sheet>`                    | Implemented, pending device acceptance                                  |
| 22  | Loading                 | `<kt-loading>`                         | Implemented, pending device acceptance                                  |
| 23  | Notify                  | `<kt-notify>`                          | Implemented, pending device acceptance                                  |
| 7   | Layout (Row / Col)      | `<kt-row>` / `<kt-col>`                | Implemented, pending device acceptance                                  |
| 8   | Space                   | `<kt-space>`                           | Implemented, pending device acceptance                                  |
| 9   | Typography (Text)       | `<kt-text>`                            | Implemented, pending device acceptance                                  |
| 10  | Divider                 | `<kt-divider>`                         | Implemented, pending device acceptance                                  |
| 11  | Tag                     | `<kt-tag>`                             | Implemented, pending device acceptance                                  |
| 12  | Badge                   | `<kt-badge>`                           | Implemented, pending device acceptance                                  |
| 13  | Image                   | `<kt-image>`                           | Implemented, pending device acceptance                                  |
| 14  | Empty                   | `<kt-empty>`                           | Implemented, pending device acceptance                                  |
| 24  | Skeleton                | `<kt-skeleton>`                        | Implemented, pending device acceptance                                  |
| 15  | Grid / GridItem         | `<kt-grid>` / `<kt-grid-item>`         | Implemented, pending device acceptance                                  |
| 16  | Collapse / CollapseItem | `<kt-collapse>` / `<kt-collapse-item>` | Implemented, pending device acceptance; P2 additions pending acceptance |
| 17  | Sticky                  | `<kt-sticky>`                          | Implemented, pending device acceptance; P2 additions pending acceptance |
| 18  | NavBar                  | `<kt-navbar>`                          | Implemented, pending device acceptance                                  |
| 19  | Tabs / Tab              | `<kt-tabs>` / `<kt-tab>`               | Implemented, pending device acceptance; P2 additions pending acceptance |
| 20  | Tabbar / TabbarItem     | `<kt-tabbar>` / `<kt-tabbar-item>`     | Implemented, pending device acceptance                                  |
| 25  | Area                    | `<kt-area>`                            | Implemented, pending device acceptance                                  |
| 26  | ContactCard             | `<kt-contact-card>`                    | Implemented, pending device acceptance                                  |
| 27  | Coupon                  | `<kt-coupon>`                          | Implemented, pending device acceptance                                  |
| 28  | AddressEdit             | `<kt-address-edit>`                    | Implemented, pending device acceptance                                  |
| 29  | AddressList             | `<kt-address-list>`                    | Implemented, pending device acceptance                                  |
| 21  | ConfigProvider          | `<kt-config-provider>`                 | Implemented, pending device acceptance                                  |

> **Web / H5 acceptance (build `87fcdb4`, 2026-12-23)**: Chromium 153 headless at 360×900 DPR1 (sampling 320/390/520), 16 cases **15 A + 1 P2 (non-blocking), no FAIL (0 P0/P1)**; H5 signed off. Evidence highlights: cold and runtime theme switching (no reload), #20 multi-line ellipsis rows=1/2/3, dark brand colours equal light values, dark overlay rgba(0,0,0,0.7), the #1–#4 widgets, #21 Grid square 1:1, 2 P0 + 3 P1 regressions, embed without grey flash, i18n 0% CJK, #41 non-duplicated copy and frame=1 ≥480 hidden system page-head (P1 fixed) all pass (original QA evidence was not retained with the repository). The single Status column above reflects the overall all-platform state; **Android / iOS / HarmonyOS next / WeChat Mini Program remain pending device testing**.

> **P2 additions (#17 / #22)**: Tabs scroll-view horizontal scrolling / `type="card"` / sliding indicator, Collapse `v-model:active`, and Sticky `isFixed` + throttled `scroll` event were **not re-accepted against the `87fcdb4` baseline**. Their cross-platform differences are recorded at grade B: the Tabs indicator relies on async `createSelectorQuery` and falls back to a static indicator where unavailable; Sticky `isFixed` comes only from an async `createIntersectionObserver` sentinel and `scrollTop` from a ~200ms throttled async `scrollOffset` poll, keeping `isFixed=false` and emitting no `scroll` where the APIs are unavailable. Detailed notes are in the Chinese matrix rows 16 / 17 / 19 and the component pages.

## Known platform risks {#risks}

| Platform                                                      | Risk                                                                                                                                                                                                                                                      | Mitigation                                                                                                                                             |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| WeChat Mini Program                                           | Platform requires HBuilderX 4.41+ but the Kite UI baseline is >= 5.33; only WeChat/Alipay supported; Skyline experimental; logic/view layers separated                                                                                                    | No synchronous DOM measurement; Skyline not the default acceptance path                                                                                |
| Toolchain / HBuilderX                                         | Baseline >= 5.33 (steam mode); 5.26 and below unsupported; `kt-space` CSS `gap` on App requires 5.33+                                                                                                                                                     | Upgrade to 5.33+ and record the version in PRs                                                                                                         |
| kt-empty illustration                                         | Custom 160×160 illustration (`static/empty/empty-{light,dark}@3x.png`, theme-aware, no CSS filter), no third-party artwork                                                                                                                                | Verify rendering, dark switching and `image` / `#image` replacement                                                                                    |
| HarmonyOS next                                                | Separate platform track; some components/APIs are still being aligned                                                                                                                                                                                     | Verify per component; mark B or provide a fallback                                                                                                     |
| App (Android/iOS)                                             | Native rendering, **ucss is a CSS subset**, default flex; no browser-only selectors                                                                                                                                                                       | Use the supported ucss subset and `--kt-*` variables; use `externalClass`                                                                              |
| Web / H5                                                      | Full browser capability; risk of using DOM/Web APIs that break other platforms                                                                                                                                                                            | No browser-only DOM APIs in components; CI and review enforce this                                                                                     |
| Dark mode                                                     | System-theme support differs per platform                                                                                                                                                                                                                 | Consume `--kt-*` tokens; explicit `.kt-theme-dark` fallback                                                                                            |
| i18n                                                          | Fonts and text lengths differ per platform                                                                                                                                                                                                                | Built-in `zh-CN` / `en-US` + 39 packs; no absolute pixel assumptions                                                                                   |
| Web / H5 (acceptance baseline)                                | Build `87fcdb4` (2026-12-23) passes H5 sampling (Chromium 153 headless 360×900 DPR1, sampling 320/390/520), 16 cases 15 A + 1 P2, no FAIL                                                                                                                 | Web/H5 accepted (A; Space is B); Android / iOS / HarmonyOS next / WeChat Mini Program remain pending device testing                                    |
| Known difference · Space container display (P2, non-blocking) | H5 computes to flex (source CSS is inline-flex, parent flex blockifies it, visually equivalent), historical                                                                                                                                               | Recorded as a known difference under accepted B; tracked, not claimed as fixed                                                                         |
| P2 additions (#17 / #22, grade B)                             | Tabs scroll-view horizontal scrolling / card / sliding indicator depend on async createSelectorQuery; Sticky isFixed / throttled scroll depend on async createIntersectionObserver and scrollOffset polling; Collapse v-model:active needs no measurement | Degrade to a static indicator, or keep isFixed=false and emit no scroll, where the APIs are unavailable; backfill after per-platform device acceptance |

## Related {#related}

- Acceptance checklist: `docs/compatibility/acceptance.md`
- Version and release: `docs/architecture/branching-and-release.md`
- Architecture: `docs/architecture/engineering-spec.md`
- API differences: [API differences](/en/guide/api-differences)
