# Kite UI 设计规范（UI 交互设计交付件 v1）

> 依据：`C:\Users\gtr7\.orca\bots\bot-2\memory\kite-ui-product-spec.md`（2026-12）
> 适用范围：首期 20 个组件（阶段 A/B/C）+ 文档站视觉。所有变量前缀 `--kt-*`，组件标签 `kt-`。
> 平台口径：Android / iOS / HarmonyOS next / Web(H5) / 微信小程序。uvue 为 CSS 子集，规范只使用 flex、常用盒模型、`var(--kt-*)`、`opacity`、`transform`、`transition`；**不依赖** `backdrop-filter`、`filter`、`clip-path`、CSS Grid、复杂伪元素与同步 DOM 测量。

## 1. 落地方式（已与架构师定稿，2026-12-22）

- **单一真源**：`packages/components/uni_modules/kite-ui/theme/tokens.json`，结构 `{ "light": { "<--kt-token>": "<value>" }, "dark": { ... } }`，key 带 `--kt-` 前缀原样写。本规范第 2/3 节取值与 `tokens.json` 必须一致（本规范为设计真源，值变更先改本规范再改 tokens.json）。
- **生成产物**（`scripts/build-tokens.mjs`，均入仓）：`packages/components/uni_modules/kite-ui/theme/vars.scss`（亮/暗变量组）与 `packages/docs/.vitepress/theme/kt-tokens.css`（文档站，与库同源）。
- 组件只消费 `var(--kt-*)`，禁止硬编码色值/圆角/字号/间距/动效；组件级变量写在各组件目录 `kt-<name>/vars.uvue.scss`（或同组件 style 内），在语义 token 上派生，不新增硬编码值。
- **主题切换**：`ConfigProvider` 是唯一主题入口，`theme="light|dark|auto"`（默认 `auto` 跟随系统）；在根节点挂 `.kt-theme-light` / `.kt-theme-dark` class，整组替换变量。组件**不自行监听**系统主题。
  - 变量组选择器不押注 `:root`：同时定义在 `page` 与 `.kt-theme-light` / `.kt-theme-dark` 上（实际选择器支持面由高级开发逐端实测回填）。
  - 某端 class 上变量不生效时的退化方案：ConfigProvider 根节点内联 style 绑定该组变量（单点改动，组件不动）。
  - `@media (prefers-color-scheme: dark)` 仅作 Web/支持端在无 Provider 时的兜底；实测不可靠则删除并写明必须用 ConfigProvider。
- **冻结策略 v1.0**：第 2 节全部基础 token（含亮/暗两套）现已冻结；阶段 B/C 组件级变量随对应组件启动补齐。基础 token 之后只允许新增，不允许改名/删除，破坏性变更走 changeset major。
- 本规范入仓路径：`docs/design/kite-ui-design-spec.md`（归 UI交互设计师维护）。

## 2. 基础 token（亮色）

### 2.1 色彩

| Token | 亮色值 | 用途 |
|---|---|---|
| `--kt-primary-color` | `#1989fa` | 主操作、选中、链接 |
| `--kt-primary-color-active` | `#0e7be5` | 主色按下（亮色叠 10% 黑） |
| `--kt-primary-color-light` | `#e8f3ff` | 主色浅底（Tag、选中背景） |
| `--kt-success-color` | `#07c160` | 成功 |
| `--kt-danger-color` | `#ee0a24` | 危险/错误/删除 |
| `--kt-danger-color-light` | `#fff1f0` | 危险浅底 |
| `--kt-warning-color` | `#ff976a` | 警告 |
| `--kt-warning-color-light` | `#fff7ed` | 警告浅底 |
| `--kt-text-color` | `#323233` | 主文字、标题 |
| `--kt-text-color-2` | `#646566` | 正文次色、说明 |
| `--kt-text-color-3` | `#969799` | 辅助、占位说明、图标默认 |
| `--kt-text-color-4` | `#c8c9cc` | 禁用文字、输入占位 |
| `--kt-background` | `#ffffff` | 页面/卡片底 |
| `--kt-background-2` | `#f7f8fa` | 页面灰底、分组间隔 |
| `--kt-background-3` | `#f2f3f5` | 标签灰底、骨架 |
| `--kt-border-color` | `#ebedf0` | 分割线、边框 |
| `--kt-active-color` | `#f2f3f5` | 按压底色 |
| `--kt-active-opacity` | `0.6` | 按压透明度（Cell/Tabbar/Grid 等） |
| `--kt-disabled-opacity` | `0.5` | 禁用态透明度（统一） |
| `--kt-overlay-color` | `rgba(0, 0, 0, 0.7)` | Popup/Dialog 遮罩 |
| `--kt-white` | `#ffffff` | 永远白（主色按钮文字、Toast 文字） |
| `--kt-black` | `#000000` | 永远黑（遮罩等） |

### 2.2 圆角 / 字号 / 字重 / 行高

| Token | 值 | 用途 |
|---|---|---|
| `--kt-radius-sm` | `2px` | 极小（Badge 等） |
| `--kt-radius-md` | `4px` | 小（Tag、Image、Cell 内小元素） |
| `--kt-radius-lg` | `8px` | 标准（Button、卡片、输入、弹层顶部） |
| `--kt-radius-max` | `999px` | 胶囊（圆按钮、Badge、Switch 类） |
| `--kt-font-size-xs` | `10px` | 角标、辅助标注 |
| `--kt-font-size-sm` | `12px` | Tag、小按钮、说明 |
| `--kt-font-size-md` | `14px` | 正文默认 |
| `--kt-font-size-lg` | `16px` | 标准按钮、标题 |
| `--kt-font-size-xl` | `18px` | NavBar 标题、大标题 |
| `--kt-font-size-xxl` | `20px` | Dialog 标题 |
| `--kt-font-size-xxxl` | `24px` | 空态标题、强调数字 |
| `--kt-font-size-display` | `28px` | 特大展示（数字/价格） |
| `--kt-font-weight-regular` | `400` | |
| `--kt-font-weight-medium` | `500` | |
| `--kt-font-weight-bold` | `600` | 标题/按钮（uvue 不支持 700 以上渲染时以 600 兜底） |
| `--kt-line-height-base` | `1.5` | 默认倍率 |
| `--kt-line-height-tight` | `1.2` | 单行标题/按钮 |

### 2.3 间距 / 高度

