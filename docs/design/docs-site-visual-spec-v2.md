# Kite UI 文档站视觉规范 v2（对齐 Vant 4 最低标准 · 中英双语）

版本：v2（2026-12-22）· 设计：UI交互设计师 · 实现：高级开发
适用：`packages/docs`（VitePress 1.6，中文根路径 + `/en/`）与 `packages/demo` H5 预览（`/kite-ui/playground/`）
依据：产品调研 `kite-ui-docs-vant-parity-spec.md` §2、`docs/design/kite-ui-design-spec.md`（token 真源）、`docs/design/docs-online-preview-spec.md`（在线预览链路）、`docs/design/review-b137f45-2026-12-22.md`（6 项 P0 返工）。
冲突口径：**本文件与 v1 布局数值不一致处，以本文件为准**（如预览由卡片内嵌 375×480 升级为右侧 375×812 手机模拟器）；token 取值以 `kite-ui-design-spec.md` / `tokens.json` 为准。

---

## 0. 一页速查（实现接口点）

| 项 | 值 |
| --- | --- |
| 顶栏 | 高 56px，sticky top 0；logo 28px + 「Kite UI」20/600 + 副标题 12 次级色；右侧 GitHub / 暗黑切换 / 版本号 / 语言切换（中·EN） |
| 侧栏 | 宽 280px（≥1440 为 300px），sticky top 56，独立滚动；指南 11 页 + 组件 6 分组 21 页 + 组合式 API |
| 正文 | 最大宽 860px；≥1280 三栏（侧栏 + 正文 + 模拟器 415px） |
| 手机模拟器 | 屏幕 **375×812**（壳外框 395×832，10px 边框，外圆角 48 / 内圆角 38）；**≥1440 右侧常驻** sticky top 76px；1280–1439 与 <1280 折叠为页头/悬浮「手机预览」入口 + 弹层/底部抽屉 |
| 状态栏/Home 条 | 屏幕内模拟状态栏高 44px（时间 9:41 + 灵动岛 120×28），Home 指示条区 34px；iframe 视口 375×734 |
| Demo 卡片 | 背景 `--kt-background`，1px `--kt-border-color`，圆角 8；头 12×16，标题 14/500 `--kt-text-color-2`，说明 12/1.5 `--kt-text-color-3`；代码区 13px 等宽、底色 `--kt-background-2` |
| 断点 | `<768` 移动 / `768–1023` 平板 / `1024–1439` 小桌面（无右侧模拟器） / `≥1440` 宽屏（三栏） |
| 颜色 | 全部消费 `kt-tokens.css` 的 `--kt-*`；文档站不写死色值（logo/插画位图除外） |
| 字体 | 系统栈，不加载外链字体；等宽栈本地优先 |
| 暗黑 | html `.dark` + VitePress `--vp-*` 映射到 `--kt-*`；模拟器/弹层同步重载 |
| 语言 | 中文根路径 `/`、英文 `/en/`；切换保当前页；`<html lang>` 随语言 |

---

## 1. Token 与主题

### 1.1 单一真源
- 组件与文档站共用 `packages/components/uni_modules/kite-ui/theme/tokens.json` → 生成 `packages/docs/.vitepress/theme/kt-tokens.css`（亮/暗两套）。
- 文档站只允许：`var(--kt-*)`、`var(--vp-*)`（后者必须映射到 `--kt-*`）、透明叠加 `rgba(0,0,0,.x)` 遮罩、以及 logo/插画位图。**禁止**新增/引用不存在的 `--kt-*`（v1 的 `--kt-color-primary` 为错误写法，正确是 `--kt-primary-color`）。
- 文档站自有尺寸/层级写成 `--kt-doc-*` 变量（定义在 `custom.css` 的 `:root`，见 §11），避免魔法数字。

### 1.2 VitePress 变量映射（亮/暗都走 kt token）

| VitePress 变量 | 映射 |
| --- | --- |
| `--vp-c-brand-1` | `var(--kt-primary-color)` |
| `--vp-c-brand-2` / `--vp-c-brand-3` | `var(--kt-primary-color-active)`（主色按下/链接悬停） |
| `--vp-c-brand-soft` | `var(--kt-primary-color-light)` |
| `--vp-c-bg` | `var(--kt-background)` |
| `--vp-c-bg-alt` / `--vp-c-bg-soft` | `var(--kt-background-2)` |
| `--vp-c-bg-elv` | `var(--kt-background)` |
| `--vp-c-text-1` | `var(--kt-text-color)` |
| `--vp-c-text-2` | `var(--kt-text-color-2)` |
| `--vp-c-text-3` | `var(--kt-text-color-3)` |
| `--vp-c-divider` / `--vp-c-border` / `--vp-c-gutter` | `var(--kt-border-color)` |
| `--vp-code-block-bg` | `var(--kt-background-2)` |
| `--vp-code-color` | `var(--kt-text-color)` |

