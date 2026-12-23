# Kite UI 测试计划（test-plan）

> 版本：v1（2026-12-23）· 适用：Kite UI monorepo（`packages/components` 组件库 + `packages/demo` demo + `packages/docs` 文档站 + H5 playground）。
> 基线：H5 已验收构建 `87fcdb4`（playground 入口 `?v=87fcdb4`）；主题 auto/light/dark；i18n zh-CN/en-US；首期 20 组件 + Loading/Skeleton/Notify/ActionSheet 共 24 个可测组件 + ConfigProvider。
> 配套用例：`docs/qa/test-cases.md`（347 条，P0 97）、`docs/qa/test-cases.csv`（机器可读同源）、`docs/qa/coverage-matrix.md`（覆盖矩阵）。

## 1. 测试范围与策略

本计划覆盖以下测试类型，策略为「H5 像素基线先行 + 五端真机验收 + 自动化门禁兜底」：

| 类型         | 范围                                                                                             | 方法与依据                                                                                                                                                                                     |
| ------------ | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 功能         | 24 组件 props/默认值/事件/插槽；函数式（Toast/Dialog/Notify）与组件式；20 条 demo 路由可达与标题 | 按 `test-cases.md` 逐条执行；以源码 `types.ts` 与 `.uvue` 为准，不臆造不存在的 prop                                                                                                            |
| 视觉像素     | 组件与文档站几何/字号/行高/颜色/圆角/边框/间距/图标尺寸                                          | 规范 `docs/design/vant-pixel-parity-spec.md` §1.2 容差；Vant 4.10.2 变量 `docs/design/reference/vant-4.10.2-vars.txt`；规范 §5 测量法（getBoundingClientRect + getComputedStyle + pixelmatch） |
| 主题 / 暗色  | auto/light/dark 冷加载 + 运行时切换；页面底色/文本/品牌色/遮罩/层级                              | 规范 §2.1/§2.3；tokens.json 亮暗真值；证据 `final-pixel/.qa/`                                                                                                                                  |
| i18n         | 中英切换、刷新/URL/storage 优先级、embed iframe、冷启动首帧、英文页 CJK=0、词典 key 一致         | `locale/lang/*.ts`；`pnpm check:locales` / `check:demo:i18n` / `check:docs:i18n`                                                                                                               |
| 兼容（五端） | Web/H5、Android、iOS、鸿蒙 next、微信小程序                                                      | `docs/compatibility/acceptance.md` 五端步骤与记录表                                                                                                                                            |
| 回归         | 发布前冒烟、发版后回归清单、缓存与 `?v=` 检查、历史缺陷不回归                                    | 本计划 §4 门禁 + `test-cases.md` REG 节                                                                                                                                                        |
| 文档站       | 页面渲染、主题/i18n、像素（1440×900）、导航/版本胶囊/语言切换                                    | 规范 §4；`pnpm docs:build`；`check:docs:link`                                                                                                                                                  |
| 预览框架     | embed=1 / frame=1 / ?block= / ?group= / ?theme= / ?locale= / 新窗口打开                          | `docs/architecture/h5-playground.md`、`docs/design/online-preview-new-window-spec.md`、`preview.js` URL 契约                                                                                   |

**不纳入首期范围**：表单组件（Form/Field/Input，二期规划）、Skyline 实验特性（默认不验收）、非微信/支付宝小程序端。

## 2. 环境与基线

