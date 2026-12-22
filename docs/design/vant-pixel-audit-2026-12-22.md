# Vant 像素级对齐审计（初版）— 2026-12-22

依据：`docs/design/vant-pixel-parity-spec.md` v1（Vant 4.10.2）
对象：文档站与组件库当前开发产出
- 文档站：PR #26 分支 `docs-vant-impl` @ `b6ae35e`（最新文档实现；main 仍为旧版 v1，PR 未合并）
- 组件库：`packages/components/uni_modules/kite-ui`（main 源码）
方法：vant.pro 文档 1440×900 DOM 实测（vant@4.10.2）+ 本地 `pnpm docs:build` + `vitepress dev/preview` + ego-browser 量测；组件源码逐项核对（行号）。未做渲染截图差异的条目标注「待渲染实测」。

## 结论

- **文档站：不达像素级，需较大返工（多项 P0）**——当前实现的是「Kite 自有 Vant 风格」，与 vant.pro 实测数值差距明显（顶栏 56 vs 64、侧栏 280 vs 220、H1 28/600 vs 34/400、demo 卡片 radius 8/padding 12–16 vs 20/28、模拟器 375×812 vs 360×640 等）。
- **组件库：局部已达（Cell/NavBar/Tabbar/Tabs/Collapse 结构高度基本一致），但全局 token 与多个组件存在 P0 差异**（文字次级色、padding-lg/xl、暗色 token、Button 圆角/大号高度、Dialog 圆角、Tag/Empty/Divider 尺寸）。
- 以下为**确定项**（源码或 DOM 实测）；标「待渲染实测」的在下一轮按规范 §5 出三图与像素差。

## 一、文档站 P0（PR #26 @ b6ae35e vs vant.pro 1440）

| # | 项 | Vant 参考 | Kite 实测 | 结论 |
| --- | --- | --- | --- | --- |
| D1 | 顶栏高度 | 64 | 56 | P0 |
| D2 | 顶栏配色 | 深海军蓝 `#011f3c`，标题 22px 白、副标题 13px `#999` | 白底、标题 20/600 深色、副标题 12px | P0 |
| D3 | 版本胶囊 | 高 32、radius 20、bg `#f7f8fa`、14px、padding 0 20 0 12 | 高 24、radius 999、12px | P0 |
| D4 | 左侧导航宽 | 220 | 280（≥1440 300） | P0 |
| D5 | 导航分组标题 | 16/28/600，padding 24 0 0 32 | 12/600 | P0 |
| D6 | 导航条目 | 16px、行高 33、左 padding 32 | 14px、高 40、左 24 | P0 |
| D7 | 正文文本宽 | 767（内容列 831，padding 32） | 约 558（受 415 模拟器列挤压） | P0 |
| D8 | H1 | 34 / 51 / 400 | 28 / 1.3 / 600 | P0 |
| D9 | H2 | 26 / 39 / 400，margin 52 0 20 | 20 / 1.4 / 600，margin 40 0 16 | P0 |
| D10 | H3（demo 标题） | 20 / 32 / 600，mb 16 | 16 / 600，mb 8 | P0 |
| D11 | 正文 p | 15 / 26，色 `#34495e` | 14 / 1.7（≈23.8），色 `#646566` | P0 |
| D12 | 表格 | 14 / 21；th 14/600 padding 8 10 8 0；td 8 8 8 0；分割线 `#f2f3f5`；无外框 | 13 / 1.5；th 12/500 padding 10 12；td 10 12；1px 外框圆角 8 | P0 |
| D13 | 代码块 | 14 / 26；radius 20；padding 16 30 16 20；bg `#f7f8fa`；文字 `#58727e` | 13 / 1.6；radius 8；padding 16；bg `#f7f8fa` | P0 |
| D14 | Demo 卡片 | radius 20；padding 28 28 32；mb 32；卡内 H3 20/32/600、p 15/26/16 | radius 8；头 12×16；H3 16/600；说明 12 | P0 |
| D15 | 手机模拟器 | 360×640，radius 20，sticky top 96，右留 32 | 375×812（壳 395×832，radius 48/38），sticky top 76，右列 415 | P0 |
| D16 | 链接/正文色板 | 链接 `#1989fa`；正文 `#34495e` | 链接 `#0e7be5`（`--kt-primary-color-active`）；正文 `#646566` | P0（色板按 §2 改） |

