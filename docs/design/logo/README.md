# Kite UI 品牌标识（Logo）规范

版本：v3（2026-12-22，Vant 风格风筝重设计）· 设计：UI交互设计师 · 状态：已交付，待接入

## 1. 设计理念

- **参考 Vant 4 logo 风格**：多切面线性渐变、无底框、无描边、透明底，靠切面/负空间区分结构。
- **明确是风筝**：直立风筝 4 个渐变切面（绿松/青/蓝天/深蓝），白色经纬骨架（十字中线）形成经典风筝「十字架」；底部接分段尾绳 + 3 个菱形尾结（bow）——一眼读出「风筝」。
- **Vant 式渐变**：左上绿松 `#2fd08a→#0e9f76`、右上青 `#38bdf8→#0ea5e9`、左下 `#3b82f6→#2563eb`、右下 `#2563eb→#1e40af`；尾结青→蓝；尾绳浅蓝 `#7dd3fc`（亮/暗均可见）。
- **逆时针旋转 45°填满正方形**：风筝对角线对齐画布对角线，旋转后内容 bbox 缩放到画布 94%，视觉上充满正方形（尾结自然拖向右下）。
- 16px 下保留风筝菱形与十字骨架轮廓（尾结可简化但仍成串）。

## 2. 构造

| 项 | 值 |
| --- | --- |
| 画板 | 120 × 120（viewBox 0 0 120 120），透明底、无底框；整体绕过中心逆时针旋转 **45°** 后按 94% 缩放居中 |
| 风筝外形 | 顶 (60,6)、左 (28,46)、右 (92,46)、底 (60,96)，中心 (60,46)（上短下长） |
| 骨架 | 白色十字中线 T–B（60,6–60,96）与 L–R（28,46–92,46），线宽 2.2 |
| 切面 | 左上绿松 / 右上青 / 左下蓝 / 右下深蓝（四个三角形） |
| 尾绳 | 浅蓝 `#7dd3fc` 1.8，折线 60,96 → 56,104 → 62,110 → 70,113 → 78,114 |
| 尾结 | 3 个菱形（半径 4.2 / 5.6 / 5.2）沿尾绳排列，青→蓝渐变、白描边 1.2 |
| 字标 | "Kite UI"，Segoe UI Semibold 600；亮底 `#323233`，暗底 `#f5f5f5` |
| 单色版 | 风筝菱形 + 尾绳 + 尾结同一 `currentColor`（细部合并，16px 仍成风筝） |

## 3. 使用规则

- 最小尺寸：图标 16px（favicon 下限）；导航展示 28px（≥1440 可 32px）；**不要在 16px 下附加文字**。
- 安全留白：四周 ≥ 图标边长的 10%。
- **无底框**（与 Vant 一致）：直接放在页面背景上；白色骨架在亮/暗背景都成立。暗色页面若需要更柔和，可用暗色专用锁排（仅字标变色，图标不变）。
- 单色版用于单色印刷/水印/受限色场景；`logo-mark-mono.svg` 为 `currentColor`（`<img>` 引用默认黑）。
- 允许：等比缩放、横向锁排。禁止：改变切面配色/角度、拉伸压扁、加描边/阴影、只保留部分切面、在低对比背景上使用彩色版。
- 可放置在白色、`#f7f8fa`、`#000000`、`#1c1c1e` 背景上。

## 4. 文件清单

设计源（`docs/design/logo/`，改图先改 `gen-logo.py` 与 SVG 并重新导出，不手改 PNG）：

| 文件 | 用途 |
| --- | --- |
| `logo-mark.svg` | 图标 SVG 母版（120 viewBox） |
| `logo-lockup-light.svg` / `logo-lockup-dark.svg` | 横向锁排 SVG（图标 + 字标） |
| `logo-mark-512.png` / `-192` / `-48` / `-32` / `-16` | 图标 PNG 导出（应用图标、商店、文档） |
| `logo-lockup-light.png` / `logo-lockup-dark.png` | 横向锁排 PNG（160px 高 @1x 底；README、封面、幻灯片） |
| `apple-touch-icon-180.png` | 不透明白底满幅 + 图标居中（iOS 自动圆角；Vant 风格无圆角方底） |
| `favicon-32.png`、`favicon.ico`（16/32/48/64） | 站点图标 |
| `logo-preview.png` | 亮/暗背景 + 小尺寸一览（评审/展示用） |
| `gen-logo.py` | Pillow 生成脚本（PNG 导出；需 Pillow） |

