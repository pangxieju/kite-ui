# Changesets 使用说明

本目录由 [Changesets](https://github.com/changesets/changesets) 管理，用于记录用户可见变更、生成 `CHANGELOG.md` 并驱动语义化版本发布。

## 哪些包参与版本

| 包               | 目录                  | 发布   | 说明                                      |
| ---------------- | --------------------- | ------ | ----------------------------------------- |
| `@kite-ui/uni`   | `packages/components` | npm    | 首期组件库（从 uni_modules 真源生成产物） |
| `@kite-ui/icons` | `packages/icons`      | npm    | 图标集（规划中）                          |
| `@kite-ui/docs`  | `packages/docs`       | 不发布 | `private: true`，不进入版本               |
| demo 工程        | `packages/demo`       | 不发布 | HBuilderX 工程，不进入版本                |

当前仓库处于骨架阶段：`packages/components` 与 `packages/icons` 尚未落地，因此本目录暂时只有配置与说明文件，没有待发布 changeset。两个包落地后，`pnpm changeset status` 将开始识别它们。

## 如何添加变更记录

当你的 PR 包含用户可见变更（组件新增/修复、API 调整、主题 token 变化等）时，在仓库根目录执行：

```bash
pnpm changeset
```

按提示选择受影响的包、版本级别（patch / minor / major）并填写一句话摘要，提交生成的 `.changeset/<random-name>.md` 与代码改动一起进入 PR。

## 版本级别约定

- `patch`：缺陷修复、样式/文档修正，无 API 变化。
- `minor`：向后兼容的新组件、新 Props/Events、新 token。
- `major`：破坏性变更（同时打 `breaking-change` 标签，并在 PR 中提供迁移说明）。

## 发布流程

1. 功能 PR 合并到 `main`（需通过 lint 与 docs 构建）。
2. `.github/workflows/release.yml` 检测到 `.changeset/*.md` 后，由 `changesets/action` 创建/更新 Version PR（自动运行 `pnpm changeset:version` 更新版本号与 `CHANGELOG.md`）。
3. Version PR 评审合并后，`release.yml` 再次运行：有 `NPM_TOKEN` 时执行 `pnpm changeset:publish` 发布 npm 并创建 GitHub Release；缺少 `NPM_TOKEN` 时由 `scripts/publish-if-token.mjs` 打印提示并安全跳过（不失败）。

详细分支与标签规范见 `docs/architecture/branching-and-release.md`。
