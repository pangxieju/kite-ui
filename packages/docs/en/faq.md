# FAQ

## Why is the npm package named `@kite-ui/uni` instead of `kite-ui`? {#faq-npm}

The `kite-ui` npm name is taken, so Kite UI uses the scoped name `@kite-ui/uni`. The repository is currently hosted under a personal account (`https://github.com/pangxieju/kite-ui`); the npm scope must be registered by the owner before publishing.

## Why is uni_modules the recommended way to install? {#faq-unimodules}

`packages/components/uni_modules/kite-ui` is the single source of truth; easycom auto-imports components and you can debug directly in HBuilderX. The npm package `@kite-ui/uni` is an experimental secondary distribution, and compiling `.uvue`/`.vue` from an npm dependency is not verified yet.

## Which platforms are supported? Any WeChat Mini Program limits? {#faq-platforms}

Android, iOS, HarmonyOS next, Web/H5 and WeChat Mini Program. The HBuilderX baseline is **>= 5.33 (steam mode)**; WeChat Mini Program requires 4.41+ but the baseline remains 5.33+. uni-app X currently supports WeChat/Alipay mini programs; Skyline is experimental and the logic/view layers are separate, so no synchronous DOM measurement. See [Compatibility](/en/compatibility).

## Why is there an HBuilderX version requirement? Can CI compile uni-app X? {#faq-ci}

uni-app X `.uvue`/`.ts` depend on the HBuilderX **>= 5.33 (steam mode)** compiler and run base. CI automates lint, docs build, changesets and package validation; the feasibility of headless builds is documented in `docs/architecture/ci.md`. Device acceptance runs locally in HBuilderX.

## Why can't components use browser DOM APIs? {#faq-dom}

App-side rendering is native with a ucss subset and flex layout; mini programs separate logic and view layers. Implementations relying on `document` / `window` break on other platforms, so Kite UI does not ship DOM-dependent components.

## How do I customize the theme and dark mode? {#faq-theme}

The token source is `theme/tokens.json`; run `pnpm tokens:build` to generate `vars.scss` and the docs `kt-tokens.css`. Override `--kt-*` variables or use `.kt-theme-light` / `.kt-theme-dark` containers. See [Theming](/en/guide/theming) and [Dark mode](/en/guide/dark-mode).

## Why does Empty use a custom illustration? {#faq-empty}

`kt-empty` ships a **custom 160×160 illustration** (`static/empty/empty-{light,dark}@3x.png`, theme-aware, no CSS filter) for brand consistency and to avoid external asset licensing/path issues; pass `image` or `#image` to fully replace it.

## Why does every compatibility cell say "implemented, pending device acceptance"? {#faq-status}

All 30 components are implemented and pass the static checks, and the demo compiles for WeChat Mini Program, but five-platform device acceptance is not complete. Before acceptance, the matrix, component pages and PRs use **implemented, pending device acceptance** and must never say "passed" or A/B. See `packages/components/COMPATIBILITY.md`.

## How do I preview the docs site locally? {#faq-docs}

Run `pnpm install`, then `pnpm docs:dev`; production build with `pnpm docs:build`.

## How do I report issues or request features? {#faq-issues}

Use the GitHub Issues templates (Bug / Feature / Component / Docs). Search first and include version, platform and reproduction steps.

## Related {#related}

- [Getting started](/en/guide/getting-started)
- [Contributing](/en/guide/contributing)
- [Changelog](/en/changelog)