### 1.3 文档站亮/暗关键色（取自设计规范 §2/§3）

| 用途 | 亮 | 暗 |
| --- | --- | --- |
| 页面/卡片底 | `#ffffff` `--kt-background` | `#1c1c1e` `--kt-background` |
| 页面灰底/代码底 | `#f7f8fa` `--kt-background-2` | `#000000` `--kt-background-2` |
| 标签/行内代码底 | `#f2f3f5` `--kt-background-3` | `#2c2c2e` `--kt-background-3` |
| 边框/分割线 | `#ebedf0` `--kt-border-color` | `#38383a` `--kt-border-color` |
| 主色 / 浅底 | `#1989fa` / `#e8f3ff` | `#3b9bff` / `#16273b` |
| 主文字 / 次 / 辅助 / 禁用 | `#323233` / `#646566` / `#969799` / `#c8c9cc` | `#f5f5f5` / `#a6a6ab` / `#6c6c70` / `#48484a` |
| 悬停/按压底 | `#f2f3f5` `--kt-active-color` | `#2c2c2e` `--kt-active-color` |
| 遮罩 | `rgba(0,0,0,.7)` | `rgba(0,0,0,.8)` |

暗黑专项：
- 阴影在暗色不承载信息：卡片、弹层、模拟器边框用 1px `--kt-border-color` + 底色层级区分。
- 对比度：正文/标题用 `--kt-text-color`，说明用 `--kt-text-color-2`（暗色 `#a6a6ab` 在 `#1c1c1e` 上 ≥ 4.5:1）；`--kt-text-color-3` 只用于 12px 辅助/占位，不用于正文段落。
- 链接正文用 `--kt-primary-color-active`（亮）/ `--kt-primary-color`（暗），不直接拿 `#1989fa` 当小号文字色。
- 首次访问跟随系统 `prefers-color-scheme`，手动切换后写 `localStorage`（键 `vitepress-theme-appearance` 沿用 VitePress 默认），刷新保持；`<html class="dark">` 与模拟器/弹层主题同步。

---

## 2. 字体与排版（中英双语）

### 2.1 字体栈（全部本地，无外链）

```
--kt-doc-font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
  "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", "Helvetica Neue", Arial, sans-serif;
--kt-doc-font-mono: "JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
```
- 英文站与中文站同一栈：英文优先落到 Segoe UI / 系统无衬线，中文落到 PingFang SC / Microsoft YaHei。
- 不引入 web font；等宽缺字体时 Consolas 兜底，代码块 13px/1.6。

### 2.2 字号阶梯（文档站）

| 角色 | 字号/行高/字重 | 颜色 | 备注 |
| --- | --- | --- | --- |
| 首页 hero 标题 | 40 / 1.2 / 600（移动 28） | `--kt-text-color` | `clamp(28px, 4vw, 40px)`，不拆词 |
| 首页 slogan | 16 / 1.7 / 400 | `--kt-text-color-2` | 最多 2 行 |
| H1（组件/指南页） | 28 / 1.3 / 600（移动 24） | `--kt-text-color` | 中文 2–12 字，英文不换行截词 |
| H2（章节） | 20 / 1.4 / 600 | `--kt-text-color` | 上边距 40 下 16；锚点 `#` 出现在左侧 20px |
| H3（demo/小节） | 16 / 1.5 / 600 | `--kt-text-color` | 上 28 下 8 |
| 正文 | 14 / 1.7 / 400 | `--kt-text-color-2` | 段间距 12，单行最大 72 字符 |
| 次级说明/引用 | 13 / 1.6 / 400 | `--kt-text-color-2` | callout、表注 |
| 辅助/caption | 12 / 1.5 / 400 | `--kt-text-color-3` | 标签、时间、占位 |
| 表格 | 13 / 1.5 | 表头 `--kt-text-color-2` 500，单元 `--kt-text-color` | 参数列等宽 13 |
| 侧栏条目 | 14 / 1.4（行高 40） | 见 §4 | |
| 行内代码 | 13 等宽，padding 2px 5px，圆角 2，底 `--kt-background-3` | `--kt-text-color` | 不换行撑破由 `overflow-wrap: anywhere` 兜底 |
| 代码块 | 13 / 1.6 等宽，padding 16，圆角 8 | 见 §6 | 横向滚动，不自动折行 |

### 2.3 中英排版规则（验收项）

