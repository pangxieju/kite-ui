# CI 实测结论与本地验收清单

本文档记录 Kite UI 仓库在**当前机器**上真实执行过的每一步命令、输出摘要与结论，并列出哪些链路可以放进 GitHub Actions、哪些必须依赖本地 HBuilderX 人工验收。原则：**能跑通的才写进 workflow；跑不通或无法在 GitHub-hosted runner 复现的不提交假 CI**。

## 0. 测试环境

| 项目       | 实际值                                                           |
| ---------- | ---------------------------------------------------------------- |
| 操作系统   | Windows（Orca worktree `kite-skeleton`）                         |
| Node.js    | v22.19.0                                                         |
| pnpm       | 10.4.0（`packageManager` 固定）                                  |
| npm        | 10.9.3（`pnpm build:npm` 内执行 `npm pack --dry-run`）           |
| TypeScript | 5.9.3                                                            |
| VitePress  | 1.6.4                                                            |
| HBuilderX  | 本机安装 5.26.2026091802（低于项目基线 >= 5.33，不用于最终验收） |

> 说明：HBuilderX 基线已统一为 **>= 5.33（蒸汽模式）**；低于 5.33（含 5.26）不在支持范围，`kt-space` 的 CSS `gap` 在 App 端需 5.33+ 才生效。本机 HBuilderX 5.26 仅用于探测 CLI 行为，不代表支持版本。

## 1. 已实测通过的命令

以下命令均在仓库根目录执行，exit code 均为 0。

| 命令                                              | 结果 | 输出摘要 / 结论                                                                                                |
| ------------------------------------------------- | ---- | -------------------------------------------------------------------------------------------------------------- |
| `pnpm install` / `pnpm install --frozen-lockfile` | 通过 | workspace 识别 4 个工程（root、docs、components、icons），依赖安装正常，lockfile 与清单一致                    |
| `pnpm format:check`                               | 通过 | `All matched files use Prettier code style!`（范围见第 7 节忽略说明）                                          |
| `pnpm lint:eslint`                                | 通过 | ESLint 9 flat config 对 `.js/.mjs`、`.ts`、`.json`、`.md` 检查 0 error；`.vue`/`.uvue`/`.uts` 不在 ESLint 范围 |
| `pnpm lint`                                       | 通过 | Prettier + ESLint 串联通过                                                                                     |
| `pnpm tokens:build`                               | 通过 | 生成/校验 3 个产物：`theme/vars.scss`、`theme/tokens.ts`、`packages/docs/.vitepress/theme/kt-tokens.css`       |
| `pnpm docs:build`                                 | 通过 | VitePress 1.6.4 构建成功（约 3.5–4.3s），产物位于 `packages/docs/.vitepress/dist`，HTML 引用前缀 `/kite-ui/`   |
| `pnpm sync:demo` / `pnpm sync:demo --check`       | 通过 | 首次同步 31 个文件；再次运行输出“已是最新：31 个文件无需同步”；`--check` exit 0                                |
| `pnpm build:npm`                                  | 通过 | `@kite-ui/uni@0.1.0` 校验通过；`npm pack --dry-run` 列出 34 个文件、解包 235919 bytes                          |
| `pnpm changeset:status`                           | 通过 | 配置解析成功；当前无待发布 changeset，`@kite-ui/docs`（private）被忽略                                         |
| `pnpm release:if-token`（无 `NPM_TOKEN`）         | 通过 | 打印跳过提示并 exit 0，不因缺少 secret 失败                                                                    |

### 1.1 `pnpm tokens:build` 细节

