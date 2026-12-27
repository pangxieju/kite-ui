# 分支、提交、标签与发布流程

本文档定义 Kite UI 仓库的协作约定：分支模型、Conventional Commits、标签体系、Changesets 发版流程与 `master` / `develop` 分支保护建议。适用于所有贡献者与维护者。

## 1. 分支模型

| 分支              | 用途                                            | 来源      | 合并目标  |
| ----------------- | ----------------------------------------------- | --------- | --------- |
| `master`          | 稳定分支，始终可构建、可发布；受保护            | —         | —         |
| `develop`         | 集成分支；功能在此汇聚、联调后合入 `master`     | `master`  | `master`  |
| `feature/<scope>` | 新功能、新组件（如 `feature/kt-button`）        | `develop` | `develop` |
| `fix/<scope>`     | 缺陷修复（如 `fix/popup-overlay`）              | `develop` | `develop` |
| `docs/<scope>`    | 文档站、README、规范（如 `docs/theming-guide`） | `develop` | `develop` |
| `ci/<scope>`      | CI、脚本、工程配置（如 `ci/lint-workflow`）     | `develop` | `develop` |
| `chore/<scope>`   | 依赖升级、仓库维护（可选）                      | `develop` | `develop` |

约定：

- 功能/修复/文档分支通过 PR 合入 `develop`（lint CI 把关）；`develop` 验证后再通过 PR 合入 `master` 触发文档站部署与发版。均使用 **Squash and merge**（PR 标题即最终 commit 标题，需符合 Conventional Commits）。
- 不直接在 `master` / `develop` 上提交；不向二者强推；发布分支不单独维护（由 Changesets Version PR 驱动）。紧急修复可直接从 `master` 切 `hotfix/<scope>`，修完同时合回 `master` 与 `develop`。
- 分支命名使用小写 kebab-case；合并后及时删除远端分支。
- 本地开发分支与工作树可由 Orca 等工具管理，但提交到远端的分支名遵守上表。

## 2. Conventional Commits

提交标题格式：`<type>(<scope>)?: <subject>`，使用中文或英文均可，subject 简洁描述做了什么。

| type       | 用途                          | 示例                                  |
| ---------- | ----------------------------- | ------------------------------------- |
| `feat`     | 新组件、新能力、新文档章节    | `feat(button): add loading state`     |
| `fix`      | 缺陷修复                      | `fix(popup): correct overlay z-index` |
| `docs`     | 仅文档变更                    | `docs: update theming guide`          |
| `refactor` | 不改变行为的重构              | `refactor(cell): simplify slots`      |
| `chore`    | 构建、依赖、仓库配置等维护    | `chore: bump pnpm to 10.4.0`          |
| `ci`       | GitHub Actions、CI 配置与脚本 | `ci: add lint workflow`               |
| `test`     | 测试相关                      | `test(icon): add render cases`        |
| `revert`   | 回滚提交                      | `revert: feat(button): ...`           |

- 破坏性变更：type 后加 `!`（如 `feat(tokens)!: rename --kt-primary`），并在 body 写 `BREAKING CHANGE:` 说明与迁移方式，同时打 `breaking-change` 标签。
- 关联 issue：PR 描述中写 `Closes #123`。

## 3. 标签体系

标签定义保存在 [`.github/labels.json`](../../.github/labels.json)，格式为 `{ "name", "color", "description" }` 数组，便于在 GitHub 仓库创建后批量导入/更新（例如使用 `gh label create <name> --color <color> --description <desc> --force` 遍历）。