1. **不拆词**：以下品牌/端名作为不可拆词整体，Markdown/模板中用 `nowrap`（如 `<span class="kt-nowrap">uni-app X</span>` 或 CSS `.kt-nowrap{white-space:nowrap}`）：`uni-app X`、`Kite UI`、`Vant 4`、`HarmonyOS next`、`HBuilderX`、`Web(H5)`、`微信小程序`、`ConfigProvider`。
2. **标题断行**：H1/H2/hero 用 `text-wrap: balance`（渐进增强）+ 限制最大宽（hero 720px、H1 680px），中文不允许单字成行（出现即改文案或收字号/加宽容器）；英文标题不拆单词（`word-break: normal; overflow-wrap: normal`）。
3. **英文正文**：`overflow-wrap: break-word; hyphens: none;`（不自动加连字符）；长路径/长标识符（如 `packages/components/COMPATIBILITY.md`、`ConfigProvider`、`showConfirmDialog`）用 `overflow-wrap: anywhere`，或改短显示文案 + 链接。
4. **中英混排间距**：中英/数字间不手敲空格；CSS `text-spacing-trim` 不依赖。标点用中文全角（中文站）/ 英文半角（英文站），同一页不混用。
5. **中文行高 ≥ 1.7**（正文），英文正文 1.6；导航/按钮英文 `letter-spacing: 0`，不加大写字母间距。
6. **数字/版本/快捷键**用等宽或 tabular：`font-variant-numeric: tabular-nums`（版本号、表格数字）。
7. **`<html lang>`**：中文 `zh-CN`，英文 `en-US`；英文页面所有站点 UI（侧栏分组名、搜索占位、页脚、上一页/下一页、复制按钮、模拟器提示、demo 说明）全英文，无中文残留。
8. 语言切换保当前页（等价路径），缺失页回退到同语言首页并给 12px 提示；切换后模拟器 iframe 用新 `locale` 重载。
9. 英文站布局与中文站同栅格：不因英文更长固定宽度；侧栏条目单行省略（`text-overflow: ellipsis`），`title` 给全称。

---

## 3. 全局布局与断点

```
≥1440 (宽屏)   ┌ 顶栏 56 ───────────────────────────────────────────┐
               │ 侧栏 280/300 │ 正文 max 860（左 32 右 32） │ 模拟器 415 │
               └──────────────┴──────────────────────────────┴───────────┘
1024–1439      │ 侧栏 280 │ 正文 flex（max 860） │（无右侧栏，页头「手机预览」按钮）
768–1023       │ 顶栏（汉堡按钮） │ 正文单栏（左右 24） │
<768           │ 顶栏（汉堡） │ 正文单栏（左右 16） │ 侧栏为抽屉 │
```

| 断点 | 侧栏 | 正文左右边距 | 正文最大宽 | 右侧模拟器 | 顶栏 |
| --- | --- | --- | --- | --- | --- |
| ≥1440 | 300px 常驻 | 32px | min(860, 可用宽) | 415px 常驻 | 全量 |
| 1280–1439 | 280px 常驻 | 32px | 100%（≤860） | 无，页头按钮 + 弹层 | 全量 |
| 1024–1279 | 280px 常驻 | 32px | 100%（≤860） | 无，页头按钮 + 弹层 | 全量 |
| 768–1023 | 抽屉（宽 300，遮罩） | 24px | 100% | 弹层 | logo + 标题 + 暗黑 + 语言（版本号收进菜单） |
| <768 | 抽屉（宽 min(300, 86vw)） | 16px | 100% | 弹层（底部抽屉 92vh） | logo + 标题 + 汉堡 + 暗黑 |

- 顶栏 `z-index: 100`，侧栏 `90`，模拟器 `80`，抽屉/弹层 `1000`，Toast `2000`。
- 页面不得出现横向滚动条（表格用自身横向滚动容器，代码块自身横向滚动）。
- 动效：悬停/焦点 `150ms ease`，抽屉/弹层 `200ms ease`；`prefers-reduced-motion: reduce` 时关闭过渡。

---

## 4. 顶栏（对齐 Vant 4）

- 高度 **56px**，`position: sticky; top: 0`，背景 `--kt-background`，底部 1px `--kt-border-color`；内容左右内边距 24（移动 16）。
- 左侧：
  - 汉堡按钮（<1024 显示）：36×36，图标 20，颜色 `--kt-text-color-2`。
  - Logo：`/logo/logo-mark.svg`，**28×28**（≥1440 可用 32×32，同一页只取一档；不得小于 28，修 review #2）。
  - 标题「Kite UI」：20 / 600 / `--kt-text-color`，与 logo 间距 8，不换行。
  - 副标题：12 / 1.4 / `--kt-text-color-3`，与标题间距 8；中文「uni-app X 组件库」，英文「Component library for uni-app X」；<768 隐藏。
- 右侧（自左向右，间距 8）：
  1. GitHub 图标链接（图标 20，36×36，`aria-label`「GitHub 仓库 / GitHub repository」）。
  2. 暗黑切换（36×36，sun/moon 图标 20，`aria-label`「切换主题 / Toggle theme」，按下切换并持久化）。
  3. 版本号胶囊：高 24，padding 0 8，圆角 999，12/500 等宽，`--kt-background-3` 底 + `--kt-text-color-2`；文本取 `packages/components/package.json` 的 `version`（如 `v0.1.0`）。
  4. 语言切换：分段控件高 28，圆角 999，1px `--kt-border-color`，内两项「中」「EN」（英文站「中文」「EN」均可，宽度自适应，最小命中 44×28）；当前项底 `--kt-primary-color-light`、字 `--kt-primary-color` 500，另一项 `--kt-text-color-2`。