| Token | 值 | 说明 |
|---|---|---|
| `--kt-padding-base` | `4px` | 最小步进 |
| `--kt-padding-xs` | `8px` | |
| `--kt-padding-sm` | `12px` | |
| `--kt-padding-md` | `16px` | 页面左右标准边距 |
| `--kt-padding-lg` | `20px` | |
| `--kt-padding-xl` | `24px` | |
| `--kt-padding-xxl` | `32px` | |
| `--kt-size-mini` | `24px` | 迷你控件（Button mini） |
| `--kt-size-small` | `32px` | 小控件 / 小按钮 |
| `--kt-size-default` | `44px` | 默认触控高度（Button、Cell 最小行高、列表项） |
| `--kt-size-large` | `56px` | 大按钮 / 大输入 |
| `--kt-touch-target` | `44px` | 可点区域最小热区（视觉 32px 的控件需补足热区） |

### 2.4 动效 / 层级 / 安全区

| Token | 值 | 说明 |
|---|---|---|
| `--kt-duration-base` | `0.3s` | 弹层进出、抽屉、Collapse 主体 |
| `--kt-duration-fast` | `0.2s` | 按压、淡入淡出、Toast、Tab 指示条 |
| `--kt-easing-standard` | `ease` | 统一缓动（uvue 不支持 cubic-bezier 时以 ease 兜底） |
| `--kt-z-index-base` | `1` | |
| `--kt-z-index-sticky` | `99` | Sticky |
| `--kt-z-index-navbar` | `100` | NavBar |
| `--kt-z-index-tabbar` | `200` | Tabbar |
| `--kt-z-index-overlay` | `1000` | 遮罩 |
| `--kt-z-index-popup` | `1001` | Popup / Dialog / Tabbar 之上弹层 |
| `--kt-z-index-toast` | `2000` | Toast 最高（不遮罩、不拦截点击） |
| `--kt-safe-area-top` | `env(safe-area-inset-top, 0px)` | 平台不支持时由壳层变量覆盖 |
| `--kt-safe-area-bottom` | `env(safe-area-inset-bottom, 0px)` | 同上 |

### 2.5 投影（降级规则）
- `--kt-shadow-sm`: `0 2px 8px rgba(0, 0, 0, 0.06)`；`--kt-shadow-md`: `0 4px 16px rgba(0, 0, 0, 0.08)`。
- **阴影不承载必要信息**：若平台不支持阴影或不渲染，必须同时有 `1px solid var(--kt-border-color)` 或背景色差兜底（Card、Popup 顶边、Tabbar 顶边、Sticky 吸顶后）。

## 3. 暗黑模式

机制：按第 1 节整组替换变量；不新增组件分支逻辑。阴影在暗色下不生效，改用边框/层级底色。

| Token | 亮色 | 暗色 |
|---|---|---|
| `--kt-primary-color` | `#1989fa` | `#3b9bff` |
| `--kt-primary-color-active` | `#0e7be5` | `#2a86e6` |
| `--kt-primary-color-light` | `#e8f3ff` | `#16273b` |
| `--kt-success-color` | `#07c160` | `#2bc17a` |
| `--kt-danger-color` | `#ee0a24` | `#ff4d55` |
| `--kt-danger-color-light` | `#fff1f0` | `#3a1a1c` |
| `--kt-warning-color` | `#ff976a` | `#ffa57d` |
| `--kt-warning-color-light` | `#fff7ed` | `#35251b` |
| `--kt-text-color` | `#323233` | `#f5f5f5` |
| `--kt-text-color-2` | `#646566` | `#a6a6ab` |
| `--kt-text-color-3` | `#969799` | `#6c6c70` |
| `--kt-text-color-4` | `#c8c9cc` | `#48484a` |
| `--kt-background` | `#ffffff` | `#1c1c1e` |
| `--kt-background-2` | `#f7f8fa` | `#000000` |
| `--kt-background-3` | `#f2f3f5` | `#2c2c2e` |
| `--kt-border-color` | `#ebedf0` | `#38383a` |
| `--kt-active-color` | `#f2f3f5` | `#2c2c2e` |
| `--kt-active-opacity` | `0.6` | `0.6` |
| `--kt-disabled-opacity` | `0.5` | `0.5` |
| `--kt-overlay-color` | `rgba(0, 0, 0, 0.7)` | `rgba(0, 0, 0, 0.8)` |
| `--kt-white` | `#ffffff` | `#ffffff` |
| `--kt-black` | `#000000` | `#000000` |

暗色专项规则：
- **未列入上表的 token 在暗色下保持亮色取值**（圆角、字号、字重、间距、尺寸、动效、z-index、`--kt-white`、`--kt-black`、`--kt-shadow-*` 的取值/存在性）。
- 所有 `*-light` 浅底色在暗色下都必须换成暗底低饱和色（上表已给），不得沿用亮色浅底。
- 主色按钮上的文字保持 `#ffffff`（`--kt-white` 不随主题变）。
- 页面底用 `background-2`（纯黑），卡片/弹层用 `background`（`#1c1c1e`），层级之间靠 1px `border-color` + 底色区分，不靠阴影。
- 图片/插画类资源若为透明底深色线稿，提供亮/暗两套或在暗色下加浅底容器；Empty 插图同。
- 系统暗黑跟随：由 ConfigProvider 统一读取系统主题并落到根节点 class/变量；各端是否支持系统主题切换**需逐端验证**（见第 6 节），组件不自行监听。

## 4. 全局交互规则（20 组件共用）

