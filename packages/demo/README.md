# Kite UI Demo (HBuilderX project)

Minimal uni-app X HBuilderX project that exercises the stage A components on all five target platforms.

## Layout

- `main.ts`, `App.uvue`, `manifest.json`, `pages.json`, `theme.json`, `uni.scss`
- `pages/index/index.uvue` — entry: theme / locale toggles + component list
- `pages/{button,cell,icon,popup,toast,dialog}/index.uvue` — one page per stage A component
- `pages/layout/index.uvue` — Row/Col/Space
- `pages/display/index.uvue` — Text/Divider/Tag/Badge
- `pages/media/index.uvue` — Image/Empty
- `pages/grid/index.uvue` — Grid/GridItem
- `pages/collapse/index.uvue` — Collapse/CollapseItem
- `pages/nav/index.uvue` — NavBar/Sticky
- `pages/tabs/index.uvue` — Tabs/Tab
- `pages/tabbar/index.uvue` — Tabbar/TabbarItem
- `uni_modules/kite-ui` — git-ignored **copy mirror** of `packages/components/uni_modules/kite-ui` (the source of truth lives in `packages/components/uni_modules/kite-ui`; never edit the copy). After changing any component run `pnpm sync:demo` from the repo root before running the demo in HBuilderX.

## Demo copy, language and theme

- All demo copy (page header/desc/note, block titles/descs, home cards, compatibility hints, inline results) lives in `common/demo-i18n.ts` (`zh-CN` / `en-US`) and must be rendered through `t(key)` / `demoT(key)` so it re-renders when the language changes. Do not hardcode Chinese in pages; `pnpm check:demo:i18n` fails on CJK outside comments, on key parity gaps and on empty translations.
- Nav bar titles in `pages.json` are neutral English fallbacks (e.g. `Button`, `Dialog`): `demo-page` replaces the runtime title with the translated page title after mount, so a Chinese literal there would flash on cold start. `check:demo:i18n` also rejects CJK in `pages.json` and `App.uvue`.
- Every dictionary key must be referenced by a page, a shared demo component, `common/*.ts` or the platform-key list; unused keys fail the check, so delete dead entries from both packs instead of leaving them around.
- The header buttons switch `demoState.theme` (`auto` → `light` → `dark`) and `demoState.locale` (`zh-CN` ↔ `en-US`). Both are persisted (`uni.setStorageSync`, plus `localStorage` on Web) and restored on the next launch.
- URL parameters win over storage for that page load and are not written back: the docs preview passes `theme`/`locale` inside the hash (`#/pages/button/index?theme=dark&locale=en-US`), which is the documented form. `?locale=en-US#/pages/button/index` is accepted as a fallback for hand-written links, and the hash form always wins over the query before the hash.

## H5 / playground build

- The H5 base path is kept in sync in two manifest fields: `web.router.base` (read by uni-app x 5.39 when emitting `index.html` asset URLs, producing `/kite-ui/playground/assets/...`) and `h5.router.base` (kept for compatibility). Both are `/kite-ui/playground/`.
- `manifest.json` ships the valid-format public placeholder `appid` `__UNI__0000001`. HBuilderX validates `appid` against the logged-in DCloud account, so before building / 发行 replace it locally with your own DCloud appid (HBuilderX: open `manifest.json` → 基础配置 → 重新获取 appid). Do **not** commit your personal appid.
- GUI: `发行 → 网站-H5`. CLI (with a running HBuilderX instance, e.g. 5.39): `cli publish web --project <absolute path to packages/demo>` writes `packages/demo/unpackage/dist/build/web` (`index.html` + `assets/`; git-ignored).
- Publish the build to the docs site with `pnpm playground:publish` from the repo root (pushes `docs-preview`; does not need an appid).

## Reproducible build script (recommended, no manual file edits)

`scripts/build-demo.mjs` builds the demo for H5 or mp-weixin from a clean checkout **without editing any tracked file by hand**. It temporarily replaces only the **root-level `appid`** in `packages/demo/manifest.json` with the value of the `KITE_DEMO_APPID` env var, then always restores it (success / failure / interrupt) and verifies `git diff -- packages/demo/manifest.json` is empty.

Prerequisites:

- HBuilderX >= 5.33. Windows uses `C:\Program Files\HBuilderX\cli.exe` by default (override with env `HBUILDERX_CLI`); macOS auto-detects `/Applications/HBuilderX.app/Contents/MacOS/cli`.
- Run `pnpm sync:demo` first to refresh the git-ignored component mirror.
- Start HBuilderX (the CLI connects to a running instance) and run the script with the same privilege level as HBuilderX (Windows needs sufficient rights / UAC).

Usage — `KITE_DEMO_APPID` must be **your own DCloud appid** (e.g. `__UNI__4495495`); never hardcode or commit a personal appid:

```bash
# h5  -> packages/demo/unpackage/dist/build/web   (base path /kite-ui/playground/)
KITE_DEMO_APPID=__UNI__4495495 node scripts/build-demo.mjs h5
# or: pnpm demo:build:h5

# mp-weixin -> packages/demo/unpackage/dist/build/mp-weixin
KITE_DEMO_APPID=__UNI__4495495 node scripts/build-demo.mjs mp-weixin
# or: pnpm demo:build:mp-weixin
```

Windows PowerShell: `$env:KITE_DEMO_APPID='__UNI__4495495'; node scripts/build-demo.mjs h5`; cmd: `set KITE_DEMO_APPID=__UNI__4495495 && node scripts/build-demo.mjs h5`.

Notes: only the root `appid` is changed; **`mp-weixin.appid` is left untouched** (`touristappid` does not affect compilation, only running/preview in WeChat DevTools, which reports APPID_ERROR). If `KITE_DEMO_APPID` is missing the script prints a clear error and exits non-zero.

## Run (HBuilderX >= 5.33, 蒸汽模式)

0. From the repo root run `pnpm sync:demo` first (creates/refreshes the git-ignored copy `packages/demo/uni_modules/kite-ui` from the source of truth `packages/components/uni_modules/kite-ui`; re-run it after every component change).
1. Open this folder in HBuilderX.
2. Run → Web (H5) first for a fast smoke check.
3. Run → Android / iOS / HarmonyOS next (App) and 微信开发者工具 for the device matrix.
4. Record results in the component pages' "兼容性说明" section / compatibility docs.

## What to verify per platform

- Token variables resolve (`var(--kt-*)`) on every component.
- The ConfigProvider theme toggle switches the whole page (light / dark) including nested components.
- Press feedback (no hover), disabled opacity 0.5, loading indicator.
- Popup positions + overlay click + exit animation; toast/dialog hosts on the page.
- Icon glyphs render after `loadKtIconFont()` (`kt-icon.ttf` via `uni.loadFontFace` base64).
- Safe-area bottom inset on bottom sheets.
