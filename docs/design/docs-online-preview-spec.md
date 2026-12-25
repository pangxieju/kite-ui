# Kite UI 文档站：Vant 式组件页 + 在线预览（手机模拟器）设计规范 v2

版本：v2（2026-12-22）· 设计：UI交互设计师 · 实施：高级开发（构建/部署由架构师确认）
状态：**取代 v1（内嵌 375×480/420 预览框）**。视觉细节以 `docs/design/docs-site-visual-spec-v2.md` 为准，URL/路由/产物链路以 `docs/architecture`（架构师 `kite-ui-docs-vant-parity-architecture.md` §2）为准；本文把两者在「组件页 + 在线预览」上合并成一份可执行规范。

## 0. v1 → v2 变更摘要

| 项 | v1（已废弃） | v2（本版） |
| --- | --- | --- |
| 预览形态 | 每个 demo 卡片内嵌 375 宽、桌面 480 / 移动 420 预览框 | **≥1440：右侧常驻 375×812 手机壳模拟器（sticky）**；<1440（含 1280–1439）：页头「手机预览」按钮 → 弹层/底部抽屉 |
| Demo 卡片 | 头部 + 内嵌 iframe + 代码 | 头部（标题/说明 +「手机预览」「新窗口打开」）+ 代码（可折叠）；**宽屏不内嵌 iframe**，避免同页多 iframe |
| 手机壳 | 无 | 屏幕 375×812 + 10px 机身（外框 395×832，外圆角 48 / 屏圆角 38）+ 模拟状态栏 44px（时间 9:41 + 灵动岛 120×28）+ Home 条 34px；iframe 视口 375×734 |
| 定位 | `block` | URL 增加 `group=<componentId>`（合并 demo 页按组件分组）；`block` 稳定 id；点击 demo 卡片切换模拟器 block |
| 占位降级 | 大占位块（140–180px）+ 新窗口链接 | 仅模拟器/弹层内一张 280 宽紧凑占位卡；**不出现内部构建指令**；产物未发布隐藏所有「新窗口打开」；卡片本身不显示空白框 |
| 右侧目录 | 保留 VPDocAside | ≥1440 组件页隐藏 VPDocAside，右侧列让给模拟器（415px）；<1440 保留本页目录 |
| 状态口径 | — | 五端状态唯一来源 `packages/components/COMPATIBILITY.md`；未发布不暴露 HBuilderX/pnpm 指令（只留 `docs/architecture/h5-playground.md` 与 demo README） |

## 1. 目标

- 文档站组件页按 Vant 4 文档结构：页头 + 介绍 + 引入 + 代码演示（demo 卡片）+ API 表 + 样式变量 + 五端兼容性 + API 差异 + FAQ。
- 在线预览 = 真实运行 Kite UI 组件的 H5 demo（`packages/demo` 的 H5 构建，部署在 `/kite-ui/playground/`），可交互；预览为 H5 端演示，App / iOS / HarmonyOS / 微信小程序以真机验收为准，页面如实标注。
- 覆盖全部 **21 页**（20 组件 + ConfigProvider）。

## 2. 运行时与部署（不变，前置）

- 在线预览运行时 = `packages/demo` 的 H5 构建产物，部署到同域子路径 `https://pangxieju.com/kite-ui/playground/`（`docs-preview` orphan 分支 → Docs job 合入 `dist/playground` → 同一 Pages artifact；不进 main）。
- H5 只能由本机 HBuilderX ≥ 5.33 构建（CI 无头不可行）：owner 打开 `packages/demo` → 发行 → 网站-H5 → 仓库根 `pnpm playground:publish`；步骤见 `docs/architecture/h5-playground.md`。
- 探测与降级：挂载时 `HEAD {base}playground/index.html`（沿用现有探测）；失败/8s 超时 → 占位（§3.6），不阻塞文档上线、不报 404。
- demo 的 `embed=1` 等参数只影响 H5 表现（`#ifdef H5` 包住），不改变其他端逻辑。

## 3. 预览组件设计

### 3.1 KtDemo 卡片（代码演示块）

按 `docs-site-visual-spec-v2.md` §7：