1. **触控热区**：可点击元素热区 ≥ 44×44px；视觉尺寸可小于 44（如 mini Button 24px、Badge 可点场景 16px），不足时补热区。
2. **按压反馈**：点击类统一在按下一刻给出反馈，松开消失；规则 = 背景变为 `--kt-active-color` 或整体 `opacity: var(--kt-active-opacity)`；不得用 :hover（触屏双端无 hover）。实心彩色按钮：primary 底色用 `--kt-primary-color-active`；success / warning / danger 用 `opacity: var(--kt-active-opacity)`、不换底色（2026-12-22 定稿，不新增 token）。
3. **禁用**：`--kt-disabled-opacity: 0.5` + 不派发 click 事件 + 不可聚焦；禁用不改变尺寸避免布局跳动。
4. **加载**：保持原尺寸、内容替换为 loading 指示器或前置转圈，按钮加载中禁止重复点击；Toast 加载态与成功/失败态互斥。
5. **动效**：进入 `--kt-duration-base`（0.3s）、退出/微交互 `--kt-duration-fast`（0.2s）；**只做 opacity + translate**，不做 scale/rotate 以外的复杂变换；系统减少动态效果平台（若可读取）退化为无动画。
6. **点击区域外关闭**（Popup/Dialog）：遮罩可点关闭（由 `close-on-click-overlay` 控制，默认 true）；内容区点击不冒泡关闭。
7. **文字截断**：单行省略，超长不撑破布局；Cell 右侧值超长省略、左侧标题可换行（`label` 换行不截断）。
8. **纯视觉组件不拦截事件**：Divider、Badge（非独立点击时）、Icon 装饰性使用时不响应点击也不加热区。
9. **事件命名**：`click`、`close`、`confirm`、`cancel`、`change`/`update:modelValue`（uni-app x 用 `v-model`），与 Vant 4 对齐。
10. **多端兼容标记**：每组件文档页给五端表格，标注「支持 / 有差异（说明）/ 不支持 + 降级方案」；首期只允许 A（五端核心通过）或 B（可用但有标注差异）。
11. **无障碍**：所有可交互元素提供可读文本或语义标签（Icon 按钮必须有 aria/辅助文字）；主操作对比度 ≥ 4.5:1（`#1989fa` 白字在 16px 常规下约 3.2:1，故**主色按钮文字统一 16px 且 600 字重**，正文链接用 `--kt-primary-color-active` 提高对比；此条按可测情况在文档标注）。

## 5. 首期 20 组件规范

每个组件写：结构/尺寸/状态/交互/多端注意。共用状态定义：**默认 / 按压 / 禁用（0.5）/ 加载 / 选中（如适用） / 暗色**。

### 图标规范（`packages/icons` → Icon 组件）

- 画板：`16×16` viewBox，单色 `fill/stroke = currentColor`；线型图标 1.5px 线宽、圆头圆角；实心图标用 `-filled` 后缀命名。
- **尺寸档位（统一）**：`12`（辅助、Tag 关闭、内联小标记）/ `16`（默认：Cell、列表、Button、内联文字）/ `22`（导航与入口：NavBar 左右图标、Tabbar 图标）/ `28`（宫格：GridItem 图标）/ `32`（大状态：Toast 成功/失败、Image 加载失败占位）。Icon 组件默认 16，允许传其他尺寸但设计验收按上述五档截图对比。Empty 插图（展示 120）不属于图标集。
- 图标必须与文字视觉居中：容器内垂直 `align-items: center`；图标与文字间距 4（Button 内）/ 8（通用）。
- **着色可行性**：uni-app x 的 uvue 不支持内联 `<svg>`、`filter`、`mask-image`，`<image>` 加载 SVG 资源无法按 `color` 动态变色。纯 SVG 图片资源只能按预设色版生成多套（`color` 只能枚举预设色：`--kt-text-color-3`、`--kt-text-color`、`--kt-primary-color`、`--kt-success-color`、`--kt-danger-color`、`--kt-warning-color`、`--kt-white`、禁用态），不能接受任意色值。
- **推荐双轨（字体优先、图片兑底）**：SVG 为设计真源；构建产物① iconfont（ttf/css，`color` 可任意着色，与 Vant 同路）；②同一图标生成 SVG/PNG 固定色版资源，供字体加载不可靠的端降级。Icon 组件以 `name` 为输入、对上层隐藏模式差异；`color` 在字体模式任意，在图片模式仅支持预设色（文档标注）。字体 vs 资源形态由高级开发实测后定稿，两种方案共用本清单与尺寸规范。
- **首期图标清单（30 个，kebab-case，语义命名）**：
  - 箭头/导航：`arrow-left`、`arrow-right`、`arrow-up`、`arrow-down`（Cell 箭头用 `arrow-right`；Collapse 展开用 `arrow-up` 旋转 180°）
  - 基础操作：`close`、`check`、`plus`、`minus`、`more`、`search`、`delete`、`edit`、`refresh`、`setting`
  - 状态反馈：`success`（实心圆勾）、`fail`（实心圆叉）、`warn`（实心圆叹号）、`info`（实心圆 i）、`loading`（特例：无字形，由 CSS 圆环渲染，尺寸/颜色随 Icon 属性，动画 0.8s linear 旋转；不支持旋转的端降级为静态圆环 + 透明度脉冲）、`clock`
  - 内容/表达：`star`、`star-filled`、`like`、`like-filled`、`eye`、`eye-close`、`image`（Image 失败占位）
  - 入口（文档 demo / Tabbar 示例）：`home`、`cart`、`user`
  - 使用约束：装饰性图标不响应点击、不加热区；可点场景（如关闭、返回）由使用方/组件包一层热区 ≥ 44px。图标清单的增补走 issue（标签 `component:icon`），首期不删不改名。

### 阶段 A（骨架，6）

**1. Button `kt-button`**
- 尺寸：small 高 32（字号 12，左右 8，如带图标 6）；default 高 44（字号 16，左右 16，圆角 8）；large 高 56（字号 16，左右 24）。mini 高 24（字号 10，左右 4，圆角 2）。
- 类型：default（白底 + `border-color` 边框 + 主文字色）、primary、success、warning、danger、plain（透明底 + 当前类型色边框与文字）、text（无底无框，主色文字）。
- 形状：`round` 圆角 `--kt-radius-max`；`square` 无圆角；`block` 宽度 100%；`icon` 仅图标（方形，圆角按 shape）。
- 状态：按压 = primary 底色变 `--kt-primary-color-active`（亮色叠 10% 黑），success/warning/danger 实心用 `opacity: var(--kt-active-opacity)`，default/plain 底色用 `--kt-active-color`；禁用 opacity 0.5；加载中：前置 loading（CSS 圆环，旋转 0.8s linear，若动画受限则用静态/透明度脉冲），文案保留、不触发 click；选中无。
- 对比度备注：白字在 `#1989fa` 上对比度约 3.2:1（未达 WCAG AA 4.5）；品牌主色由产品规格锁定，不改字号/字重，文档无障碍/FAQ 处注明可覆盖 `--kt-primary-color` 做高对比主题。
- 组合：`icon` 插槽/属性 + 文字；图标与文字间距 4；`ButtonGroup` 非首期，按钮组由使用方用 `Row/Space` 拼装。
- 多端注意：不要用 inset 阴影做边框；loading 图标用内置图标 + transform rotate 动画（小程序/鸿蒙验证 transform 动画，若限制则降级为透明度脉冲）。

