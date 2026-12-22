# 设计资源页内容与素材清单（中英双语）

版本：v1（2026-12-22）· 设计：UI交互设计师 · 实现：高级开发（页面样式见 `docs/design/docs-site-visual-spec-v2.md` §10）
用途：`packages/docs/guide/design-resources.md`（中文）与 `packages/docs/en/guide/design-resources.md`（英文）的页面文案与素材清单。资源全部本地，路径以站点基路径 `/kite-ui/` 解析（代码里写 `/logo/...` 由 VitePress 处理 base；若未自动加前缀则显式 `withBase('/logo/...')`）。

## 1. 页面文案（中文）

**H1：设计资源**
介绍（15/1.7 次级色）：Kite UI 的品牌标识、插画、设计 token 与组件设计规范。所有资源均可直接下载用于产品、宣传与二次开发，请遵循下方使用规则。

### Logo（锚点 `#logo`）
> Kite UI 标识参考 Vant 4 logo 风格：多切面线性渐变、无底框无描边。直立风筝 4 个渐变切面 + 白色十字骨架（经典风筝架）+ 分段尾绳与 3 个菱形尾结，明确是「风筝」。亮/暗/单色三套，矢量 SVG 优先，位图用于不支持 SVG 的场景。

三张展示卡：
- 亮色（`--kt-background` 底）：`/logo/logo-lockup-light.svg`，下载 SVG / 512 PNG。
- 暗色（`#000` 或 `#1c1c1e` 底）：`/logo/logo-lockup-dark.svg`，下载 SVG / 512 PNG。
- 单色（浅灰底展示 ink 版）：`/logo/logo-lockup-mono.svg`（`currentColor`，内联随文字色），下载 SVG / 黑色 512 PNG / 白色 512 PNG。

使用规则（列表）：
- 图标最小 16px（favicon 下限）；文档顶栏 28px（≥1440 可 32px）；不要小于 16px。
- 四周安全留白 ≥ 图标边长 10%。
- 亮/暗背景都用同一蓝底圆角方图标；仅字标颜色随背景切换（亮 `#323233` / 暗 `#f5f5f5`）；单色版用于单色印刷、水印、禁用彩色场景。
- 禁止：改变风筝倾角/切面配色、拉伸压扁、加渐变/阴影/外发光、旋转整个底或字标、只保留半个风筝。
- 单色 SVG 用 `currentColor`，作为 `<img>` 引用时默认黑色；需要白色请用 `logo-mark-mono-white-*.png` 或内联 SVG 设置 `color`。

文件清单表（名称｜格式｜尺寸｜用途）：

| 文件（`/logo/` 下） | 格式 | 尺寸 | 用途 |
| --- | --- | --- | --- |
| `logo-mark.svg` | SVG | 120 viewBox | 图标母版；favicon 源、导航图标（28px） |
| `logo-mark-512.png` / `logo-mark-1024.png` | PNG 透明底 | 512×512 / 1024×1024 | 应用图标、商店、演示文稿 |
| `logo-lockup-light.svg` | SVG | 337×120 | 亮底横向锁排（图标 + 字标） |
| `logo-lockup-light-512.png` | PNG 透明底 | 高 512 | 亮底锁排位图 |
| `logo-lockup-dark.svg` | SVG | 337×120 | 暗底横向锁排 |
| `logo-lockup-dark-512.png` | PNG 透明底 | 高 512 | 暗底锁排位图 |
| `logo-mark-mono.svg` | SVG（currentColor） | 120 viewBox | 单色图标（内联可着色） |
| `logo-mark-mono-black-512.png` / `-1024.png` | PNG 透明底 | 512 / 1024 | 单色黑图标（亮底） |
| `logo-mark-mono-white-512.png` / `-1024.png` | PNG 透明底 | 512 / 1024 | 单色白图标（暗底） |
| `logo-lockup-mono.svg` | SVG（currentColor） | 337×120 | 单色横向锁排 |
| `logo-lockup-mono-black-512.png` / `logo-lockup-mono-white-512.png` | PNG 透明底 | 高 512 | 单色锁排位图 |

