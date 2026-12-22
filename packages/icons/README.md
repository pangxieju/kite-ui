# Kite UI Icons (`@kite-ui/icons`)

First-stage icon set for Kite UI (30 semantic icons), consumed by `<kt-icon>` in `packages/components/uni_modules/kite-ui`.

## Contents

- `icons.json` — single source of truth: 30 kebab-case icon names, their glyph code point in the bundled font, upstream glyph name and group.
- `dist/kt-icon.ttf` — icon font (converted from `@vant/icons@3.0.2`, MIT, see license section).
- `build.mjs` — regenerates `glyphs.ts`, `icon-font.ts` (base64 font + `loadKtIconFont()`) and copies the ttf into the uni_modules plugin.

## Icon list (30)

- Arrows: `arrow-left`, `arrow-right`, `arrow-up`, `arrow-down`
- Actions: `close`, `check`, `plus`, `minus`, `more`, `search`, `delete`, `edit`, `refresh`, `setting`
- Status: `success`, `fail`, `warn`, `info`, `loading`, `clock`
- Content: `star`, `star-filled`, `like`, `like-filled`, `eye`, `eye-close`, `image`
- Entry: `home`, `cart`, `user`

Design buckets (from the design spec): 12 / 16 (default) / 22 / 28 / 32 px.

`loading` has no glyph: `<kt-icon name="loading">` renders a CSS ring so it can spin and take any color without a font.

## Runtime form

- Primary: embedded iconfont loaded through `uni.loadFontFace({ family: 'kt-icon', source: 'url("data:font/ttf;base64,...")' })`. Any CSS `color` works, and `transform: rotate()` works for spinners.
- Fallback: `<kt-icon :src="...">` renders an `<image>`. Font loading failure is logged and icon glyphs render empty, so hosts on platforms where the font fails should use `src` or the `<slot>` text.

## Regenerate

```bash
node packages/icons/build.mjs
```

## Platform status

Not yet device-verified. The five platforms (Android / iOS / HarmonyOS next / Web / 微信小程序) still need a real HBuilderX run; see `packages/components/README.md`.

## License

Icon shapes come from `@vant/icons@3.0.2` (MIT, © 2017-present Youzan). The font is a WOFF→TTF conversion of the upstream `vant-icon` font used by `@vant/icons@3.0.2`; the glyph map was renamed to Kite UI's semantic names.