- 真源 `packages/components/uni_modules/kite-ui/theme/tokens.json`：65 个亮色 token、24 个暗色覆盖（`dark` 覆盖 `light` 后合并为 65 个完整暗色 token）。
- 生成的 `theme/vars.scss` 包含：`page, .kt-theme-light` 亮色组、`.kt-theme-dark` 暗色组、`@media (prefers-color-scheme: dark) { page { ... } }` 兜底；`theme/tokens.ts` 导出 `KT_TOKENS_LIGHT`、`KT_TOKENS_DARK`、`ktThemeStyle(theme, overrides)`；文档站生成 `:root` + `.dark, [data-theme="dark"]`。
- **与高级开发已提交版本比对**：脚本覆盖前逐字节比对，`theme/vars.scss` 与 `theme/tokens.ts` 的生成结果与 main 已提交版本**完全一致**（`git status` 无差异，未产生任何高级开发源码改动）；仅 `packages/docs/.vitepress/theme/kt-tokens.css` 由占位更新为生成版本。
- 幂等：第二次运行输出“已是最新：65 个亮色 token / 24 个暗色覆盖（合并后 65 个），3 个产物无需重写”。已有文件为 CRLF 时保持 CRLF，避免无意义整文件 diff。
- 真源缺失场景（临时 `KITE_UI_ROOT` 空目录测试）：打印跳过提示并 exit 0，不创建 `tokens.json`。

### 1.2 `pnpm sync:demo` 细节

- 源：`packages/components/uni_modules/kite-ui`；目标：`packages/demo/uni_modules/kite-ui`。
- 首次运行新增 31 个文件（组件 `.uvue`、`types.ts`、theme、locale、composables、static 字体等）；第二次运行“已是最新”；`--check` 校验一致。
- 目标目录已被根 `.gitignore` 的 `packages/demo/uni_modules/` 与 `packages/demo/.gitignore` 的 `uni_modules/` 忽略，不会污染 git。
- 真源缺失时优雅跳过 exit 0（临时 `KITE_UI_ROOT` 测试）。

### 1.3 `pnpm build:npm` 细节

- npm 次要分发改为**直接打包 `packages/components`**（不再生成 `dist-npm` 镜像目录）：`packages/components/package.json` 的 `files` 为 `["uni_modules/kite-ui", "README.md"]`，`LICENSE` 由 npm 自动包含；`main`/`types` 指向 `uni_modules/kite-ui/index.ts`。
- 脚本校验：包名必须为 `@kite-ui/uni`、`version` 合法、`private !== true`、`license === "MIT"`、`files` 含 `uni_modules/kite-ui` 与 `README.md`、`repository.directory === "packages/components"`、入口存在；必需文件包括 `README.md`、`LICENSE`、`uni_modules/kite-ui/index.ts`、`theme/tokens.json`、`theme/tokens.ts`、`theme/vars.scss`、`theme/icon-font.ts`。
- `LICENSE`/`README.md` 缺失时脚本会从仓库根目录回退复制；本仓库已提交 `packages/components/LICENSE`（MIT）与既有 `packages/components/README.md`。
- `npm pack --dry-run --json` 实测：`kite-ui-uni-0.1.0.tgz`，文件数 34，包含 `package.json`、`README.md`、`LICENSE`、`uni_modules/kite-ui/...`；`package: @kite-ui/uni@0.1.0`。
- 缺少 `packages/components` 时（临时 `KITE_UI_ROOT` 测试）打印 TODO 并 exit 0。
- **重要限制**：uni-app X 中 npm 依赖内的 `.vue`/`.uvue` 编译尚未实测，npm 标注为**实验性次要分发**，默认推荐 uni_modules 接入。

### 1.4 `pnpm release:if-token`

- `scripts/publish-if-token.mjs` 在 `NPM_TOKEN` / `NODE_AUTH_TOKEN` 均缺失时打印提示并 exit 0；存在时调用 `pnpm changeset:publish`。`release.yml` 通过它保证缺 secret 时 workflow 不标红。

## 2. VitePress 文档站构建与部署可行性

- `pnpm docs:build` 实测成功；`packages/docs/package.json` 的 `prebuild` 自动执行 `node ../../scripts/build-tokens.mjs`（真源存在时更新 token 产物）。
- `base` 默认 `/kite-ui/`，可用 `DOCS_BASE` 环境变量覆盖；`.vitepress/dist/index.html` 中的资源路径已包含 `/kite-ui/`。
- 文档站内中文为主，`/en/` 为英文占位页；VitePress 构建无死链报错。
- `docs.yml`（main push → GitHub Pages）：`actions/upload-pages-artifact@v3` 上传 `packages/docs/.vitepress/dist`，`actions/deploy-pages@v4` 部署。**该 workflow 无法在本地模拟 GitHub Pages 环境，未在远端实际执行**；owner 需按第 5 节配置 Pages。

