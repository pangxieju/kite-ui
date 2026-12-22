# kt-form / kt-field 视觉与交互约束（对齐 Vant 4.10.2 Form / Field）

版本：v1（2026-12-23）· 设计：UI交互设计师 · 适用：issue #7（二期表单基座）
依据：Vant 4.10.2 源码/CSS（`es/field/index.css` 变量与规则、`es/form/Form.mjs` props）+ `docs/design/vant-pixel-parity-spec.md` §1–§2。
用途：给架构师 API 设计的视觉约束 + 给高级开发实现的像素规格；与 API 冲突处以 Vant 行为为准，视觉值以本文件为准。

## 1. 组件结构

```
kt-form
└── kt-field（= Cell 行 + 标签 + 输入区 + 错误信息）
     ├── label（左/中/右/上；可带 required * 与 #label 插槽）
     └── value 列
         ├── body：left-icon? · input/textarea · clear? · right-icon? · button?
         ├── word-limit（show-word-limit 时，右对齐）
         └── error-message（校验失败/show-error 时）
```

- `kt-field` 复用 `kt-cell` 的度量：`min-height: 44px`、上下 padding 10、左右 16、底部 1px `--kt-border-color` 分割线（从内容左缘缩进 16，`border=false` 时不显示）、背景 `--kt-background-2`（亮 `#fff` / 暗 `#1c1c1e`）。
- `size="large"`（可选）：上下 padding 12、标题/输入 16px、行高 22（对齐 Vant Cell large：`--van-cell-large-vertical-padding: 12px`、large title 16、value inherit）。
- 不得用绝对定位/固定高度承载错误信息（错误出现时行高自然增长，不遮挡相邻行）。

## 2. 度量与颜色（亮色，Vant 4.10.2）

| 项 | 值 | 来源/说明 |
| --- | --- | --- |
| 行高/内边距 | min-height 44；padding 10 16 | Cell 基础（与 Vant Field 一致） |
| 标签宽 | **6.2em = 86.8px @14px**（默认；`label-width` 可覆盖；uni-app X 不支持 em 时按 `fontSize×6.2` 计算为 px，默认 87px） | `--van-field-label-width: 6.2em` |
| 标签与输入区间距 | 12px | `--van-field-label-margin-right: 12px` |
| 标签字号/行高/色 | 14 / 24 / `--kt-text-color` `#323233` | Field label |
| 标签对齐 | `left`（默认）/ `center` / `right` / `top`；top 时标签宽 100%、`margin-bottom: 4px` | `.van-field__label--*` |
| 必填星号 | `*` 在标签前，`margin-right: 2px`，色 `--kt-danger-color` `#ee0a24` | `--van-field-required-mark-color` |
| 输入文字 | 14 / 24，`--kt-text-color` `#323233`；`input-align` left/center/right | Field control |
| 占位符 | `--kt-text-color-2` `#969799` | `--van-field-placeholder-text-color` |
| 错误态文字/占位 | `--kt-danger-color` `#ee0a24`（文字与 placeholder 都变红；**不改边框/底色**） | `.van-field__control--error` |
| 错误信息 | **12px**，行高 18，色 `--kt-danger-color` `#ee0a24`；在输入区下方（value 列内，左/中/右对齐由 `error-message-align` 控制）；无额外 margin | `--van-field-error-message-font-size: 12px` |
| 清除图标 | **18px**，色 `--kt-text-color-3` `#c8c9cc`（gray-5）；右侧负 margin 8 + 左右 padding 8（热区≥34×44） | `clear-icon-size: 18px` |
| 左右图标 | 18px；左图标色继承文字、`margin-right: 4px`；右图标色 `--kt-text-color-2` `#969799` | `--van-field-icon-size: 18px` |
| 字数统计 | 12 / 16，色 `--kt-gray-7` `#646566`，`margin-top: 4px`，右对齐，格式 `当前/上限` | `--van-field-word-limit-*` |
| 文本域 | `min-height: 60px`，字号 14/24，`autosize` 可自动增高 | `--van-field-text-area-min-height: 60px` |
| 禁用 | 标签/输入/占位统一 `--kt-text-color-3` `#c8c9cc`；**整行不套 0.5 透明度**（Vant Field 用颜色表达禁用，不做整体 opacity） | `--van-field-disabled-text-color` |
| 只读 | 外观同正常态（可聚焦复制），不置灰 | Field readonly |
| 按钮插槽（#button） | 左内边距 8 | `.van-field__button` |

- 输入框本体：透明底、无边框、无内边距（`padding:0; border:0; background:transparent`），由 Cell 行承载边框与底色——不要在 input 上再画一层边框。
- 行分割线：`border` 默认 true；`border=false` 无底线；分割线从左侧内容 16px 缩进处开始（与 Cell 一致）。
- 背景：行底 `--kt-background-2`（亮 `#fff` / 暗 `#1c1c1e`）；页面底 `--kt-background`（亮 `#f7f8fa` / 暗 `#000`）。

## 3. 错误态视觉规则（重点）

1. **只变文字与提示，不变容器**：错误时 input 文字/placeholder → `#ee0a24`，下方出现 12px 红色 error-message；**不加红边框、不加浅红底、不加图标**（Vant Field 无这些）。
2. **错误信息位置**：在 value 列内、body 之后；标签左对齐时与输入左缘对齐；`label-align=top` 时占满整行宽度；`error-message-align` left/center/right 控制文本对齐（默认 left）。
3. **显示/隐藏**：
   - Form `show-error` 默认 `false`（提交/触发校验失败且 `show-error=true` 才在 Field 下方显示错误）；Field 自身 `error-message` 手动传入时按 `show-error-message`（默认 true）显示。
   - 错误出现时行高增加 18px（错误行），相邻行下移；错误消失时行高恢复，不保留空白占位。
   - `show-error=false` 时校验仍阻止提交，但**不显示红色文案**（由业务用 Toast 等反馈；组件不自造提示）。