- 卡片：背景 `--kt-background`，1px `--kt-border-color`，圆角 8，块间距 16。
- 头部：padding 12 16，min-height 44，左标题 14/500/`--kt-text-color-2` + 说明（可选）12/1.5/`--kt-text-color-3`；右操作：
  - 「手机预览」（图标 16 + 文本 12；高 28，padding 0 8，圆角 4）：宽屏（≥1440）把右侧模拟器切到本 demo 的 `block` 并高亮（当前展示中的卡片标题前 4px 主色圆点）；<1440 打开手机预览弹层并定位该 `block`。
  - 「新窗口打开」（图标 16，28×28，`target="_blank"`）：指向 playground 完整 demo 页（无 `embed`，带 `group/block/theme/locale`）；**`ready === false` 时隐藏**（含降级块，不允许 404 链接）。
- 代码区：紧接头部，1px 顶部分隔线，底 `--kt-background-2`，padding 16，13/1.6 等宽，横向滚动；默认展开；>20 行或 <768 默认折叠为 3 行 +「展开代码 / 收起代码」整宽按钮（高 32，12/`--kt-text-color-3`）；复制按钮 28×28 保留。
- **宽屏不内嵌 iframe**（v1 预览框移除）；<1440 也不在每卡片内嵌，统一走弹层（同页最多 1 个 iframe）。
- 降级：未发布时卡片只显示头部（无新窗口）+ 代码，不渲染占位框；占位只出现在模拟器/弹层内（§3.6）。

### 3.2 宽屏右侧手机模拟器（≥1440）

- 形态：`KtPreviewDock.vue`（右侧列，宽 **415px**）+ `KtPhoneFrame.vue`（手机壳）。
- 布局关系：
  - ≥1440 组件页三栏：侧栏 280/300 + 正文（max 860，左右 32）+ 模拟器 415；**该页隐藏 VPDocAside 本页目录**（右侧列让给模拟器，避免遮挡正文/目录重叠）；指南页不显示模拟器，保留 VPDocAside。1280–1439 三栏放不下（280+860+415>1280），不得用 fixed 覆盖正文，改用 §3.3 入口弹层。
  - `position: sticky; top: 76px`（顶栏 56 + 20；架构文档 §2.1 的 84px 以视觉规范 v2 的 76px 为准）；高度 `calc(100vh - 96px)`，内容超出不滚动正文、不产生页面横向滚动条。
  - 仅在有 demo 映射的组件页出现；指南/总览/FAQ 页不显示。
- 头部（壳上方，宽 395，高 32，下间距 12）：左「手机预览」14/600/`--kt-text-color` + 组件名 12/`--kt-text-color-3`；右：刷新 28×28、新窗口打开 28×28（图标 16；`ready === false` 隐藏新窗口）。
- 手机壳（`KtPhoneFrame`）：
  - 屏幕 **375×812**（`--kt-phone-w: 375px; --kt-phone-h: 812px`，逻辑尺寸不变，视口不足时整体等比缩放）；机身 10px 边框 → 外框 **395×832**；外圆角 48，屏圆角 38；机身色 `#1c1c1e`（亮/暗一致），外圈 1px `#38383a`；亮色阴影 `0 12px 32px rgba(0,0,0,.16)`，暗色不加阴影仅 1px 边框。
  - 屏幕内 flex 列：模拟状态栏 44px（时间 9:41 13/600 `--kt-text-color` 左 28；右信号/Wi-Fi/电池 14px 右 28；中央灵动岛 120×28 圆角 14 底 `#000` 顶 10）→ iframe 375×734（flex:1，`border:0`，`title="<组件名> 手机预览"`）→ Home 指示条区 34px（居中 134×5 圆角 3，`--kt-text-color` 20%/30% 透明）。
  - 背景/文字全部走 `--kt-*`，状态栏与 Home 条随亮暗主题切换。
- 状态：
  - 加载中：屏幕内居中 12/`--kt-text-color-3`「预览加载中…」+ 顶部 2px 不确定进度条（`--kt-primary-color`，1.2s 循环）。
  - 就绪：iframe 加载 playground（URL 见 §3.4）。
  - 未发布/失败/超时：§3.6 占位卡。
- 同步：语言（`zh-CN`/`en-US`）、亮暗（`light`/`dark`）、当前组件/block 由文档站状态生成 URL；变更时换 `key`/`src` 重载 iframe（P0 不做必需 postMessage；P2 可选无刷新同步）。
- 无障碍：壳内 iframe 带 `title`；刷新/新窗口按钮 `aria-label`；装饰性状态栏/灵动岛 `aria-hidden="true"`、`pointer-events: none`。