| 项              | 要求 / 基线                                                                                                                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 组件库真源      | `packages/components/uni_modules/kite-ui`（24 组件 + ConfigProvider + theme + locale + composables）                                                                                        |
| demo 同步       | `pnpm install` 后 `pnpm sync:demo`（真源同步到 `packages/demo/uni_modules/kite-ui`）                                                                                                        |
| 构建（H5）      | HBuilderX **≥5.33（蒸汽模式）** 构建 `packages/demo` 的 Web(H5) 产物，经 `pnpm playground:publish` 发布到 `docs-preview` 分支；CI（Linux）无法构建 uni-app x H5（见 `h5-playground.md` §1） |
| playground 入口 | `https://pangxieju.com/kite-ui/playground/index.html?v=<sourceCommit>#/pages/<route>/index`；`sourceCommit`/`?v` 取 `playground.json`（当前基线 `87fcdb4`）                                 |
| 视口 / DPR      | 组件像素基线 **360×900，DPR 1**（另抽 320/375/390/414）；文档站 **1440×900**（响应式抽测 390）                                                                                              |
| 浏览器          | Chrome（Chromium 153+ 实测可用；headless + CDP 测量）；Safari/Firefox 抽查                                                                                                                  |
| 文档站构建      | `pnpm docs:build`（`DOCS_BASE=/kite-ui/`）；`pnpm docs:dev` 本地预览                                                                                                                        |
| 微信小程序      | HBuilderX **≥5.39**（平台门槛 4.41+，Kite 基线 ≥5.33）+ 微信开发者工具 + 有效 **appid**（无 appid 无法真机预览）                                                                            |
| 鸿蒙 next       | DevEco / HarmonyOS SDK 环境 + 真机或模拟器                                                                                                                                                  |
| Android / iOS   | HBuilderX 标准/自定义基座；iOS 需签名与描述文件                                                                                                                                             |
| 自动化脚本      | `pnpm lint`、`pnpm docs:build`、`pnpm build:npm`、`pnpm check:components`、`pnpm check:locales`、`pnpm check:demo:i18n`、`pnpm check:docs:i18n`、`pnpm check:docs:link`                     |
| 证据目录        | 像素/主题/i18n 抽验证据：`C:/Users/gtr7/orca/workspaces/kite-ui/final-pixel/.qa/`（`shots/`、`out/`、`REPORT-*.md`）                                                                        |

## 3. 优先级定义

| 优先级             | 定义                             | 典型判据                                                                                                                                                           |
| ------------------ | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **P0（阻塞发布）** | 不通过则不得发布                 | 无法编译/启动/白屏；核心交互不可用；几何/字号/颜色/圆角任一不匹配（规范 §1.2 → P0）；状态缺失；截图差异 >1%；五端任一端 C 级；主题/暗色/品牌色错误；英文页存在 CJK |
| **P1（重要）**     | 影响体验或可用性，应在发布前修复 | 1px 级偏差；动效时长/缓动差异；非关键文案/间距；个别端视觉细节差异（B 级）；文档站非阻断 P1                                                                        |
| **P2（一般）**     | 不阻断发布，可后续跟进           | 不影响观感的 1px 内差异、抗锯齿差异；已知历史 P2（如 Space 容器 display）；增强项                                                                                  |

## 4. 回归门禁

**进入条件（开始回归前）**

- 自动化全绿：`pnpm lint`、`pnpm docs:build`、`pnpm build:npm`、`pnpm check:components`、`pnpm check:locales`、`pnpm check:demo:i18n`、`pnpm check:docs:i18n`、`pnpm check:docs:link`。
- playground 产物已发布，`playground.json` 与 `?v=` 指向本次构建。

**退出条件（可发布）**

- 全部 P0 用例通过；无未标注 C 级端；首期 20 组件五端均达 A 或 B（acceptance §2）。
- 24 组件 H5 主流程冒烟通过；主题亮/暗、i18n 中英关键页通过。
- 发版后回归清单（REG 节）执行并归档证据。

**回归范围（每次发版）**

1. 构建与版本：`?v=` 缓存、sourceCommit、入口 200（TC-ENV/TC-REG）。
2. 关键页冒烟：index/button/cell/popup/display/media 等 200 且渲染正常。
3. 24 组件逐页主流程冒烟 + 主题/i18n 两态遍历。
4. 历史缺陷不回归（多行省略、Cell 箭头、Icon 默认色、Button 图标尺寸、frame 页头等）。
5. 新组件回归（Loading/Skeleton/Notify/ActionSheet）暗色品牌与交互。

## 5. 缺陷分级（判据，引用规范 §1.2）

规范 §1.2 容差与判定：宽/高/间距/内边距/外边距 ±1px（差 >1px → P0；=1px → P1）；字号/字重不变（不等 → P0）；行高 ±0px（渲染可 ±1px，不等 → P0）；圆角/边框宽度/描边颜色完全相等（不等 → P0）；颜色 hex 完全一致（不等 → P0，同色系 ΔE≤1 可 P1）；图标/图片尺寸完全相等（不等 → P0）；状态（默认/按压/禁用/加载/选中/暗色）任一缺失或外观不符 → P0；动效时长/缓动不一致 → P1；截图差异 pixelmatch(threshold 0.1) 面积 >1% → P0，0.5–1% → P1。

