# Changesets 使用说明

本目录由 [Changesets](https://github.com/changesets/changesets) 管理，用于记录用户可见变更、生成 `CHANGELOG.md` 并驱动语义化版本发布。

## 哪些包参与版本

| 包               | 目录                  | 版本管理 | 发布              | 说明                                                                     |
| ---------------- | --------------------- | -------- | ----------------- | ------------------------------------------------------------------------ |
| `@kite-ui/uni`   | `packages/components` | 是       | npm（实验性次要） | `files` 直接打包 `uni_modules/kite-ui` + `README.md`；推荐用 uni_modules |
| `@kite-ui/icons` | `packages/icons`      | 是       | npm               | 图标集与构建脚本                                                         |
| `@kite-ui/docs`  | `packages/docs`       | 否       | 不发布            | `private: true`，Changesets `privatePackages.version=false` 忽略         |
| demo 工程        | `packages/demo`       | 否       | 不发布            | HBuilderX 工程，无 package.json                                          |

说明：`@kite-ui/uni` 的 npm 分发为**实验性次要分发**——在 uni-app X 中 npm 依赖内的 `.uvue` 编译行为尚未实测；默认且推荐通过 `uni_modules/kite-ui` 接入。`pnpm build:npm` 用于校验包清单与 `npm pack --dry-run` 内容，不再生成 `dist-npm` 镜像目录。

当前两个包初始版本均为 `0.1.0`；本目录暂无待发布 changeset（首期阶段 A 已写入 `CHANGELOG.md`，后续用户可见变更需新增 changeset）。

## 如何添加变更记录

当你的 PR 包含用户可见变更（组件新增/修复、API 调整、主题 token 变化等）时，在仓库根目录执行：

```bash
pnpm changeset
```

按提示选择受影响的包、版本级别（patch / minor / major）并填写一句话摘要，提交生成的 `.changeset/<random-name>.md` 与代码改动一起进入 PR。

## 版本级别约定

- `patch`：缺陷修复、样式/文档修正，无 API 变化。
- `minor`：向后兼容的新组件、新 Props/Events、新 token。
- `major`：破坏性变更（同时打 `breaking-change` 标签，并在 PR 中提供迁移说明；0.x 阶段按团队约定执行）。

## 发布流程

1. 功能 PR 合并到 `develop`（需通过 lint、token 产物校验、`npm pack --dry-run` 与 docs 构建），`develop` 验证后合入 `master`。
2. `.github/workflows/release.yml` 检测到 `.changeset/*.md` 后，由 `changesets/action` 创建/更新 Version PR（运行 `pnpm changeset:version` 更新版本号与 `CHANGELOG.md`）。
3. Version PR 评审合并后，`release.yml` 再次运行：有 `NPM_TOKEN` 时执行 `pnpm changeset:publish`（发布 `@kite-ui/uni`、`@kite-ui/icons`）并创建 GitHub Release/tag；缺少 `NPM_TOKEN` 时由 `scripts/publish-if-token.mjs` 打印提示并安全跳过（不失败）。

详细分支、标签与 owner 配置清单见 `docs/architecture/branching-and-release.md`。
