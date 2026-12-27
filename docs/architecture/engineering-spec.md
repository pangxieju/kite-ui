# Kite UI 工程与协作架构规格 v1

> 本文档是 Kite UI 仓库对外可读的架构规格副本，统一了目录所有权、分发形态、工具链与协作基础设施。实测的 CI 结论见 [`ci.md`](./ci.md)，兼容性口径见 [`compatibility.md`](./compatibility.md)，分支与发布流程见 [`branching-and-release.md`](./branching-and-release.md)。

## 0. 所有权边界

为避免并行开发冲突，仓库按目录划分所有权：

- **工程 / 文档 / 协作基础设施**：根目录配置、`.github/**`、`.changeset/**`、`packages/docs/**`、`scripts/**`、`docs/architecture/**`、`docs/compatibility/**`、`LICENSE`、根目录 `README*.md`、`CONTRIBUTING*.md`、`CHANGELOG.md`。
- **组件团队**：`packages/components/**`、`packages/icons/**`、`packages/demo/**`。

原则：其他角色不直接修改不属于自己所有权范围的文件；文档站如需引用 demo 或组件真源，只写链接/占位或使用脚本同步产物。

## 1. 目录结构

```text
kite-ui/
  package.json                # private root，packageManager pnpm@10.4.0，聚合 scripts
  pnpm-workspace.yaml         # packages/*
  .npmrc                      # shamefully-hoist=false, strict-peer-dependencies=false
  .gitignore .editorconfig .prettierrc .prettierignore eslint.config.mjs
  LICENSE                     # MIT (Kite UI contributors)
  README.md README.en-US.md
  CONTRIBUTING.md CONTRIBUTING.en-US.md
  CHANGELOG.md                # 由 changesets 维护
  .changeset/config.json      # baseBranch master, access public, updateInternalDependencies patch
  .github/
    ISSUE_TEMPLATE/bug_report.yml | feature_request.yml | component_request.yml | docs.yml | config.yml
    PULL_REQUEST_TEMPLATE.md
    labels.json               # 标签体系批量导入格式
    workflows/lint.yml | docs.yml | release.yml
  docs/
    architecture/engineering-spec.md（本文档）, ci.md, branching-and-release.md, compatibility.md
    compatibility/acceptance.md
  scripts/
    sync-demo.mjs             # uni_modules/kite-ui -> packages/demo/uni_modules/kite-ui（幂等镜像）
    build-npm.mjs             # 校验 @kite-ui/uni 必需文件并执行 npm pack --dry-run（不再生成 dist-npm）
    build-tokens.mjs          # tokens.json -> vars.scss + tokens.ts + docs kt-tokens.css
    publish-if-token.mjs      # 发布入口：NPM_TOKEN 缺失时安全跳过
    lib/mirror-dir.mjs        # 幂等目录镜像工具
  packages/
    components/               # @kite-ui/uni（组件团队）
      package.json            # private:false，files: ["uni_modules/kite-ui", "README.md"]
      LICENSE README.md
      uni_modules/kite-ui/    # 唯一真源
        components/kt-*/kt-*.uvue + types.ts
        theme/tokens.json tokens.ts vars.scss icon-font.ts
        locale/ composables/ static/fonts/ index.ts
    icons/                    # @kite-ui/icons（组件团队）：icons.json + dist + README.md
    demo/                     # HBuilderX uni-app X 工程（组件团队）；uni_modules/ 为同步产物（gitignore）
    docs/                     # VitePress 文档站
      package.json .vitepress/config.ts .vitepress/theme/*
      index.md guide/*.md components/*.md changelog.md faq.md compatibility.md
```

## 2. 分发形态

- **唯一真源 = uni_modules**：`packages/components/uni_modules/kite-ui/`。easycom 使用 `"autoscan": true`，`<kt-button>` 自动可用；文档提供显式 custom 映射兜底。
- **npm `@kite-ui/uni`**：**实验性次要分发形态**。`packages/components/package.json` 的 `files` 直接包含 `uni_modules/kite-ui` 与 `README.md`（`LICENSE` 由 npm 自动包含），不再生成 `dist-npm` 镜像目录；`scripts/build-npm.mjs` 用于校验必需文件（README/LICENSE/入口/theme 产物）并执行 `npm pack --dry-run`。uni-app X 中 npm 依赖内 `.vue`/`.uvue` 能否编译尚未实测，验证前以 uni_modules 为推荐方式，npm 标注为实验性。
- **demo**：HBuilderX 工程（`manifest.json` + `pages.json` + `App.uvue` + `main.ts`），面向 HBuilderX **>= 5.33（蒸汽模式）**；`packages/demo/uni_modules/kite-ui` 由 `pnpm sync:demo` 生成，不手改、已 gitignore。
- **设计 token**：真源为 `theme/tokens.json`（`light` 完整组 / `dark` 覆盖组，`--kt-*`），由 `pnpm tokens:build` 生成 `theme/vars.scss`（含 `.kt-theme-light` / `.kt-theme-dark` 与系统暗黑兜底）、`theme/tokens.ts`（`KT_TOKENS_LIGHT` / `KT_TOKENS_DARK` / `ktThemeStyle`）与文档站 `.vitepress/theme/kt-tokens.css`。

## 3. 工具链与 CI 结论

