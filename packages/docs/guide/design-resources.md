# 设计资源

Kite UI 的品牌标识、插画、设计 token 与组件设计规范。所有资源均可直接下载用于产品、宣传与二次开发，请遵循下方使用规则；资源全部为本地文件，不依赖外链。

## Logo {#logo}

Kite UI 标识参考 Vant 4 logo 风格：多切面线性渐变、无底框无描边。直立风筝 4 个渐变切面 + 白色十字骨架（经典风筝架）+ 分段尾绳与 3 个菱形尾结，明确是「风筝」。整体绕过中心逆时针旋转 45°、bbox 缩放至画布 94% 居中，视觉上填满正方形（尾结自然拖向右下）。亮/暗/单色三套，优先使用矢量 SVG，位图用于不支持 SVG 的场景。

<div class="kt-resource-row">
  <div class="kt-resource-card">
    <div class="kt-logo-preview"><KtAsset path="/logo/logo-lockup-light.svg" alt="Kite UI light logo" /></div>
    <div><strong>亮色（light）</strong> · 用于亮色背景</div>
    <div><KtAsset path="/logo/logo-lockup-light.svg" mode="link" label="SVG" download /> · <KtAsset path="/logo/logo-lockup-light-512.png" mode="link" label="512 PNG" download /></div>
  </div>
  <div class="kt-resource-card">
    <div class="kt-logo-preview kt-logo-preview--dark"><KtAsset path="/logo/logo-lockup-dark.svg" alt="Kite UI dark logo" /></div>
    <div><strong>暗色（dark）</strong> · 用于深色背景</div>
    <div><KtAsset path="/logo/logo-lockup-dark.svg" mode="link" label="SVG" download /> · <KtAsset path="/logo/logo-lockup-dark-512.png" mode="link" label="512 PNG" download /></div>
  </div>
  <div class="kt-resource-card">
    <div class="kt-logo-preview"><KtAsset path="/logo/logo-lockup-mono.svg" alt="Kite UI mono logo" /></div>
    <div><strong>单色（mono）</strong> · <code>currentColor</code>，随文字色</div>
    <div><KtAsset path="/logo/logo-lockup-mono.svg" mode="link" label="SVG" download /> · <KtAsset path="/logo/logo-mark-mono-black-512.png" mode="link" label="黑 512" download /> · <KtAsset path="/logo/logo-mark-mono-white-512.png" mode="link" label="白 512" download /></div>
  </div>
</div>

使用规则：

- 图标最小 16px（favicon 下限）；文档顶栏 28px（≥1440 可用 32px），不要更小。
- 四周安全留白 ≥ 图标边长的 10%。
- 亮/暗背景都用同一风筝标识（白色十字骨架亮/暗通用），仅字标颜色随背景切换（亮 `#323233` / 暗 `#f5f5f5`）；单色版用于单色印刷、水印与禁用彩色的场景。
- 禁止：改变风筝造型/切面配色或去掉尾绳、拉伸压扁、加描边/阴影/外发光，或将彩色版放在低对比背景。
- 单色 SVG 使用 `currentColor`，作为 `<img>` 引用时默认黑色；需要白色请用 `logo-mark-mono-white-*.png` 或内联 SVG 设置 `color`。

| 文件（`/logo/` 下）                                                 | 格式                | 尺寸                  | 用途                                   |
| ------------------------------------------------------------------- | ------------------- | --------------------- | -------------------------------------- |
| `logo-mark.svg`                                                     | SVG                 | 120 viewBox           | 图标母版；favicon 源、导航图标（28px） |
| `logo-mark-512.png` / `logo-mark-1024.png`                          | PNG 透明底          | 512×512 / 1024×1024   | 应用图标、商店、演示文稿               |
| `logo-lockup-light.svg` / `logo-lockup-light-512.png`               | SVG / PNG           | 337×120 / 高 512      | 亮底横向锁排                           |
| `logo-lockup-dark.svg` / `logo-lockup-dark-512.png`                 | SVG / PNG           | 337×120 / 高 512      | 暗底横向锁排                           |
| `logo-mark-mono.svg` / `logo-lockup-mono.svg`                       | SVG（currentColor） | 120 viewBox / 337×120 | 单色图标 / 单色锁排                    |
| `logo-mark-mono-black-512.png` / `-1024.png`                        | PNG 透明底          | 512 / 1024            | 单色黑图标                             |
| `logo-mark-mono-white-512.png` / `-1024.png`                        | PNG 透明底          | 512 / 1024            | 单色白图标（暗底）                     |
| `logo-lockup-mono-black-512.png` / `logo-lockup-mono-white-512.png` | PNG 透明底          | 高 512                | 单色锁排位图                           |

