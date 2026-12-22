# Kite UI 文档站：Vant 式组件页 + 组件在线预览 设计规范

版本：v1（2026-12-22）· 设计：UI交互设计师 · 实施：高级开发（构建/部署由架构师确认）

## 1. 目标

- 文档站**按 Vant 4 文档来**：左侧逐组件导航；每个组件页 = 页头 + 示例卡片（可运行预览 + 代码） + API 表（Props / Events / Slots / 方法 / CSS 变量） + 五端兼容性表 + 「与 Vant 4 的 API 差异」链接。
- 组件页每个示例带**在线预览**：真实运行 Kite UI 组件的 H5 demo（`packages/demo` 的 H5 构建），不是静态截图或伪造 mock。预览为 H5 端，App / iOS / 鸿蒙 / 微信小程序以真机验收为准，页面上如实标注。

## 2. 运行时与部署（前置，需架构师确认方案）

- 在线预览运行时 = `packages/demo` 的 **H5 构建产物**，部署到 GitHub Pages 同域子路径：`https://pangxieju.com/kite-ui/playground/`（与文档站同一个 Pages；架构师定稿：不另做 workflow，Docs job 里「VitePress 构建 → 合入 `docs-preview` orphan 分支的 `playground/` 到 `dist/playground` → 同一 Pages artifact 部署」；H5 产物放 `docs-preview` 分支，不进 main）。
- H5 只能由本机 HBuilderX ≥ 5.33 构建（uni-app x 编译器未发 npm、无 headless，CI 无头不可行）。流程：owner 用 HBuilderX 打开 `packages/demo` → 发行 → 网站-H5 → 仓库根执行 `pnpm playground:publish` 发布到 `docs-preview` 分支；详见 `docs/architecture/h5-playground.md`。该步骤是 owner 侧人工节点，未发布前组件页不阻塞（用降级占位）。
- 降级与探测：`KtDemo` 先 `HEAD` 探测 `playground/index.html` 是否存在，不存在则显示占位卡片（按 3.2 降级块），不得留空白；产物发布后同一位置自动切换为 iframe。
- demo 里的 `embed=1` 只影响 H5 表现，不改变其他端逻辑（用 `#ifdef H5` 包住）。

## 3. 预览组件设计（Vant 式示例卡片）

### 3.1 组件形态

在文档站主题里新增全局组件 `KtDemo`（`packages/docs/.vitepress/theme/components/KtDemo.vue`，在 `theme/index.ts` 注册），Markdown 中用法：

```md
<KtDemo title="基础用法" route="button" block="types">
```vue
<kt-button type="primary">Primary</kt-button>
```
</KtDemo>
```

props：`title`（必填，示例标题，如「基础用法」）、`route`（demo 页面路由名，如 `button`、`cell`）、`block`（demo 块 id，见第 6 节）、`height`（可选，预览区高度，默认桌面 480 / 移动 420）、`code` 布尔（默认展开代码）。

### 3.2 布局与视觉（对齐 Vant 4 文档示例卡片）

- 页面背景：亮 `#ffffff` / 暗 `#1c1c1e`（沿用文档站主题），卡片间距 16px。
- 示例卡片：`border: 1px solid var(--kt-border-color)`、圆角 8、`overflow: hidden`；卡片头部（标题行）内边距 12px 16px，标题 14px / 500 / `--kt-text-color-2`，右侧两个小操作：「新窗口打开」（↗ 图标链接，`target="_blank"`，`href` = 预览地址去掉 `embed` 参数）与可选「刷新」；头部底部 1px 分隔线（`--kt-border-color`）。
- 预览区：位于头部下方，居中展示一个 **375px 宽的移动预览框**（桌面 ≥ 1024px 时；≤ 1023px 时宽度 100%），高度取 `height`（默认 480/420），`border-radius: 8px`、1px `--kt-border-color`、白/暗底与文档站一致、内容超出在 iframe 内滚动；**iframe 外不得出现横向滚动条**。预览框上方或下方不出现重复的组件标题（由 demo 的 `embed=1` 隐藏其自带页头/导航栏）。
- 代码区：紧接预览区下方（同一卡片内），与预览区用 1px 分隔线隔开；用 VitePress 原生 fenced code 渲染（保留复制按钮），可折叠（`code` 默认展开于桌面、移动端默认折叠，点击「查看代码 / 收起代码」切换，按钮 12px `--kt-text-color-3`、右对齐）。
- 加载/失败态：iframe 加载中显示 12px 占位文字「预览加载中…」（`--kt-text-color-3`，居中）；`onerror` 或 8s 超时 → 显示降级块：静态截图（`packages/docs/public/previews/<route>-<block>.png`，真机验收后补；无截图时显示品牌占位）+ 一行说明「在线预览为 H5 端演示，App / iOS / HarmonyOS / 微信小程序以真机验收为准」+「新窗口打开在线预览」链接。**禁止出现空白框或控制台报错**。
- 无障碍：iframe 带 `title`（如「Button 基础用法在线预览」）。

### 3.3 iframe 地址与同步