- 统一 Node 22 / pnpm 10.4；HBuilderX **>= 5.33（蒸汽模式）**（含 uni-app X 编译器；最低/推荐均 5.33+；低于 5.33（含 5.26）不在支持范围，`kt-space` CSS `gap` 在 App 端需 5.33+ 才生效）。
- 可自动化：Prettier 格式检查、ESLint（`.js/.ts/.mjs/.json/.md`；`.vue`/`.uvue`/`.uts` 无官方解析器，仅由 HBuilderX 诊断与评审覆盖；组件/图标/demo 目录的初始格式不在根 Prettier/ESLint 门禁内）、VitePress 文档站构建、Changesets 版本与发布、mirror 脚本冒烟、`npm pack --dry-run` 包内容校验。
- uni-app X 的 CLI / 无头构建（H5、小程序、App）与 `.uts` 脱离 HBuilderX 的类型检查需实测，结论与本地验收清单见 [`ci.md`](./ci.md)。不可行的链路不写入会失败的假 CI。
- GitHub Actions：
  - `lint.yml`：push / PR 运行 Prettier、ESLint、token 产物一致性检查、`npm pack --dry-run` 与文档构建。
  - `docs.yml`：`master` push 构建 VitePress 并通过 `actions/deploy-pages` 部署到 GitHub Pages（base `/kite-ui/`）。
  - `release.yml`：`master` push 先校验 token 产物与 npm 包，再由 `changesets/action` 创建/更新 Version PR；发布使用 `NPM_TOKEN` secret，缺失时由 `scripts/publish-if-token.mjs` 安全跳过且不失败。
  - `build-web.yml` 仅在实测可行的前提下添加；结论见 `ci.md`。

## 4. 协作基础设施

### 4.1 分支与提交

- `master`（稳定）+ `develop`（集成）受保护 + `feature/*`、`fix/*`、`docs/*`、`ci/*`。
- 提交遵循 Conventional Commits（`feat` / `fix` / `docs` / `chore` / `refactor` / `ci` / `test`），破坏性变更加 `!` 与 `BREAKING CHANGE`。
- PR 必须通过 lint 与可用的构建；PR 模板包含变更类型、关联 issue、五端兼容性勾选、截图/录屏。

### 4.2 Issue 模板与标签体系

- Issue 模板（YAML form）：Bug（版本/端/复现/期望/实际/示例）、功能需求、组件需求（对标 Vant 组件名/优先级/五端预期）、文档反馈；`config.yml` 引导提问去 Discussions 或文档站。
- 标签体系（详见 [`branching-and-release.md`](./branching-and-release.md) 与 `.github/labels.json`）：`good first issue`、`help wanted`、`type:bug|feature|component|docs`、`status:blocked|in-progress|needs-review`、首期 20 组件各一个 `component:*`、`platform:android|ios|harmony|web|mp-weixin`、`priority:P0|P1|P2`、`breaking-change`。

### 4.3 Changesets

- 参与版本的包：`@kite-ui/uni`（`packages/components`）、`@kite-ui/icons`（`packages/icons`），均为 `0.1.0` 初始版本、public；`@kite-ui/docs`（private）与 demo 不进入版本（`privatePackages.version=false`）。
- `CHANGELOG.md` 由 Changesets 生成；发布 PR 标题为 `chore: version packages`。
- 流程与 owner 需配置的 secrets / 设置见 [`branching-and-release.md`](./branching-and-release.md)。

### 4.4 五端兼容性与验收

- 五端：Android / iOS / HarmonyOS next / Web H5 / 微信小程序。
- 分级：A = 五端核心交互真机通过；B = 五端可用、个别端有已标注差异与规避方案；C = 某端不可用（首期 20 个组件不允许未标注的 C 级，要求全部 A 或 B）。
- 每组件页与兼容性表格附五端结果与差异说明；详细人工验收步骤见 [`../compatibility/acceptance.md`](../compatibility/acceptance.md)。
- 已知平台风险：微信小程序 HBuilderX（整体基线 >= 5.33，平台要求 4.41+）、Skyline 实验特性、逻辑层/视图层分离；鸿蒙 next 部分 API 未对齐；App 端 ucss 子集与默认 flex；暗黑模式/宽屏/国际化差异。
- `kt-empty` 首期使用 Kite UI 自带默认插画（当前占位，待 UI 交互设计师出资源替换），不使用 Vant 空态图；真机未验收前兼容性表统一标「待真机验证（代码已实现）」，不得写已通过。

## 5. 工程验收清单

1. 根骨架、文档站、`.github/**`、`.changeset/**`、脚本与文档全部落地并提交。
2. `pnpm install`、`pnpm lint`、`pnpm docs:build`、`pnpm tokens:build`、`pnpm sync:demo`、`pnpm build:npm` 等命令可运行通过，结果记录于 `ci.md`。
3. `ci.md` 写明 CI 实测结论（哪些可自动化、哪些必须 HBuilderX 本地执行）。
4. `README.md` / `README.en-US.md` 含项目定位、五端徽章、快速开始（HBuilderX >= 5.33 蒸汽模式 + easycom + ConfigProvider）、目录导航、贡献指引、npm 实验性说明与 MIT 许可。
5. `CONTRIBUTING.md` / 英文版含环境要求、分支/commit/PR/issue/changesets 流程、组件开发约定与五端验收清单。
6. 不修改组件团队已有源文件（仅生成物 `theme/vars.scss`、`theme/tokens.ts` 与新建 `packages/components/package.json`、`LICENSE` 按约定维护）。
7. 不提交会失败的假 CI；不直接 push 到受保护分支。
