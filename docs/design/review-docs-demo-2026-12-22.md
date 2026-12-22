# Kite UI 文档站与组件 Demo 设计验收意见（对照 Vant 4 标准）

日期：2026-12-22 · 评审：UI交互设计师 · 对象：main @ d7365ce（文档站 https://pangxieju.com/kite-ui/ 实拍 + packages/docs、packages/demo 源码）
结论：**未达到 Vant 4 设计效果与标准**。文档站是默认 VitePress 主题 + 大量过期占位内容；Demo 缺少 Vant demo 的卡片式 demo block 与页头，主题切换在子页断链。下列按优先级整改，交给高级开发执行（组件功能逻辑不改，仅文档与 demo 表现层）。

## P0 — 内容错误 / 明显不达标的，先修

### 文档站过期内容（用户一眼可见的错误）
1. `packages/docs/index.md`：状态段写「阶段 A 6 个已实现、阶段 B/C 共 14 个组件仍在规划中」→ 与事实不符，改为「首期 20 个组件代码已全部实现并通过静态检查，五端真机验收进行中；统一口径：代码已实现，待真机验收 / 文档核实 · 真机待测」。同文件 features details 里的反引号（`（\`kt-*\` 前缀）`）在首页卡片按原文显示，去掉 markdown 语法。
2. `packages/docs/components/index.md`：阶段 B/C 全部「规划中」→「代码已实现，待真机验收（文档核实 · 真机待测）」；NavBar 标签 `<kt-nav-bar>` → `<kt-navbar>`；删除「组件页会在交付时补充…」的占位说明（改为当前状态 + issue #15 说明）。
3. `packages/docs/components/basic.md` / `display.md` / `navigation.md`：所有「规划中」→ 已实现待验收；去掉「验收后将补充独立文档页」占位话术；`navigation.md` 描述纠错：Tabs 不能写「支持滑动切换」→「等宽标签、静态指示条、懒加载（首期无 swipeable/无横向滚动）」；Tabbar 不能写「支持路由模式」→「v-model 受控、fixed 与 placeholder 默认 true，无 route 模式」；NavBar 标签统一 `<kt-navbar>`；Empty 去掉「当前占位」。
4. `packages/docs/faq.md` 第 29 行：Empty 插画「当前为占位待替换」→ 已交付正式默认插画（120×120、light/dark，`static/empty/`，提交 e234b1e / 接入 01ef8d0）。
5. `packages/docs/changelog.md`：0.1.0 条目「阶段 B/C 14 个组件规划中」→ 按 20 组件已实现状态改写（阶段名可保留作历史，但状态必须准确）。
6. `packages/docs/guide/getting-started.md` 第 3 行「目前 P0 基座与阶段 A 6 个组件…」与 `guide/i18n.md` 第 42 行「仅覆盖阶段 A 组件」→ 按现状更新（20 组件已实现；i18n 按实际 locale keys 覆盖如实写）。
7. 全站核对口径：状态唯一来源 `packages/components/COMPATIBILITY.md`；不得再出现「规划中」「只完成静态检查」「尚未真机验证」这类与当前状态矛盾的句子（真机未验收仍写「待真机验收」）。

### 文档站品牌样式 bug
8. `packages/docs/.vitepress/theme/custom.css` 引用不存在的 `--kt-color-primary` → 应为 `var(--kt-primary-color, #1989fa)`；`--vp-c-brand-3` 写死 `#0f6fd1` 且不随暗色适配 → 用 `var(--kt-primary-color-active)` 或亮暗分别给值；补 `--vp-c-brand-soft`（主色浅底，亮 `--kt-primary-color-light` / 暗 `#16273b`）。

### Demo 全局主题断链
9. `pages/index` 的 Theme / Locale 切换只作用于首页；其余 14 页全部写死 `<kt-config-provider theme="auto">`，进子页后主题、语言丢失，暗色无法在页面内演示验证。整改：新增模块级 reactive `demo-settings`（theme: `auto|light|dark`、locale），所有页面统一绑定 `:theme` / `:locale`；并在每个页面页头提供同一套切换控件（或统一 demo 顶部栏）。

### Demo 视觉不达 Vant demo 标准
10. `.demo-block` 目前无白底卡片、无圆角、无内边距，标题 16/600 深色直接压在 `--kt-background-2` 灰底上；且 15 个页面各自复制约 40–60 行相同样式。整改（对齐 Vant 4 demo block）：
    - 页面底 `--kt-background-2`；每个 demo 块 = 白底卡片（`--kt-background`）、圆角 `--kt-radius-lg`(8)、内边距 16、块间距 12；
    - 块标题 14px、字重 500、颜色 `--kt-text-color-2`（次级），标题与内容间距 8；必要时补一行说明 12px `--kt-text-color-3`；
    - 抽出共享样式到 `App.uvue` 全局或公共组件 `components/demo-block`，15 页删除重复的 `.demo-page/.demo-block/.demo-block-title/.demo-row/.demo-item/.demo-note` 定义（只保留页面特有样式）。
11. 每个 demo 子页缺页头：Vant 组件页顶部有组件名 + 一句话描述 + 标签；当前子页只有系统导航栏标题，进页即 demo 块。每页加页头：组件名 20/600（`--kt-text-color`）、一句话描述 14（`--kt-text-color-2`）、状态标签（`代码已实现，待真机验收`）。
12. 兼容性说明块不统一、且是开发笔记：当前每页底部一段灰字长段落（含「分割线用独立 view 实现」「overflow: hidden」「padding-top: 100%」等实现细节）。改为结构化「五端兼容性」块：五端（Android / iOS / HarmonyOS next / Web/H5 / 微信小程序）× 状态（待真机验收 / 有差异），实现细节移至文档站组件页；文案统一「代码已实现，待真机验收」。

