# Kite UI 像素级对齐 Vant 4 规范 v1

版本：v1（2026-12-22）· 设计：UI交互设计师 · 适用：组件库（20 + ConfigProvider）与文档站
基线：**Vant 4.10.2**（npm 最新，2026-12-22）· 参考数据：`docs/design/reference/vant-4.10.2-vars.txt`（由 `vant@4.10.2` 的 `es/style/base.css` 与 `es/<component>/index.css` 提取）+ vant.pro 文档站 DOM 实测（1440×900，DPR1）
目标：**组件与文档站的渲染结果与 Vant 4.10.2 像素级一致**（几何、字号、行高、颜色、圆角、边框、状态、动效）。
冲突处理：本规范与 `docs-site-visual-spec-v2.md` / `docs-online-preview-spec.md` v2 的数值冲突时，**以本规范为准**（例如：文档顶栏 64（原 56）、侧栏 220（原 280）、正文 767（原 860）、手机模拟器 360×640（原 375×812）、demo 卡片圆角 20/内边距 28（原 8/12–16）、模拟器 sticky top 96（原 76））。

---

## 1. 像素级验收口径

### 1.1 基线环境
- 参考端：Web（Chromium，DPR 1）。所有对比在 **Vant 4.10.2 官方文档**（https://vant.pro/vant）与 **Kite 文档站/playground** 同视口、同 Zoom（100%）、同 DPR 下进行。
- 组件对比宽度：**360px**（Vant 文档模拟器宽度，也是移动端主流宽度）；另抽 375/414 复测。
- 文档对比宽度：**1440×900 桌面**（Vant 文档为固定桌面布局，最小约 1100px）；<1440 的响应式适配允许与 Vant 不同（Vant 文档不适配移动），此部分只要求遵守本文 §4.7 的自适应规则。
- 字体：两端统一 `-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", Arial, sans-serif`；禁止引入会改变度量的 web font。
- 平台口径：uni-app X 各端渲染引擎不同，**像素基线取 Web(H5) / playground**；App/小程序允许 ±1px 的引擎取整差异，但 token、字号、颜色、圆角、行高必须一致。

### 1.2 容差与判定
| 维度 | 要求 | 判定 |
| --- | --- | --- |
| 宽/高/间距/内边距/外边距 | 与 Vant 相等，容差 **±1px**（子像素取整） | 差 >1px → **P0**；=1px → P1 |
| 字号 / 字重 | 完全相等 | 不等 → **P0** |
| 行高 | 与 Vant 相同（px 值），容差 ±0px（渲染可 ±1px） | 不等 → **P0** |
| 圆角 / 边框宽度 / 描边颜色 | 完全相等 | 不等 → **P0** |
| 颜色（文字/背景/边框/状态） | 与 Vant 计算值 **hex 完全一致** | 不等 → **P0**（同色系 ΔE≤1 可 P1） |
| 图标尺寸 / 图片尺寸 | 完全相等 | 不等 → **P0** |
| 状态（默认/按压/禁用/加载/选中/暗色） | 每个状态都对比 | 任一状态缺失或外观不符 → **P0** |
| 动效时长/缓动 | 与 Vant token 一致（0.3s/0.2s, ease） | 不等 → P1 |
| 截图差异（同宽裁剪对比） | pixelmatch(threshold 0.1) 差异面积 ≤ **1%** | >1% → P0；0.5–1% → P1 |

- **P0**：几何/字号/颜色/圆角任一不匹配，或状态缺失，或截图差异 >1%。
- **P1**：1px 级偏差、动效差异、非关键文案/间距。
- **P2**：不影响观感的 1px 内差异、抗锯齿差异。
- 每个组件至少覆盖：默认、主色、禁用、加载（适用时）、一个组合变体、暗色；函数式组件（Toast/Dialog）覆盖函数式调用与组件式。

### 1.3 记录格式（每个差异一条）
```
[P0] Button · 大号按钮高度
参考：50px（--van-button-large-height，vant@4.10.2）
实际：56px（kt-button.uvue:172）
证据：C:/.../shots/button-large-360.png（左 Vant / 右 Kite）
```

---

## 2. 全局 Token 对齐（必须改到与 Vant 相同）

参考完整清单：`docs/design/reference/vant-4.10.2-vars.txt`。下表为**当前 Kite 与 Vant 的差异**（Kite 值取自 `theme/tokens.json`）：