## 3. uni-app X CLI / 无头构建（H5、小程序、App）实测结论

**结论：当前不提交 `build-web.yml`。** 原因如下（均为实测/官方文档核实）：

1. **本地 HBuilderX CLI 需要已启动的 GUI 实例**：
   - 执行 `C:\Program Files\HBuilderX\cli.exe help` 与 `cli.exe ver`，均返回“未检测到已打开的 HBuilderX，请先执行 cli open 启动 HBuilderX 后再重试 / 与主程序的连接已中断”（控制台为 GBK 输出）。
   - 本机 HBuilderX 版本为 **5.26.2026091802**，低于项目基线 5.33；官方文档 `zh-cn/cli/headless.md` 明确**无头模式需 HBuilderX 5.36+**（Windows/macOS 通过同目录 `startup.ini` 的 `HBUILDERX_CLI_HEADLESS=true` 开启），5.26 不支持无头模式。
2. **npm 上的 `@dcloudio/*` 不是 uni-app X 编译器**：
   - 检查 `@dcloudio/hbuilderx-cli@1.2.0` 包内容：它是调用本机 HBuilderX 的包装器（README 明确要求已安装 HBuilderX 并检测其进程），postinstall 只是向项目 `package.json` 注入 scripts；不包含编译器。
   - 实测 `npm exec --yes --package=@dcloudio/vite-plugin-uni@vue3 -- uni --help`：输出 `uni/3.0.0-alpha-5040120261219001`，仅提供 `build` 命令与 app/h5/mp-* 平台参数；这是传统 uni-app Vue CLI 工具链，不包含 HBuilderX 的 uni-app X `.vue`/`.uvue` 编译链路，不能作为 uni-app X 的无头构建方案。
   - `@dcloudio/uni-app` 的 `vue3` dist-tag 为配套运行时包，`@dcloudio/uni-app-x@0.7.141` 仅为 uni-app x 类型包，均无独立 CLI 编译器。
3. **官方 HBuilderX CLI 支持 uni-app X 的平台，但依赖 HBuilderX 本体**：
   - 查官方文档（`hx.dcloud.net.cn/zh-cn/cli/README.md`、`publish-h5.md`、`launch-web.md`、`linux-uts-workflow.md`）：HBuilderX CLI（3.1.5+）支持 uni-app x 的 `app-android` / `app-ios` / `app-harmony` / `mp-weixin` / `web`；发行 H5 可用 `cli publish --platform h5 --project <项目>` 或 `cli publish web --project <项目>`。
   - 官方提供 Linux CLI（本身即无头运行，适用于 Ubuntu 服务器），但需要下载 HBuilderX Linux CLI 安装包、安装/登录与相关插件，并配置项目导入；本机为 Windows 且 HBuilderX 版本 5.26 无 headless，**无法在本地完成“无头 CI 编译 H5”的端到端实测**；GitHub-hosted `ubuntu-latest` runner 不预装 HBuilderX。
   - 因此不创建 `build-web.yml` 以免提交会变红的假 CI。**后续可选路径**：由 owner 提供自托管 Linux runner 并验证 HBuilderX Linux CLI（建议 5.36+，以支持无头/官方最新特性）能完成 `cli open` → `cli project open` → `cli publish --platform h5` 后，再补充 `build-web.yml`。
4. **H5 构建未实测项**：`packages/demo` 的 H5/小程序/App 实际编译与运行均**未在本轮自动化中执行**，需在满足 HBuilderX >= 5.33（蒸汽模式）的本地环境按 `docs/compatibility/acceptance.md` 人工验收。

## 4. `.uts` / `.uvue` 类型检查可行性实测

- `pnpm exec tsc --version` → `Version 5.9.3`。
- 纯 TypeScript 产物可校验：
  - `pnpm exec tsc --noEmit --strict --skipLibCheck packages/components/uni_modules/kite-ui/theme/tokens.ts` → exit 0。
  - `pnpm exec tsc --noEmit --strict --skipLibCheck packages/components/uni_modules/kite-ui/components/kt-button/types.ts` → exit 0。
