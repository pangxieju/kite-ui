# 贡献指南（CONTRIBUTING）

感谢你愿意为 **Kite UI** 做贡献！本文档说明环境要求、协作流程、组件开发约定与验收要求。English version: [CONTRIBUTING.en-US.md](./CONTRIBUTING.en-US.md)。

## 1. 行为准则

- 尊重每一位贡献者，技术讨论对事不对人。
- 提交 issue / PR 前请先搜索是否已有相同内容。
- 缺陷、需求与组件申请统一走 GitHub Issues；使用问题可先到 Discussions。
- 较大的改动请先开 issue 对齐范围与方案，再动手实现。

## 2. 环境要求

| 工具           | 版本要求            | 用途                                                      |
| -------------- | ------------------- | --------------------------------------------------------- |
| Node.js        | >= 22（推荐 22.x）  | 文档站、lint、同步/构建脚本                               |
| pnpm           | 10.4.0              | monorepo 包管理与脚本（由 packageManager 固定）           |
| HBuilderX      | >= 5.33（蒸汽模式） | 运行/调试 uni-app X 工程与组件（必须；最低/推荐均 5.33+） |
| HBuilderX      | 4.41+               | 微信小程序平台要求（Kite UI 整体基线仍为 >= 5.33）        |
| Git            | 任意近期版本        | 分支、提交、PR                                            |
| 微信开发者工具 | 最新稳定版          | 微信小程序端调试与真机预览                                |

组件实现（`.uvue`/`.ts`）依赖 HBuilderX 自带编译器；**HBuilderX 基线统一为 >= 5.33（蒸汽模式）**，5.26 等低于 5.33 的版本不在支持范围，请升级（`kt-space` 的 CSS `gap` 在 App 端需 5.33+ 才生效，旧版本仅作版本差异说明）。CI 自动化范围见 [`docs/architecture/ci.md`](./docs/architecture/ci.md)。

## 3. 本地启动

```bash
pnpm install        # 安装依赖（Node >= 22，pnpm 10.4.0）
pnpm docs:dev       # 本地预览文档站
pnpm lint           # Prettier + ESLint
pnpm docs:build     # 校验文档站构建
pnpm sync:demo      # 把组件真源同步到 packages/demo（真源不存在时跳过）
```

HBuilderX 打开 `packages/demo` 即可运行到五端；`packages/demo/uni_modules/kite-ui` 是同步产物，**不要手改**。

## 4. 分支、提交与 PR

### 4.1 分支

- `master` / `develop` 受保护，禁止直接 push / 强推；功能分支一律合入 `develop`，`develop` 验证后合入 `master`。
- 从最新 `develop` 切分支：`feature/<scope>`、`fix/<scope>`、`docs/<scope>`、`ci/<scope>`、`chore/<scope>`。

### 4.2 提交信息（Conventional Commits）

格式：`<type>(<scope>)?: <subject>`

- `feat`：新组件/新能力；`fix`：缺陷修复；`docs`：文档；`refactor`：重构；`chore`：维护；`ci`：CI/脚本；`test`：测试；`revert`：回滚。
- 破坏性变更：type 后加 `!` 并在 body 写 `BREAKING CHANGE:`，同时打 `breaking-change` 标签。
- 示例：`feat(button): add loading state`、`docs: update theming guide`。

### 4.3 Pull Request

- 使用 `.github/PULL_REQUEST_TEMPLATE.md` 填写变更类型、关联 issue（`Closes #123`）、变更说明、五端兼容性表与截图/录屏。
- 必须通过 `pnpm lint`（Prettier + ESLint）与 `pnpm docs:build`（涉及文档时）。
- 至少 1 位维护者 approve 后 Squash merge 到 `develop`；`develop` → `master` 同样走 PR + Squash merge。
- 用户可见变更需附带 Changeset（见下节）。

### 4.4 Issue 与标签

- 模板：Bug 报告、功能需求、组件需求、文档反馈（`.github/ISSUE_TEMPLATE/`）。
- 标签规范见 [`docs/architecture/branching-and-release.md`](./docs/architecture/branching-and-release.md) 与 `.github/labels.json`（`type:*`、`status:*`、`component:*`、`platform:*`、`priority:P0/P1/P2`、`breaking-change` 等）。

## 5. Changesets 与发布

- 参与版本：`@kite-ui/uni`、`@kite-ui/icons`；`@kite-ui/docs` 与 demo 为 private，不进入版本。
- 添加变更记录：

```bash
pnpm changeset
```

选择受影响的包与版本级别（patch/minor/major），填写摘要，并把生成的 `.changeset/*.md` 一起提交。

- 合并到 `master` 后，`.github/workflows/release.yml` 会由 `changesets/action` 维护 `chore: version packages` Version PR；Version PR 合并后在有 `NPM_TOKEN` 时自动 `changeset publish`，缺少 secret 时由 `scripts/publish-if-token.mjs` 打印提示并安全跳过。
- 完整流程与 owner 配置清单见 [`docs/architecture/branching-and-release.md`](./docs/architecture/branching-and-release.md)。

## 6. 组件开发约定（组件团队所有权目录）

组件真源位于 `packages/components/uni_modules/kite-ui/`（由组件团队维护；工程/文档贡献者请勿直接改动）：

