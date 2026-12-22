# Contributing to Kite UI

Thank you for your interest in contributing to **Kite UI**! 中文版见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## 1. Code of Conduct

- Be respectful and focus on technical merit.
- Search existing issues and PRs before opening new ones.
- Use GitHub Issues for bugs, features, component requests and docs feedback; use Discussions for usage questions.
- For larger changes, open an issue to align on scope before implementing.

## 2. Requirements

| Tool            | Version              | Purpose                                                                   |
| --------------- | -------------------- | ------------------------------------------------------------------------- |
| Node.js         | >= 22 (22.x)         | Docs site, lint, sync/build scripts                                       |
| pnpm            | 10.4.0               | Package manager and scripts (pinned)                                      |
| HBuilderX       | >= 5.33 (steam mode) | Running/debugging uni-app X projects (required; min and recommended)      |
| HBuilderX       | 4.41+                | WeChat Mini Program platform requirement (Kite UI baseline still >= 5.33) |
| WeChat DevTools | Latest stable        | Mini Program debugging and device preview                                 |

`.uvue`/`.ts` compilation depends on the compiler bundled with HBuilderX. The **HBuilderX baseline is >= 5.33 (steam mode)**; versions below 5.33 (including 5.26) are out of support — please upgrade. `kt-space` CSS `gap` on App requires HBuilderX 5.33+ (older versions are only noted as version differences). See [`docs/architecture/ci.md`](./docs/architecture/ci.md) for what CI can and cannot automate.

## 3. Local Setup

```bash
pnpm install        # install dependencies (Node >= 22, pnpm 10.4.0)
pnpm docs:dev       # preview the docs site
pnpm lint           # Prettier + ESLint
pnpm docs:build     # verify docs build
pnpm sync:demo      # mirror components into packages/demo (skips if source absent)
```

Open `packages/demo` in HBuilderX to run on the five platforms. `packages/demo/uni_modules/kite-ui` is a generated mirror — do not edit it by hand.

## 4. Branches, Commits and PRs

- `main` is protected (no direct push, no force push).
- Create branches from `main`: `feature/<scope>`, `fix/<scope>`, `docs/<scope>`, `ci/<scope>`, `chore/<scope>`.
- Follow **Conventional Commits**: `feat`, `fix`, `docs`, `refactor`, `chore`, `ci`, `test`, `revert`. Breaking changes use `!` and a `BREAKING CHANGE:` footer plus the `breaking-change` label.
- Fill in `.github/PULL_REQUEST_TEMPLATE.md`: change type, linked issue (`Closes #123`), description, five-platform compatibility table, screenshots/recordings.
- PRs must pass `pnpm lint` and `pnpm docs:build` (when docs change), then squash-merge after at least one maintainer approval.
- User-visible changes require a Changeset.

## 5. Changesets and Releases

- Versioned packages: `@kite-ui/uni`, `@kite-ui/icons`. `@kite-ui/docs` and the demo are private and not versioned.
- Add a changeset with `pnpm changeset` and commit the generated `.changeset/*.md` with your change.
- On `main`, `.github/workflows/release.yml` uses `changesets/action` to maintain a `chore: version packages` Version PR. Once merged, it runs `changeset publish` when `NPM_TOKEN` is configured; when the secret is missing, `scripts/publish-if-token.mjs` logs a notice and exits successfully without publishing.
- Full flow and owner setup: [`docs/architecture/branching-and-release.md`](./docs/architecture/branching-and-release.md).

## 6. Component Development Conventions

Component source lives under `packages/components/uni_modules/kite-ui/` (owned by the component team):