### 2.1 颜色
| 语义 | Vant 亮 | Kite 现状 | 处理 |
| --- | --- | --- | --- |
| primary | `#1989fa` | `#1989fa` | ✅ |
| success / danger / warning | `#07c160` / `#ee0a24` / `#ff976a` | 同 | ✅ |
| text-color | `#323233` | `#323233` | ✅ |
| text-color-2 | `#969799`（gray-6） | `#646566` | **改 `#969799`** |
| text-color-3 | `#c8c9cc`（gray-5） | `#969799` | **改 `#c8c9cc`** |
| gray-7（Tabs 文本、Dialog 有标题消息等） | `#646566` | 无独立 token | **新增 `--kt-gray-7`**，并让对应组件引用 |
| background（页面底） | `#f7f8fa`（gray-1） | `#ffffff` | **按 Vant 语义重映射**：页面底=#f7f8fa |
| background-2（卡片/单元格底） | `#ffffff` | `#f7f8fa` | **反转为 #ffffff** |
| background-3（深一层底） | `#ffffff`（亮）/`#37363b`（暗） | `#f2f3f5` / `#2c2c2e` | **按 Vant 值改** |
| border-color | `#ebedf0`（gray-3） | `#ebedf0` | ✅ |
| active-color | `#f2f3f5` | `#f2f3f5` | ✅ |
| 暗色 background / -2 / -3 | `#000` / `#1c1c1e` / `#37363b` | `#1c1c1e` / `#000000` / `#2c2c2e` | **按 Vant 改（语义 + 值）** |
| 暗色 text / text-2 / text-3 | `#f5f5f5` / `#707070` / `#4d4d4d` | `#f5f5f5` / `#a6a6ab` / `#6c6c70` | **改 text-2 / text-3** |
| 暗色 border-color / active-color | `#3a3a3c` / `#3a3a3c` | `#38383a` / `#2c2c2e` | **改** |
| overlay | `rgba(0,0,0,.7)`（暗 .8 亦同） | 同 | ✅ |
| active-opacity / disabled-opacity | `.6` / `.5` | 同 | ✅ |

> 说明：`background` 系列在 Vant 中「页面=gray-1、卡片=白」，Kite 目前相反。组件渲染出的**实际颜色**必须与 Vant 一致（例如 Cell 底 `#fff`、页面底 `#f7f8fa`），token 名称保留 `--kt-*` 但语义、取值按上表重映射，或新增 `--kt-gray-1..8` 后由组件引用。

### 2.2 间距 / 圆角 / 字号 / 行高
| Token | Vant | Kite 现状 | 处理 |
| --- | --- | --- | --- |
| padding-base / xs / sm / md | 4 / 8 / 12 / 16 | 同 | ✅ |
| padding-lg | **24** | 20 | **改 24** |
| padding-xl | **32** | 24 | **改 32** |
| radius-sm / md / lg / max | 2 / 4 / 8 / 999 | 同 | ✅（但**组件使用需按 Vant**，见 Button 用 md=4） |
| font-size-xs / sm / md / lg | 10 / 12 / 14 / 16 | 同 | ✅ |
| line-height-xs/sm/md/lg | **14 / 18 / 20 / 22 px** | 只有倍率 1.5 / 1.2 | **新增 px 行高 token**，组件改用 px，避免 21 vs 20 的 1px 差 |
| font-weight | regular 400 / medium 500 / bold 600 | 同 | ✅ |
| duration-base / fast | .3s / .2s | 同 | ✅ |
| border-width | 1px | 1px | ✅ |

### 2.3 暗色专项
- 按 §2.1 暗色列改；`*-light` 浅底（primary/success/danger/warning）在暗色使用 Vant 暗色值（Vant 暗色下 `--van-background-3: #37363b`，标签等深底以此为准）。
- 阴影不承载信息，暗色用 1px 边框 + 底色层级（Vant 同）。

---

## 3. 组件像素规格（Vant 4.10.2 为准）

下列为每个组件的**必须值**（完整变量见参考文件）。「Kite 待改」为已核对源码的确定差异；标「渲染实测」的需按 §5 方法逐像素确认。

### 3.1 Button
| 项 | Vant | Kite 现状 | 处理 |
| --- | --- | --- | --- |
| 默认高度 | 44px | 44px ✅ | |
| 大号 large | **height 50px + width 100%** | 56px，padding 24，非满宽 | **改 50 + 满宽** |
| 小号 small | 32px / padding 0 8 / font 12 | 同 ✅ | |
| mini | 24px / padding 0 4 / font 10 | 同 ✅ | |
| normal padding / font | **0 15px / 14px** | 0 16 / 16 | **改 15 / 14**（default 类型字号 16） |
| 圆角 | `--van-radius-md` = **4px** | `--kt-radius-lg` = 8px | **改 4** |
| default 类型边框/底 | `#dcdee0` / `#fff` | `--kt-border-color #ebedf0` | **改 #dcdee0、白底** |
| plain 底 | transparent（亮 `#fff`） | 透明 | ✅ |
| loading 图标 | 20px | 待查 | 渲染实测 |
| 按压 | primary 底 `#0e7be5`；success/warning/danger opacity .6 | 同策略 | 校验 |
| 禁用 | opacity .5 | 同 | ✅ |