- 图标按钮通用态：默认 `--kt-text-color-2`；悬停底 `--kt-active-color`、字 `--kt-text-color`；按下 `opacity: var(--kt-active-opacity)`；焦点 `outline: 2px solid var(--kt-primary-color); outline-offset: 2px`。
- 顶栏下方不放搜索框（对齐 Vant）；本地搜索入口保留在侧栏顶部（高 36，宽 100%，圆角 8，底 `--kt-background-2`，占位 13/`--kt-text-color-3`，`⌘K / Ctrl K` 提示 12px 描边键帽）。

---

## 5. 侧栏（左侧导航）

- 宽 280px（≥1440 300px），背景 `--kt-background`，右侧 1px `--kt-border-color`；`position: sticky; top: 56px; height: calc(100vh - 56px); overflow-y: auto`；上下内边距 16/48。
- 结构（顺序固定）：
  1. 搜索框（见 §4）。
  2. 指南（11 项）：介绍 / 快速上手 / 进阶用法 / 主题定制 / 暗黑模式 / 国际化 / 五端兼容性 / 常见问题 / 更新日志 / 贡献指南 / 设计资源。
  3. 组件（6 分组，组可折叠，默认全展开；每组件独立条目，共 21 页）：
     - 基础组件：Button、Cell、ConfigProvider、Icon、Image、Layout、Popup、Space、Toast
     - 表单组件：空态说明 + 「二期规划，见 issues」链接（12/`--kt-text-color-3`）
     - 反馈组件：Dialog
     - 展示组件：Badge、Collapse、Divider、Empty、Sticky、Tag、Typography
     - 导航组件：Grid、NavBar、Tabs、Tabbar
     - 业务组件：空态说明 + issues 链接
     - 另设「组件总览」条目在组件分组之前。
  4. 组合式 API（Locale / ConfigProvider 相关说明页或锚点，按架构师路由）。
- 分组标题：12 / 600 / `--kt-text-color-3`，padding 16px 24px 8px，可点折叠，右侧 chevron 12px（展开 180° 旋转）。
- 条目：高 40，padding 0 24（左侧留 3px 激活条位），14 / 400 / `--kt-text-color-2`；单行省略。
  - 悬停：底 `--kt-active-color`，字 `--kt-text-color`。
  - 当前页：字 `--kt-primary-color`、字重 500、底 `--kt-primary-color-light`、左侧 3px 竖条 `--kt-primary-color`。
  - 英文条目（如 `ConfigProvider`）不换行，超长省略 + `title`。
- 侧栏底部：外链（GitHub / Issues）12px `--kt-text-color-3`，间距 8。
- 移动端抽屉：从左侧滑入，宽 `min(300px, 86vw)`，遮罩 `--kt-overlay-color`，右上关闭按钮 36×36，`Esc` 可关，打开时锁定 body 滚动、焦点圈定。

---

## 6. 组件页模板与排版

每页自上而下（缺一不可；Vant 4 组件页结构）：

1. **页头**：H1（`Button 按钮` / `Button`）→ 一句话介绍（15/1.7 `--kt-text-color-2`，最大宽 680）→ 标签行（间距 8，高 24，padding 0 8，圆角 4，12/`--kt-text-color-2`，底 `--kt-background-3`；含 `<kt-button>`、`Vant: Button`、分组名；状态标签见下）→ 页头右侧（≥1024）「手机预览」按钮（高 32，padding 0 12，圆角 8，1px `--kt-border-color`，14/`--kt-text-color-2`，图标 16；<1440 作为模拟器入口）。
2. **状态提示条**：整宽 callout，padding 12 16，圆角 8，底 `--kt-primary-color-light`，左侧 3px `--kt-primary-color`；文案 13/1.6 `--kt-text-color-2`：「五端：代码已实现，待真机验收（文档核实 · 真机待测）」+ 链接「查看验收口径」（不出现长内联路径；长 token 用 `overflow-wrap: anywhere`）。五端状态唯一来源 `packages/components/COMPATIBILITY.md`。
3. **引入**（H2）：uni_modules / easycom / npm / 函数式导入，代码块。
4. **代码演示**（H2）：多个 demo 卡片（§7），顺序对齐 Vant；每个 demo = H3 标题（16/600）+ 说明段（13/1.6 次级色，与代码演示一一对应）+ 代码块；Vant 有而首期不支持的变体必须保留小节并标注「首期不支持 / 差异」+ 链接 API 差异表与 issue 号，不静默省略。
5. **API**（H2）：H3 小节 `Props` / `Events` / `Slots` / `方法` / `类型定义`，锚点固定 `#props`、`#events`、`#slots`、`#methods`、`#types`（中英一致）。
   - 表格：宽 100%，外容器 1px `--kt-border-color` 圆角 8 + `overflow-x: auto`；表头底 `--kt-background-2`，高 40，12/500 `--kt-text-color-2` 左对齐；单元 padding 10 12，13/1.5，行间 1px `--kt-border-color`；第一列等宽 13 `--kt-text-color`；类型/默认值等宽；最小宽 640（窄屏横向滚动，不挤压换行）。说明列全部中文（英文站全英文），不出现英文 JSDoc 原文。