| 类别       | 标签                                                                                                                                                                                                                                                                                                                                                                                                  | 说明                                                                           |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 社区       | `good first issue`、`help wanted`                                                                                                                                                                                                                                                                                                                                                                     | 新手友好、欢迎认领                                                             |
| 类型       | `type:bug`、`type:feature`、`type:component`、`type:docs`                                                                                                                                                                                                                                                                                                                                             | 与 Issue 模板、PR 类型对应                                                     |
| 状态       | `status:blocked`、`status:in-progress`、`status:needs-review`                                                                                                                                                                                                                                                                                                                                         | 看板流转与阻塞识别                                                             |
| 组件       | `component:button`、`component:cell`、`component:icon`、`component:popup`、`component:toast`、`component:dialog`、`component:layout`、`component:space`、`component:typography`、`component:divider`、`component:tag`、`component:badge`、`component:image`、`component:empty`、`component:grid`、`component:collapse`、`component:sticky`、`component:nav-bar`、`component:tabs`、`component:tabbar` | 首期 20 个组件各一个；子组件使用主组件标签（如 CellGroup 用 `component:cell`） |
| 平台       | `platform:android`、`platform:ios`、`platform:harmony`、`platform:web`、`platform:mp-weixin`                                                                                                                                                                                                                                                                                                          | 问题/验收涉及的端                                                              |
| 优先级     | `priority:P0`、`priority:P1`、`priority:P2`                                                                                                                                                                                                                                                                                                                                                           | P0 首期/阻塞；P1 二期高优；P2 候补                                             |
| 破坏性变更 | `breaking-change`                                                                                                                                                                                                                                                                                                                                                                                     | 需要迁移说明与 major 版本                                                      |

标签导入示例（Node 读取 JSON 输出，再交给 `gh`）：

```bash
node -e "const l=require('./.github/labels.json');for(const x of l)console.log([x.name,x.color,x.description].join('\t'))" |
  while IFS=$'\t' read -r name color desc; do
    gh label create "$name" --color "$color" --description "$desc" --force
  done
```

## 4. Changesets 发版流程

### 4.1 参与版本的包

| 包               | 目录                  | 版本管理 | 发布              | 说明                                                                                     |
| ---------------- | --------------------- | -------- | ----------------- | ---------------------------------------------------------------------------------------- |
| `@kite-ui/uni`   | `packages/components` | 是       | npm（实验性次要） | 初始 `0.1.0`；`files` 直接打包 `uni_modules/kite-ui` + `README.md`（`LICENSE` 自动包含） |
| `@kite-ui/icons` | `packages/icons`      | 是       | npm               | 初始 `0.1.0`；`files` 含 `icons.json` / `dist` / `README.md`                             |
| `@kite-ui/docs`  | `packages/docs`       | 否       | 不发布            | `private: true`，被 `privatePackages.version=false` 忽略                                 |
| demo 工程        | `packages/demo`       | 否       | 不发布            | HBuilderX 工程，无 package.json                                                          |

配置见 `.changeset/config.json`：`baseBranch: master`、`access: public`、`updateInternalDependencies: patch`、`privatePackages: { version: false, tag: false }`。说明见 `.changeset/README.md`。

说明：`@kite-ui/uni` 的 npm 分发为**实验性次要分发**（uni-app x 中 npm 内 `.vue`/`.uvue` 编译尚未实测），推荐 uni_modules 接入；包内直接包含 `uni_modules/kite-ui`，不再生成 `dist-npm` 镜像。

### 4.2 日常开发

1. 从最新 `develop` 切分支开发。
2. 对用户可见变更执行 `pnpm changeset`，选择包与版本级别，生成 `.changeset/<name>.md` 并随 PR 提交。
3. PR 需通过 `lint.yml`（Prettier、ESLint、VitePress 构建）。

### 4.3 自动发布

`.github/workflows/release.yml` 在推进 `master`（以及手动 `workflow_dispatch`）时运行：

0. 先执行 `pnpm tokens:build` 与 `pnpm build:npm`：确认 token 产物最新，并校验 `@kite-ui/uni` 必需文件（README/LICENSE/入口/theme 产物）与 `npm pack --dry-run` 内容。
1. `changesets/action` 检测到未发布的 changeset → 执行 `pnpm changeset:version`，创建/更新标题为 `chore: version packages` 的 **Version PR**（更新 `packages/components/package.json` 或 `packages/icons/package.json` 版本号与 `CHANGELOG.md`）。
2. Version PR 评审合并后，`master` 上不再有待处理 changeset → 执行 `pnpm release:if-token`：
   - 若配置了 `NPM_TOKEN` secret：调用 `pnpm changeset:publish`，发布 `@kite-ui/uni`、`@kite-ui/icons` 到 npm，并创建 GitHub Release / tag（tag 形如 `@kite-ui/uni@0.1.0`）。
   - 若未配置 `NPM_TOKEN`：`scripts/publish-if-token.mjs` 打印提示并退出 0，不发布、不标红；Version PR 流程仍正常工作。