### 3.2 Cell / CellGroup
- Cell：min-height 44（垂直 padding 10 + 行高 24）；左右 padding 16；标题 14/24 `#323233`；label 12/18 `#969799`；value 14、颜色 `#969799`、右对齐单行省略；右箭头 16 `#969799`；底 `#fff`；分割线 `#ebedf0`；按压底 `#f2f3f5`。
- Kite 待改：value/label 颜色（随 §2.1 改）；Group 标题 **14px/16**（Kite 12px）→ 改。

### 3.3 Icon
- 尺寸档 Vant：12 / 16 / 22 / 28 / 32（同 Kite 规范）；默认 16；颜色继承；dot 8px 危险色。渲染实测图标视觉尺寸与线宽（Vant 图标 16×16 viewBox 1px stroke）。

### 3.4 Popup
- 背景 `#fff`；圆角默认 0，`round` 时 **16px**；关闭图标 22 `#c8c9cc`（Vant 4.10.2 `packages/vant/src/popup/index.less`：`--van-popup-close-icon-color: var(--van-gray-5)`，`--van-gray-5` = `#c8c9cc`），边距 16；遮罩 `.7`；进出 0.3s transform/opacity。
- Kite 待改：round 圆角 8 → **16**。

### 3.5 Toast
- 默认 88×88、radius 8、padding 16、font 14/20、白字、bg `rgba(0,0,0,.7)`、icon 36；文本型 min-width 96、padding 8 12；max-width 70%。
- Kite 待改：padding 12 → 16；尺寸/文本型尺寸渲染实测；bg/白字校验。

### 3.6 Dialog
- 宽 **320px**（小屏 90%）、radius **16**、背景 #fff；header padding-top **26**、字号 **16**、600；message 14/20、padding **24**、有标题时 `#646566`；按钮高 **48**、确认按钮主色；`beforeClose` loading。
- Kite 待改：radius 8 → 16；header 字号 20 → 16；message padding 16 → 24；按钮高度实测。

### 3.7 Row / Col
- gutter 间距通过 padding/负 margin；Vant 24 栅格，col span 比例；渲染实测各 span 宽度与 gutter。

### 3.8 Space
- 默认 size 8px；尺寸档 small 8 / middle 16 / large 24（与 Vant 相同）；wrap/align。

### 3.9 Text（Typography，Vant 无对应组件）
- 无 Vant 组件可对齐；按 Vant 文档正文 token：14/20 默认，type 语义色取 §2.1；作为**明确例外**记录。

### 3.10 Divider
- 字号 **14**、行高 **24**、文字色 `#969799`、上下 margin 16、内容左右 padding **16**、竖线 margin 0 8、线色 #ebedf0。
- Kite 待改：font 12→14、line-height 18→24、content padding 8→16、margin 校验。

### 3.11 Tag
- 默认高（line-height 16 + padding 0 4）；字号 12；圆角 2（round 999）；default 文字 `#969799`；large：font 14、padding 4 8、radius 4；medium padding 2 6；plain 背景 `#fff`。
- Kite 待改：默认 height 20 → 16；medium 水平 8 → 6；large 校验（font 14/高度 20）。

### 3.12 Badge
- 尺寸 16、dot 8、padding **0 3**、字号 12、字重 **600**、bg danger、白字、边框 1px 白。
- Kite 待改：padding 0 4 → 0 3；字重校验 600。

### 3.13 Image
- 占位底 `#f7f8fa`、占位字 14 `#969799`；loading/error 图标 32 `#c8c9cc`；fit/圆角按属性；默认宽高由使用方。
- Kite 待改：占位色（随 token）、图标 32 校验。

### 3.14 Empty
- 图片 **160×160**；padding **32 0**；description 14/20 `#969799`、margin-top 16、左右 padding 60；底部按钮 margin-top 24。
- Kite 已对齐：图 160×160（bc5cc7b 由 120 改为 160）、padding 32 0、desc margin-top 16 / 左右 padding 60、底部按钮 margin-top 24。

