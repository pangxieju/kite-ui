# Contributing

Thanks for contributing to Kite UI! The repository `CONTRIBUTING.md` (`CONTRIBUTING.en-US.md` for English) is the full process; this page summarizes it.

## Code of conduct {#code-of-conduct}

- Bugs and feature requests go through GitHub Issues; search first.
- Open an issue to agree on scope before large PRs.
- Be respectful; discuss the technical merits.

## Branches and commits {#branches}

- Branches: `main` (protected) plus `feature/*`, `fix/*`, `docs/*`.
- Conventional Commits: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `ci:`.
- User-visible changes need a Changeset (`pnpm changeset`).

## PR requirements {#pr}

- `pnpm lint` (Prettier + ESLint) and `pnpm docs:build` must pass.
- Fill in `.github/PULL_REQUEST_TEMPLATE.md`: change type, related issues, five-platform checks and screenshots.
- New or changed components must update the docs page and the compatibility matrix.

## Component conventions {#component-dev}

- Source of truth: `packages/components/uni_modules/kite-ui`, components under `components/kt-*/kt-*.uvue`.
- `kt-` tag prefix, `--kt-*` CSS variables, kebab-case props.
- No browser DOM or web-only APIs; prefer `--kt-*` tokens and `externalClass`.
- The demo project lives in `packages/demo` and is synced from the source with `pnpm sync:demo`; never edit the mirrored copy.

## Five-platform acceptance {#acceptance}

Every component needs a device pass on Android, iOS, HarmonyOS next, Web/H5 and WeChat Mini Program (HBuilderX **>= 5.33 steam mode**; below 5.33, including 5.26, is unsupported), recorded with the A/B/C levels from the [compatibility](/en/compatibility) page. Before device acceptance, always write "implemented, pending device acceptance"; never write "passed". See `docs/architecture/ci.md` and `docs/compatibility/acceptance.md`.

## Related {#related}

- [Getting started](/en/guide/getting-started)
- [Components](/en/components/)
- [Compatibility](/en/compatibility)
