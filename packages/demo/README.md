# Kite UI Demo (HBuilderX project)

Minimal uni-app x HBuilderX project that exercises the stage A components on all five target platforms.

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
- `uni_modules/kite-ui` — Windows directory junction to `packages/components/uni_modules/kite-ui` (git-ignored; run `scripts/sync-demo-uni-modules.*` from the repo root or recreate with `mklink /J`)

## Run (HBuilderX >= 5.33, 蒸汽模式)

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