- 地址（hash 路由，uni-app H5 默认）：
  `/kite-ui/playground/#/pages/<route>/index?embed=1&block=<block>&theme=<light|dark>&locale=<zh-CN|en-US>`
- `theme`：取文档站当前明暗（VitePress `useData().isDark`）；文档站切换外观时**重新设置 iframe key 或 src** 使 demo 以新主题重载（不要求 postMessage 复杂通信）；demo 端读 `theme` 初始化全局设置（见整改清单 #9 的全局 `demo-settings`），并在 ConfigProvider 上应用。
- `locale`：取文档站语言（中文 `zh-CN` / 英文 `en-US`）；demo 端读 `locale` 初始化。
- 外层「新窗口打开」地址去掉 `embed`、`block`（打开完整 demo 页）。
- 可选 P2：demo 通过 `postMessage({ type: 'kt-preview-height', height })` 报告内容高度，`KtDemo` 自适应高度；不做也不阻塞验收（固定高度 + iframe 内滚动即可）。

### 3.4 demo 端配合改动（仅 H5，`#ifdef H5`）

1. `embed=1`：隐藏 demo 页头（组件标题/描述/Theme 切换等）与 uni 默认导航栏标题（不能出现与文档页重复的标题栏；实现用 `uni.hideNavigationBar`/H5 DOM 隐藏均可，以页面不出现双导航为准）；隐藏页面底部「兼容性说明」块。
2. `block=<id>`：只显示对应的 demo block（用 `v-if` 或隐藏其他块），并去掉页面上下多余留白（`padding-top: 0`、页头 margin 归零）。
3. `theme=` / `locale=`：初始化全局 `demo-settings`（theme 支持 `light|dark|auto`；预览只传 `light|dark`）。
4. 页面/块 id 需与第 6 节清单一致；未知 block → 显示该组件页全部 demo（不要让 iframe 空白）。
5. 预览态下不写死高度：页面根 `flex:1`，让 iframe 高度决定；内容超过时 iframe 内自然滚动。

## 4. 组件文档页模板（20 页统一）

```
# <组件名> <中文名>        ← 例如「Button 按钮」，20/600
<一句话描述>                ← 14/`--kt-text-color-2`，与 demo 页头同文
<状态徽标行>                ← 「五端：代码已实现，待真机验收（文档核实 · 真机待测）」

## 代码演示
<KtDemo title="基础用法" route="button" block="types"> … </KtDemo>
<KtDemo title="..." ...> … </KtDemo>   ← 每页 3–8 个，顺序对齐 Vant（基础用法 → 类型/变体 → 尺寸 → 状态 → 组合/自定义）

## API
### Props
| 参数 | 说明 | 类型 | 默认值 |
### Events
| 事件名 | 说明 | 回调参数 |
### Slots
| 名称 | 说明 | 作用域参数 |
### 方法（仅 Toast / Dialog 等函数式）
| 方法名 | 说明 | 参数 | 返回值 |
### CSS 变量
| 变量名 | 默认值 | 说明 |   ← 只列组件级可覆盖的 --kt-*；链接到主题定制页的完整 token 表

## 五端兼容性
| 端 | 状态 | 说明 |
| Android / iOS / HarmonyOS next / Web(H5) / 微信小程序 |
状态用「待真机验收（文档核实）」；差异引用 README 差异表条目号与 COMPATIBILITY.md，不重复细节。

## 与 Vant 4 的 API 差异
仅列本组件相关的条目号 + 一句话现象 + 链接 packages/components/README.md 对应小节（不复制整表）。

## 常见问题（可选）
```

- 页头与示例标题、描述文案与 demo 页头（第 4 节页头规范）**保持同一套文案**，避免文档与 demo 说法不一。
- 侧栏：组件 → 基础组件（Button、Icon、Cell、Popup、Layout、Space）/ 反馈组件（Toast、Dialog）/ 展示组件（Text、Divider、Tag、Badge、Image、Empty、Collapse）/ 导航组件（Grid、Sticky、NavBar、Tabs、Tabbar），逐组件一条；分类总览页保留为概览卡片。
- 文档站视觉更贴近 Vant：启用本地搜索；首页 hero 一行不拆词；token 用 `kt-tokens.css` 而不是硬编码（详见整改清单 `docs/design/review-docs-demo-2026-12-22.md`）。

## 5. 20 个组件页的最低示例清单（也是 demo 端 `block` id 清单）

现有 demo 仅 15 个路由，组件页为 20 个（子组件并入父组件页）；`route` 对应 demo 页名，`block` 为需在 demo 页加上的稳定 id。**加粗**为当前 demo 缺失、需补的示例（同时属于整改清单 #19）。