站点根目录另有：`/logo.svg`（导航图标兼容）、`/favicon.ico`（16/32/48/64）、`/favicon.png`（32）、`/apple-touch-icon.png`（180，不透明方底）。
完整母版与生成脚本：`docs/design/logo/`（`gen-logo.py`），规则见 `docs/design/logo/README.md`。

### Empty 插画（锚点 `#illustration`）
> `kt-empty` 默认空态插画：透明底 PNG，120 画板，亮/暗两套、各 2x/3x。默认展示 120×120，按 ConfigProvider 主题切换，默认取 @3x。产品侧定：不使用灰底占位、不沿用 Vant 插画。

- 预览：亮色版 + 暗色版（各一张 120 展示）。
- 资源路径：`packages/components/uni_modules/kite-ui/static/empty/`（`empty-light@2x.png`、`empty-light@3x.png`、`empty-dark@2x.png`、`empty-dark@3x.png`）。
- 设计源：`docs/design/tools/gen-empty-illustration.py`。
- 使用：`<kt-empty>` 默认即用；自定义图片通过 `image` 属性，保持 120×120 画板与透明底。

### 色板（锚点 `#color`）
> 全部颜色以 `--kt-*` token 为唯一真源（`packages/components/uni_modules/kite-ui/theme/tokens.json` → `vars.scss` / `kt-tokens.css`）。亮/暗成对给出，文档与组件共用。

分组色块（每色块高 56、圆角 8、1px `--kt-border-color`；下方名称等宽 12 + 色值等宽 12 次级；亮/暗两行）：

| 分组 | token | 亮 | 暗 |
| --- | --- | --- | --- |
| 主色 | `--kt-primary-color` | `#1989fa` | `#3b9bff` |
| 主色按下 | `--kt-primary-color-active` | `#0e7be5` | `#2a86e6` |
| 主色浅底 | `--kt-primary-color-light` | `#e8f3ff` | `#16273b` |
| 成功 | `--kt-success-color` | `#07c160` | `#2bc17a` |
| 危险 | `--kt-danger-color` | `#ee0a24` | `#ff4d55` |
| 危险浅底 | `--kt-danger-color-light` | `#fff1f0` | `#3a1a1c` |
| 警告 | `--kt-warning-color` | `#ff976a` | `#ffa57d` |
| 警告浅底 | `--kt-warning-color-light` | `#fff7ed` | `#35251b` |
| 文本 1 | `--kt-text-color` | `#323233` | `#f5f5f5` |
| 文本 2 | `--kt-text-color-2` | `#646566` | `#a6a6ab` |
| 文本 3 | `--kt-text-color-3` | `#969799` | `#6c6c70` |
| 文本 4 | `--kt-text-color-4` | `#c8c9cc` | `#48484a` |
| 页面/卡片底 | `--kt-background` | `#ffffff` | `#1c1c1e` |
| 页面灰底 | `--kt-background-2` | `#f7f8fa` | `#000000` |
| 标签灰底 | `--kt-background-3` | `#f2f3f5` | `#2c2c2e` |
| 边框/分割线 | `--kt-border-color` | `#ebedf0` | `#38383a` |
| 按压底 | `--kt-active-color` | `#f2f3f5` | `#2c2c2e` |
| 遮罩 | `--kt-overlay-color` | `rgba(0,0,0,.7)` | `rgba(0,0,0,.8)` |

### 字体与字号（锚点 `#typography`）
- 字体栈：`-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", "Helvetica Neue", Arial, sans-serif`；等宽：`"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace`。不加载外链字体。
- 字号阶梯表（token｜值｜用途）：`--kt-font-size-xs` 10 角标/辅助标注；`--kt-font-size-sm` 12 Tag/小按钮/说明；`--kt-font-size-md` 14 正文默认；`--kt-font-size-lg` 16 标准按钮/标题；`--kt-font-size-xl` 18 NavBar 标题；`--kt-font-size-xxl` 20 Dialog 标题；`--kt-font-size-xxxl` 24 空态标题/强调数字；`--kt-font-size-display` 28 特大展示。
- 字重：`--kt-font-weight-regular` 400 / `--kt-font-weight-medium` 500 / `--kt-font-weight-bold` 600；行高：`--kt-line-height-base` 1.5 / `--kt-line-height-tight` 1.2。

