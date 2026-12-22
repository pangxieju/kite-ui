# H5 在线预览（Playground）构建与部署链路

状态：已定稿并落地（仓库侧）；H5 产物由 owner 在本机 HBuilderX 5.33+ 构建后发布。

## 1. 结论（方案 A′：本地产物 + docs-preview 分支 + 同域子路径）

- **CI（GitHub Actions / Linux）无法构建 uni-app x H5**：HBuilderX 的 uni-app x 编译工具链（`@dcloudio/vite-plugin-uni` 3.0.0-alpha-50307… 等）只随 HBuilderX 分发，未发布到 npm（npm 上仅有 2021 年的旧版）；HBuilderX `cli.exe` 需本机已打开的 HBuilderX 实例且无无头模式。因此 H5 构建留在开发机（HBuilderX 5.33+ 蒸汽模式工程）。
- **产物走专用分支 `docs-preview`**：只存放 `playground/` 目录（H5 静态产物），不污染 `main` 历史、不增大主仓库体积。
- **部署**：`.github/workflows/docs.yml` 在构建 VitePress 后，自动 `git fetch origin docs-preview` 并把 `playground/` 拷入 `packages/docs/.vitepress/dist/playground`，随后与文档站同一个 Pages artifact 上传/部署。文档站与 playground **同域**：
  - 文档站：`https://pangxieju.com/kite-ui/`（GitHub Pages 自定义域名；`pangxieju.github.io/kite-ui/` 301 跳转）
  - 预览：`https://pangxieju.com/kite-ui/playground/`（VitePress `base=/kite-ui/` 之下）
- **缺失时优雅降级**：`docs-preview` 分支不存在或没有 `playground/index.html` 时，workflow 打印提示并照常构建部署，文档页的 `<KtDemo>` 走占位（见第 4 节）。不阻塞文档上线。

## 2. 路径与路由约定

| 项            | 值                                                                                                                                                                                                                                                                                       |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| H5 路由模式   | **hash**（`#/pages/<route>/index`），Pages 是纯静态托管、无 SPA 回退，hash 路由刷新/深链不 404                                                                                                                                                                                           |
| H5 资源基路径 | `/kite-ui/playground/`（`packages/demo/manifest.json` → `h5.router.base`）                                                                                                                                                                                                               |
| 预览入口      | `/kite-ui/playground/index.html#/pages/button/index?embed=1&block=<id>&theme=<light\|dark>&locale=<zh-CN\|en-US>`                                                                                                                                                                        |
| iframe 尺寸   | 375×812（Vant 手机预览口径），由 docs 侧 `<KtDemo>` 控制                                                                                                                                                                                                                                 |
| 页面 → 路由   | demo 15 个页面（`packages/demo/pages.json`），映射 20 个组件页：button→pages/button/index、cell→pages/cell/index、icon、popup、toast、dialog、layout（Row/Col/Space）、display（Typography/Divider）、media（Tag/Badge/Image/Empty）、grid、collapse、nav（NavBar/Sticky）、tabs、tabbar |
| 刷新/404      | 无需 Pages 404 回退：hash 路由不产生服务端路径；VitePress `cleanUrls: true` 仅作用于文档站自身页面                                                                                                                                                                                       |

## 3. 发布流程（owner / 本地开发机）

前置：HBuilderX **>= 5.33**（蒸汽模式），工程 `packages/demo`。

1. 同步组件镜像：仓库根运行 `pnpm sync:demo`（把 `packages/components/uni_modules/kite-ui` 复制到 `packages/demo/uni_modules/kite-ui`，gitignored）。
2. HBuilderX 打开 `packages/demo` → 运行/发行到 **Web(H5)**（发行 → 网站-H5，或 CLI 可用时 `cli.exe` 对应命令；CLI 需与 HBuilderX 同权限上下文，管理员实例要用管理员终端）。产物默认在 `packages/demo/unpackage/dist/build/web`（或 `h5`）。
3. 发布产物到 `docs-preview` 分支：
   - `pnpm playground:publish`（自动探测上面的产物目录）
   - 或 `node scripts/publish-playground.mjs --dir <产物目录>`
   - 预演：`--dry-run`；只本地提交不推送：`--no-push`
     脚本行为：校验 `index.html` 与 `h5.router.base`/hash 路由提示 → 在 `.playground-worktree/`（gitignored 临时 worktree）建/更新 orphan 分支 `docs-preview`，写入 `playground/`（含 `README.md` 与 `playground.json` 记录源提交/时间）→ 提交 → 推送 `origin docs-preview` → 清理 worktree。
4. 推送 `docs-preview` 不会自动触发 Docs workflow（workflow 只监听 `main` push）：再到 main 触发一次即可 —— 运行 `gh workflow run docs.yml`、或随便改一处文档提交到 main、或 `workflow_dispatch` 手动运行。Docs workflow 会把 `docs-preview:playground/` 附到 `/kite-ui/playground/` 部署。
   - 备选：以后可在 docs.yml 加 `push: branches: [docs-preview]` 触发（注意避免循环：只部署不改分支，安全）。当前保守起见先用 main 触发 / 手动 dispatch。

## 4. 文档侧 `<KtDemo>` 降级约定（高级开发实现）

- iframe 源：`{base}playground/index.html#/pages/<route>/index?embed=1&block=<id>&theme=<light|dark>&locale=<zh-CN|en-US>`，其中 `{base}` 取站点 base（`/kite-ui/`）。
- 挂载时先做可用性探测：`fetch('{base}playground/index.html', { method: 'HEAD' })`（或 `index.html` 的 `playground.json`）。可用 → 渲染手机壳 iframe + 「新窗口打开」；不可用 → 渲染占位卡片「在线预览尚未发布：需要 HBuilderX 5.33+ 构建 packages/demo 的 H5 产物并执行 pnpm playground:publish」，不显示破图/404 iframe。
- 主题/语言：文档站切换亮暗或语言时更新 iframe URL 参数（`theme=light|dark`、`locale=zh-CN|en-US`）；demo 侧读取参数并同步调用 ConfigProvider / locale。
- 「新窗口打开」：`{base}playground/index.html#/pages/<route>/index?theme=…&locale=…`（不带 `embed=1`）。
- 本地 `pnpm docs:dev` 时 playground 不存在 → 同样走占位，不影响开发。

## 5. 相关提交与脚本

- `.github/workflows/docs.yml`：`Attach H5 playground from docs-preview branch (optional)` 步骤。
- `scripts/publish-playground.mjs`（`pnpm playground:publish`）。
- `packages/demo/manifest.json`：`h5.router = { mode: "hash", base: "/kite-ui/playground/" }`。
- `packages/docs/.vitepress/config.ts`：`docsBase` 常量；`head` 中 favicon/apple-touch-icon 手动拼 `${docsBase}`（VitePress 不会给 `head` 链接加 base；`themeConfig.logo: '/logo.svg'` 会自动加 base）。
- 基线：HBuilderX >= 5.33；`packages/demo` 其余构建要求见 `docs/compatibility/acceptance.md`。

## 6. 被否决/未采用方案

- **B（CI headless 构建）**：npm 无对应 uni-app x 编译器版本，HBuilderX 无无头模式；本机试跑 HBuilderX 内置 `@dcloudio/vite-plugin-uni` CLI 也因内部 runtime 版本耦合失败（`injectHook` 未导出），不作为支持路径。
- **产物提交进 main**：污染历史、体积大，不采用。
- **独立 preview 站点/仓库**：不能同域 iframe，跨域与部署成本高，不采用。