> D15 影响面：模拟器从 375×812 改 360×640 后，右列由 415 收窄到 392（360+32），正文才能回到 767；`KtPhoneFrame` 的 `--kt-doc-sim-*` 变量、status bar/home 条（Vant 模拟器无拟真状态栏/灵动岛，是纯净 360×640 圆角容器）需重做。**当前 PR #26 的 v2 模拟器视觉（375×812/灵动岛）与 Vant 像素级目标冲突，按本规范需改。**

## 二、组件库 P0/P1（源码核对）

### 2.1 全局 token（影响所有组件）
| 项 | Vant 4.10.2 | Kite 现状（tokens.json） | 级别 |
| --- | --- | --- | --- |
| text-color-2 | `#969799` | `#646566` | P0 |
| text-color-3 | `#c8c9cc` | `#969799` | P0 |
| gray-7（Tabs 文本等） | `#646566` | 无 token | P0 |
| background / -2 / -3（亮） | `#f7f8fa` / `#ffffff` / `#ffffff` | `#ffffff` / `#f7f8fa` / `#f2f3f5` | P0（语义反了） |
| background / -2 / -3（暗） | `#000000` / `#1c1c1e` / `#37363b` | `#1c1c1e` / `#000000` / `#2c2c2e` | P0 |
| 暗 text-2 / text-3 | `#707070` / `#4d4d4d` | `#a6a6ab` / `#6c6c70` | P0 |
| 暗 border / active | `#3a3a3c` / `#3a3a3c` | `#38383a` / `#2c2c2e` | P1 |
| padding-lg / xl | 24 / 32 | 20 / 24 | P0 |
| 行高 token | 14/18/20/22px | 仅倍率 1.5/1.2（14×1.5=21 vs 20） | P1（普遍 1px 差） |

### 2.2 逐组件（已核对源码）
| 组件 | 项 | Vant | Kite（文件:行） | 级别 |
| --- | --- | --- | --- | --- |
| Button | 圆角 | 4px（radius-md） | `var(--kt-radius-lg)`=8（kt-button.uvue:143） | P0 |
| Button | large 高/宽 | 50px / 100% | 56px，padding 24，非满宽（:172–174） | P0 |
| Button | normal padding/font | 0 15 / 14 | 0 16 / 16（:167–168,319） | P0 |
| Button | default 边框 | `#dcdee0` | `--kt-border-color` `#ebedf0` | P1 |
| Tag | 默认高 | 16（line-height 16） | 20px（kt-tag.uvue:110） | P0 |
| Tag | medium padding | 2 6 | 0 8（:117–119） | P1 |
| Dialog | 圆角 | 16 | `--kt-radius-lg`=8（kt-dialog.uvue:299） | P0 |
| Dialog | header 字号 | 16 | 20（:318） | P0 |
| Dialog | message padding | 24 | 16（:328–329） | P0 |
| Empty | 图片 | 160×160 | 120×120 展示 | P0（需重出 160 画板或 owner 例外） |
| Empty | 容器 padding | 32 0 | 左右 16（:75–76） | P0 |
| Divider | 字号/行高 | 14 / 24 | 12 / 18（kt-divider.uvue:94–95） | P0 |
| Divider | 内容左右 padding | 16 | 8（:89–90） | P1 |
| Toast | padding | 16 | 12（kt-toast.uvue:145–146） | P1 |
| Badge | padding | 0 3 | 0 4（kt-badge.uvue:94–95） | P2 |
| NavBar | 左右文字字号 | 14 | 12（kt-navbar.uvue:154） | P1 |
| CellGroup | 组标题字号 | 14/16 | 12（待核对 kt-cell-group） | P1 |
| TabbarItem | 图标尺寸 | 22 | 26（kt-tabbar-item.uvue:105） | P0 |
| Tabs | 文本色 | `#646566` | 使用 `--kt-text-color-2` `#646566`（恰好一致，但 token 改后需固定 gray-7） | 保持 |
| Popup | round 圆角 | 16 | 8（kt-popup.uvue:283） | P0 |
| Collapse | 结构 | 44/16/14/24/内容 12 16 | 一致（kt-collapse-item.uvue:128–165） | ✅ |
| Cell | 结构 | 44/10/16/14/24；label 12/18 | 一致（kt-cell.uvue:106–154） | ✅（value 色随 token 改） |
| NavBar/Tabbar/Tabs 高度 | 46 / 50 / 44 | 46 / 50 / 44 | ✅ |