### 圆角与间距（锚点 `#spacing`）
- 圆角：`--kt-radius-sm` 2 / `--kt-radius-md` 4 / `--kt-radius-lg` 8 / `--kt-radius-max` 999（展示为 4 个方块，圆角按值，尺寸 56）。
- 间距：`--kt-padding-base` 4 / `xs` 8 / `sm` 12 / `md` 16 / `lg` 20 / `xl` 24 / `xxl` 32（展示为水平条，宽 = 值 × 2，高 8，主色浅底 + 主色边框）。
- 触控高度：`--kt-size-mini` 24 / `small` 32 / `default` 44 / `large` 56 / `--kt-touch-target` 44。

### 组件设计规范（锚点 `#components`）
入口卡（3 项）：
- **组件设计规范**：`docs/design/kite-ui-design-spec.md` —— token、全局交互规则、20 组件尺寸/状态/多端注意（归 UI交互设计师维护）。
- **组件文档**：`/components/` 组件总览 —— 每组件页含 API、样式变量、五端兼容与 Vant 差异。
- **验收与差异口径**：`packages/components/README.md`（与 Vant 4 的 API 差异清单）+ `packages/components/COMPATIBILITY.md`（五端状态唯一来源）。

---

## 2. English copy

**H1: Design Resources**
Intro: Brand marks, illustrations, design tokens and component design guidelines for Kite UI. Every asset is available for direct download for product, marketing and development use — please follow the usage rules below.

### Logo (`#logo`)
> The Kite UI mark follows the Vant 4 logo style: multi-facet linear gradients, no tile, no outline. An upright kite with four gradient facets, a white cross-frame and a segmented tail with three bow diamonds — unmistakably a kite. Three sets — light, dark and mono. Prefer SVG; PNG is provided where SVG is not supported.

Cards: Light (`/logo/logo-lockup-light.svg`), Dark (`/logo/logo-lockup-dark.svg`), Mono (`/logo/logo-lockup-mono.svg`, `currentColor`; black/white PNG available).

Rules:
- Minimum icon size 16px (favicon floor); docs top bar 28px (32px at ≥1440px).
- Clear space ≥ 10% of the icon size on all sides.
- Use the same kite mark on light and dark backgrounds (white cross-frame works on both); only the wordmark switches color (`#323233` light / `#f5f5f5` dark). The mono version is for single-color print, watermarks and color-restricted contexts.
- Don't: change the kite shape/facet colors or remove the tail, stretch or squash, add outlines/shadows/glows, or place the color version on low-contrast backgrounds.
- The mono SVG uses `currentColor` (black when referenced via `<img>`); use `logo-mark-mono-white-*.png` or inline SVG with a `color` for white.

File list table: same rows as the Chinese table (File | Format | Size | Usage).

### Empty illustration (`#illustration`)
> Default `kt-empty` illustration: transparent PNG, 120 canvas, light/dark sets at 2x/3x. Displayed at 120×120, follows ConfigProvider theme, defaults to @3x. No gray placeholder background and no Vant artwork reuse.

Path: `packages/components/uni_modules/kite-ui/static/empty/`; source: `docs/design/tools/gen-empty-illustration.py`.

### Color (`#color`)
> All colors come from `--kt-*` tokens (`theme/tokens.json` → `vars.scss` / `kt-tokens.css`), with light and dark pairs. Same swatch table as the Chinese version (token | light | dark).

### Typography (`#typography`)
Same font stacks and scale table as the Chinese version (token | value | usage), no web fonts.

### Radius & spacing (`#spacing`)
Same radius/spacing/touch-size tokens and visual rulers as the Chinese version.

### Component guidelines (`#components`)
- **Component design spec**: `docs/design/kite-ui-design-spec.md` (tokens, interaction rules, 20 components; maintained by UI designer).
- **Component docs**: `/en/components/` overview — API, CSS variables, five-platform compatibility and Vant differences per component.
- **Acceptance & differences**: `packages/components/README.md` (API differences vs Vant 4) + `packages/components/COMPATIBILITY.md` (single source of five-platform status).