**2. Cell / CellGroup `kt-cell` / `kt-cell-group`**
- Cell：最小高 44，上下 padding 10，左右 16（分组内左侧 16），标题字号 14 行高 24（`--kt-text-color`），label 字号 12 行高 18（`--kt-text-color-3`），右侧 value 字号 12 行高 18（`--kt-text-color-2`，最大宽 50% 右对齐单行省略），右侧图标 16（`--kt-text-color-3`）。底部分割线 1px `--kt-border-color`，**从内容左边缘开始**（缩进 16）或整行由 `border` 属性控制。
- 可点状态（`clickable` / 有 click）：按压底色 `--kt-active-color`；右侧自动追加右箭头图标（`arrow-right`，`--kt-text-color-3`）。禁用 opacity 0.5 不可点。
- Group：外上下留白 8（`background-2` 页面底时），`inset` 模式左右边距 16 + 圆角 8 + 裁剪；组标题字号 12，`--kt-text-color-3`，左 16，上下 8。
- 多端注意：最后一行分割线用兄弟选择器不可靠（uvue 伪类有限），由组件根据 index / isLast 属性控制；`inset` 裁剪用 overflow hidden（uvue 支持验证）。

**3. Icon `kt-icon`**
- 消费内置图标集（`packages/icons`），默认尺寸 16（`size` 可传数字/单位），颜色默认继承当前文字色或 `--kt-text-color-3`；`dot` 角标为危险色 8px 圆点。装饰性不响应点击；可点场景热区补足 44。
- 多端注意：**优先 SVG/矢量图标而非 iconfont 字体**（微信小程序字体包体积、鸿蒙字体加载待验证）；若用字体图标，需预加载并处理未加载前的占位尺寸。

**4. Popup `kt-popup`（含 Overlay 能力）**
- 遮罩：`--kt-overlay-color`，淡入淡出 0.2s；内容容器白色（`background`）圆角 8（底部弹层仅上两角 16 或 8，统一取 `--kt-radius-lg`=8，底部弹层建议 16 作为组件级变量 `--kt-popup-radius: 16px` 仅上两角）。
- 位置：center（默认，圆角 8，最大宽 90%）、bottom（宽 100%，圆角上 16，底部 padding 加 `--kt-safe-area-bottom`）、top（上圆角）、left/right（宽 80%，全高）。
- 动效：center 仅淡入 + 轻缩放不放（uvue 保守：仅 opacity）；bottom/top 用 translate 位移 0.3s；left/right 位移 0.3s。进出对称。
- 行为：`close-on-click-overlay` 默认 true；`duration` 默认 0.3（0 为立即）；打开时底层页面不滚动（若各端配置不同，文档标注由使用方设置）；不提供 focus 陷阱（uni-app x 跨端限制，文档标注）。
- 多端注意：fixed 全屏层级与原生导航栏/键盘关系逐端验证；bottom 弹层需避让软键盘（`safe-area-inset-bottom` + 键盘高度由使用方或后续 `keyboard` 支持）。

**5. Toast `kt-toast`**
- 形态：文字型（无底/半透明底，居中，字号 14，白字黑底 `rgba(0,0,0,0.7)` 圆角 8，左右 12 上下 8）；加载型（loading 图标 + 文字，同上底，最小宽 88×88 居中，图标 32，文字 12）；成功/失败型（图标 32 + 文字 12，同上）。圆角 `--kt-radius-lg`。
- 行为：`position: center | top | bottom`（top 距顶 10% 屏高，bottom 10%）；默认时长 2000ms；`forbidClick` 默认 false（不拦截点击），loading 态默认拦截；非遮罩、z-index 2000；出现/消失 0.2s 淡入淡出。
- 状态互斥：同一时刻只有一个 Toast；`show` 新内容替换旧的并重置计时；`showLoading` 不自动关闭，需 `close` 或 `allowClear`。
- API 对齐 Vant：支持函数式 `showToast` / `showLoadingToast` / `showSuccessToast` / `showFailToast` / `closeToast`（跨页面全局实例，具体注册由开发定）。
- 多端注意：全局函数式 Toast 需在 App/H5 有全局挂载点、小程序各页面需挂载组件或根级实例 —— 明确二选一并写入文档；层级不得被原生 Tabbar/导航栏遮挡（逐端验证）。

**6. Dialog `kt-dialog`**
- 结构：遮罩（同 Popup，overlay 色）+ 面板：max-width 320（宽 100% 减左右 16）、圆角 8、白底；标题字号 20 行高 24、`--kt-text-color`、600、上 16；正文 14 行高 20、`--kt-text-color-2`、上下 16；按钮行高 48，顶边框 1px `--kt-border-color`，左右平分、中缝 1px 边框；确认按钮主色、取消按钮 `--kt-text-color-2`；`confirm-button-color` / `cancel-button-color` 可覆盖。
- 状态：主按钮加载中禁用并显示 loading；`before-close` 可拦截关闭；`close-on-click-overlay` 默认 false（与 Popup 不同，防误触）；圆角按钮模式（后续）。
- 函数式 `showConfirmDialog` / `showDialog` 与组件式并存（Vant 4 对齐）。
- 多端注意：与 Toast 同（全局实例挂载点）。

### 阶段 B（布局与展示，8）

**7. Layout Row / Col `kt-row` / `kt-col`**
- Row：flex 横向、`flex-wrap: wrap`；`gutter` 为列间距（水平左右各一半负边距）、`justify` = start/center/end/space-around/space-between、`align` = top/center/bottom。
- Col：`span` 0~24 栅格（默认内容自适应宽度 100%）；`offset` 0~24；`gutter` 由 Row 注入。
- 多端注意：负边距在 uvue 需验证（备选：Row 用 `gap` 或列内 padding 方案 —— 若负边距不可用，改为 Row 不加负边距、Col 左右 padding gutter/2 并由 Row 加左右 -gutter/2 的等价格式；逐端验证后定）。无状态/交互。

