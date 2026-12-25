# Design Resources

Brand marks, illustrations, design tokens and component design guidelines for Kite UI. Every asset can be downloaded for product, marketing and development use — please follow the usage rules below. All assets are local files; no third-party CDN.

## Logo {#logo}

The Kite UI mark follows the Vant 4 logo style: multi-facet linear gradients, no tile, no outline. An upright kite with four gradient facets, a white cross-frame and a segmented tail with three bow diamonds — unmistakably a kite. Rotated 45° counter-clockwise around the center and scaled so its bounding box fills 94% of the canvas, the mark visually fills the square (the tail bows trail to the bottom-right). Three sets: light, dark and mono. Prefer SVG; PNG is provided where SVG is not supported.

<div class="kt-resource-row">
  <div class="kt-resource-card">
    <div class="kt-logo-preview"><KtAsset path="/logo/logo-lockup-light.svg" alt="Kite UI light logo" /></div>
    <div><strong>Light</strong> · for light backgrounds</div>
    <div><KtAsset path="/logo/logo-lockup-light.svg" mode="link" label="SVG" download /> · <KtAsset path="/logo/logo-lockup-light-512.png" mode="link" label="512 PNG" download /></div>
  </div>
  <div class="kt-resource-card">
    <div class="kt-logo-preview kt-logo-preview--dark"><KtAsset path="/logo/logo-lockup-dark.svg" alt="Kite UI dark logo" /></div>
    <div><strong>Dark</strong> · for dark backgrounds</div>
    <div><KtAsset path="/logo/logo-lockup-dark.svg" mode="link" label="SVG" download /> · <KtAsset path="/logo/logo-lockup-dark-512.png" mode="link" label="512 PNG" download /></div>
  </div>
  <div class="kt-resource-card">
    <div class="kt-logo-preview"><KtAsset path="/logo/logo-lockup-mono.svg" alt="Kite UI mono logo" /></div>
    <div><strong>Mono</strong> · <code>currentColor</code>, follows text color</div>
    <div><KtAsset path="/logo/logo-lockup-mono.svg" mode="link" label="SVG" download /> · <KtAsset path="/logo/logo-mark-mono-black-512.png" mode="link" label="Black 512" download /> · <KtAsset path="/logo/logo-mark-mono-white-512.png" mode="link" label="White 512" download /></div>
  </div>
</div>

Usage rules:

- Minimum icon size 16px (favicon floor); docs top bar 28px (32px at >=1440px).
- Clear space >= 10% of the icon size on all sides.
- Use the same kite mark on light and dark backgrounds (white cross-frame works on both); only the wordmark switches color (`#323233` light / `#f5f5f5` dark). The mono version is for single-color print, watermarks and color-restricted contexts.
- Don't: change the kite shape/facet colors or remove the tail, stretch or squash, add outlines/shadows/glows, or place the color version on low-contrast backgrounds.
- The mono SVG uses `currentColor` (black when referenced via `<img>`); use `logo-mark-mono-white-*.png` or inline SVG with a `color` for white.

| File (under `/logo/`)                                               | Format             | Size                  | Usage                                        |
| ------------------------------------------------------------------- | ------------------ | --------------------- | -------------------------------------------- |
| `logo-mark.svg`                                                     | SVG                | 120 viewBox           | Icon master; favicon source, nav icon (28px) |
| `logo-mark-512.png` / `logo-mark-1024.png`                          | PNG, transparent   | 512×512 / 1024×1024   | App icon, stores, slides                     |
| `logo-lockup-light.svg` / `logo-lockup-light-512.png`               | SVG / PNG          | 337×120 / 512 high    | Light lockup                                 |
| `logo-lockup-dark.svg` / `logo-lockup-dark-512.png`                 | SVG / PNG          | 337×120 / 512 high    | Dark lockup                                  |
| `logo-mark-mono.svg` / `logo-lockup-mono.svg`                       | SVG (currentColor) | 120 viewBox / 337×120 | Mono icon / mono lockup                      |
| `logo-mark-mono-black-512.png` / `-1024.png`                        | PNG, transparent   | 512 / 1024            | Mono black icon                              |
| `logo-mark-mono-white-512.png` / `-1024.png`                        | PNG, transparent   | 512 / 1024            | Mono white icon (dark background)            |
| `logo-lockup-mono-black-512.png` / `logo-lockup-mono-white-512.png` | PNG, transparent   | 512 high              | Mono lockup bitmaps                          |