## P1 — 对齐 Vant 4 信息架构与覆盖度

### 文档站
13. 侧栏「组件」目前只有 6 个分类页，没有 20 个组件独立页面与条目；Vant 文档按分组逐组件列出。与 issue #15 合并推进：每组件一页 `/components/<name>`（Button、Cell、Icon、Popup、Toast、Dialog、Row/Col、Space、Text、Divider、Tag、Badge、Image、Empty、Grid、Collapse、Sticky、NavBar、Tabs、Tabbar），侧栏逐组件列出；每页模板：多端演示（截图/占位）+ 代码示例（含亮/暗）+ Props / Events / Slots / 方法 / CSS 变量表 + 五端兼容性表 + 「与 Vant 4 的 API 差异」链接（README 条目号，不复制细节）。
14. 首页 hero 断词：「面向 uni-app X 的移动 / 端 UI 组件库」在 1440 宽被拆行；缩短 hero.text（如「uni-app X 移动端组件库」）或调整字号/宽度；tagline 精简为一行节奏（对齐 Vant 首页）。
15. 组件总览/分类页表格列宽挤压（「基础组\n件」竖排换行）、状态列很宽；分类页改为卡片网格（组件名 + 标签名 + 状态标签），总览表收紧状态列为短标签。
16. 启用本地搜索（VitePress `themeConfig.search` 的 local provider）；英文站仅 2 页，补齐英文导航/语言切换口径或标注 zh-CN only。

### Demo 首页与覆盖度
17. `pages/index` 按「Components / 阶段 A / 阶段 B / 阶段 C」分组，暴露内部交付阶段；改为用户心智分组：基础组件 / 反馈组件 / 展示组件 / 导航组件（与文档站一致），按 20 个组件列出（子组件并入父组件行，对应现有 15 个页面）；页头 Theme/Locale 文案改清楚（主题：Auto/Light/Dark，语言：中文/English）。
18. 合并页缺组件级标题：`display`（Text/Divider/Tag/Badge）、`media`（Image/Empty）、`layout`（Row/Col/Space）、`nav`（NavBar/Sticky）现在同级 `demo-block-title` 混排多组件；至少加组件级大标题分隔（如「Image 图片」「Empty 空状态」），中期拆为 20 个组件页。
19. 变体覆盖补齐（对照 Vant demo）：
    - Grid：缺 `square` 方形宫格 demo（兼容说明提到了但页面没有）；
    - Tabs：缺 `disabled` 标签、`dot`、`border=false`、切换事件反馈；
    - Tabbar：缺 `dot` 与 `badge` 角标示例；
    - Collapse：缺默认展开（v-model 初值）、`disabled` 项；
    - Popup：只有弹出位置，缺圆角、点遮罩关闭、关闭事件/时长演示；
    - Dialog：缺确认框（`showConfirmDialog`，取消+确认按钮）与 `beforeClose` 异步 loading 演示；
    - Badge：缺独立展示、`max` 99+、`dot`、自定义色；
    - Tag：缺 `size="large"`、`round`、`closeable`、plain 组合；
    - Image：缺 `round`/`radius`、加载中占位、`#loading`/`#error` 插槽、`lazy-load`；
    - Empty：缺 `image` 属性替换、自定义 `description`（现有示例保留）；
    - Icon：缺 `src` 图片回退示例；
    - Text：缺字号档位、`disabled`、`line-clamp` 单行省略示例；
    - Divider：缺 `vertical`、`dashed`、内容位置 left/center/right；
    - Space：缺 `size` 三档与 `wrap`/`align` 演示；
    - NavBar：缺 `left-text`、`right-text`、`border=false`；
    - Toast：缺 `forbidClick` / `duration` / 手动关闭演示；
    - Cell：基本齐全，可补 `#value` 插槽；
    - Button：基本齐全，可补自定义颜色（`color`）。
20. 文案规范：统一「uni-app X」（当前有 "uni-app x UI kit" 小写）；页头副标题中英混排按 Vant 习惯精简。

## P2 — 体验完善
21. Demo 提供可用 H5 预览（本地 dev server 地址或构建产物），以便逐页截图验收（含暗色）；当前 `unpackage` 只有 mp-weixin，Web/H5 无法自动验收（供参考：ego 浏览器只能测 H5）。
22. 文档站首页 feature 图标/视觉节奏可后续再向 Vant 首页靠近（先修内容与结构）。

## 修完后复核口径（UI 设计侧）
- 文档站：全站无过期状态文案；custom.css 使用正确 `--kt-*` token；首页 hero 不拆词；总览不挤压换行；分类页/组件页状态统一「代码已实现，待真机验收（文档核实 · 真机待测）」。
- Demo（H5 或任一可用端截图）：每页具备组件页头 + 白卡片 demo 块 + 14px 次级标题；15 页主题/语言切换跨页保持；暗色下卡片为 `--kt-background`(#1c1c1e)、边框/分割线/文字用暗色 token；无页面内重复 demo 样式；首页按 4 类列出 20 组件；兼容性为结构化五端块，不再出现开发笔记。
- 建议顺序：P0（1–12）→ P1 文档 13–16 → P1 demo 17–20 → P2 21。