### 3.3 窄屏入口（<1440）

- 入口：组件页页头右侧「手机预览」按钮（高 32，padding 0 12，圆角 8，1px `--kt-border-color`，14/`--kt-text-color-2`，图标 16；<768 收为 36×36 图标按钮，`aria-label`「手机预览 / Mobile preview」）。
- 弹层（`KtPreviewDrawer.vue`）：
  - 768–1439：居中弹层 + 遮罩 `--kt-overlay-color`，内嵌同一个 `KtPhoneFrame`（`transform: scale(min(1, (vh-96)/832, (vw-64)/395))`，最大 1），右上关闭 36×36。
  - <768：底部抽屉，高 92vh，顶部圆角 16，拖拽条 36×4 `--kt-border-color`，手机壳等比缩放（宽 ≤ 100vw-32），遮罩点击关闭、`Esc` 关闭、锁定 body 滚动。
- 与宽屏共享 `usePreviewState()`（`{ componentId, route, group, activeBlock, theme, locale, ready }`）；打开时定位当前 `activeBlock`；关闭后保留 block；弹层内也可「新窗口打开」（仅 `ready` 时显示）。

### 3.4 URL 契约与同步（与架构文档 §2.2 一致）

- 嵌入地址：
  `{base}playground/#/pages/<route>/index?embed=1&group=<componentId>&theme=<light|dark>&locale=<zh-CN|en-US>[&block=<blockId>]`
  （`{base}` = `/kite-ui/`；`index.html#/...` 等价写法可保留）。
- `embed=1`：隐藏 demo 页头/导航栏/页脚（`#ifdef H5`）；`group`：只显示该组件组（合并页 layout/display/media/nav 必填，单组件页可省略）；`block`：embed 模式只显示该 demo 块，未知 block 回退到 group 全部（或整页），不空白；非 embed 下作为定位/高亮参数不隐藏其它块。
- `theme=light|dark`、`locale=<lang>`：初始化 demo 全局 `demo-settings`（ConfigProvider theme/locale + `Locale.use`）；embed 下优先级高于本地存储。
- 新窗口打开（无 `embed`）：`{base}playground/#/pages/<route>/index?group=<componentId>&block=<blockId>&theme=<light|dark>&locale=<zh-CN|en-US>`（打开完整 demo 页并定位；`ready === false` 时隐藏入口）。
- 文档站切暗黑/语言/路由：`useData()` 的 `isDark`/`lang`/页面变化 → 重新生成 URL 并重载 iframe；刷新/分享链接天然保持。

### 3.5 demo 端配合（仅 H5，`#ifdef H5`）

1. `embed=1`：隐藏 demo 页头、系统/uni 导航栏标题、底部兼容性说明块；不出现与文档页重复的标题。
2. `group=<componentId>`：只显示对应组件组（合并页的块容器标 `data-group`/`group` 属性；未知 group → 显示整页）。
3. `block=<blockId>`：只显示对应 demo 块；去掉多余上下留白（`padding-top: 0`、页头 margin 归零）；未知 block 回退。
4. `theme=` / `locale=`：写入全局 `demo-settings` store，跨 demo 页/刷新保持；`ConfigProvider` 绑定；`locale` 需先 `Locale.use` 注册对应语言包（至少 zh-CN / en-US）。
5. 预览态页面根 `flex:1`，高度随 iframe，不写死；内容超出 iframe 内自然滚动，无外层横向滚动条。
6. 稳定 id：每个 demo 块有 kebab-case `block` id（如 `types`、`plain`、`sizes`）；每个组件组有 `group` id（= 文档页 id，见 §5）；与 `component-data.mjs` / `demo-data.mjs` 单一真源一致。
7. 缺失补齐：`config-provider` demo 页新建（theme/locale/theme-vars）；合并页 layout/display/media/nav 补 `group` 与块级标题/锚点；demo 变体覆盖按 `kite-ui-vant-demo-coverage.md`。

### 3.6 降级占位（未发布 / 加载失败 / 8s 超时）