| 级别   | 判据                                                                                                                |
| ------ | ------------------------------------------------------------------------------------------------------------------- |
| **P0** | 几何/字号/颜色/圆角任一不匹配；状态缺失；截图差异 >1%；功能不可用/白屏/崩溃；任一端不可编译或核心交互不可用（C 级） |
| **P1** | 1px 级偏差；动效差异；非关键文案/间距；架构各异但视觉一致的端差异（B 级）；文档站非阻断项                           |
| **P2** | 不影响观感的 1px 内差异、抗锯齿差异；已知历史 P2（Space 容器 display 等）；增强建议                                 |

**缺陷记录格式（规范 §1.3）**

```text
[P0] Button · 大号按钮高度
参考：50px（--van-button-large-height，vant@4.10.2）
实际：56px（kt-button.uvue:172）
证据：<截图路径>（左 Vant / 右 Kite）
```

## 6. 测试方法要点

- **像素测量**（规范 §5）：同视口、同 Zoom、同 DPR；取 `getBoundingClientRect()` + `getComputedStyle()` 逐项比对；暗色用 `Emulation.setEmulatedMedia({features:[{name:'prefers-color-scheme',value:'dark'}]})`；截图同宽裁剪后 `pixelmatch`。
- **函数式组件**：Toast/Dialog/Notify 覆盖 `showToast/showSuccessToast/showFailToast/showLoadingToast`、`showDialog/showConfirmDialog/beforeClose`、`showNotify/closeNotify` 及组件式 v-model；ActionSheet 为组件式（v-model:show）。
- **预览框架**：`embed=1`（隐藏页头/兼容说明）、`frame=1`（非 embed 下 360 居中新窗口）、`block`（非 embed 滚动定位 / embed 过滤）、`group`（合并页过滤）、`theme`/`locale` 同步。
- **盒模型口径**：组件根元素 `box-sizing` 分两类——`border-box`（Button/Tag/Grid/GridItem/Badge/Cell/Navbar/Tabbar 等，外框尺寸=设定值，1px 边框含在内）与 `content-box`（Toast 主盒，外框=设定值+padding，例如 width/min-height 88 + padding 16 → 实渲 120×120）。撰写/核对尺寸时统一按“外框”口径；Dialog 面板无 padding/border，故 320 即外框。
- **待真机项**：所有 App/小程序/鸿蒙 条目标「待真机/待 appid」，真机前不得写「通过」。

## 7. 风险与假设

| 风险                        | 影响                      | 应对                                                                                                                                                                               |
| --------------------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CI 无法编译 uni-app x       | H5/App 构建仅本机         | 发布走开发机 HBuilderX 5.33+；CI 只跑 lint/docs/check 类                                                                                                                           |
| 四端未验                    | 兼容结论不完整            | 按 acceptance 五端步骤逐端真机验收并回填记录表                                                                                                                                     |
| 无微信 appid                | 小程序无法真机            | 验收前配置有效 appid 与基础库版本                                                                                                                                                  |
| Toast 盒模型（content-box） | 尺寸易误记                | `.kt-toast__box` 为 content-box：width/min-height 88 + padding 16 → 实渲外框约 120×120；引用尺寸一律按“外框”口径记录（border-box 组件外框=设定值，content-box 组件需加回 padding） |
| 版本不统一（5.26 不支持）   | 部分特性（Space gap）失效 | 统一 HBuilderX ≥5.33 并在 PR 记录版本                                                                                                                                              |

## 8. 交付物与维护

- 本计划 + `test-cases.md` + `coverage-matrix.md` + `test-cases.csv` 构成 v1 测试用例库，供 owner 评审入库。
- 维护约定：新增组件/属性时同步补用例并按 `<组件大写>-NNN` 连续编号；每次发版按 §4 更新回归记录；「待真机/待核实/待产物」条目在拿到结论后回填。
- 本 worktree 内新增文件仅位于 `docs/qa/`，不 commit / 不 push / 不改其它文件。