The site root also has `logo.svg` (legacy nav), `favicon.ico`, `favicon.png` (32) and `apple-touch-icon.png` (180). Masters and generators live in `docs/design/logo/`.

## Empty illustration {#illustration}

Default `kt-empty` illustration: transparent PNG, 160 canvas, light/dark sets at 2x/3x. Displayed at 160×160, follows the resolved ConfigProvider theme, defaults to @3x. No gray placeholder background and no Vant artwork reuse.

<div class="kt-resource-row">
  <div class="kt-resource-card">
    <div class="kt-logo-preview"><KtAsset path="/illustration/empty-light@2x.png" alt="Empty illustration light" height="160" /></div>
    <div><strong>Light</strong> · empty-light@2x / @3x</div>
  </div>
  <div class="kt-resource-card">
    <div class="kt-logo-preview kt-logo-preview--dark"><KtAsset path="/illustration/empty-dark@2x.png" alt="Empty illustration dark" height="160" /></div>
    <div><strong>Dark</strong> · empty-dark@2x / @3x</div>
  </div>
</div>

- Path: `packages/components/uni_modules/kite-ui/static/empty/` (`empty-light@2x.png`, `empty-light@3x.png`, `empty-dark@2x.png`, `empty-dark@3x.png`); docs previews are copied to `/illustration/`.
- Source: `docs/design/tools/gen-empty-illustration.py`.
- Usage: `<kt-empty>` uses them by default; pass `image` to replace them (keep the 160×160 canvas and transparent background).

## Color {#color}

All colors come from `--kt-*` tokens (`theme/tokens.json` → `vars.scss` / `kt-tokens.css`), with light and dark pairs shared by docs and components.

<div class="kt-swatch-grid">
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #1989fa"></div><div class="kt-swatch__meta">--kt-primary-color<br />#1989fa / #3b9bff</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #0e7be5"></div><div class="kt-swatch__meta">--kt-primary-color-dark<br />#0e7be5 / #2a86e6</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #e8f3ff"></div><div class="kt-swatch__meta">--kt-primary-color-light<br />#e8f3ff / #16273b</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #07c160"></div><div class="kt-swatch__meta">--kt-success-color<br />#07c160 / #2bc17a</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #ee0a24"></div><div class="kt-swatch__meta">--kt-danger-color<br />#ee0a24 / #ff4d55</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #ff976a"></div><div class="kt-swatch__meta">--kt-warning-color<br />#ff976a / #ffa57d</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #323233"></div><div class="kt-swatch__meta">--kt-text-color<br />#323233 / #f5f5f5</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #646566"></div><div class="kt-swatch__meta">--kt-text-color-2<br />#646566 / #a6a6ab</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #969799"></div><div class="kt-swatch__meta">--kt-text-color-3<br />#969799 / #6c6c70</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #c8c9cc"></div><div class="kt-swatch__meta">--kt-text-color-4<br />#c8c9cc / #48484a</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #ffffff"></div><div class="kt-swatch__meta">--kt-background<br />#ffffff / #1c1c1e</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #f7f8fa"></div><div class="kt-swatch__meta">--kt-background-2<br />#f7f8fa / #000000</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #f2f3f5"></div><div class="kt-swatch__meta">--kt-background-3<br />#f2f3f5 / #2c2c2e</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #ebedf0"></div><div class="kt-swatch__meta">--kt-border-color<br />#ebedf0 / #38383a</div></div>
</div>