**8. Space `kt-space`**
- flex 行/列（`direction="row|column"`），子项间距 `size`（默认 8，支持 small=4 / default=8 / large=12 或数字），实现为 flex + `gap`（uni-app x 不支持 render 函数/JSX 包裹子项，不做子项 margin 注入）；支持 `align`（start/center/end/baseline）与 `wrap`；纯装饰，无交互。
- 多端注意：`gap` 官方兼容 = Web 全版本、App 蒸汽模式 HBuilderX 5.33+（VDOM 不支持）。**App 5.26 及以下（含 VDOM）间距为 0** → 文档标 B 级差异并给替代（Row/Col gutter 或自加 margin），推荐工具链基线 HBuilderX 5.33+。

**9. Typography / Text `kt-text`**
- 类型：`primary`（主色）、`success`、`danger`、`warning`、`secondary`（`--kt-text-color-2`）、`plain`（`--kt-text-color-3`）、`disabled`（`--kt-text-color-4`，或 opacity 0.5）。`type="strong"` 600、`type="italic"` 斜体（uvue 斜体兼容性验证，不支持时降级不倾斜并在文档标注）。
- 属性：`size`（xs~xxxl 或数字）、`line-clamp` 单/多行省略（多行省略 uvue 支持有限 → 首期支持单行省略 + `word-break: break-all`，多行以行数限制+overflow 的兜底并在文档标注）、`tag` 渲染为不同标签（view/text，uni-app x 中统一 `text` 与 `view` 语义）、`color` 自定义。
- 无障碍：保持文本可选择（小程序/App 选择能力有限，标注）。

**10. Divider `kt-divider`**
- 水平线 1px `--kt-border-color`，左右 margin 16（可 `--kt-divider-margin` 覆盖），文字区字号 12、`--kt-text-color-3`、左右 8；`dashed` 虚线（uvue 支持验证，降级实线）；`vertical` 竖线高 1em，左右 margin 8。纯装饰不拦截事件。

**11. Tag `kt-tag`**
- 尺寸：默认高 20（字号 12，左右 4，单行），large 高 32（字号 14，左右 8，圆角 4）；`round` 胶囊形；颜色类型 primary/success/danger/warning，另支持 default。**两态对齐 Vant 4**：`plain=false`（默认，实心）= 类型实色底 + `--kt-white` 白字（default 用 `--kt-background-3` 底 + `--kt-text-color-2` 字）；`plain=true`（空心）= 透明底 + 1px 边框 + 类型文字色（default 用 `--kt-border-color` 边框 + `--kt-text-color-2` 字）；`closeable` 带 12px 关闭图标（热区补足）。
- 无按压态（不可点默认）；`clickable` 时按压 opacity 0.6。暗色沿用暗色 token（实心类型底色同亮色，default 实心底用暗 `background-3`）。**`*-light` 浅底 token 不在 Tag 消费**，保留给后续 Alert/Notice 等；不新增 Tag 第三态 `light`。

**12. Badge `kt-badge`**
- 独立 `kt-badge` 内容：背景 danger（`color` 可覆盖）、白字、字号 12、高 16、左右 4、圆角 max（胶囊）或 50%（`dot` 为 8×8 圆点）；`max` 上限超出显示 `99+`；可点击时热区 44。
- 作为容器装饰：包裹子元素，绝对定位右上角偏移 translate(50%, -50%)；容器需 relative。暗色背景保持 danger 色不变，文字白。

**13. Image `kt-image`**
- 尺寸由外部样式/宽高属性决定；`fit` = fill / contain / cover / none / scale-down；圆角 `radius` 默认 0（可传 4/8/max）；`round` 圆形。
- 状态：加载中显示 `--kt-background-3` 占位 + 可选 loading 图标；加载失败显示占位（`error` 插槽 / error 图标 `--kt-text-color-3` 32px + `--kt-background-3` 底）；暗色占位用 `background-3`（暗）；懒加载（`lazy-load`）由开发按端可用能力启用，不可用时文档标注。
- 多端注意：object-fit 支持情况逐端验证；不支持时降级为等比缩放。

**14. Empty `kt-empty`**
- 居中，纵向排列：插画（默认空态插画，展示 120×120，`image-size` 可调）→ 间距 8 → 描述文字 14 `--kt-text-color-3`（默认「暂无数据」）→ 间距 16 → 底部插槽（默认按钮由使用方提供）。最小上下 padding 32。`image` 可替换图片/插画，`description` 文案可改。
- **默认空态插画（v1 已交付 2026-12-22；产品侧定：不用灰底占位、不沿用 Vant 空态图）**：透明底 PNG，画板 120×120，亮/暗各一套 2x/3x：
  - `packages/components/uni_modules/kite-ui/static/empty/empty-light@2x.png`（240）、`empty-light@3x.png`（360）
  - `packages/components/uni_modules/kite-ui/static/empty/empty-dark@2x.png`（240）、`empty-dark@3x.png`（360）
  - 设计源：`docs/design/tools/gen-empty-illustration.py`（改图先改脚本再重新生成，不手改 PNG）。
  - 构图：开口托盘内插一张倾斜 8° 的内容卡片 + 浮动圆点；主色仅两处点缀（卡片圆点 + 右上浮点）。中性、克制，贴合 Vant 4 语境。
  - 插画调色板（仅资源生成色，不进组件 token）：亮 — 阴影 #f0f2f5、盒体 #f7f8fa、描边 #e3e6ec、内壁 #e9ecf1、卡片 #ffffff、卡片线 #e3e6ec、主色点 #1989fa、软点 #d9dde4；暗 — 阴影 #1c1c1e、盒体 #2c2c2e、描边 #3a3a3c、内壁 #1c1c1e、卡片 #333336、卡片线 #48484a、主色点 #3b9bff、软点 #48484a。
  - 主题切换：Empty 按当前主题自动选择 light / dark 资源（由 ConfigProvider 主题驱动，不用 CSS filter/着色）；用户传 `image` 或 `#image` 时完全替换默认插画（仍按 `image-size` 默认 120 展示）。
  - 资源选型：默认引用 `@3x`（360 文件显示 120，~16KB）；`@2x` 供低倍率/体积敏感场景；透明 PNG 经 `<image>` 加载，无 SVG/字体依赖。
  - 验收：白底页面（#fff）与暗底（#000 页面底 / #1c1c1e 卡片）下轮廓清晰；120×120 展示不糊；暗色不出现白底方块。
- 暗色：描述文字用 `--kt-text-color-3`（暗色自动取值 `#6c6c70`）。

### 阶段 C（导航与容器，6）