3. `setup-node` 使用 `registry-url: https://registry.npmjs.org`，发布认证通过 `NODE_AUTH_TOKEN`（来自 `NPM_TOKEN`）注入。
4. 注意：Changesets 只修改 workspace 包清单（`packages/components/package.json`），不会同步 `uni_modules/kite-ui/package.json` 里的展示版本；`build-npm` 对此只告警不报错，发布前可由组件团队手动同步。

### 4.4 首次发布前置条件（需仓库 owner 完成）

- GitHub 上仓库 `pangxieju/kite-ui`（个人账号下的公开仓库；后续如有组织再迁移），并推送 `master` 与 `develop`。
- npm 上注册/拥有 `@kite-ui` scope，创建具有 publish 权限的 **Granular Access Token**（或 Automation Token），写入仓库 Secret `NPM_TOKEN`。
- 两个 workspace 包已存在（`@kite-ui/uni`、`@kite-ui/icons`，初始版本 `0.1.0`，`license: MIT`）。`@kite-ui/uni` 使用 `files` 直接打包，首次发布前请确认包含 `LICENSE` 与 `README.md`；`pnpm build:npm` 的 `npm pack --dry-run` 会校验。
- 若采用“合并 changeset 触发 publish”的流程，需在 `master` 上合并首个 changeset（若直接以 0.1.0 发布，可先执行 `pnpm changeset` 选择 minor 并按团队版本策略决定是否改为 0.2.0）。
- 若发布 scoped 包要求 2FA，建议使用 granular token 并配置绕过 2FA 的 CI 发布策略。
- 发布前可在 `packages/components` 执行 `npm pack --dry-run`（或根目录 `pnpm build:npm`）检查内容。

### 4.5 版本策略

- 0.x 阶段：`minor` 可包含新组件，`patch` 为修复；破坏性变更使用 `major`（或团队约定的 0.x breaking 规则），必须打 `breaking-change` 标签并在 CHANGELOG 写迁移说明。
- 1.0 后严格遵循 SemVer。

## 5. 分支保护建议（GitHub 仓库创建后配置）

`master` / `develop` 分支（Settings → Branches → Branch protection rules / Rulesets）：

- 要求 PR 合并，禁止直接 push；禁止 force push 与删除分支。
- 要求至少 1 位维护者 approve；新提交撤销旧 approve。
- 要求状态检查通过：`lint.yml` 的 `Format, ESLint, package validation & Docs build` job；开启 "Require branches to be up to date"。
- 要求对话全部解决（Require conversation resolution）。
- 建议启用 linear history（配合 Squash merge）。
- 建议对 `master` 与 `develop` 启用 ruleset 限制只有维护者可合并；发布与版本 PR 由 `changesets/action`（`GITHUB_TOKEN`）创建，需允许 Actions 创建 PR（Settings → Actions → General → Allow GitHub Actions to create and approve pull requests）。
- 可选：要求 signed commits、禁止 merge commits。

## 6. GitHub Pages 配置（owner）

- Settings → Pages → Build and deployment → Source 选择 **GitHub Actions**。
- `docs.yml` 在 `master` push 后构建 VitePress（`base: /kite-ui/`，可由 `DOCS_BASE` 覆盖）并上传 `packages/docs/.vitepress/dist`，通过 `actions/deploy-pages@v4` 部署。
- 默认站点地址：`https://pangxieju.com/kite-ui/`；如绑定自定义域名，可覆盖 `DOCS_BASE=/` 并配置 CNAME。
- 需在仓库 Settings → Actions 中允许 workflow 使用 `pages: write` 与 `id-token: write`（workflow 已声明权限）。

## 7. 合入前检查清单

- [ ] 提交信息符合 Conventional Commits（Squash 后标题合规）
- [ ] `pnpm lint`（Prettier + ESLint）通过
- [ ] 涉及文档改动时 `pnpm docs:build` 通过
- [ ] 用户可见变更有对应 changeset（或标注无需 changeset）
- [ ] 涉及组件时已更新组件文档与五端兼容性记录（PR 模板勾选）
- [ ] 未直接修改 `packages/demo/uni_modules/kite-ui`（应由 `pnpm sync:demo` 生成）