### 3.15 Grid / GridItem
- GridItem content padding **16 8**、背景 `#fff`、图标 28、文字 12 `#323233`、按压底 `#f2f3f5`；方形宫格 padding-top:100%；边框 1px 用 `::after`（uvue 用 view 模拟，视觉等宽）。
- Kite 待改：min-height 88 与 padding 渲染实测；边框位置/粗细。

### 3.16 Collapse / CollapseItem
- 标题 min-height 44、padding 左右 16、字号 14/24；内容 padding **12 16**、字号 14/1.5、色 `#969799`、底 #fff；禁用色 `#c8c9cc`；动画 0.3s。
- Kite 基本一致，校验字号/行高与内容 padding。

### 3.17 Sticky
- z-index 99；offset-top 默认 0；吸顶后需边框/底色分层（阴影不承载信息）。

### 3.18 NavBar
- 高度 **46**、底 `#fff`、标题 16 `#323233`、左右图标/文字主色、arrow 16、左右 padding 16、左侧文字字号 **14**（Kite 12 → 改）、fixed 占位 + 安全区。

### 3.19 Tabs / Tab
- 导航高 **44**、tab 字号 14 / 行高 20、未选 `#646566`（gray-7）、选中 `#323233`、禁用 `#c8c9cc`、底部条 3×40 主色、card 高 30；首期不支持 swipeable/滚动需在文档标注（Vant 有，属功能差异而非像素）。
- Kite 待改：文本色映射、底部条宽度 40 校验。

### 3.20 Tabbar / TabbarItem
- 高度 **50**、底 `#fff`、item 字号 12、图标 **22**、图标下间距 **4**、选中主色、未选 `#323233`。
- Kite 待改：item 图标 26 → 22；图标下间距校验；高 50 ✅。

### 3.21 ConfigProvider
- 无独立外观；负责 theme/locale/theme-vars；其默认 token 即 §2。

---

## 4. 文档站像素规格（对齐 vant.pro 实测，1440×900）