### 2.3 待渲染实测（下一轮按规范 §5）
- Row/Col、Space、Grid/GridItem（方形/边框）、Image（占位/失败/加载）、Sticky 吸顶、Popup/Toast 进出与遮罩、Dialog beforeClose、Button 各状态按压/加载、Tabs 指示条、Icon 各档尺寸线宽。
- Empty 160 插画资源（需重出 `static/empty` 160 画板 light/dark @2x/@3x）。
- 文档 demo 与 playground 同源一致性。

## 三、建议修复顺序（给高级开发）

1. **全局 token 先改**（§2 表）：text-2/3/gray-7、background 语义、暗色、padding-lg/xl、px 行高 token——这是所有像素差的总开关。
2. **文档站整体换肤对齐 §4**：顶栏 64/深蓝、侧栏 220、正文 767、H1–H3/p/表格/代码/卡片/模拟器 360×640；改动集中在 `custom.css`、`Layout.vue`、`KtPreviewDock/KtPhoneFrame`、`config.ts`。
3. **组件逐个改**（按 §3）：Button → Dialog → Tag → Empty → Popup → Divider → Tabbar → NavBar → Toast → Badge → CellGroup。
4. 我按规范 §5 出每个组件的三图/像素差，P0 清零后复审。

---

## 五、二轮复核（PR #26 @ 02390db，2026-12-22）

复核环境：分支 `docs-vant-impl` @ `02390db` 本地 `pnpm docs:build`（DOCS_BASE=/kite-ui/），用静态服务器直服 dist 量测（`vitepress preview` 在子路径下首页路由会误报 404，非产物问题）；ego-browser 1440×900 / 390×844，亮/暗、中/英。
证据：`C:/Users/gtr7/ego/kite-pixel/audit-v3/`（`s-kite-button-1440-light.png`、`s-kite-button-1440-dark.png`、`s-kite-design-1440-light.png`、`s-kite-button-390-light.png`、`diff-h1.png`、`diff-header.png`）。

### 5.1 Token（源码核对，全部通过）
`tokens.json`：text-2 `#969799`/暗 `#707070`、text-3 `#c8c9cc`/`#4d4d4d`、background 亮 `#f7f8fa`/`#fff`/`#fff`、暗 `#000`/`#1c1c1e`/`#37363b`、gray-7 `#646566`、gray-4 `#dcdee0`、padding-lg 24 / xl 32、radius-xl 16 —— 与 Vant 4.10.2 一致。