站点根目录另有 `logo.svg`（导航兼容）、`favicon.ico`、`favicon.png`（32）、`apple-touch-icon.png`（180）。完整母版与生成脚本见仓库 `docs/design/logo/`。

## Empty 插画 {#illustration}

`kt-empty` 默认空态插画：透明底 PNG，120 画板，亮/暗两套、各 2x/3x；默认展示 120×120，按 ConfigProvider 解析后的主题切换，默认取 @3x。不使用灰底占位，也不沿用 Vant 插画。

<div class="kt-resource-row">
  <div class="kt-resource-card">
    <div class="kt-logo-preview"><KtAsset path="/illustration/empty-light@2x.png" alt="Empty illustration light" height="120" /></div>
    <div><strong>亮色</strong> · empty-light@2x / @3x</div>
  </div>
  <div class="kt-resource-card">
    <div class="kt-logo-preview kt-logo-preview--dark"><KtAsset path="/illustration/empty-dark@2x.png" alt="Empty illustration dark" height="120" /></div>
    <div><strong>暗色</strong> · empty-dark@2x / @3x</div>
  </div>
</div>

- 资源路径：`packages/components/uni_modules/kite-ui/static/empty/`（`empty-light@2x.png`、`empty-light@3x.png`、`empty-dark@2x.png`、`empty-dark@3x.png`），文档站预览副本位于 `/illustration/`。
- 设计源：`docs/design/tools/gen-empty-illustration.py`。
- 使用：`<kt-empty>` 默认即用；自定义图片通过 `image` 属性，保持 120×120 画板与透明底。

## 色板 {#color}

全部颜色以 `--kt-*` token 为唯一真源（`theme/tokens.json` → `vars.scss` / `kt-tokens.css`），亮/暗成对给出，文档站与组件共用。

<div class="kt-swatch-grid">
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #1989fa"></div><div class="kt-swatch__meta">--kt-primary-color<br />#1989fa / #3b9bff</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #0e7be5"></div><div class="kt-swatch__meta">--kt-primary-color-dark<br />#0e7be5 / #2a86e6</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #e8f3ff"></div><div class="kt-swatch__meta">--kt-primary-color-light<br />#e8f3ff / #16273b</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #07c160"></div><div class="kt-swatch__meta">--kt-success-color<br />#07c160 / #2bc17a</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #ee0a24"></div><div class="kt-swatch__meta">--kt-danger-color<br />#ee0a24 / #ff4d55</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #fff1f0"></div><div class="kt-swatch__meta">--kt-danger-color-light<br />#fff1f0 / #3a1a1c</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #ff976a"></div><div class="kt-swatch__meta">--kt-warning-color<br />#ff976a / #ffa57d</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #fff7ed"></div><div class="kt-swatch__meta">--kt-warning-color-light<br />#fff7ed / #35251b</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #323233"></div><div class="kt-swatch__meta">--kt-text-color<br />#323233 / #f5f5f5</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #646566"></div><div class="kt-swatch__meta">--kt-text-color-2<br />#646566 / #a6a6ab</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #969799"></div><div class="kt-swatch__meta">--kt-text-color-3<br />#969799 / #6c6c70</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #c8c9cc"></div><div class="kt-swatch__meta">--kt-text-color-4<br />#c8c9cc / #48484a</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #ffffff"></div><div class="kt-swatch__meta">--kt-background<br />#ffffff / #1c1c1e</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #f7f8fa"></div><div class="kt-swatch__meta">--kt-background-2<br />#f7f8fa / #000000</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #f2f3f5"></div><div class="kt-swatch__meta">--kt-background-3<br />#f2f3f5 / #2c2c2e</div></div>
  <div class="kt-swatch"><div class="kt-swatch__chip" style="background-color: #ebedf0"></div><div class="kt-swatch__meta">--kt-border-color<br />#ebedf0 / #38383a</div></div>
</div>