```text
packages/components/
  package.json                      # @kite-ui/uni npm 清单（直接打包 uni_modules/kite-ui + README.md）
  LICENSE / README.md
  uni_modules/kite-ui/
    components/kt-*/kt-*.uvue       # 组件与子组件（kebab-case，TS SFC 风格）
    components/kt-*/types.ts        # 组件 Props/类型声明
    theme/tokens.json               # 设计 token 真源（light 完整组 / dark 覆盖组，--kt-*）
    theme/tokens.ts                 # 生成：KT_TOKENS_LIGHT / KT_TOKENS_DARK / ktThemeStyle
    theme/vars.scss                 # 生成：page / .kt-theme-light / .kt-theme-dark + 系统暗黑兜底
    theme/icon-font.ts              # 图标字体加载
    locale/                         # zh-CN / en-US 文案与 ktTranslate / useKtLocale
    composables/                    # 全局配置、Toast/Dialog 状态
    static/fonts/                   # 内置图标字体
    index.ts                        # 入口与类型导出
```

约定：

- 标签前缀 `kt-`（如 `<kt-button>`、`<kt-cell-group>`），easycom 自动扫描；文档提供 custom 映射兜底。
- CSS 变量前缀 `--kt-*`，设计值对齐 Vant 4（主色 `#1989fa`、成功 `#07c160`、危险 `#ee0a24`、警告 `#ff976a` 等）；颜色/圆角/字号/间距/动效统一走 token，不硬编码。
- API：Props 使用 kebab-case；双向绑定 `v-model` / `v-model:xxx`；事件走 `emit`；支持 slots；样式扩展使用 `custom-class` / `custom-style`，优先使用 uni-app X 样式隔离 2.0 的 `externalClass`。
- 不依赖浏览器 DOM 或 Web 专属能力（`document`/`window` 等）；App 端 ucss 为 CSS 子集，默认 flex。
- 微信小程序逻辑层/视图层分离，不做同步 DOM 测量；Props/Events 设计需考虑跨端差异。
- 设计 token 真源 `theme/tokens.json` 由组件团队维护；执行 `pnpm tokens:build` 生成 `theme/vars.scss`、`theme/tokens.ts` 与文档站 `.vitepress/theme/kt-tokens.css`（生成形状以组件团队已提交版本为准，勿手改生成物）。
- `packages/components/package.json` 名称必须为 `@kite-ui/uni`（`private: false`、`license: MIT`、`files: ["uni_modules/kite-ui", "README.md"]`）；npm 为**实验性次要分发**（uni-app X 中 npm 依赖内 `.vue`/`.uvue` 编译尚未实测），推荐 uni_modules 接入。`pnpm build:npm` 校验必需文件（README/LICENSE/入口/theme 产物）并执行 `npm pack --dry-run`，不再生成 `dist-npm` 镜像。
- 演示工程在 `packages/demo`，`packages/demo/uni_modules/kite-ui` 由 `pnpm sync:demo` 生成，不要手改镜像目录。
- 组件页需在 `packages/docs/components/` 补充演示、Props/Events/Slots/方法/CSS 变量表格与五端兼容性标记（文档站可由工程/文档贡献者协作完善，但勿改动组件真源）。

## 7. 五端验收清单

每个新增或修改的组件在合入前必须完成五端真机/运行验收：

- [ ] Android / iOS / HarmonyOS next / Web H5 / 微信小程序均可编译、演示主流程通过。
- [ ] 亮色/暗黑模式、常见宽度与 `en-US` 文案正常。
- [ ] 未使用浏览器专属 DOM API 或未支持的 ucss 特性。
- [ ] 结果登记到 `docs/compatibility/acceptance.md`，同步更新 `packages/docs/compatibility.md` 与组件页。
- [ ] PR 附每端截图或录屏；按 A/B/C 口径判定，首期 20 个组件要求全部 A 或 B（C 级须阻塞发布并说明降级方案）。
- [ ] **真机未验收前，兼容性表与 PR 中一律标记「待真机验证（代码已实现）」，不得写“已通过”或 A/B 级结果。**
- [ ] `kt-empty` 首期使用 Kite UI 自带默认插画（当前占位，待 UI 交互设计师出资源替换），不使用 Vant 空态图。

详细人工步骤与已知风险（微信小程序 4.41+、Skyline 实验特性、鸿蒙 next 未对齐项、App 端 ucss 子集与默认 flex）见 [`docs/compatibility/acceptance.md`](./docs/compatibility/acceptance.md) 与 [`docs/architecture/compatibility.md`](./docs/architecture/compatibility.md)。

## 8. 文档与脚本贡献

- 文档站位于 `packages/docs`（VitePress，中文为主，`/en/` 英文占位）；导航与页面需保持链接有效（`pnpm docs:build` 会检查死链）。
- 格式：Prettier 检查全部支持的文件；ESLint 覆盖 `.js/.mjs/.ts/.json/.md`；`.vue`/`.uvue`/`.uts` 无官方 ESLint 解析器，格式交由 Prettier/HBuilderX，质量由评审与真机验收保证。
- 脚本位于 `scripts/`：`sync-demo.mjs`（真源→demo 幂等镜像）、`build-npm.mjs`（真源→npm 产物）、`build-tokens.mjs`（token→样式）、`publish-if-token.mjs`（发布保护）；真源缺失时应打印提示并以 0 优雅跳过。
- 不提交会失败的假 CI；新增自动化前请先验证在 CI（无 HBuilderX）可运行。

## 9. 许可

贡献即表示你同意以 [MIT 许可](./LICENSE) 发布你的贡献。