**15. Grid / GridItem `kt-grid` / `kt-grid-item`**
- Grid：flex wrap；`column-num` 默认 4；`gutter`（水平/垂直）；`border` 外框 + 内部分割线 1px `--kt-border-color`（右侧/下侧）；`clickable` 时按压底色 `--kt-active-color`；`square` 高度 = 宽度（方形模式，尺寸计算避免 DOM 测量 → 用百分比/固定推算，逐端验证）。
- GridItem：内容居中，图标 28（`--kt-text-color`）、文字 12（`--kt-text-color-2`）上下 8、间距 4（Vant 图标 28 + 文字 12），垂直 padding 10，无边框时上下间距 8。可用插槽自由填充。
- 多端注意：无 border 时 item 背景透明；square 模式若无法纯 CSS 实现则标注为 B 级差异（默认 4 列时可用 `width: 25%` + 高度由最小 88 固定代替）。

**16. Collapse / CollapseItem `kt-collapse` / `kt-collapse-item`**
- 容器：白底（`background`），`border` 属性时上下外框 1px 分隔；accordion 模式 `v-model` 为单一 name。
- 标题行：最小高 44，上下 10，左右 16；标题 14 `--kt-text-color`；右侧箭头图标 16 `--kt-text-color-3`，展开时旋转 180°（0.3s）；`title-disabled` 灰显 0.5；`is-link=false` 不显示箭头。
- 内容：字号 12、行高 1.5、`--kt-text-color-2`，左右 16 下 12；展开动画：高度无法动画（uvue 不能自动高度动画）→ 采用「内容渐显 0.2s + 整体显隐」或 max-height 固定值方案，由开发按端可行性二选一并写入文档；首期接受无高度展开过渡（标注 B 级差异）。
- 点击反馈：标题行按压底色 `--kt-active-color`；展开/收起事件 `open`/`close`/`change`。

**17. Sticky `kt-sticky`**
- 吸顶（`position: sticky`，top 由属性指定 px）；`offset-top` 默认 0；`z-index` 默认 99；`background` 属性透传（使用方给不透明底色，防止透出下方内容）；`container` 边界由父级 overflow 或开发按端实现，不支持时文档标注。
- 多端注意：`position: sticky` 在小程序/H5/App/鸿蒙的支持需逐端验证；不支持端降级为 normal 文档标注（B 级）。无按压/禁用态。

**18. NavBar `kt-navbar`**
- 高度 46 + 顶部安全区（`--kt-safe-area-top`，通过 `safe-area-inset-top` 属性启用）；`fixed` 占位；白底（`background`）+ 底部 1px `--kt-border-color`（`border=false` 可关）；标题 16（`font-size` 可调，`--kt-font-weight-medium`）`--kt-text-color`，居中单行省略。
- 左右：`left-icon`（默认返回箭头，16，热区 44）、`left-text` 12、右侧 `right-icon`/`right-text` 12，左右内边距 16，边距与标题不重叠（左右两侧 max 宽均分）；`title` 超长省略。
- 固定导航栏避免动态测高（不做微滚动透明渐变，v1 不做）。
- 多端注意：顶部安全区在 H5/小程序/App/鸿蒙的取值为 0 或 env 支持不一，逐端验证；`fixed` 时占位高度由 46 + 安全区算出，安全区为 0 的端保持一致。

**19. Tabs / Tab `kt-tabs` / `kt-tab`**
- 标题栏：高 44，白底 + 底部 1px `--kt-border-color`（`border=false` 可关）；标签项文字 14 `--kt-text-color-2`，选中 `--kt-text-color` + 字重 500 + 指示条（高 3、宽约文字宽、圆角 999、主色）；**首期布局（2026-12-22 定）**：标签等宽均分（`flex: 1`）、不换行、不横向滚动；指示条静态跟随选中项（不做 0.2s 位移过渡，可选 0.2s 透明度淡入）；单屏建议 ≤ 5 个标签，超出时文档指引改用其他导航结构；每条 padding 左右 12、行高 44；`dot` 提示红点；`disabled` 标签 opacity 0.5 不可点。横向滚动与指示条位移动效列为 v2（当前标 B 级差异：无横向滚动 / 无位移动效）。
- 内容：`kt-tab` 内容区（受 `animated` 控制切换过渡 0.2s 淡入或滑动；`swipeable` 手势在 uni-app x 跨端首期不做，仅 onClick 切换，文档标注）；`lazy-render` 默认 true；`sticky` 吸顶（依赖 Sticky，按端可用性）。
- 交互：点击标签切换 → `change`/`update:modelValue`；内容不重复挂载已渲染标签（懒渲染）。

**20. Tabbar / TabbarItem `kt-tabbar` / `kt-tabbar-item`**
- 容器：高 50 + 底部安全区（`--kt-safe-area-bottom`，`safe-area-inset-bottom` 属性）；默认白底 + 顶部 1px `--kt-border-color`；`fixed` 时占位；`z-index: 200`；`border=false` 可关；`route` 路由模式可选（H5/小程序/App 路由差异大，首期默认 `v-model` 受控 + `route` 可选，逐端验证后文档标注）。
- Item：图标 22 + 文字 10（行高 1.2，间距 2），默认 `--kt-text-color-3`，选中主色；`dot` 8px 红点；`badge` 用 Badge 组件（字号 10、高 14、`--kt-font-size-xs` 或 10px）；无图标纯文字允许；未读角标不遮挡图标（右上偏移）。
- 交互：点击切换 → `change`/`v-model`；支持 `before-change` 拦截（返回 false 不切换）；按压 opacity 0.6；`name` 必填。
- 多端注意：原生 tabBar 与组件 Tabbar 是两套方案（原生不可自定义样式），文档首页须说明「自定义 Tabbar 用 kt-tabbar，需隐藏原生 tabBar」；固定定位底部安全区逐端验证。

## 6. 落地约定与待实测回填项（2026-12-22 架构师已确认）