| # | 组件页 | route | 必含示例（block id：标题） |
| --- | --- | --- | --- |
| 1 | Button 按钮 | button | types 按钮类型 / plain 朴素按钮 / sizes 按钮尺寸 / shape 形状与图标按钮 / icon-loading 图标与加载 / disabled-block 禁用与通栏 / **color 自定义颜色** |
| 2 | Cell 单元格 | cell | basic 基础用法 / clickable 可点击与箭头 / inset 分组与插槽 / disabled 禁用 / **value-slot 自定义右侧插槽**（已有可归入） |
| 3 | Icon 图标 | icon | basic 全部图标 / sizes 尺寸档位 / color-badge 着色与角标 / **src 图片回退** |
| 4 | Popup 弹出层 | popup | position 弹出位置 / **round 圆角** / **overlay 遮罩与关闭事件** |
| 5 | Toast 轻提示 | toast | basic 基础用法 / position 位置 / status 状态（加载/成功/失败） / **options 禁止点击与时长/手动关闭** |
| 6 | Dialog 弹出框 | dialog | functional 函数式（确认框 + 提示框） / component 组件式 v-model:show / **before-close 异步关闭 loading** |
| 7 | Layout 布局（Row/Col） | layout | basic 基础栅格 / gutter 列间距 / justify-offset 对齐与偏移 |
| 8 | Space 间距 | layout | sizes 尺寸档位 / direction 方向与对齐（column/large 已有） |
| 9 | Text 文本 | display | basic 类型与样式 / sizes 字号 / clamp 单行省略 / disabled 禁用 |
| 10 | Divider 分割线 | display | basic 基础用法 / content 内容位置 / **dashed 虚线** / **vertical 竖线** |
| 11 | Tag 标签 | display | types 类型与 plain / sizes 尺寸 / round 胶囊 / closeable 可关闭 |
| 12 | Badge 徽标 | display | basic 数字与上限 / dot 圆点 / standalone 独立展示 / color 颜色 / wrapper 包裹角标 |
| 13 | Image 图片 | media | basic 基础与 fit / round 圆角与圆形 / loading-error 加载与失败占位 / slots 自定义插槽 |
| 14 | Empty 空状态 | media | basic 默认插画 / custom-image 自定义图片 / action 底部操作 |
| 15 | Grid 宫格 | grid | basic 基础用法（4 列带边框） / clickable 可点击+角标 / column-num 3/5 列 / gutter 间距 / **square 方形宫格** |
| 16 | Collapse 折叠面板 | collapse | basic 基础用法 / accordion 手风琴 / disabled 禁用 / multi 多开+无边框+图标 / **default-open 默认展开** |
| 17 | Sticky 粘性布局 | nav | basic 吸顶 / **offset 顶部偏移** |
| 18 | NavBar 导航栏 | nav | basic 基础用法 / fixed 固定+占位+安全区 / slots 左右图标文案 / **border 无边框** |
| 19 | Tabs 标签页 | tabs | basic 基础用法 / disabled 禁用与 dot / border 无边框 / **custom 自定义主色与吸顶**（现有第二块可归入） |
| 20 | Tabbar 标签栏 | tabbar | basic 基础用法（fixed） / **badge 角标与红点** / non-fixed 非固定 |

> 说明：首期 Tabs 等宽均分、无横向滚动、静态指示条，示例标题不要写「滑动切换」；Tabbar 不写「路由模式」；差异统一在「与 Vant 4 的 API 差异」里引用条目号。

## 6. 分阶段实施与验收

**Phase 1（解除阻塞）**
1. 架构师/高级开发确定并跑通 `packages/demo` H5 构建，部署到 `/kite-ui/playground/`（docs-preview 分支 + Docs job 合并，owner HBuilderX 本地构建后 `pnpm playground:publish`）。
2. demo 支持 `embed=1`、`block`、`theme`、`locale`；建全局 `demo-settings`（同时解决整改清单 #9 主题断链）。
3. 按第 5 节补齐 demo 缺失示例与 block id，首页按「基础/反馈/展示/导航」重组（整改 #17–#19）。

**Phase 2（组件页 + 在线预览）**
4. 实现 `KtDemo` 并注册；先落 Button/Cell/Icon/Popup/Toast/Dialog 6 页，再补其余 14 页（每页按第 4 节模板 + 第 5 节示例 + API 表按组件源码校对）。
5. 侧栏改逐组件；总览/分类页改卡片网格；启用本地搜索；接入 logo（见 `docs/design/logo/README.md`）。

**Phase 3（完善）**
6. 真机验收后补各组件静态截图（降级用）与五端兼容表真实结论；页头「在线预览」全屏弹层/P2 高度自适应；英文组件页按需。

**设计复核口径（我按此验收）**
- 线上 https://pangxieju.com/kite-ui/ 任一组件页（H5 产物发布后；未发布时按降级占位验收）：示例卡片含预览框与代码；iframe 只显示对应 block、无重复标题/导航条；文档站切暗色后预览同步变暗；「新窗口打开」落到该组件完整 demo 页；加载/失败时有占位或降级，不空白、不控制台报错。
- 桌面 1440 与移动 390 宽度下无横向溢出、无裁切；预览框顶部圆角与卡片对齐、视觉与 Vant 4 示例卡片一致（卡片 1px 边框、圆角 8、标题 14/500 次色）。
- 20 个组件页均有 ≥2 个可预览示例、完整 API 表、五端兼容表与差异链接；导航含 logo 与 favicon，侧栏逐组件条目。
- `pnpm docs:build`、`pnpm lint` 通过。