### 5.2 文档站数值（1440，全部达标）
| 项 | Vant | Kite 实测 | 结果 |
| --- | --- | --- | --- |
| header 高/底 | 64 / `#011f3c` | 64 / `rgb(1,31,60)` | ✅ |
| 左侧导航宽 | 220 | 220 | ✅ |
| 正文宽 | 767 | 767 | ✅ |
| H1 | 34/51/400 | 34/51/400 | ✅ |
| H2 | 26/39/400, margin 52 0 20 | 同 | ✅ |
| H3 | 20/32/600, mb 16 | 同 | ✅ |
| p | 15/26 `#34495e` | 同（`rgb(52,73,94)`） | ✅ |
| 表格 | 14/21；th 14/600 pad 8 10 8 0；td 8 8 8 0 | 同 | ✅ |
| 代码块 | radius 20 / bg `#f7f8fa` | 同 | ✅ |
| demo 卡 | 767 / radius 20 / pad 28 28 32 / mb 32 | 同 | ✅ |
| 模拟器 | 360×640 / top 96 / 右 32 | dock 360 / top 96 / 右 32 | ✅ |
| 390 横向溢出 | — | `scrollWidth 375 = clientWidth`（表格容器内滚） | ✅ |
| 中/英 | — | 中英同值（EN h1/h2/h3/p/table 同上） | ✅ |

### 5.3 文档站 P0（阻塞）
1. **顶栏导航文字在深色底上不可读**：`.VPNavBarMenuLink` 实际颜色 `#323233`（亮/暗均测），底色 `#011f3c`；pixel-v3 的 `color:#fff` 被 VitePress 带 scoped 属性的规则（`.VPNavBarMenuLink[data-v-…]{color:var(--vp-c-text-1)}`，特指度更高）压过。修：`.VPNavBarMenu .VPNavBarMenuLink, .VPNavBarMenuLink.active, .VPNavBarMenuLink:hover { color:#fff !important }`（或 `.VPNav .VPNavBarMenuLink` 并加 `!important`）；悬停主色同样需压过。
2. **设计资源页右侧「本页目录」压住正文**：正文 `l252→r1019`（767），aside `l777→r1001`（224），重叠 224px，正文被盖。根因：Vant 文档本就没有右侧目录；≥1440 应**隐藏 VPDocAside**（组件页因 dock 已隐藏，指南页仍在）。修：`@media(min-width:1440px){ .VPDocAside{display:none} }` 并确保正文列 767 不再为 aside 预留。

### 5.4 文档站 P1
1. **设计资源页文案仍是旧 logo 描述**：页面写「菱形风筝 4 个双色切面 + 12° 倾角 + 蓝底方」，与 v2 logo（等距三切面渐变/白色菱形/无底框）不一致；`docs/design/design-resources-page-content.md` 已更新，请同步页面正文与「使用规则」。
2. **移动端顶栏底色**：390 实测 `.VPNavBar` 底 `#f7f8fa`（灰）而非 `#011f3c`；规范要求顶栏深蓝（<768 只收导航项，不换底色）。
3. **移动端字号未回落**：390 下 H1 仍 34/51、H2 26/39（v2 响应式应缩小，如 H1 24/H2 20）；§4 只要求 ≥1440 像素级，<1440 应回到 v2 移动字号，避免大标题挤压。
4. **<1440 侧栏宽**：`--kt-doc-sidebar-w`/wide 均设为 220，导致 1280/1366 侧栏 220（v2 为 280/300）；<1440 应恢复 v2 值，仅 ≥1440 用 220。

### 5.5 P2
- H1 单行截图差异 10%（`diff-h1.png`）：两端 computed 完全一致（34/51/400/#323233），差异来自 1–2px 基线/字宽微差与抗锯齿；建议对齐 `.vp-doc h1` 宽度（Vant 749 vs Kite 767）后再测。
- 模拟器壳带 `box-shadow`，Vant 模拟器无明显投影（可保留，P2）。
- 顶栏 header 像素差 9.7%（`diff-header.png`）主要来自品牌（Vant logo/名称 vs Kite v2 logo）与导航文案，属允许差异；含上述 P0-1 文字色差。