6. **主题定制 / CSS 变量**（H2）：表格列 `名称｜默认值｜说明`，变量名等宽，全部 `--kt-*`；页尾链接到主题定制页完整 token 表。
7. **五端兼容性**（H2）：表格列 `端｜状态｜说明`，五行 Android / iOS / HarmonyOS next / Web(H5) / 微信小程序；状态用徽标（高 22，padding 0 8，圆角 4，12px）：`待真机验收` 底 `--kt-background-3` 字 `--kt-text-color-2`；`有差异` 底 `--kt-warning-color-light` 字 `--kt-warning-color`；`不支持` 底 `--kt-danger-color-light` 字 `--kt-danger-color`。Web(H5) 预览就绪后按 COMPATIBILITY.md 回填。
8. **与 Vant 4 的 API 差异**（H2）：条目号 + 一句话 + 链接 `packages/components/README.md` 对应小节；不复制整表。
9. **常见问题**（H2，可选）：Vant 有对应问题的提供 Kite 版。

通用元素：
- 段落 14/1.7 `--kt-text-color-2`；列表项间距 6，标记色 `--kt-text-color-3`；`strong` 用 `--kt-text-color` 600。
- 链接：正文 `--kt-primary-color-active`（亮）/ `--kt-primary-color`（暗），无下划线，悬停加下划线；焦点 `outline: 2px solid var(--kt-primary-color); outline-offset: 2px`。
- 行内代码：见 §2.2。
- 代码块：圆角 8，1px `--kt-border-color`，底 `--kt-background-2`（暗色 `#000` 或 `#1c1c1e` 取 `--kt-background-2`），padding 16，13/1.6 等宽，横向滚动；顶部右侧复制按钮 28×28（图标 16，成功变 check 2s）；语言标签 12 `--kt-text-color-3` 左上；行高亮底 `--kt-primary-color-light`。
- 表格内行内代码不加底（避免脏），仅等宽。
- 右侧「本页目录」可保留（≥1280 与模拟器冲突时隐藏；模拟器优先）。

---

## 7. Demo 卡片（KtDemo，Vant 式代码演示块）

- 卡片：背景 `--kt-background`，1px `--kt-border-color`，圆角 8，`overflow: hidden`，块间距 16；暗色同 token。
- 头部：padding 12 16，min-height 44，flex 两端对齐：
  - 左：标题 14/500/`--kt-text-color-2`；说明（可选）12/1.5/`--kt-text-color-3`，与标题间距 2，最大宽 520。
  - 右：操作组间距 4：
    - 「手机预览」：图标 16 + 文本 12（`--kt-text-color-3`），高 28，padding 0 8，圆角 4；悬停底 `--kt-active-color`、字 `--kt-primary-color`；点击 = 宽屏把右侧模拟器切到本 demo 的 `block`（模拟器高亮/滚动到该 demo）；<1280 打开手机预览弹层并定位该 block。当前模拟器正在展示的 demo 卡片：头部左侧标题前显示 4px 圆点 `--kt-primary-color`（可选态）。
    - 「新窗口打开」：图标 16，28×28，`target="_blank"`，`href` 指向 playground 完整 demo 页（去掉 `embed/block`）；**playground 产物未发布（HEAD 探测失败）时隐藏**（不出现 404 链接）。
- 代码区：紧接头部，顶部 1px `--kt-border-color`；底色 `--kt-background-2`；padding 16；圆角 0（卡片裁剪）；默认展开；代码 > 20 行或 <768 时默认折叠为 3 行预览 + 底部「展开代码 / 收起代码」按钮（高 32，整宽，12/`--kt-text-color-3`，上边框 1px `--kt-border-color`）。
- **宽屏（≥1280）卡片内不内嵌 iframe 预览**：正文只放代码，实时预览统一由右侧手机模拟器承担（对齐 Vant：`mobile.html` 在右侧，正文只有代码）。原 v1 的 375×480 内嵌预览框移除，避免同一 demo 两个预览面。
- 降级：playground 未发布时卡片不显示空白框/大占位，仅头部 + 代码；模拟器区域显示紧凑降级占位（§8.5），每页只出现一次。
- 无障碍：代码区 `aria-label`「代码示例 / Code example」；复制按钮 `aria-label`「复制代码 / Copy code」；预览操作带 `aria-label`。