- 只出现在模拟器屏幕内（窄屏为弹层内），组件页每页最多一处；卡片内不重复占位。
- 样式：屏幕内居中一张 280 宽卡片：背景 `--kt-background-2`，1px `--kt-border-color`，圆角 8，padding 20；图标 32 `--kt-text-color-4`（image 图标）；标题 14/500/`--kt-text-color`；说明 12/1.6/`--kt-text-color-3`，最多 2 行。
- 文案（用户向，**不出现 HBuilderX / pnpm / 仓库路径等内部指令**）：
  - 标题：「在线预览即将开放」/「Preview coming soon」
  - 说明：「在线预览为 H5 端演示，App / iOS / HarmonyOS / 微信小程序以真机验收为准」/「Live preview is H5-only; App / iOS / HarmonyOS / WeChat Mini Program are verified on real devices」
- 交互：不显示「新窗口打开」；刷新按钮可保留（重试 HEAD/加载）。亮/暗都成立（用 `--kt-background-2`/`--kt-border-color`/`--kt-text-color-3`，不出现纯黑大块 + 居中灰字）。
- 开发/构建步骤只留在 `docs/architecture/h5-playground.md` 与 `packages/demo` README。

### 3.7 非 H5 端

- 不提供实时预览；不在组件页放空白截图框。五端状态由页头状态条 + 五端兼容性表表达；真机截图待验收 #7/#9 回填后由产品/测试统一提供。

## 4. 组件页模板（30 页统一）

> 版式以 `packages/docs/.vitepress/theme/pixel-v3.css` 与 `docs/design/vant-pixel-parity-spec.md` 为准（本节已按实现更新）：H1 34/51/400，H2 26/39/400，H3 20/32/600，正文 15/26。

```
# <组件名> <中文名>              ← H1 34/51/400；英文页 <Name>
<一句话介绍>                     ← 15/26 次级色，max 680
<标签行>                         ← <kt-xxx> / 分组 / 状态；右侧「手机预览」按钮（<1440 入口）
<状态提示条>                     ← 五端：代码已实现，待真机验收（文档核实 · 真机待测）+「查看验收口径」链接；不出现长路径

## 引入 {#import}
## 代码演示 {#demos}              ← 每个 demo：H3 标题（20/32/600，显式稳定 id）+ 说明段 15/26 + KtDemo 卡片
## API {#api}
### Props {#props}                ← 参数｜说明｜类型｜默认值
### Events {#events}              ← 事件名｜回调参数｜说明
### Slots {#slots}                ← 名称｜作用域参数｜说明（作用域参数未提供时显示 `-`）
### 方法 {#methods}               ← 方法名｜类型｜说明（签名已含参数/返回类型，类型列显示 `-`）
### 类型定义 {#types}
## 主题定制 {#theming}            ← CSS 变量表：名称｜默认值｜说明（仅本组件可覆盖 --kt-*，链接完整 token 表）
## 五端兼容性 {#compatibility}     ← 端｜状态｜说明；Android / iOS / HarmonyOS next / Web(H5) / 微信小程序
## 与 Vant 4 的 API 差异 {#vant-diff} ← 条目号 + 一句话 + 链接 packages/components/README.md
## 常见问题 {#faq}                ← 可选
```

- 锚点中英完全一致（`import/demos/api/props/events/slots/methods/types/theming/compatibility/vant-diff/faq`），每 demo 标题显式 id。
- 表格（`pixel-v3.css`）：无外框、圆角 0，14/21；表头 14/600 底边 1px `--kt-active-color`；单元 padding 8 8 8 0、底边 1px `--kt-active-color`；**表格内 `code` 设 `white-space: nowrap`**（不拆 `KtButtonType`、`'default'`、`icon-only`）；窄屏横向滚动不挤压；Events/Slots/CSS 变量表同规则。
- 说明列全部译文（中文页中文、英文页英文），不出现英文 JSDoc 原文；标识符/类型/默认值保持等宽代码格式。
- 状态提示条：精简为「五端：代码已实现，待真机验收（文档核实 · 真机待测）」+ 链接；长 token 用 `overflow-wrap: anywhere`，移动端不拆成 `COMPATIBILITY.m / d`。
- 代码演示覆盖：Vant 4 对应组件页的全部 demo 小节都有对应或「首期不支持 / 差异」标注 + 链接 API 差异表与 issue 号，不静默省略；变体清单见 `kite-ui-vant-demo-coverage.md`；Tabs 不写「滑动切换」、Tabbar 不写「路由模式」。
- 30 页 = 30 个组件页（含 ConfigProvider 独立页，演示 theme / locale / theme-vars）。