- `.uts` 无法直接用 tsc：临时 `sample.uts` 执行 `tsc --noEmit sample.uts` 报
  `error TS6054: File '...sample.uts' has an unsupported extension. The only supported extensions are '.ts', '.tsx', '.d.ts', '.cts', '.d.cts', '.mts', '.d.mts'.`；
  `--allowNonTsExtensions` 报 `error TS5025: Unknown compiler option`；复制为 `.ts` 后编译通过。
- 整体批量 `tsc` 校验 `components/**/types.ts` 时，因 pnpm 严格依赖隔离（`packages/components` 未声明 `vue` 依赖，`vue` 只由 `packages/docs` 安装）会报无法解析 `vue` 模块（例如 `composables/toast.ts`）；需要组件团队补充依赖/路径或 tsconfig 后才能做仓库级类型检查。
- **结论**：`.uts`/`.uvue` 的完整类型检查依赖 HBuilderX 编辑器诊断与真机运行结果；CI 不伪造 `.uts` 类型检查。已落地的 `tokens.ts` / `types.ts` 可做 TS 静态校验，后续可由组件团队补充 `tsconfig` 与脚本。

## 5. 需要 owner 配置的 GitHub / npm 设置

### 5.1 仓库与组织

- 创建 GitHub org `kite-ui` 与仓库 `kite-ui/kite-ui`，将本分支合并到 `main` 后推送（本机无 gh CLI、无凭据，未 push）。
- Settings → Actions → General：允许 GitHub Actions 创建/批准 Pull Requests（Changesets Version PR 需要）；建议 workflow permissions 使用仓库设置（`lint.yml`、`docs.yml`、`release.yml` 已显式声明所需权限）。
- Settings → Branches / Rulesets：保护 `main`，要求 PR、至少 1 位维护者 approve、必需状态检查 `Format, ESLint, package validation & Docs build`，禁止 force push/删除，启用 linear history（Squash merge）。
- 如需 Projects 看板或 Discussions（Issue `config.yml` 已链接 Discussions），在仓库启用。

### 5.2 Secrets

| Secret         | 用途 / 要求                                                                                                                                                                                                 | 缺失时行为                                                                                                           |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `NPM_TOKEN`    | npm 发布 token（Granular Access Token 或 Automation Token，需对 `@kite-ui` scope 有 publish 权限；若 scope 要求 2FA 需允许 CI 绕过/使用 granular token）。配置在 Settings → Secrets and variables → Actions | `release.yml` 仍创建/更新 Version PR；发布阶段由 `scripts/publish-if-token.mjs` 打印提示并安全跳过（exit 0，不失败） |
| `GITHUB_TOKEN` | GitHub Actions 自动提供；`release.yml` 声明 `contents: write`、`pull-requests: write` 用于 changesets/action 创建 PR 与 GitHub Release                                                                      | 无需手动创建；不要覆盖为自定义 secret                                                                                |

- 首次发布前需在 npm 注册/拥有 `@kite-ui` scope；`@kite-ui/uni` 的 `package.json` 已是 `private: false`、`license: MIT`、`files` 直接含 `uni_modules/kite-ui` 与 `README.md`，`LICENSE` 自动包含。
- 若要按 Changesets 流程首次发布，合并首个 changeset 后由 Version PR 决定版本号（当前两个包初始版本均为 `0.1.0`）。注意 Changesets 只更新 `packages/components/package.json` 版本，`uni_modules/kite-ui/package.json` 的展示版本需人工同步（`build-npm` 会告警不阻断）。

### 5.3 GitHub Pages

- Settings → Pages → Build and deployment → Source 选择 **GitHub Actions**。
- `docs.yml` 权限已声明 `contents: read`、`pages: write`、`id-token: write`，`environment: github-pages`；构建时 `DOCS_BASE=/kite-ui/`。
- 默认站点地址：`https://kite-ui.github.io/kite-ui/`；如绑定自定义域名，可将 `DOCS_BASE` 改为 `/` 并配置自定义域名/CNAME。
- 需 owner 先生成仓库并推送 `main` 才能首次触发部署；本轮未在远端执行。