### 4.1 实测基线（Vant 4.10.2 文档，2026-12-22）
| 元素 | 实测值 |
| --- | --- |
| 顶栏 header | 高 **64**；底 `#011f3c`（深海军蓝）；左右 padding 32；logo 图 28×28 + 右 12；标题 22px 白色；副标题 13px `#999`；右侧版本胶囊 高32、radius20、bg `#f7f8fa`、字 14/30、内边距 0 20 0 12 |
| 左侧导航 | 宽 **220**，白底，上下 padding 8；分组标题 16/28/**600**、padding 24 0 0 32；条目 16px、行高 33、左 padding 32；分组间距 16 |
| 主容器 | 左内边距 **220**、右内边距 **392**（=模拟器 360 + 32） |
| 正文内容 | 内容列 **831**（含左右 padding 32）→ 文本宽 **767** |
| H1 | **34px / 51px / 400**，色 `#323233` |
| H2 | **26px / 39px / 400**，margin 52 0 20 |
| H3（demo 标题） | **20px / 32px / 600**，margin-bottom 16 |
| 正文 p | **15px / 26px**，色 `#34495e`，段落上间距 16 |
| 链接 | `#1989fa`，无下划线（悬停下划线） |
| 表格 | 字号 **14 / 21**，margin-top 12；th 14/600、padding 8 10 8 0、左对齐；td padding 8 8 8 0；行分隔线 1px `#f2f3f5`；无外框圆角 |
| 代码块 | 字号 **14 / 26**；bg `#f7f8fa`；radius **20**；padding **16 30 16 20**；文字 `#58727e`；右上复制按钮 |
| Demo 卡片 | 宽 767；radius **20**；padding **28 28 32**；margin-bottom 32；bg `#fff`；卡内 H3 20/32/600 mb16、说明 p 15/26 mt16 |
| 手机模拟器 | **360×640**；radius **20**；bg `#fff`；`position: sticky; top: 96`（header 64 + 32）；右留 32 |
| 页脚 | 12px 次级色，居中，上下 24 |
| 暗色 | header 同深色；页面底 `#000`、卡片 `#1c1c1e`、正文 `#f5f5f5`、次级 `#707070`；代码块 bg `#1c1c1e` |

### 4.2 结构
- 桌面（≥1440）：顶栏 64 → 左导航 220 + 正文 767 + 模拟器 360（右 32）；正文内容总列 831。
- **≥1440 不显示右侧「本页目录」（Vant 文档无 aside）**：VPDocAside 必须隐藏，避免与 767 正文重叠（否则 aside 224 会盖住正文右侧）。
- 手机模拟器容器：360×640、圆角 20、白底（`--kt-background`）、无拟真状态栏/灵动岛/Home 条；未发布时内部紧凑占位。
- `<1440`：Vant 文档不适配移动（固定 min-width ≈1100，390 下页面横向溢出），Kite 保持自有响应式（顶栏收汉堡、侧栏抽屉、模拟器改弹层）；此范围**不要求**与 Vant 逐像素，但必须遵守 `docs-site-visual-spec-v2.md` 的移动端规则（无横向溢出、抽屉等比缩放）。
- 文档站所有颜色/字体必须来自 §2 token；不得出现与 Vant 不同的字号/行高（H1 34/400 与现有 28/600 差异最大，必须改）。

### 4.3 语言切换 / 暗黑
- Vant 文档顶栏语言在版本号右侧；暗黑切换为月亮/太阳图标；均与 Vant 尺寸一致。语言菜单为文字「中文 / English」下拉或分段（当前 Kite 分段可保留，但高度/字号按 Vant 顶栏控件：高 32）。

### 4.4 允许的增量（非像素项）
- 五端兼容性表、API 差异、Kite 品牌 logo/名称、多语言双语、真实 playground 预览属 Kite 增量，可与 Vant 不同，但排版尺寸必须沿用 §4.1 的 H2/H3/表格/代码规格。

---

## 5. 测量与复现方法（每个组件/页面执行）

1. **参考采集**：`https://vant.pro/vant/#/zh-CN/<component>`，视口 1440×900（文档）与 360×640（模拟器内组件）；在模拟器 iframe 内测量组件节点（`iframe` 子树 snapshot / CDP frame）。
2. **Kite 采集**：文档站对应页与 `playground` 对应 demo（`?embed=1&block=...`，宽 360）。
3. **几何**：`getBoundingClientRect()` + `getComputedStyle()` 取 width/height/padding/margin/font-size/line-height/font-weight/color/background/border-radius/border-width；同一节点两端逐项比对，输出差异表。
4. **状态**：`Emulation.setEmulatedMedia({features:[{name:'prefers-color-scheme',value:'dark'}]})` 取暗色；按压用 `mouse.down` 截图后 `mouse.up`；禁用/加载通过 demo 控件或属性切换。
5. **截图对比**：同宽裁剪组件区域 → `pixelmatch`（threshold 0.1）→ 差异百分比与 diff 图；差异 >1% 记 P0。
6. **证据**：每条差异存 `左 Vant / 右 Kite / diff` 三图 + 数值表；汇总到复核报告（见 §6）。
7. 组件顺序：Button → Cell → Icon → Image → Grid → Tag → Badge → Divider → Empty → Collapse → Sticky → NavBar → Tabs → Tabbar → Popup → Toast → Dialog → Space → Row/Col → Text → ConfigProvider。
8. 文档页：首页、Button、Tabs、设计资源、国际化（中/英 × 亮/暗），1440 与 390；按 §4.1 表逐项比对。

---

## 6. 验收清单

**全局**
- [ ] §2 全部 token 与 Vant 计算值一致（颜色 hex、字号、行高 px、间距、圆角）。
- [ ] 暗色全部 token 一致；`*-light` 暗色值正确。

**每个组件（21）**
- [ ] 默认态几何 = Vant（±1px）；字号/行高/颜色/圆角/边框 = 精确。
- [ ] 状态：按压、禁用、加载、选中/激活、暗色 均与 Vant 一致。
- [ ] 截图差异 ≤1%。
- [ ] 文档 demo 与 playground demo 同源一致。

**文档站（≥1440）**
- [ ] header 64/深蓝/标题 22/副标题 13/版本胶囊；导航 220/16px/条目 33；正文 767；H1 34/51/400；H2 26/39/400；H3 20/32/600；p 15/26 #34495e；表格 14/21、th 600、td padding 8；代码 14/26、radius 20、padding 16 30 16 20；demo 卡片 radius 20/padding 28 28 32；模拟器 360×640 radius 20 sticky 96。
- [ ] 中/英、亮/暗 四组合逐页一致；锚点、表格不拆词、无横向溢出。

**交付物**
- [ ] 差异报告（P0/P1 清单 + 数值 + 三图证据）+ 修复后复审记录。

---

## 附录
- A. Vant 4.10.2 变量原始清单：`docs/design/reference/vant-4.10.2-vars.txt`
- B. 设计 token 真源：`packages/components/uni_modules/kite-ui/theme/tokens.json`（按本规范修改）
- C. 既有文档：`docs/design/kite-ui-design-spec.md`（token/交互总则，冲突处以本规范为准）、`docs/design/docs-site-visual-spec-v2.md`（响应式/多语言，桌面数值以本规范为准）。