已放入文档站公共目录（`packages/docs/public/`，VitePress 自动随站点部署）：

- `logo.svg`（导航/文档用图标母版，兼容旧路径）
- `logo.png`（240px PNG，备用）
- `favicon.ico`、`favicon.png`（32）、`apple-touch-icon.png`（180）

### 三套交付（亮 / 暗 / 单色）与文档站 `/logo/` 目录（v2，2026-12-22）

`packages/docs/public/logo/`（设计资源页与站点引用用，全部透明底 PNG + SVG）：

| 套系 | SVG | PNG 透明底 | 适用 |
| --- | --- | --- | --- |
| 亮（light） | `logo-mark.svg`、`logo-lockup-light.svg` | `logo-mark-512.png`、`logo-mark-1024.png`、`logo-lockup-light-512.png` | 亮底；图标亮暗通用 |
| 暗（dark） | `logo-lockup-dark.svg` | `logo-lockup-dark-512.png` | 暗底（仅字标变 `#f5f5f5`，图标同亮套） |
| 单色（mono） | `logo-mark-mono.svg`、`logo-lockup-mono.svg`（`currentColor`） | `logo-mark-mono-black-512/1024.png`、`logo-mark-mono-white-512/1024.png`、`logo-lockup-mono-black/white-512.png` | 单色印刷、水印、受限色场景 |

- 单色构造：圆角方 + 风筝/尾绳镂空（透明），单色 `currentColor`；作为 `<img>` 引用时默认黑色，白色用 white PNG 或内联 SVG 设 `color`。
- 尺寸清单：favicon 16/32/48/64（`favicon.ico` + `favicon.png` 32）、apple-touch-icon 180（不透明方底）、顶栏 28px（≥1440 可 32px）、首页 hero 72px、README/封面锁排高 80–160（大图用 `-512.png` 或 SVG）、应用图标 512 / 1024。
- 生成脚本 `gen-logo.py` 已同步（`py docs/design/logo/gen-logo.py`，需 Pillow）；母版目录 `docs/design/logo/` 保留 16/32/48/192/512/1024 图标与 160 高锁排 PNG。

## 5. 文档站接入（交给高级开发）

1. `packages/docs/.vitepress/config.ts` 的 `themeConfig` 增加：
   ```ts
   logo: { src: '/logo/logo-mark.svg', alt: 'Kite UI', width: 28, height: 28 },
   ```
   VitePress 会自动处理 `/kite-ui/` 基路径；构建后在页面里确认 nav 左侧同时出现图标与「Kite UI」标题。
2. `head` 增加站点图标（**注意 Pages 基路径 `/kite-ui/`**：先写 `/favicon.ico`，构建后检查 HTML 是否已带基路径；若未自动加前缀，改为 `/kite-ui/favicon.ico`、`/kite-ui/apple-touch-icon.png`）：
   ```ts
   ['link', { rel: 'icon', href: '/favicon.ico', sizes: 'any' }],
   ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
   ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
   ```
3. 首页/README 顶部可使用横向锁排（README 用浅色版，大图放 `docs/design/logo/logo-lockup-light.png`；暗色页面用 `logo-lockup-dark.png`/`logo-lockup-dark.svg`）；首页 hero 仍保留「Kite UI」文字标题，不必重复放图。
4. 暗色模式不需要替换 `logo.svg`（蓝底图标在亮/暗都成立）；如需 VitePress `srcDark` 可同指 `/logo.svg`。
5. 验收：`pnpm docs:build` 通过；在 https://pangxieju.com/kite-ui/ 导航左上显示图标（32px 清晰不糊）、浏览器标签页显示 kite favicon、移动端书签图标正常；DevTools 无 404。