---

## 8. 右侧手机模拟器与手机壳

### 8.1 位置与尺寸
- 仅 **≥1440** 显示常驻 dock；1280–1439 与 <1280 使用 §8.3 的入口弹层/抽屉（280 侧栏 + 860 正文 + 415 模拟器在 1280 放不下，禁止以 fixed 覆盖正文）。
- 模拟器头部（在手机壳上方，宽 395，高 32，margin-bottom 12）：左「手机预览」14/600/`--kt-text-color` + 组件名 12/`--kt-text-color-3`（间距 8）；右：刷新 28×28、新窗口打开 28×28（图标 16，`--kt-text-color-3`，悬停 `--kt-primary-color` + 底 `--kt-active-color`；未发布时新窗口图标隐藏）。
- 手机壳外框：**395×832**（屏幕 375×812 + 四边 10px 边框），`border-radius: 48px`，边框色 `#1c1c1e`（亮/暗都是深色机身），外圈 1px `#38383a`，阴影 `0 12px 32px rgba(0,0,0,.16)`（暗色改用 1px 边框，不加阴影）。
- 屏幕：375×812，`border-radius: 38px`，`overflow: hidden`，背景 `--kt-background`，flex 列：
  - 模拟状态栏：高 44px，背景 `--kt-background`，左侧时间「9:41」13/600/`--kt-text-color`（padding-left 28），右侧信号/Wi-Fi/电池图标 14px（padding-right 28，用内联 SVG currentColor）；中央灵动岛 120×28，圆角 14，底 `#000`（暗色 `#000` 加 1px `#38383a`），位于顶部 10px。
  - iframe：375×734（flex:1），`border: 0`，背景随主题；`title`「<组件名> 手机预览」。
  - Home 指示条区：高 34px，背景 `--kt-background`，居中 134×5 圆角 3 条，颜色 `--kt-text-color`（亮 20% 透明 / 暗 30% 透明）。
- 尺寸/圆角/状态栏/Home 条全部走 `--kt-doc-*` 变量（§11），改一处生效。

### 8.2 地址与同步
- iframe 地址（沿用架构师/开发定稿）：
  `/kite-ui/playground/#/pages/<route>/index?embed=1&block=<block>&theme=<light|dark>&locale=<zh-CN|en-US>`
- 路由/组件切换：`src` 更新到当前页默认 demo（页面首个 demo block）或用户最后点击的 block；切换语言/主题时以新参数重载（改 `key` 或 `src`）。
- 语言：中文站 `zh-CN`，英文站 `en-US`；`html lang` 同步。
- 主题：取 VitePress `isDark`，`light|dark` 二选一（预览不传 auto）。
- 刷新按钮：重载 iframe；新窗口：去掉 `embed`/`block` 打开完整 demo 页。
- 加载中：屏幕内居中 12/`--kt-text-color-3`「预览加载中…」+ 顶部 2px 进度条 `--kt-primary-color`（不确定进度，1.2s 循环）；8s 超时转降级占位。
- 降级占位（产物未发布/加载失败）：屏幕内居中一张 280 宽卡片（背景 `--kt-background-2`，1px `--kt-border-color`，圆角 8，padding 20）：图标 32 `--kt-text-color-4`（image 图标）→ 标题 14/500「在线预览即将开放 / Preview coming soon」→ 说明 12/1.6 `--kt-text-color-3`「H5 演示尚未发布；App / iOS / HarmonyOS / 微信小程序以真机验收为准」；不出现内部构建指令与长路径；不出现「新窗口打开」。

### 8.3 窄屏入口（<1440）
- 组件页页头右侧「手机预览」按钮（<768 收为图标按钮 36×36，`aria-label`「手机预览 / Mobile preview」）。
- 弹层：
  - 768–1439：居中弹层，遮罩 `--kt-overlay-color`，手机壳等比缩放适配视口（`transform: scale(min(1, (vh-96)/832, (vw-64)/395))`，最大 1），右上关闭 36×36。
  - <768：底部抽屉，高 92vh，顶部圆角 16，拖拽条 36×4 `--kt-border-color`，居中展示缩放后的手机壳（宽不超过 100vw - 32）；遮罩可点关闭，`Esc` 关闭。
- 弹层内与右侧模拟器同一组件（共享状态），主题/语言同步；关闭后保留当前 block。

### 8.4 与 demo 卡片联动
- 点击任一 demo 卡片「手机预览」→ 宽屏（≥1440）：模拟器 `src` 切到该 `block` 并高亮对应卡片（4px 主色圆点）；窄屏（<1440）：打开弹层并定位该 `block`。
- 组件页路由变化：模拟器切到新组件默认 demo；滚动时模拟器保持 sticky。