## 5. 文档页 ↔ demo 路由 / group 映射（21 页）

与架构文档 §2.3 一致（单一真源 `component-data.mjs`；`group` 默认同 `id`，合并页必填）：

| 分组 | 文档页 id | demo route | group |
| --- | --- | --- | --- |
| 基础 | button | button | button |
| 基础 | cell | cell | cell |
| 基础 | config-provider | config-provider | config-provider |
| 基础 | icon | icon | icon |
| 基础 | image | media | image |
| 基础 | row-col（Layout） | layout | row-col |
| 基础 | popup | popup | popup |
| 基础 | space | layout | space |
| 基础 | toast | toast | toast |
| 反馈 | dialog | dialog | dialog |
| 展示 | badge | display | badge |
| 展示 | collapse | collapse | collapse |
| 展示 | divider | display | divider |
| 展示 | empty | media | empty |
| 展示 | sticky | nav | sticky |
| 展示 | tag | display | tag |
| 展示 | text（Typography） | display | text |
| 导航 | grid | grid | grid |
| 导航 | navbar | nav | navbar |
| 导航 | tabs | tabs | tabs |
| 导航 | tabbar | tabbar | tabbar |

- 表单 / 业务分组首期空：侧栏列「二期规划，见 issues」，不生成空组件页。
- 合并页（layout / display / media / nav）每个组件组在 demo 页有 `group` 标注与组件级标题；块级 `block` id 稳定（与文档 demo 标题 id 一致）。
- 缺口：`config-provider` demo 页新建；Typography 在页内注明无 Vant 对应组件；各组件 Vant demo 变体补齐按 `kite-ui-vant-demo-coverage.md`。

## 6. 分阶段实施与验收

**Phase 1（解除阻塞）**
1. 架构师/高级开发确定并跑通 `packages/demo` H5 构建与 `/kite-ui/playground/` 部署（owner HBuilderX 本地构建 → `pnpm playground:publish`；docs.yml 合并 `docs-preview:playground/`）。
2. demo 支持 `embed=1`、`group`、`block`、`theme`、`locale`；全局 `demo-settings` 跨页/刷新保持。
3. 按 §5 补 `config-provider` 页、合并页 `group` 标注、稳定 block id 与 Vant 变体覆盖。

**Phase 2（组件页 + 模拟器）**
4. 实现 `KtPhoneFrame`、`KtPreviewDock`、`KtPreviewDrawer`、`usePreviewState()`；改造 `KtDemo`（§3.1）。
5. 21 页按 §4 模板 + 中英双语生成；侧栏 6 分组 21 条目 + 指南 11 页；首页 Vant 式；设计资源页（内容见 `docs/design/design-resources-page-content.md`，logo 资源见 `packages/docs/public/logo/`）。

**Phase 3（完善）**
6. playground 产物发布后验证真实 iframe；真机截图/五端结论按验收回填；P2 无刷新 postMessage 同步、可选 llms.txt。

**设计复核口径（我按此验收）**
- 线上 https://pangxieju.com/kite-ui/ 组件页（1440 / 1280 / 1024 / 390；亮/暗；中/英）：
  - ≥1440：右侧常驻手机壳 375×812（壳 395×832、状态栏/灵动岛/Home 条齐全），sticky 不随正文滚走，VPDocAside 已隐藏，正文无遮挡、无横向滚动条；切暗黑/语言后 iframe 重载并同步；点不同 demo 卡片「手机预览」切到对应 block；未发布时屏幕内显示 §3.6 紧凑占位（文案无内部构建指令、无新窗口链接、暗色成立）。
  - <1440：页头/悬浮「手机预览」按钮打开弹层/底部抽屉，手机壳等比缩放不裁切、无横向滚动，遮罩/Esc 可关；卡片头部无「新窗口打开」（未发布）。
  - 卡片：无内嵌 iframe；代码折叠/复制正常；标题 14/500 次级色、说明 12 三级色；表格 token 不拆行、窄屏横向滚动。
- 20+1 组件页均具备 §4 全部区块；中英锚点一致、页面 1:1；`pnpm docs:build`、`pnpm lint` 通过。
- 既有 9c19eb1 复核 3 项 P0（降级文案替换、降级块隐藏新窗口、API 表不拆词）并入本口径验收。