4. **触发时机**（`validate-trigger` 默认 `onChange`）：输入/失焦触发校验后更新错误态；清除（clear）后按新值重新校验。
5. **禁用/只读不显示错误**：disabled/readonly 字段不参与校验，不渲染 error-message。

## 4. Form 级布局与 props 视觉约束

| Form prop | 默认 | 视觉约束 |
| --- | --- | --- |
| `label-width` | `6.2em`（≈87px @14px） | 所有子 Field 继承（Field 自身 `label-width` 可覆盖）；数值型按 px 处理，字符串支持 px/em（em 按 14px 换算） |
| `label-align` | `left` | `left/center/right/top`；子 Field 可覆盖；top 时标签独占一行（`margin-bottom:4px`） |
| `error-message-align` | `left` | `left/center/right`；子 Field 可覆盖 |
| `show-error` | `false` | true 时校验失败在对应 Field 下方显示错误文案；false 只阻止提交不显示文案 |
| `show-error-message` | `true` | false 时任何 Field 都不渲染错误文案 |
| `scroll-to-error` | `false` | 视觉无要求（行为）；开启时滚动到首个错误 Field，顶部留 12px 余量，不遮住 Field |
| `validate-trigger` | `onChange` | 视觉时机：错误出现/消失不得引起横向跳动 |

- Form 不渲染额外容器样式（无卡片/无 padding），由使用方用 `kt-cell-group inset` 或页面容器包裹；Form 内 Field 间距 = Field 自身行高（无额外 gap）。
- 提交按钮不在 Form 内（由使用方放 `kt-button`，建议与最后一行间距 16px、block 通栏或按场景）。
- 插槽：`kt-field` 支持 `#label`、`#input`、`#left-icon`、`#right-icon`、`#button`、`#extra`；自定义 `#input` 时仍应用输入区 14/24 与错误色约束由使用方负责，组件只负责 label/error/word-limit 布局。

## 5. 暗色（跟随 ConfigProvider）

| 项 | 亮 | 暗 |
| --- | --- | --- |
| 行底 | `#ffffff`（background-2） | `#1c1c1e` |
| 页面底 | `#f7f8fa`（background） | `#000000` |
| 分割线 | `#ebedf0` | `#3a3a3c` |
| 标签/输入 | `#323233` | `#f5f5f5` |
| 占位/右图标 | `#969799`（text-2） | `#707070` |
| 禁用/清除图标 | `#c8c9cc`（text-3） | `#4d4d4d` |
| 错误文字/提示/必填星号 | `#ee0a24`（danger） | `#ff4d55` |
| 字数统计 | `#646566`（gray-7） | `#707070` |

## 6. 与架构师 API 设计的对接约束（必须保留的视觉相关 props）

- **Form**：`label-width`、`label-align`、`error-message-align`、`show-error`、`show-error-message`、`scroll-to-error`、`validate-trigger`；方法 `validate(name?)` / `resetValidation(name?)` / `submit()`；事件 `submit` / `failed`。
- **Field**：`v-model`、`name`、`label`、`label-width`、`label-align`、`required`、`rules`、`type`（text/number/digit/tel/password/textarea 等）、`placeholder`、`maxlength`、`show-word-limit`、`clearable`、`clear-trigger`、`clear-icon`、`left-icon`、`right-icon`、`border`（默认 true）、`size`（normal/large）、`disabled`、`readonly`、`input-align`、`autosize`、`error`（受控布尔）、`error-message`、`error-message-align`、`show-error-message`；事件 `update:modelValue`、`focus`、`blur`、`clear`、`click-left-icon`、`click-right-icon`。
- 多端实现约束（uni-app X）：只用 flex + 常规盒模型 + `var(--kt-*)`；不用 CSS Grid、`em` 可改 px 计算、不用 `position:absolute` 承载错误文案；输入用 `<input>`/`<textarea>` 原生组件（H5 密码 type=password、tel/digit 键盘类型差异按端标注）。

## 7. 视觉验收清单（构建后按 Vant 4.10.2 对照）

- [ ] 默认 Field：行高 44、padding 10 16、底边 1px 从 16px 缩进；label 宽 87px（6.2em）、margin-right 12、14/24 `#323233`；输入 14/24；占位 `#969799`。
- [ ] 必填星号：标签前 `*`，margin-right 2、`#ee0a24`。
- [ ] label-align 四档（left/center/right/top；top 标签 100% 宽 + mb 4）。
- [ ] clear 图标 18px `#c8c9cc`、点击热区≥44；左右图标 18px、右图标 `#969799`。
- [ ] 错误态：input/placeholder 变 `#ee0a24`、error-message 12px `#ee0a24` 在输入下方；**无红框/无浅红底**；行高 +18；对齐可配；无横向跳动。
- [ ] show-error=false 不显示错误文案；show-error-message=false 全不显示；disabled/readonly 不显示错误。
- [ ] show-word-limit：`n/max` 12/16 `#646566` 右对齐 mt 4。
- [ ] textarea min-height 60、autosize；disabled 颜色 `#c8c9cc` 无整体 opacity；暗色按 §5。
- [ ] 与 Vant Field/Form 同 360 视口截图对照：几何 ±1px，字号/行高/颜色/圆角/图标尺寸 0 容差（规范 §1.2）。