### 8.5 非 H5 端
- 不提供实时预览；组件页不放真机截图位（真机验收 #7/#9 回填前以五端兼容性表 + 状态条表达「待真机验收」），不出现「待真机截图」空占位框；回填后由产品/测试统一提供。

---

## 9. 首页（对齐 Vant 首页结构）

容器最大宽 960（≥1280），移动左右 16；区块纵向间距 56（移动 40）。

1. **Intro 卡**（首屏）：背景 `--kt-background`，1px `--kt-border-color`，圆角 12（`--kt-doc-radius-lg` 12px），padding 40 24（移动 32 20），居中：
   - Logo `/logo/logo-mark.svg` 72×72（圆角由 SVG 自带，不加阴影）。
   - 标题「Kite UI」32/600（移动 28）`--kt-text-color`，上间距 16，`white-space: nowrap`。
   - 副标题/slogan：16/1.7 `--kt-text-color-2`，最大宽 560，居中，不拆词（如「面向 uni-app X 的移动端组件库」控制在 1–2 行；英文「A mobile UI component library for uni-app X」）；用 `.kt-nowrap` 保护 `uni-app X`。
   - 操作行（间距 12，上间距 24）：主按钮「快速上手 / Get started」（高 40，padding 0 20，圆角 8，底 `--kt-primary-color`，字 14/500 `--kt-white`；悬停底 `--kt-primary-color-active`）+ 次按钮「组件总览 / Components」（高 40，padding 0 20，圆角 8，1px `--kt-border-color`，底 `--kt-background`，字 14/500 `--kt-text-color`，悬停底 `--kt-active-color`）。
   - 无 markdown 语法残留（反引号/星号直接显示即不合格，review #14）。
2. **介绍段**：15/1.8 `--kt-text-color-2`，最大宽 680 居中，上间距 24。
3. **特性（Features）**：H2 居中 20/600；2 列网格（移动 1 列），间距 16；每项卡片：padding 20，1px `--kt-border-color`，圆角 8，底 `--kt-background`；图标 32（`--kt-primary-color`）、标题 16/600（间距 12）、描述 14/1.7 `--kt-text-color-2`（间距 6）。文案简洁（如 五端兼容 / 20 个基础组件 / Vant 4 设计语言 / 强类型 UTS）。
4. **快速开始**：H2 + 步骤卡（编号 24 圆 `--kt-primary-color-light` 字 `--kt-primary-color` 12/600）+ 代码块（安装/easycom 引入）；「查看完整快速上手 →」链接。
5. **维护状态**：H2 + 表格（列：项｜值）：当前版本（`v0.1.0`，等宽）、状态（徽标「代码已实现，待真机验收」）、组件数（20 个 + ConfigProvider）、文档语言（简体中文 / English）、更新日期；表样式同 §6。
6. **链接区**：3 列卡片（移动 1 列）：GitHub 仓库 / Issues / 贡献指南；另有设计资源页入口（logo、插画、token、设计规范）。卡片 padding 16，1px `--kt-border-color`，圆角 8，标题 14/500，描述 12/`--kt-text-color-3`，悬停边框 `--kt-primary-color`。
7. 页脚：版本号 + 许可证 + GitHub，12/`--kt-text-color-3`，居中，上下 24。

---

## 10. 设计资源页（内容见 `docs/design/design-resources-page-content.md`）

- 页头：H1「设计资源 / Design Resources」+ 介绍（15/1.7 次级色）+ 状态标签。
- 区块（每个 H2，锚点稳定 `#logo`、`#illustration`、`#color`、`#typography`、`#spacing`、`#components`）：
  1. **Logo**：亮/暗/单色三套展示卡（亮底展示 light、暗底展示 dark、双色底展示 mono），每套给 SVG/PNG 下载链接（本地 `/logo/...`，带 `download`）与最小尺寸/留白/禁用规则摘要；文件清单表（文件名｜格式｜尺寸｜用途）。
  2. **Empty 插画**：亮/暗两套预览（160 画板，2x/3x），说明默认 160×160、随 ConfigProvider 主题切换、路径 `packages/components/uni_modules/kite-ui/static/empty/`。
  3. **色板**：按 token 分组卡片（主色/功能色/文本/背景/边框/暗色对照），每色块高 56、圆角 8、1px `--kt-border-color`，下方名称（等宽 12）+ 色值（等宽 12 次级）；主色与功能色给亮/暗两行。
  4. **字体与字号**：字体栈 + 字号阶梯表（字号/行高/字重/用途，取自 `kite-ui-design-spec.md` §2.2）。
  5. **圆角与间距**：圆角 2/4/8/999 与间距 4/8/12/16/20/24/32 的图形化标尺 + token 名。
  6. **组件设计规范**：入口卡链接到仓库 `docs/design/kite-ui-design-spec.md`（以及组件页、API 差异表、COMPATIBILITY.md），说明规范归 UI交互设计师维护。