已定稿：
1. **token 真源/产物**：`packages/components/uni_modules/kite-ui/theme/tokens.json`（`light`/`dark`，key 带 `--kt-`）→ `vars.scss` + 文档站 `kt-tokens.css`（详见第 1 节）。
2. **主题机制**：ConfigProvider `theme="light|dark|auto"` 根节点 class 整组替换，不用 `:root` 押注；内联 style 作退化；`@media (prefers-color-scheme: dark)` 仅 Web 兜底。
3. **冻结**：第 2 节基础 token / 亮暗两套取值 v1.0 冻结；阶段 B/C 组件级变量随组件启动补齐；基础 token 只增不改名。
4. **图标**：30 个图标清单与尺寸档位见第 5 节图标规范；形态定为 **A（iconfont：ttf base64 + `uni.loadFontFace`，`color` 任意、可 rotate）**，B（`src` 图片回退，仅 8 个预设色版）保留为字体加载失败兜底；30 个图标已产出（`packages/icons/icons.json`）；`loading` 为 CSS 圆环特例（无字形）。
5. **视觉验收**：第 4 节全局交互规则 + 第 5 节 20 组件规范已于 P0 一次性给齐，可直接作为各阶段验收单；阶段 A 已按规范实现。

高级开发回填（2026-12-22，级别：**官方文档/兼容表已核实，真机未测** —— 首轮真机验收时复测，不符则改 B 级标注或走已留降级方案）：
- **CSS 变量**：官方 CSS 方法页确认 App 平台 4.71+ 支持自定义 CSS 变量（蒸汽模式 5.25+ `useComputedStyle`），hello 官方示例在用；组件全部 `var(--kt-*)`，安全区带 0px 兜底。真机待测。
- **选择器/主题**：官方选择器页确认 `page` 全平台支持（蒸汽模式 App 支持 `page`），App 仅支持类选择器；未用 `:root`。因 2.0 样式隔离下组件不能引用全局 class，ConfigProvider 额外输出全量 `--kt-*` 内联 style（双保险）。真机待测。
- **安全区**：官方提供全平台 `--uni-safe-area-inset-*`（4.52+）；`--kt-safe-area-top/bottom` 默认写为 `var(--uni-safe-area-inset-*, env(safe-area-inset-*, 0px))`，允许壳层用固定 px 覆盖 `--kt-safe-area-*`。真机待测。
- **动效**：官方兼容表列 transition 支持（Web 4.0 / Android 3.9 / iOS 4.11 / 鸿蒙 4.61；蒸汽 5.21/5.11/5.0），transform rotate/translate、box-shadow、opacity 均支持；Popup 用 opacity + translateX/Y，Dialog/Toast 用 opacity，Loading 用 CSS ring + rotate keyframes；若 rotate 受限则静态图标。真机待测。
- **Toast/Dialog 挂载**：uni-app x 无全局视图层（App/H5 也无全局实例挂载点），定为「页面挂载 host + 模块级 reactive state」：各页放 `<kt-toast/>` / `<kt-dialog/>`，函数式写共享状态；Dialog 同时支持组件式 `v-model:show`（`props.show` 优先）；文档须写明函数式需挂 host。
- **字体图标**：不等 `@font-face`（App 平台伪元素不可用，字体图标需 unicode 直显），改用 `uni.loadFontFace`（Web/微信小程序/Android/iOS/鸿蒙兼容表支持；Android 不支持 woff/woff2 → 用 ttf；base64 4.33+）；失败回退 `src` 图片。真机待测。
- **口径确认（2026-12-22，已写入第 4/5 节）**：Button 实心按压主色用 `-active`、success/warning/danger 用 opacity 0.6 不换底；Button 字号维持 mini 10 / small 12 / default+large 16（600）；`loading` 图标为 CSS 圆环；对比度约 3.2:1 的事实写进文档备注。

阶段 B 回填（2026-12-22，8 个组件已提交 main 4a7bdac，未新增 token）：
- **Space `gap`**：官方兼容表 gap = Web 全版本、App 蒸汽模式 HBuilderX 5.33+，VDOM 不支持；本机 5.26 → 实现在 App 5.26 及以下间距为 0。定稿：接受 flex + `gap`，不做子项包裹（uni-app x 无 render 函数/JSX）；文档标 **B 级差异**（App 5.26 及以下 / VDOM 间距为 0），替代方案 Row/Col gutter 或自加 margin；工具链基线推荐 HBuilderX 5.33+。
- **Tag 色彩**：按 Vant 4 两态实现（实心 / 空心，见第 5 节 Tag）；`--kt-primary-color-light` / `--kt-danger-color-light` / `--kt-warning-color-light` 阶段 B 无组件消费，**保留**给后续 Alert/Notice 等，不在 Tag 加第三态 light。
- **Empty 默认插画（2026-12-22 产品侧定）**：不用灰底占位；已交付透明底 PNG 亮/暗各一套（120×120 展示，2x=240 / 3x=360）至 `static/empty/`，设计源 `docs/design/tools/gen-empty-illustration.py`；Empty 按主题切换 light/dark 资源，默认展示 120（`image-size`），`image` / `#image` 可替换。已接入（01ef8d0，见阶段 C 回填）。
- 待真机项（文档核实 · 真机待测）：Text italic 斜体、Divider `dashed`（border dashed 在 ucss）、Badge absolute + translate(50%,-50%)、Image `@load`/`@error`/mode 映射/lazy-load、Row/Col 负边距 gutter；真机跑通后回填。