```text
packages/components/
  package.json                      # @kite-ui/uni npm manifest (ships uni_modules/kite-ui + README.md)
  LICENSE / README.md
  uni_modules/kite-ui/
    components/kt-*/kt-*.uvue       # components (kebab-case, TS SFC style)
    components/kt-*/types.ts        # props/types
    theme/tokens.json               # token source (light full group / dark overrides)
    theme/tokens.ts                 # generated: KT_TOKENS_LIGHT / KT_TOKENS_DARK / ktThemeStyle
    theme/vars.scss                 # generated: page / .kt-theme-light / .kt-theme-dark
    theme/icon-font.ts              # icon font loader
    locale/, composables/, static/fonts/, index.ts
```

- Component tags use the `kt-` prefix (`<kt-button>`, `<kt-cell-group>`), kebab-case, auto-imported via easycom.
- CSS variables use the `--kt-*` prefix and follow Vant 4 design values. Never hard-code colors/sizes that belong to tokens.
- Props are kebab-case; use `v-model` / `v-model:xxx`, `emit` for events, slots for composition, and `custom-class` / `custom-style` with `externalClass` for style extension.
- Do not rely on browser DOM APIs (`document`, `window`, etc.). App ucss is a CSS subset with flex layout by default.
- WeChat Mini Program separates logic and view layers: avoid synchronous DOM measurement.
- `theme/tokens.json` is the token source of truth; run `pnpm tokens:build` to generate `theme/vars.scss`, `theme/tokens.ts` and the docs `kt-tokens.css` (keep generated shapes as committed).
- `packages/components/package.json` must be named `@kite-ui/uni` (`private: false`, `license: MIT`, `files: ["uni_modules/kite-ui", "README.md"]`). npm is an **experimental secondary distribution** (compiling `.vue`/`.uvue` from npm dependencies under uni-app X is unverified); uni_modules is recommended. `pnpm build:npm` validates required files and runs `npm pack --dry-run`; no `dist-npm` mirror is generated.
- Never edit `packages/demo/uni_modules/kite-ui` manually; use `pnpm sync:demo`.
- Update component docs (demo, props/events/slots/methods/CSS variables, five-platform table) under `packages/docs/components/`.

## 7. Five-Platform Acceptance

Every new or changed component must be verified on real devices/runtimes before merge:

- [ ] Compiles and demo main flow passes on Android, iOS, HarmonyOS next, Web/H5 and WeChat Mini Program.
- [ ] Light/dark mode, common widths and `en-US` copy work.
- [ ] No browser-only DOM APIs or unsupported ucss features.
- [ ] Results recorded in `docs/compatibility/acceptance.md` and synced to `packages/docs/compatibility.md` and the component page.
- [ ] Screenshots/recordings attached to the PR. Grade A/B/C per the acceptance rules; the first 20 components must all be A or B (C blocks release).
- [ ] **Before on-device verification, compatibility tables and PRs must mark components as “Pending on-device verification (code implemented)” — never “passed” or A/B results.**
- [ ] `kt-empty` uses the built-in Kite UI default illustration in phase 1 (current placeholder pending UI designer assets), not the Vant empty image.

Detailed manual steps and known risks (WeChat HBuilderX 4.41+, experimental Skyline, HarmonyOS next API gaps, App ucss subset/flex) are in [`docs/compatibility/acceptance.md`](./docs/compatibility/acceptance.md) and [`docs/architecture/compatibility.md`](./docs/architecture/compatibility.md).

## 8. Docs and Scripts

- Docs site: `packages/docs` (VitePress, Chinese primary with `/en/` placeholders). `pnpm docs:build` checks dead links.
- Prettier checks all supported files; ESLint covers `.js/.mjs/.ts/.json/.md`. There is no official ESLint parser for `.vue`/`.uvue`/`.uts`, so those rely on Prettier/HBuilderX diagnostics and review.
- Scripts live in `scripts/` and must skip gracefully (message + exit 0) when component source is absent.
- Do not add CI that cannot pass; verify automation runs in a CI environment without HBuilderX first.

## 9. License

By contributing, you agree that your contributions will be licensed under the [MIT License](./LICENSE).