- 资源全部本地（`/logo/*` 与组件 `static/`），不引外链、不引第三方 CDN。

---

## 11. 文档站变量与文件接口（给高级开发）

在 `packages/docs/.vitepress/theme/custom.css` 的 `:root` 增加（值可按实现微调，但需与本文档一致）：

```css
:root {
  --kt-doc-topbar-h: 56px;
  --kt-doc-sidebar-w: 280px;
  --kt-doc-sidebar-w-wide: 300px;
  --kt-doc-content-max: 860px;
  --kt-doc-sim-w: 415px;
  --kt-doc-sim-shell-w: 395px;
  --kt-doc-sim-shell-h: 832px;
  --kt-doc-sim-screen-w: 375px;
  --kt-doc-sim-screen-h: 812px;
  --kt-doc-sim-bezel: 10px;
  --kt-doc-sim-radius: 48px;
  --kt-doc-sim-screen-radius: 38px;
  --kt-doc-sim-statusbar-h: 44px;
  --kt-doc-sim-home-h: 34px;
  --kt-doc-radius: 8px;
  --kt-doc-radius-lg: 12px;
  --kt-doc-font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", "Helvetica Neue", Arial, sans-serif;
  --kt-doc-font-mono: "JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  --kt-doc-z-topbar: 100;
  --kt-doc-z-sidebar: 90;
  --kt-doc-z-sim: 80;
  --kt-doc-z-modal: 1000;
}
```

文件/组件接口：
- `theme/index.ts` / `config.ts`：顶栏右侧控件（GitHub、暗黑、版本号、语言切换）、`themeConfig.logo` 用 `/logo/logo-mark.svg`（28px）、favicon/head 带 `/kite-ui/` 基路径；`locales` 中英 nav/sidebar/outline/footer 文案；版本号读 `packages/components/package.json`。
- `KtDemo.vue`：按 §7 改造（去掉内嵌 375×480 预览框；头部加「手机预览」「新窗口打开」；未发布隐藏新窗口；代码折叠；`block` 上报给模拟器）。
- 新增 `PhoneSimulator.vue`（壳 + 状态栏 + iframe + 降级占位）与窄屏弹层/底部抽屉；共享 `simulator` 状态（route、block、theme、locale、published、open）。
- `custom.css`：§1.2 映射、§2.2 排版、§4–§9 样式；删除不存在的 `--kt-color-primary`；暗色用 `--kt-*` 而非写死 `#0f6fd1`。
- logo 资源：`packages/docs/public/logo/`（见 `docs/design/logo/README.md` §4）；根目录现有 `logo.svg`/`logo.png`/`favicon.*`/`apple-touch-icon.png` 保持兼容。

---

## 12. 验收清单（我按此逐页复核）

**桌面 1440 / 1280、平板 1024、移动 390；亮/暗；中文/英文**
- [ ] 顶栏：logo 28px + 标题 + 副标题 + GitHub + 暗黑 + 版本号 + 语言切换；无搜索框；暗黑切换持久化并同步模拟器。
- [ ] 侧栏：指南 11 + 组件总览 + 6 分组 21 组件条目 + 组合式 API；当前页主色浅底 + 3px 左条；英文条目省略不溢出。
- [ ] 组件页：H1/介绍/标签/状态条/引入/代码演示/API 5 表/样式变量/五端兼容/差异/FAQ；表格窄屏横向滚动不挤压；说明列全译文；锚点中英一致。
- [ ] Demo 卡片：白卡 1px 边框圆角 8；标题 14/500 次级色、说明 12 三级色；宽屏无内嵌 iframe；未发布无空白框、无内部构建指令、无 404 新窗口链接。
- [ ] 手机模拟器（≥1440）：375×812 屏幕 + 395×832 壳 + 状态栏/灵动岛/Home 条；sticky top 76；语言/主题同步；加载/失败占位；点击 demo 切换 block。
- [ ] <1440：页头「手机预览」入口 + 弹层/底部抽屉，缩放不裁切、无横向滚动，遮罩/Esc 可关。
- [ ] 首页：intro 卡 + 介绍 + 特性 + 快速开始 + 维护状态 + 链接；hero 不拆词、无 markdown 残留；`uni-app X` 等不可拆。
- [ ] 设计资源页：三套 logo 展示 + 下载 + 文件清单；Empty 插画；色板/字号/圆角/间距；组件规范入口；无外链。
- [ ] 英文站与中文站 1:1；站点 UI 全英文；`<html lang>` 正确；切换保页；无大段中文残留/占位。
- [ ] 全站仅用 `--kt-*` token；暗色对比度达标、无纯黑大块占位；390 无横向溢出；`pnpm docs:build` 通过；死链 0。