阶段 C 交付回填（2026-12-22，6 组已提交 0071119，未新增 token；Empty 插画接入 01ef8d0）：
- **Empty 插画接入（01ef8d0）**：默认 120×120（`image-size` 默认 120、可调），默认引用 `/uni_modules/kite-ui/static/empty/empty-{light,dark}@3x.png`（@2x 随资源备用）；`ktGlobalConfig.resolvedTheme` 由 ConfigProvider 写入解析后的 light/dark（含 auto 跟随系统结果），Empty 据此切换 light/dark 资源，不用 CSS filter；`image` 属性 / `#image` 插槽完全替换默认插画（插槽优先）；原灰底占位与图标已删。待真机：uni_modules 下 static 路径（App / 微信小程序）解析、120 展示清晰度（像素/渲染）。
- **Space / Tag / Text**：Space 按 owner 基线 HBuilderX ≥ 5.33 写为「支持（需 5.33+ 基线）」，旧版给 Row/Col gutter 或 margin 替代；Tag 保持两态；Text 单行 ellipsis、多行不截断、italic 待真机验证。
- **兼容性说明统一口径**：各组件页写「代码已实现，待真机验收 / 文档核实 · 真机待测」。
- **API 差异唯一清单**：`packages/components/README.md`「与 Vant 4 的 API 差异（首期）」（11 条，commit c21f653，架构师已接受）是 API 行为差异的唯一维护处，本规范不重复维护；组件兼容性表与组件页只引用条目编号与现象（如 #3 Tabs 标 B 级、#6 Sticky 不支持端降级 B 级、#7 Grid 百分比 padding 待实测、#8 Space 需 HBuilderX ≥ 5.33 基线、#10 Empty 默认自绘插画与 image/slot 替换），细节以该节为准。
- **阶段 C 设计结论（2026-12-22，已按结论对齐实现）**：① Tabs 首期等宽均分标签、不横向滚动、指示条静态跟随（高 3 / 圆角 999 / 主色）并加 0.2s 透明度淡入（非硬要求，不支持 animation 的端直接静态显示）；横向滚动与位移列 v2，并标 B 级差异；单屏建议 ≤ 5 个标签，超出改用其他导航结构（README 差异表已补）；② Grid `square` 用 `padding-top: 100%` + `min-height: 88px` 兜底（百分比 padding 不生效端不塌成 0），仍列真机验证项；③ Sticky / Tabs sticky 不支持端降级为普通流（B 级、文档标注）；④ Collapse 箭头展开 rotate 180° + 内容 `v-if` 显隐 + 0.2s 透明度渐显，不做高度动画（B 级差异、文档标注）；⑤ Tabs/Tabbar/Grid 1px 边框拼接、Tabbar 角标定位（Badge 偏移）按规范；⑥ NavBar/Tabbar `fixed` 占位高度 = 46px + `--kt-safe-area-top` / 50px + `--kt-safe-area-bottom`。
- **阶段 C 待真机实测项**（文档核实 · 真机待测）：`position: sticky`（Sticky、Tabs sticky）；NavBar/Tabbar `fixed` + 占位 + 安全区；Grid `square` 的 `padding-top: 100%`；Grid 边框线拼接；Collapse 箭头 rotate；Tabs 等宽布局（无横向滚动、无指示条位移，B 级）；Tabbar 角标定位；Collapse 高度展开动画（uvue 不支持自动高度动画时的定稿方案）。

仍待阶段 B/C 或真机回填：
- 真机复测上述 CSS 变量 / 选择器与内联 style / 安全区 / transition+rotate / loadFontFace / Tabs·Tabbar / Grid / Collapse / Sticky 在 Android、iOS、HarmonyOS next、Web/H5、微信小程序的实际情况；
- `line-clamp` 多行省略、Tabs 横向滚动与指示条位移动效（v2）；
- 系统「减少动态效果」读取能力；
- 组件 API 因 uni-app x 限制需偏离 Vant 的项（如 `custom-class` → `externalClass`），以开发定稿写入文档。

## 7. 文档站视觉与信息架构

- 结构对齐 Vant 4：首页（定位一句话 + 亮点 + 快速上手 + 20 组件索引）→ 快速开始（安装/引入/easycom/多端配置）→ 主题定制（`--kt-*` 变量表 + 本页所有变量可调试）→ 暗黑模式 → 国际化 → 组件（分「基础」「布局」「导航」对应阶段 A/B/C，与 Vant 的「基础/反馈/展示/导航/表单/业务」保持分组命名但首期只有三组）→ 更新日志 → FAQ → 贡献指南 → 兼容性。
- 每组件页固定结构：标题 + 一句话简介 + 多端演示（同源 demo 实机截图或可运行 demo，标注端）→ 代码示例（亮/暗切换）→ Props → Events → Slots → 方法 → CSS 变量 → 五端兼容性表格 → 「与 Vant 4 的 API 差异」链接到 `packages/components/README.md` 对应条目（不另维护副本）→ 常见问题（可选）。
- 文档站视觉：主色 `#1989fa`、正文 `#323233`/`#646566`、页面底 `#ffffff`（文档站可用 `#f7f8fa` 区块交替）、侧栏宽 260、内容最大宽 1080、代码字号 13/14、圆角 8、阴影 `--kt-shadow-sm`；文档站为 Web 独立实现，不受 uvue 限制，但 token 值与组件库保持一致。
- 演示区五端标记：每示例右上角五个圆点/标签（Android / iOS / 鸿蒙 / Web / 微信），支持=实心主色、差异=虚线、需说明=灰点 + 悬浮/点击说明；页面底部兼容性表格列 5 端 + 说明列；B 级差异条目引用 README 差异表编号，不在组件页重写差异详情。
- 品牌标识：Kite UI Logo（风筝图标 + 横向锁排，亮/暗）见 `docs/design/logo/README.md`；文档站导航/favicon 资源已在 `packages/docs/public/`。
- 组件在线预览与 Vant 式组件页模板见 `docs/design/docs-online-preview-spec.md`（每示例卡片 = 预览 iframe（H5 demo）+ 代码；API 表 + 五端兼容表）。

## 8. 交付清单

- [x] 基础 token 表（亮/暗双套）
- [x] 全局交互规则
- [x] 阶段 A 6 组件规范
- [x] 阶段 B 8 组件规范
- [x] 阶段 C 6 组件规范
- [x] 文档站视觉与信息架构
- [x] 与架构师对齐 token 落地方式与暗色机制、交付顺序
- [x] 首期图标清单（30 个）与尺寸档位
- [x] 规范入仓 `docs/design/kite-ui-design-spec.md`
- [x] 高级开发回填（文档级）：变量/选择器/安全区/动效/字体图标/Toast·Dialog 挂载/口径偏差（第 6 节）
- [x] 按回填更新图标形态（iconfont 优先 + src 回退）与 Button/loading 差异
- [ ] 真机验收复测五端上述项并回填，不符处改 B 级标注
- [x] 阶段 B 回填（Space gap B 级、Tag 两态、Empty 默认插画）
- [x] kt-empty 默认空态插画：透明 PNG light/dark 2x+3x（static/empty/）+ 设计源脚本 gen-empty-illustration.py
- [ ] 高级开发接入 Empty 默认插画后真机确认亮/暗切换与 120 展示清晰度
- [x] 阶段 C 回填（Empty 接入 01ef8d0、Space 基线口径、Tabs 首期静态指示条/无横向滚动、Grid square 兜底、待真机项清单）
- [ ] 阶段 B/C 真机实测项（sticky、Grid square 百分比 padding、NavBar/Tabbar fixed+安全区、Collapse 箭头与高度展开、Tabbar 角标、Tabs 等宽、line-clamp 多行）回填