| 分组                 | token                                  | 亮                                            | 暗                                            |
| -------------------- | -------------------------------------- | --------------------------------------------- | --------------------------------------------- |
| 主色                 | `--kt-primary-color`                   | `#1989fa`                                     | `#3b9bff`                                     |
| 主色按下             | `--kt-primary-color-dark`              | `#0e7be5`                                     | `#2a86e6`                                     |
| 主色浅底             | `--kt-primary-color-light`             | `#e8f3ff`                                     | `#16273b`                                     |
| 成功                 | `--kt-success-color`                   | `#07c160`                                     | `#2bc17a`                                     |
| 危险                 | `--kt-danger-color`                    | `#ee0a24`                                     | `#ff4d55`                                     |
| 警告                 | `--kt-warning-color`                   | `#ff976a`                                     | `#ffa57d`                                     |
| 文本 1 / 2 / 3 / 4   | `--kt-text-color` / `-2` / `-3` / `-4` | `#323233` / `#646566` / `#969799` / `#c8c9cc` | `#f5f5f5` / `#a6a6ab` / `#6c6c70` / `#48484a` |
| 页面 / 灰底 / 标签底 | `--kt-background` / `-2` / `-3`        | `#ffffff` / `#f7f8fa` / `#f2f3f5`             | `#1c1c1e` / `#000000` / `#2c2c2e`             |
| 边框                 | `--kt-border-color`                    | `#ebedf0`                                     | `#38383a`                                     |
| 遮罩                 | `--kt-overlay-color`                   | `rgba(0,0,0,.7)`                              | `rgba(0,0,0,.8)`                              |

## 字体与字号 {#typography}

- 字体栈：`-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", "Helvetica Neue", Arial, sans-serif`；等宽：`"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace`。不加载外链字体。
- 字重：`--kt-font-weight-regular` 400 / `--kt-font-weight-medium` 500 / `--kt-font-weight-bold` 600。
- 行高：`--kt-line-height-base` 1.5 / `--kt-line-height-tight` 1.2。

| token                    | 值   | 用途                |
| ------------------------ | ---- | ------------------- |
| `--kt-font-size-xs`      | 10px | 角标 / 辅助标注     |
| `--kt-font-size-sm`      | 12px | Tag / 小按钮 / 说明 |
| `--kt-font-size-md`      | 14px | 正文默认            |
| `--kt-font-size-lg`      | 16px | 标准按钮 / 标题     |
| `--kt-font-size-xl`      | 18px | NavBar 标题         |
| `--kt-font-size-xxl`     | 20px | Dialog 标题         |
| `--kt-font-size-xxxl`    | 24px | 空态标题 / 强调数字 |
| `--kt-font-size-display` | 28px | 特大展示            |

## 圆角与间距 {#spacing}

| token                                            | 值                | 用途                          |
| ------------------------------------------------ | ----------------- | ----------------------------- |
| `--kt-radius-sm`                                 | 2px               | 行内标签                      |
| `--kt-radius-md`                                 | 4px               | 按钮 / 输入框                 |
| `--kt-radius-lg`                                 | 8px               | 卡片 / 弹层                   |
| `--kt-radius-max`                                | 999px             | 胶囊                          |
| `--kt-padding-base`                              | 4px               | 最小间距                      |
| `--kt-padding-xs`                                | 8px               | 紧凑间距                      |
| `--kt-padding-sm`                                | 12px              | 列表内间距                    |
| `--kt-padding-md`                                | 16px              | 页面内边距                    |
| `--kt-padding-lg`                                | 20px              | 区块间距                      |
| `--kt-padding-xl`                                | 24px              | 大区块                        |
| `--kt-padding-xxl`                               | 32px              | 页面级留白                    |
| `--kt-size-mini` / `small` / `default` / `large` | 24 / 32 / 44 / 56 | 触控高度档位；最小触控目标 44 |
| `--kt-touch-target`                              | 44px              | 最小可点区域                  |

## 组件设计规范 {#components}

<div class="kt-resource-row">
  <div class="kt-resource-card"><strong>组件设计规范</strong><div>token、全局交互规则、组件尺寸/状态与多端注意，归 UI交互设计师维护。</div><div><a href="https://github.com/pangxieju/kite-ui/blob/main/docs/design/kite-ui-design-spec.md">docs/design/kite-ui-design-spec.md</a></div></div>
  <div class="kt-resource-card"><strong>组件文档</strong><div>每组件页含 API、样式变量、五端兼容与 Vant 差异。</div><div><a href="/kite-ui/components/">组件总览</a></div></div>
  <div class="kt-resource-card"><strong>验收与差异口径</strong><div>与 Vant 4 的 API 差异清单 + 五端状态唯一来源。</div><div><a href="https://github.com/pangxieju/kite-ui/blob/main/packages/components/README.md">API 差异</a> · <a href="https://github.com/pangxieju/kite-ui/blob/main/packages/components/COMPATIBILITY.md">COMPATIBILITY.md</a></div></div>
</div>

## 相关 {#related}

- [主题定制](/guide/theming)
- [组件总览](/components/)
- [兼容性表格](/compatibility)