| Group                   | token                                  | Light                                         | Dark                                          |
| ----------------------- | -------------------------------------- | --------------------------------------------- | --------------------------------------------- |
| Primary                 | `--kt-primary-color`                   | `#1989fa`                                     | `#3b9bff`                                     |
| Primary pressed         | `--kt-primary-color-dark`              | `#0e7be5`                                     | `#2a86e6`                                     |
| Primary soft            | `--kt-primary-color-light`             | `#e8f3ff`                                     | `#16273b`                                     |
| Success                 | `--kt-success-color`                   | `#07c160`                                     | `#2bc17a`                                     |
| Danger                  | `--kt-danger-color`                    | `#ee0a24`                                     | `#ff4d55`                                     |
| Warning                 | `--kt-warning-color`                   | `#ff976a`                                     | `#ffa57d`                                     |
| Text 1 / 2 / 3 / 4      | `--kt-text-color` / `-2` / `-3` / `-4` | `#323233` / `#646566` / `#969799` / `#c8c9cc` | `#f5f5f5` / `#a6a6ab` / `#6c6c70` / `#48484a` |
| Background / grey / tag | `--kt-background` / `-2` / `-3`        | `#ffffff` / `#f7f8fa` / `#f2f3f5`             | `#1c1c1e` / `#000000` / `#2c2c2e`             |
| Border                  | `--kt-border-color`                    | `#ebedf0`                                     | `#38383a`                                     |
| Overlay                 | `--kt-overlay-color`                   | `rgba(0,0,0,.7)`                              | `rgba(0,0,0,.8)`                              |

## Typography {#typography}

- Sans stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", "Helvetica Neue", Arial, sans-serif`; mono stack: `"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace`. No web fonts.
- Weights: `--kt-font-weight-regular` 400 / `--kt-font-weight-medium` 500 / `--kt-font-weight-bold` 600.
- Line heights: `--kt-line-height-base` 1.5 / `--kt-line-height-tight` 1.2.

| token                    | Value | Usage                           |
| ------------------------ | ----- | ------------------------------- |
| `--kt-font-size-xs`      | 10px  | Badges / footnotes              |
| `--kt-font-size-sm`      | 12px  | Tags / small buttons / captions |
| `--kt-font-size-md`      | 14px  | Body text                       |
| `--kt-font-size-lg`      | 16px  | Standard buttons / headings     |
| `--kt-font-size-xl`      | 18px  | NavBar title                    |
| `--kt-font-size-xxl`     | 20px  | Dialog title                    |
| `--kt-font-size-xxxl`    | 24px  | Empty title / emphasis          |
| `--kt-font-size-display` | 28px  | Display numbers                 |

## Radius and spacing {#spacing}

| token                                            | Value             | Usage                                  |
| ------------------------------------------------ | ----------------- | -------------------------------------- |
| `--kt-radius-sm`                                 | 2px               | Inline tags                            |
| `--kt-radius-md`                                 | 4px               | Buttons / inputs                       |
| `--kt-radius-lg`                                 | 8px               | Cards / popups                         |
| `--kt-radius-max`                                | 999px             | Pills                                  |
| `--kt-padding-base`                              | 4px               | Minimum spacing                        |
| `--kt-padding-xs`                                | 8px               | Compact spacing                        |
| `--kt-padding-sm`                                | 12px              | List padding                           |
| `--kt-padding-md`                                | 16px              | Page padding                           |
| `--kt-padding-lg`                                | 20px              | Block spacing                          |
| `--kt-padding-xl`                                | 24px              | Large blocks                           |
| `--kt-padding-xxl`                               | 32px              | Page-level spacing                     |
| `--kt-size-mini` / `small` / `default` / `large` | 24 / 32 / 44 / 56 | Touch heights; minimum touch target 44 |
| `--kt-touch-target`                              | 44px              | Minimum tappable area                  |

## Component design guidelines {#components}

<div class="kt-resource-row">
  <div class="kt-resource-card"><strong>Component design spec</strong><div>Tokens, interaction rules, sizes/states and platform notes, maintained by the UI designer.</div><div><a href="https://github.com/pangxieju/kite-ui/blob/main/docs/design/kite-ui-design-spec.md">docs/design/kite-ui-design-spec.md</a></div></div>
  <div class="kt-resource-card"><strong>Component docs</strong><div>API, CSS variables, five-platform compatibility and Vant differences per component.</div><div><a href="/kite-ui/en/components/">Components</a></div></div>
  <div class="kt-resource-card"><strong>Acceptance and differences</strong><div>API differences vs Vant 4 and the single source for platform status.</div><div><a href="https://github.com/pangxieju/kite-ui/blob/main/packages/components/README.md">API differences</a> · <a href="https://github.com/pangxieju/kite-ui/blob/main/packages/components/COMPATIBILITY.md">COMPATIBILITY.md</a></div></div>
</div>

## Related {#related}

- [Theming](/en/guide/theming)
- [Components](/en/components/)
- [Compatibility](/en/compatibility)
