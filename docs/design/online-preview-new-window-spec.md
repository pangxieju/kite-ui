# 在线预览「新窗口打开」手机形态方案（#27 OBS-05）

版本：v1（2026-12-23）· 设计：UI交互设计师 · 实现：高级开发 · 对应：issue #27 剩余 OBS-05
现状：`buildFullUrl` 生成的「新窗口打开」是全宽裸 demo 页（无宽度约束、无手机形态），与文档站 360×640 手机模拟器观感不一致。

## 1. 结论（设计定稿）

- **宽度取 360px**（不是 375px）：与文档站右侧手机模拟器 / Vant 4 模拟器一致（360×640 的 360 宽）。新窗口与预览同宽，保证「预览看到的排版 = 新窗口看到的排版」，不引入二次重排。
- **新增 `frame=1` 查询参数**（仅非 embed 的完整 demo 页生效，仅 H5）：带 `frame=1` 时把 demo 页限制为**居中 360px 手机列**，桌面两侧为页面底色；**不带 `frame=1` 的裸页保持现状全宽**（供调试/开发直链，不破坏已有链接）。
- **不套假手机壳**：新窗口本身是浏览器窗口，不加 375 机身边框/灵动岛/状态栏/Home 条，也不加圆角裁切；只做 360 宽居中列 + 桌面浅灰底 + 1px 侧边线，内容与 dock 内部（360 宽视口）完全一致。
- **高度不锁 640**：新窗口按浏览器视口自然高度、页面可滚动；`block` 作为定位参数滚动/高亮对应 demo 块（不隐藏其它块，保持完整 demo 页语义）。
- `theme` / `locale` / `group` / `block` 参数原样保留并生效；`frame=1` 与 `embed=1` 互斥（`embed=1` 优先，embed 下忽略 `frame`）。

## 2. URL 契约

| 场景 | URL |
| --- | --- |
| 文档站「新窗口打开」（KtDemo 头部 / dock 头部 / 移动抽屉） | `{base}playground/index.html#/pages/<route>/index?group=<id>&block=<id>&theme=<light|dark>&locale=<zh-CN|en-US>&frame=1` |
| 裸完整 demo 页（调试/分享） | 同上但**不带 `frame=1`**（全宽，现状不变） |
| iframe 预览（dock / 抽屉） | 保持 `embed=1&group&block&theme&locale`（不变） |

- 参数顺序不限，`frame=1` 只做展示开关；`buildFullUrl()` 统一追加 `frame=1`，其它调用方不变。
- 文档站「新窗口打开」与 dock 的 `theme/locale/block` 同源（`preview.js` 同一状态），打开后与当前预览一致。

## 3. 视觉规格（frame=1，H5）

### 3.1 桌面（视口 ≥ 480px）

| 项 | 值 |
| --- | --- |
| 页面（body）背景 | `var(--kt-background)`（亮 `#f7f8fa` / 暗 `#000`） |
| 手机列 | 宽 **360px**，`margin: 0 auto`，`min-height: 100vh`，背景 `var(--kt-background-2)`（亮 `#fff` / 暗 `#1c1c1e`） |
| 侧边分隔 | 左右各 1px `var(--kt-border-color)`（亮 `#ebedf0` / 暗 `#3a3a3c`），仅 ≥480px 显示；不加阴影、不加圆角 |
| 列内布局 | 与 dock 内 360 宽视口一致：demo 页原有页头（标题/描述）+ demo 块 + 底部兼容性说明；宽度、字号、间距沿用现有 demo 页样式。列左右各预留 **7px padding + 1px 边框（等效 8px inset）**，使列内 `.demo-block` 宽 **344px**，与 dock/embed 在 360 视口下的 block 宽完全一致 |
| 滚动 | 页面纵向滚动；横向不滚动（`overflow-x: hidden` 仅作用于列外背景，不裁内容） |
| 主题 | 跟随 `theme` 参数（ConfigProvider），暗色下 body `#000`、列 `#1c1c1e`、边框 `#3a3a3c` |

### 3.2 窄视口（视口 ≤ 480px，如手机浏览器）

- 手机列宽 `100%`，无左右 1px 边框、无外边距、背景 `var(--kt-background-2)`；内容宽 = 视口宽（与真机一致）。
- 无横向滚动；长代码/长标识符沿用 demo 页既有处理。

### 3.3 页头与 chrome

- 不新增站点级顶栏；保留 demo 页自身页头（embed=0 时本来就有）。
- 不加「返回文档」按钮（新窗口为独立页，避免与文档站 chrome 混淆）；浏览器标题沿用 demo 页标题。

## 4. 实现要点（给高级开发）

1. `packages/docs/.vitepress/theme/composables/preview.js`：`buildFullUrl()` 在 query 末尾追加 `frame=1`（有 `group/block/theme/locale` 时用 `&`）。
2. `packages/demo`（仅 `#ifdef H5`）：
   - 读取 hash query 的 `frame`；`frame=1 && !embed` 时给页面根节点加 class `demo-frame`（或设置全局 `demo-settings.frame`）。
   - `demo-frame` 样式：`page/body` 背景 `var(--kt-background)`；根容器 `width:360px; max-width:100%; margin:0 auto; min-height:100vh; background:var(--kt-background-2); border-left:1px solid var(--kt-border-color); border-right:1px solid var(--kt-border-color); box-sizing:border-box; padding:0 7px 32px`（左右 7px + 1px 边框 = 等效 8px inset，列内 `.demo-block` 宽 344，与 dock/embed 一致；垂直间距与非 frame 一致）；`@media (max-width:480px)` 去掉宽度/边框/水平 padding（`width:100%; border:0; padding-left:0; padding-right:0`）。
   - 不改 demo 内容宽度相关样式（保持 360 视口下的既有排版）；`block` 仍走现有非 embed 定位逻辑。
   - `embed=1` 时忽略 `frame`；未知/缺失按裸页。
3. 文档站 `KtDemo.vue` / `KtPreviewDock.vue` / 抽屉的「新窗口打开」统一走 `buildFullUrl()`（已统一，无需改组件）。
4. 不改 issue 状态（由 PM/owner 处理）。

## 5. 验收（构建发布后）

- 桌面 1440 新窗口打开 `?frame=1`：手机列宽 **360px** 居中、左右 1px 边框、两侧 `#f7f8fa`；暗色列 `#1c1c1e`、两侧 `#000`；无横向滚动。
- 360 列内内容与 dock 内 360 视口一致（同一 demo、同一 block、同 theme/locale 下截图对照）。
- `block` 定位到对应 demo 块；页面仍显示其它块（非 embed）。
- 手机视口 390 打开：全宽 390、无边框、无横向滚动。
- 去掉 `frame=1` 的裸页：仍全宽（不回归）。
- 不带 `frame=1` 的旧链接可用。