### 5.6 组件（源码级，渲染待 H5）
源码核对通过：Button radius-md 4 / large 50 / padding 15 / font 14 / default 边框 gray-4；Tag 16/20、medium 2 6；Dialog radius-xl 16 / header 26·16 / message padding 24；TabbarItem 图标 22 margin-top 4；CellGroup 标题 14/16；NavBar 46/16·22；Divider 14/24 content 16 margin 16；Toast padding 16/radius8/14·20；Badge 16/pad 3；Popup radius 16；GridItem pad 16 8；Tabs 44/14·20；Empty 160/32 0。
**渲染逐像素（三图+pixelmatch）仍被 #7 阻塞**：playground H5 产物是旧构建（HBuilderX 未重编），iframe 中组件仍是旧样式；待 owner 发布新 H5 后按 §5 对每组件出三图差异。

### 5.7 本轮结论
- 文档站版式/排版数值已与 Vant 4.10.2 一致；**仍不通过**：2 项 P0（顶栏导航文字不可读、设计资源页目录压正文）+ 4 项 P1（旧 logo 文案、移动顶栏底色、移动字号、<1440 侧栏宽）。
- 组件：源码级通过，渲染级待 H5 产物。

---

## 六、三轮复核（PR #26 @ 7973bd5，2026-12-22）：**通过**

环境：本地 `pnpm docs:build`（DOCS_BASE=/kite-ui/）+ 静态服 dist 实测（1440/1366/1280/1024/390，亮/暗，中/英）。证据：`C:/Users/gtr7/ego/kite-pixel/audit-v4/`。

| 上轮问题 | 实测 | 结果 |
| --- | --- | --- |
| P0-1 顶栏菜单色 | `.VPNavBarMenuLink` = `rgb(255,255,255)`，底 `rgb(1,31,60)`（亮/暗/390 一致） | ✅ |
| P0-2 目录压正文 | 1440 `.VPDocAside` display=none，正文 252→1019（767）无遮挡 | ✅ |
| P1-3 旧 logo 文案 | 页面无「12°/4 个双色切面/蓝底」，含「风筝」 | ✅（见下注） |
| P1-4 移动顶栏 | 390 `.VPNavBar` bg `rgb(1,31,60)` | ✅ |
| P1-5 移动字号 | 390 H1 24/31.2、H2 20/28；1366/1280 H1 28/36.4、H2 22/30.8 | ✅ |
| P1-6 侧栏宽 | 1366/1280/1024 = 280，≥1440 = 220 | ✅ |
| 全站数值 | header64/nav220/767/H1 34/51/400/H2 26/39/400/H3 20/32/600/p15/26/表14/21/代码14/26 r20/demo卡28/模拟器360×640 top96；390 `scrollWidth 375=clientWidth` | ✅ |

**注（不阻塞）**：本轮分支合并的是 main `874e960`（logo v2）；main 已更新为 **logo v3（风筝：4 切面 + 白色十字骨架 + 分段尾结，4a7054a）**。请再合并一次 main，并把设计资源页 logo 描述从 v2（「等距三切面 + 白色菱形负空间」）改为 v3（「4 个渐变切面 + 白色十字骨架 + 分段尾绳与 3 个菱形尾结」）；文案源见 `docs/design/design-resources-page-content.md`。

**P2**：H1 盒宽 767 vs Vant 749（可选）；组件渲染三图仍待 #7 H5 产物。

**结论：PR #26 像素级文档站验收通过（2 P0 + 4 P1 全清）；组件源码级通过，渲染级待 H5。**

## 四、证据

- 文档站实测：`C:/Users/gtr7/ego/kite-review-20261222-v2/`（r2-*）与 `C:/Users/gtr7/ego/kite-recheck/`（开发侧）；Vant 文档实测截图 `vant-button-1440.png`、`vant-button-390.png`。
- Vant 原始变量：`docs/design/reference/vant-4.10.2-vars.txt`。
- 规范：`docs/design/vant-pixel-parity-spec.md`。
