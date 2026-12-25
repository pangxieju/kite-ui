# Components

Kite UI ships **30 documented components** (29 components including subcomponents, plus ConfigProvider), aligned with Vant 4 in naming and visuals, using the `kt-` tag prefix and `--kt-*` CSS variables. The source of truth is `packages/components/uni_modules/kite-ui`; all components are **implemented**.

> Status label across the site: **implemented, pending device acceptance (documentation verified · device testing pending)**. Phase 1 requires all five platforms (Android / iOS / HarmonyOS next / Web(H5) / WeChat Mini Program) to reach A or B; never write "passed". The single source for definitions, capability items (C1–C19) and per-component items is `packages/components/COMPATIBILITY.md`; results are filled into [Compatibility](/en/compatibility).

## Component cards {#cards}

<ComponentGrid />

## Groups {#groups}

| Group      | Components                                                                                     |
| ---------- | ---------------------------------------------------------------------------------------------- |
| Basic      | Button, Cell / CellGroup, ConfigProvider, Icon, Image, Layout (Row / Col), Popup, Space, Toast |
| Form       | Form / Field, Input                                                                            |
| Feedback   | ActionSheet, Dialog, Loading, Notify                                                           |
| Display    | Badge, Collapse / CollapseItem, Divider, Empty, Skeleton, Sticky, Tag, Typography (Text)       |
| Navigation | Grid / GridItem, NavBar, Tabs / Tab, Tabbar / TabbarItem                                       |
| Business   | Phase 2 (AddressEdit, ContactCard, Coupon, etc.)                                               |

## Component pages {#component-pages}

Each component has its own page (listed per group in the sidebar): import + code demos + Props / Events / Slots / Methods / Type definitions + CSS variables + five-platform compatibility + API differences vs Vant 4 + FAQ. Examples: [Button](/en/components/button), [Popup](/en/components/popup), [Tabs](/en/components/tabs).

> Device screenshots and per-platform results are filled in after five-platform acceptance (issues #15, #9).

## Foundation capabilities (not counted as components) {#base}

- Design tokens / theme variables (`--kt-*`) and dark mode (`theme/tokens.json` → `vars.scss` / `tokens.ts`).
- ConfigProvider (`<kt-config-provider>`, `theme` / `locale` / `theme-vars` / `z-index-base`).
- Icon set (`@kite-ui/icons` + built-in icon font, consumed by `<kt-icon>`).
- i18n (39 language packs; `Locale.use` / `Locale.add` / `useCurrentLang`).
- easycom configuration, build and type artifacts (`@kite-ui/uni`).

## API conventions {#api-conventions}

- Tags: `kt-` prefix, kebab-case, auto-registered via easycom.
- Props: kebab-case; two-way binding via `v-model` / `v-model:xxx`.
- Events: emitted; slots: named slots.
- Styles: `custom-class` / `custom-style` (kebab-case attributes normalize to `customClass` / `customStyle`; `externalClass` requires style isolation 2.0 and is not supported in phase 1); no browser-only DOM/Web APIs.

## Related {#related}

- [Compatibility](/en/compatibility)
- [API differences vs Vant 4](/en/guide/api-differences)
- [Getting started](/en/guide/getting-started)
- [Theming](/en/guide/theming)
