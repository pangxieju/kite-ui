## 变更类型

- [ ] 缺陷修复（fix）
- [ ] 新功能 / 新组件（feat）
- [ ] 文档（docs）
- [ ] 重构 / 性能（refactor）
- [ ] 工程 / CI / 依赖（chore / ci）
- [ ] 破坏性变更（breaking-change，请在下方说明迁移方式）

## 关联 Issue

- Closes #
- 相关 issue / 讨论：

## 变更说明

<!-- 说明做了什么、为什么这样改，以及评审时需要重点看的部分 -->

## 五端兼容性

<!-- 涉及组件 / 样式 / 平台能力时必填；文档或纯工程变更可注明 N/A -->

| 平台           | 验证方式（真机 / 模拟器 / 仅编译） | 结果（A / B / C / N/A） | 差异说明 |
| -------------- | ---------------------------------- | ----------------------- | -------- |
| Android        |                                    |                         |          |
| iOS            |                                    |                         |          |
| HarmonyOS next |                                    |                         |          |
| Web / H5       |                                    |                         |          |
| 微信小程序     |                                    |                         |          |

- [ ] 已同步更新兼容性表格（`packages/docs/compatibility.md` 与验收记录，如有变化）
- [ ] 未引入浏览器专属 DOM API 或未支持的 ucss 特性

## 截图 / 录屏

<!-- 视觉或交互改动请附上多端截图或录屏；文档改动可附预览截图 -->

## 检查清单

- [ ] 已阅读 `CONTRIBUTING.md` 并遵守 Conventional Commits
- [ ] 本地运行 `pnpm lint` 通过
- [ ] 涉及文档站时本地运行 `pnpm docs:build` 通过
- [ ] 用户可见变更已通过 `pnpm changeset` 添加 Changeset（或说明无需 changeset）
- [ ] 涉及真机验收时已按 `docs/compatibility/acceptance.md` 完成并记录
