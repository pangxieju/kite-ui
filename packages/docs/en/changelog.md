# Changelog

This page mirrors the important changes from the root `CHANGELOG.md`. Version numbers and entries are maintained by [Changesets](https://github.com/changesets/changesets) at release time; see [GitHub Releases](https://github.com/pangxieju/kite-ui/releases) for the full history.

## 0.1.0 (foundation + 20 phase-1 components) {#v010}

### Components and foundation {#v010-components}

- P0 foundation: design tokens `theme/tokens.json` generate `vars.scss`, `tokens.ts` (`KT_TOKENS_LIGHT` / `KT_TOKENS_DARK` / `ktThemeStyle`) and the docs `kt-tokens.css`.
- `<kt-config-provider>` unifies theme (`light | dark | auto`), `theme-vars`, `locale` and `z-index-base`.
- Icon set `@kite-ui/icons` + built-in icon font `loadKtIconFont()`; i18n ships 39 language packs (zh-CN bundled by default).
- All 20 phase-1 components implemented, including functional Toast/Dialog APIs.
- `kt-empty` ships a 160×160 light/dark illustration that follows the resolved theme (no CSS filter).
- Status: implemented and passing `pnpm check:components`; five-platform device acceptance in progress — label **implemented, pending device acceptance**; never write "passed". The 11 phase-1 API trade-offs are in `packages/components/README.md`.
- HBuilderX baseline **>= 5.33 (steam mode)**.

### Distribution and engineering {#v010-engineering}

- Source of truth `packages/components/uni_modules/kite-ui`; `pnpm sync:demo` syncs into `packages/demo` (gitignored).
- `@kite-ui/uni` npm is an experimental secondary distribution; `pnpm build:npm` validates the manifest.
- Docs site: full bilingual (zh at `/`, en at `/en/`), 21 component pages, phone simulator, local search per language, design resources page; CI checks for i18n pairing, anchors, locale keys and dead links.
- Demo project: shared `demo-page` / `demo-block` / compatibility block and a module-level `demo-settings` store that keeps theme and locale across pages.