### 5.4 标签导入

- `.github/labels.json` 为 `[{ name, color, description }]` 数组（38 个标签），仓库创建后可按 `docs/architecture/branching-and-release.md` 的示例批量导入。

## 6. 本地人工验收清单（HBuilderX）

自动化无法替代 `docs/compatibility/acceptance.md` 的五端真机验收。摘要：

1. HBuilderX **>= 5.33（蒸汽模式）** 打开 `packages/demo`（先执行 `pnpm sync:demo` 生成 `packages/demo/uni_modules/kite-ui`）。
2. 运行到 Android、iOS、HarmonyOS next、Web/H5、微信小程序（平台要求 4.41+，整体基线仍 >= 5.33）。
3. 逐组件检查：可编译、演示主流程、亮/暗主题、`zh-CN`/`en-US`、禁用/空数据/边界、无浏览器 DOM 依赖与未支持 ucss 特性；截图/录屏留档。
4. 真机未验收前，兼容性表与 PR 一律填「**待真机验证（代码已实现）**」，不得写“已通过”或 A/B 级；验收完成后再更新为 A/B/C 与差异说明。
5. 已知注意项：
   - `kt-space` 的 CSS `gap` 在 App 端需 HBuilderX **5.33+**；5.26 不支持。
   - `kt-empty` 首期使用 Kite UI 自带默认插画（当前占位，待 UI 交互设计师出资源替换），不使用 Vant 空态图。
   - 微信小程序 Skyline 为实验特性；逻辑层/视图层分离，不依赖同步 DOM 测量。
   - 鸿蒙 next 部分 API 未对齐，差异需标 B 级并写降级方案；首期 20 组件要求全部 A/B。
   - 详细人工步骤与记录表见 `docs/compatibility/acceptance.md`。

## 7. 未测试 / 已知限制 / 需要协同的事项

- **GitHub Actions 未在远端运行**：本机无 gh CLI/远端凭据，未 push；`lint.yml`、`docs.yml`、`release.yml` 仅通过 YAML/Prettier 检查与本地等价命令验证，实际 Action 运行需 owner 推送后观察。
- **HBuilderX 构建未实测**：本机 HBuilderX 5.26 低于基线 5.33 且无 headless，`build-web.yml` 未添加；所有 `.uvue`/`.uts` 编译与五端真机验收待本地 HBuilderX 5.33+ 执行。
- **npm `.uvue` 编译未实测**：`@kite-ui/uni` 标注为实验性次要分发，默认推荐 uni_modules。
- **根 Prettier/ESLint 范围**：高级开发已提交的 `packages/components/uni_modules/**`、`packages/components/README.md`、`packages/icons/**`、`packages/demo/**` 以及 `docs/design/**` 目前被 `.prettierignore` 与 ESLint ignores 排除（其原始格式与根 Prettier 配置不一致，且按所有权边界本任务不修改其源码）。因此 `pnpm lint` 只覆盖本任务与后续同风格代码；建议组件团队统一格式后移除这些忽略项，恢复全仓门禁。`eslint.config.mjs` 对 `.vue`/`.uvue`/`.uts` 不解析（无官方解析器）。
- **高级开发文档/清单待同步**：`packages/components/README.md` 仍写有 `HBuilderX 5.26`/镜像生成相关表述、`packages/components/uni_modules/kite-ui/package.json` 的 `engines` 仍为 `^5.26.0`、`packages/demo/README.md` 仍写 `HBuilderX 5.x`；按所有权本任务未改动，请组件团队同步为 HBuilderX **>= 5.33（蒸汽模式）** 与 npm 直接打包/校验（无 `dist-npm` 镜像）说明。
- **`@kite-ui/icons` 打包未校验**：`packages/icons/package.json` 已存在（初始 `0.1.0`，`files` 含 `icons.json`/`dist`/`README.md`），但 `dist` 构建、LICENSE 与发布校验未在本任务执行；`build-npm` 仅针对 `@kite-ui/uni`。
- **文档站部署未在远端验证**：GitHub Pages 需 owner 按第 5.3 节配置后确认首次部署。
