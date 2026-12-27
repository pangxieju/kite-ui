// Kite UI documentation component metadata (single source for sidebar, overview cards and component pages).
// Field reference:
//   id            route segment: /components/<id>
//   name / zh     English + Chinese display names
//   tags          component tags (kebab-case, easycom)
//   category      basic | feedback | display | navigation
//   summary       one-line description (zh)
//   apiTypes      paths (relative to packages/components/uni_modules/kite-ui/components) whose *Props interfaces are parsed for the Props table
//   events/slots/methods/cssVars  curated API tables (props are auto-extracted from apiTypes)
//   example       minimal usage snippet shown at the top of the page
//   demoPage      demo page route inside packages/demo
//   status        default status label for the five-platform compatibility table
//   compatNotes   per-platform known differences/risks (B-level candidates)

export const KITE_STATUS = "代码已实现，待真机验收（文档核实 · 真机待测）";
export const KITE_STATUS_EN =
  "Implemented, pending device acceptance (documentation verified · device testing pending)";

export const KITE_PLATFORMS = ["Android", "iOS", "HarmonyOS next", "Web / H5", "微信小程序"];
export const KITE_PLATFORMS_EN = [
  "Android",
  "iOS",
  "HarmonyOS next",
  "Web / H5",
  "WeChat Mini Program",
];

export const KITE_CATEGORIES = [
  {
    key: "basic",
    title: "基础组件",
    titleEn: "Basic",
    desc: "最常用的交互与布局能力，是其它组件的基础。",
    descEn: "The most common interaction and layout building blocks.",
  },
  {
    key: "form",
    title: "表单组件",
    titleEn: "Form",
    desc: "表单容器、输入行与输入框。",
    descEn: "Form container, field rows and text inputs.",
  },
  {
    key: "feedback",
    title: "反馈组件",
    titleEn: "Feedback",
    desc: "操作结果提示与轻量交互确认。",
    descEn: "Operation feedback and lightweight confirmation.",
  },
  {
    key: "display",
    title: "展示组件",
    titleEn: "Display",
    desc: "信息呈现、标记与内容折叠。",
    descEn: "Information presentation, marking and content collapsing.",
  },
  {
    key: "navigation",
    title: "导航组件",
    titleEn: "Navigation",
    desc: "页面级导航、标签切换与宫格入口。",
    descEn: "Page navigation, tab switching and grid entries.",
  },
  {
    key: "business",
    title: "业务组件",
    titleEn: "Business",
    desc: "面向具体业务场景的组合组件：地区选择、联系人、优惠券与地址管理。",
    descEn:
      "Scenario-oriented composite components: area picker, contacts, coupons and address management.",
  },
];

export const KITE_COMPONENTS = [
  {
    id: "button",
    name: "Button",
    zh: "按钮",
    tags: ["<kt-button>"],
    category: "basic",
    summary: "按钮用于触发操作，支持类型、尺寸、朴素、圆角、加载与禁用。",
    apiTypes: ["kt-button/types.ts"],
    example: `<kt-button type="primary" @click="onClick">主要按钮</kt-button>
<kt-button type="primary" plain round>朴素圆角</kt-button>
<kt-button type="primary" :loading="loading" loading-text="提交中">提交</kt-button>`,
    events: [["click", "(event) => void", "点击按钮；禁用或加载中不触发"]],
    slots: [["default", "按钮文案（优先于 text 属性）"]],
    methods: [],
    cssVars: [],
    demoPage: "/pages/button/index",
    compatNotes: { 微信小程序: "loading 旋转依赖 transform 动画，受限端降级为静态圆环" },
  },
  {
    id: "cell",
    name: "Cell",
    zh: "单元格",
    tags: ["<kt-cell>", "<kt-cell-group>"],
    category: "basic",
    summary: "列表项与分组容器，支持标题、描述、右侧值、图标、箭头与点击态。",
    apiTypes: ["kt-cell/types.ts", "kt-cell-group/types.ts"],
    example: `<kt-cell-group title="分组标题">
  <kt-cell title="单元格" value="内容" />
  <kt-cell title="可点击" label="描述信息" clickable @click="onClick" />
</kt-cell-group>`,
    events: [["click", "(event) => void", "kt-cell：点击可点/带箭头单元格"]],
    slots: [
      ["default", "kt-cell：右侧 value 插槽（优先于 value 属性）"],
      ["title", "kt-cell：标题插槽"],
      ["default", "kt-cell-group：单元格内容"],
      ["title", "kt-cell-group：分组标题插槽"],
    ],
    methods: [],
    cssVars: [],
    demoPage: "/pages/cell/index",
    compatNotes: {},
  },
  {
    id: "form",
    name: "Form",
    zh: "表单",
    tags: ["<kt-form>"],
    category: "form",
    summary:
      "表单容器：provide 上下文、Field 注册、统一 validate / resetValidation / submit / getValues / scrollToField，并派发 submit / failed。",
    apiTypes: ["kt-form/types.ts"],
    example: `<kt-form ref="formRef" :show-error="true" @submit="onSubmit" @failed="onFailed">
  <kt-field v-model="name" name="name" label="用户名" :rules="nameRules" />
  <kt-field v-model="phone" name="phone" label="手机号" :rules="phoneRules" />
</kt-form>
<kt-button type="primary" @click="submit">提交</kt-button>`,
    events: [
      [
        "submit",
        "(values: Record<string, string>) => void",
        "全部校验通过后派发，values 只含 name 非空的 Field",
      ],
      [
        "failed",
        "(payload: { values, errors }) => void",
        "校验失败后派发，errors 按 Field 注册顺序",
      ],
    ],
    slots: [["default", "放置 kt-field 等子内容（Form 不渲染额外容器 / 卡片 / padding）"]],
    methods: [
      ["validate(name?): Promise<{ valid, errors }>", "校验全部或指定 name 的 Field（不 reject）"],
      ["resetValidation(name?): void", "清除指定 / 全部 Field 的校验状态与错误"],
      ["submit(): Promise<void>", "收集 values → 校验 → 派发 submit / failed"],
      ["getValues(): Record<string, string>", "获取所有具名 Field 的当前值"],
      ["scrollToField(name): void", "滚动到指定 Field（异步，unsupported 端 no-op）"],
      ["getValidationStatus(): Record<string, string>", "按 name 返回校验状态"],
    ],
    cssVars: [],
    demoPage: "/pages/form/index",
    webH5Accepted: false,
    compatNotes: {
      全部: "异步校验 Promise 与 scrollToField 的 selector query / pageScrollTo 逐端真机验证",
    },
  },
  {
    id: "field",
    name: "Field",
    zh: "输入框",
    tags: ["<kt-field>"],
    category: "form",
    summary:
      "表单输入行：原生 input/textarea，label / 必填 / clear / 字数 / 错误 / rules 校验，ref 暴露 validate / resetValidation，#extra 行尾插槽。",
    apiTypes: ["kt-field/types.ts"],
    example: `<kt-field v-model="username" label="用户名" placeholder="请输入用户名" clearable />
<kt-field v-model="remark" type="textarea" label="备注" :maxlength="50" show-word-limit :autosize="true" />`,
    events: [
      ["update:modelValue", "(value: string) => void", "输入变化 / 清除后派发"],
      ["focus", "(value: string) => void", "聚焦（传当前值）"],
      ["blur", "(value: string) => void", "失焦（传当前值）"],
      ["clear", "() => void", "点击清除后派发"],
      ["clickLeftIcon", "(value: string) => void", "点击左图标"],
      ["clickRightIcon", "(value: string) => void", "点击右图标"],
    ],
    slots: [
      ["label", "替换标签内容"],
      ["input", "替换默认输入控件（输入区 14/24 与错误色由使用方负责）"],
      ["left-icon", "自定义左图标区域"],
      ["right-icon", "自定义右图标区域"],
      ["button", "输入区右侧按钮（左内边距 8px）"],
      ["extra", "行尾附加区域（value 列之后，垂直居中，与 value 列间距 8px）"],
    ],
    methods: [
      [
        "validate(rules?): Promise<string>",
        "执行 rules/validator/asyncValidator，返回错误文案（'' 通过）",
      ],
      ["resetValidation(): void", "清除校验状态与错误"],
      [
        "getValidationStatus(): KtFieldValidateStatus",
        "当前校验状态 unvalidated / passed / failed",
      ],
      ["getValue(): string", "当前值"],
    ],
    cssVars: [],
    demoPage: "/pages/form/index",
    webH5Accepted: false,
    compatNotes: {
      全部: "原生 input/textarea 键盘类型、placeholder 错误色与 asyncValidator（Promise prop）逐端真机验证",
    },
  },
  {
    id: "input",
    name: "Input",
    zh: "输入框（轻量）",
    tags: ["<kt-input>"],
    category: "form",
    summary:
      "kt-field 的薄封装：转发 input 子集 props 与 update:modelValue / focus / blur / clear / 左右图标点击，无 label / rules / 校验 / 错误。",
    apiTypes: ["kt-input/types.ts"],
    example: `<kt-input v-model="keyword" placeholder="搜索内容" left-icon="search" clearable />`,
    events: [
      ["update:modelValue", "(value: string) => void", "输入变化 / 清除后派发"],
      ["focus", "(value: string) => void", "聚焦"],
      ["blur", "(value: string) => void", "失焦"],
      ["clear", "() => void", "点击清除"],
      ["clickLeftIcon", "(value: string) => void", "点击左图标"],
      ["clickRightIcon", "(value: string) => void", "点击右图标"],
    ],
    methods: [],
    cssVars: [],
    demoPage: "/pages/form/index",
    webH5Accepted: false,
    compatNotes: {
      全部: "复用 kt-field 原生输入，键盘类型与 clear 图标逐端真机验证",
    },
  },
  {
    id: "icon",
    name: "Icon",
    zh: "图标",
    tags: ["<kt-icon>"],
    category: "basic",
    summary: "基于内置图标字体（30 个首期图标），可任意着色，支持加载圆环与图片回退。",
    apiTypes: ["kt-icon/types.ts"],
    example: `<kt-icon name="star-filled" :size="22" color="var(--kt-warning-color)" />
<kt-icon name="loading" :size="22" />
<kt-icon name="image" src="/static/fallback.png" />`,
    events: [],
    slots: [],
    methods: [],
    cssVars: [],
    demoPage: "/pages/icon/index",
    compatNotes: {
      微信小程序: "图标字体经 uni.loadFontFace(base64 ttf) 加载，需真机验证；失败时用 src 图片回退",
      "HarmonyOS next": "图标字体加载待真机验证",
    },
  },
  {
    id: "popup",
    name: "Popup",
    zh: "弹出层",
    tags: ["<kt-popup>"],
    category: "basic",
    summary: "遮罩与弹出面板，支持 center / bottom / top / left / right 五个方向与进出场动效。",
    apiTypes: ["kt-popup/types.ts"],
    example: `<kt-popup v-model:show="show" position="bottom">
  <view>弹层内容</view>
</kt-popup>`,
    events: [
      ["update:show", "(value: boolean) => void", "v-model:show 更新"],
      ["open", "() => void", "开始打开"],
      ["opened", "() => void", "打开动画结束"],
      ["close", "() => void", "开始关闭"],
      ["closed", "() => void", "关闭动画结束"],
      ["clickOverlay", "() => void", "点击遮罩（close-on-click-overlay 为 true 时）"],
    ],
    slots: [["default", "弹层内容"]],
    methods: [
      ["open()", "打开弹层（不改变 props.show）"],
      ["close()", "关闭弹层（不改变 props.show）"],
    ],
    cssVars: [["--kt-popup-radius", "16px", "bottom / top / left / right 弹层的圆角"]],
    demoPage: "/pages/popup/index",
    compatNotes: { 全部: "fixed 全屏层级、transform 位移动效、遮罩点击与安全区逐端真机验证" },
  },
  {
    id: "row-col",
    name: "Layout Row / Col",
    zh: "布局 栅格",
    tags: ["<kt-row>", "<kt-col>"],
    category: "basic",
    summary: "基于 flex 的 24 栅格布局，支持 gutter、justify、align、offset 与换行。",
    apiTypes: ["kt-row/types.ts", "kt-col/types.ts"],
    example: `<kt-row :gutter="16">
  <kt-col :span="12"><view>span 12</view></kt-col>
  <kt-col :span="12"><view>span 12</view></kt-col>
</kt-row>`,
    events: [],
    slots: [["default", "栅格列 / 单元格内容"]],
    methods: [],
    cssVars: [],
    demoPage: "/pages/layout/index",
    compatNotes: { 全部: "gutter 使用行负边距 + 列左右 padding，负边距逐端真机验证" },
  },
  {
    id: "space",
    name: "Space",
    zh: "间距",
    tags: ["<kt-space>"],
    category: "basic",
    summary: "控制子元素间距的 flex 容器，支持行/列方向、三档尺寸与对齐。",
    apiTypes: ["kt-space/types.ts"],
    example: `<kt-space size="large">
  <kt-button size="small">一</kt-button>
  <kt-button size="small">二</kt-button>
</kt-space>`,
    events: [],
    slots: [["default", "间距容器的子元素"]],
    methods: [],
    cssVars: [],
    demoPage: "/pages/layout/index",
    compatNotes: {
      全部: "基于 CSS gap：Web 全版本可用；App 蒸汽模式需 HBuilderX >= 5.33 基线，低版本间距为 0（用 Row/Col gutter 或 margin 替代）",
    },
  },
  {
    id: "text",
    name: "Typography Text",
    zh: "文本",
    tags: ["<kt-text>"],
    category: "display",
    summary: "语义色与字重的文本呈现组件，支持字号档位、单行/多行省略（rows=2/3）。",
    apiTypes: ["kt-text/types.ts"],
    example: `<kt-text type="secondary" text="次要文本" />
<kt-text type="strong" size="xl" text="强调标题" />
<kt-text ellipsis text="很长很长的一段单行省略文本" />
<kt-text ellipsis :rows="2" text="很长很长的一段两行省略文本" />`,
    events: [],
    slots: [["default", "文本内容（优先于 text 属性）"]],
    methods: [],
    cssVars: [],
    demoPage: "/pages/display/index",
    compatNotes: {
      全部: "多行省略依赖文本 max-lines 原生属性；不生效端降级为单行省略（B 级）；italic 斜体待真机验证",
    },
  },
  {
    id: "divider",
    name: "Divider",
    zh: "分割线",
    tags: ["<kt-divider>"],
    category: "display",
    summary: "分割线，支持带内容、内容位置、虚线与竖线。",
    apiTypes: ["kt-divider/types.ts"],
    example: `<kt-divider content="居中文字" />
<kt-divider content="左侧文字" content-position="left" dashed />
<kt-divider vertical />`,
    events: [],
    slots: [["default", "分割线文字内容（优先于 content 属性）"]],
    methods: [],
    cssVars: [],
    demoPage: "/pages/display/index",
    compatNotes: { 全部: "dashed 使用 border-style: dashed、竖线使用 1px 宽度，逐端真机验证" },
  },
  {
    id: "tag",
    name: "Tag",
    zh: "标签",
    tags: ["<kt-tag>"],
    category: "display",
    summary: "标签用于标记与分类，支持类型、朴素、圆角、大号与可关闭。",
    apiTypes: ["kt-tag/types.ts"],
    example: `<kt-tag type="primary" text="primary" />
<kt-tag type="primary" plain round text="plain round" />
<kt-tag type="success" closeable text="closeable" @close="onClose" />`,
    events: [
      ["click", "(event) => void", "clickable 为 true 时点击标签"],
      ["close", "(event) => void", "点击关闭图标（closeable）"],
    ],
    slots: [["default", "标签文本（优先于 text 属性）"]],
    methods: [],
    cssVars: [],
    demoPage: "/pages/display/index",
    compatNotes: {},
  },
  {
    id: "badge",
    name: "Badge",
    zh: "徽标",
    tags: ["<kt-badge>"],
    category: "display",
    summary: "徽标用于展示数字、红点或包裹子元素显示右上角角标。",
    apiTypes: ["kt-badge/types.ts"],
    example: `<kt-badge content="3" />
<kt-badge content="120" :max="99" />
<kt-badge dot><view class="box"><kt-icon name="cart" :size="22" /></view></kt-badge>`,
    events: [],
    slots: [["default", "被包裹的子元素（传入后角标定位到右上角）"]],
    methods: [],
    cssVars: [],
    demoPage: "/pages/display/index",
    compatNotes: { 全部: "角标使用 position: absolute + translate(50%, -50%) 定位，逐端真机验证" },
  },
  {
    id: "image",
    name: "Image",
    zh: "图片",
    tags: ["<kt-image>"],
    category: "basic",
    summary: "图片组件，支持填充模式、圆角/圆形、懒加载与加载中/失败占位。",
    apiTypes: ["kt-image/types.ts"],
    example: `<kt-image src="/static/demo-image.png" :width="120" :height="80" radius="8" />
<kt-image src="/static/demo-image.png" :width="80" :height="80" round fit="cover" />
<kt-image src="/static/not-exists.png" :width="100" :height="100" @error="onError" />`,
    events: [
      ["load", "(event) => void", "图片加载完成"],
      ["error", "(event) => void", "图片加载失败"],
      ["click", "(event) => void", "点击图片"],
    ],
    slots: [["error", "加载失败时的自定义占位"]],
    methods: [],
    cssVars: [],
    demoPage: "/pages/media/index",
    compatNotes: {
      全部: "fit 映射到 uni image mode（none→center、scale-down→aspectFit），@load/@error、lazy-load 逐端真机验证",
    },
  },
  {
    id: "empty",
    name: "Empty",
    zh: "空状态",
    tags: ["<kt-empty>"],
    category: "display",
    summary: "空状态占位，内置 160×160 亮/暗双套插画，可按主题切换，支持替换图片与底部操作插槽。",
    apiTypes: ["kt-empty/types.ts"],
    example: `<kt-empty />
<kt-empty description="没有搜索结果" :image-size="160">
  <kt-button type="primary" size="small">刷新重试</kt-button>
</kt-empty>
<kt-empty image="/static/custom-empty.png" />`,
    events: [],
    slots: [
      ["image", "自定义插画（优先于 image 属性与默认插画）"],
      ["default", "底部操作区（如按钮）"],
    ],
    methods: [],
    cssVars: [],
    demoPage: "/pages/media/index",
    compatNotes: {
      全部: "默认插画按 ConfigProvider 解析后的亮/暗主题切换 static/empty/empty-{light,dark}@3x.png，uni_modules static 路径逐端真机验证",
    },
  },
  {
    id: "collapse",
    name: "Collapse",
    zh: "折叠面板",
    tags: ["<kt-collapse>", "<kt-collapse-item>"],
    category: "display",
    summary:
      "折叠面板，支持手风琴（数组 v-model 或单值 v-model:active）、多开、禁用与自定义标题插槽。",
    apiTypes: ["kt-collapse/types.ts", "kt-collapse-item/types.ts"],
    example: `<kt-collapse v-model="active">
  <kt-collapse-item name="1" title="折叠标题" value="内容">
    <text>折叠内容区</text>
  </kt-collapse-item>
</kt-collapse>`,
    events: [
      ["update:modelValue", "(value: string[]) => void", "kt-collapse：v-model（始终为数组）"],
      [
        "update:active",
        "(name: string) => void",
        "kt-collapse：accordion 单值 v-model:active（空字符串表示全部收起）",
      ],
      ["change", "(name: string, active: boolean) => void", "kt-collapse：展开状态变化"],
      ["open", "(name: string) => void", "kt-collapse：某项展开"],
      ["close", "(name: string) => void", "kt-collapse：某项收起"],
      ["clickTitle", "(name: string) => void", "kt-collapse-item：点击标题"],
    ],
    slots: [
      ["default", "kt-collapse-item：折叠内容"],
      ["title", "kt-collapse-item：标题插槽"],
      ["value", "kt-collapse-item：右侧值插槽"],
    ],
    methods: [],
    cssVars: [],
    demoPage: "/pages/collapse/index",
    compatNotes: {
      全部: "无高度动画：箭头 rotate(180deg) 与内容 0.2s 透明度渐显逐端真机验证；accordion 单值 v-model:active 与数组 v-model 并存（非空 active 优先），不依赖 DOM 测量",
      "Web / H5":
        "P2 新增（#22）accordion 单值 v-model:active 未随 87fcdb4 基线重新验收，按代码已实现待验收；其余差异同上",
    },
    compatStatus: {
      zh: "已验收 A（87fcdb4 基线）；P2 新增待验收",
      en: "Accepted A (87fcdb4 baseline); P2 additions pending acceptance",
    },
  },
  {
    id: "toast",
    name: "Toast",
    zh: "轻提示",
    tags: ["<kt-toast>"],
    category: "basic",
    summary: "轻提示，支持文字、加载中、成功、失败与顶部/居中/底部位置，提供函数式 API。",
    apiTypes: [],
    example: `// 页面挂载宿主：<kt-toast></kt-toast>
import { showToast, showSuccessToast, showLoadingToast, closeToast } from '@/uni_modules/kite-ui/index'
showToast({ message: '这是一条文字提示' })
showSuccessToast({ message: '成功' })
showLoadingToast({ message: '加载中...', forbidClick: true, duration: 0 })`,
    events: [],
    slots: [],
    methods: [
      ["showToast(options)", "显示文字提示（默认 2000ms 自动关闭）"],
      ["showLoadingToast(options)", "显示加载提示（默认不自动关闭、拦截点击）"],
      ["showSuccessToast(options) / showFailToast(options)", "显示成功 / 失败提示"],
      ["closeToast()", "关闭当前提示"],
      ["<kt-toast> 实例 show(options) / close()", "组件方法，等价于上述函数"],
    ],
    cssVars: [],
    demoPage: "/pages/toast/index",
    compatNotes: {
      全部: "函数式 API 需在当前页面挂载 <kt-toast></kt-toast>（无全局视图挂载点）；setTimeout 计时在后台页面的行为待真机验证",
    },
  },
  {
    id: "dialog",
    name: "Dialog",
    zh: "弹出框",
    tags: ["<kt-dialog>"],
    category: "feedback",
    summary:
      "模态对话框，支持组件式 v-model:show 与函数式 showDialog / showConfirmDialog、异步 beforeClose 加载态。",
    apiTypes: ["kt-dialog/types.ts"],
    example: `<kt-dialog v-model:show="show" title="标题" message="内容" show-cancel-button />
// 函数式
import { showConfirmDialog } from '@/uni_modules/kite-ui/index'
showConfirmDialog({ title: '确认操作', message: '确定要执行该操作吗？' }).then((action) => {})`,
    events: [
      ["update:show", "(value: boolean) => void", "v-model:show 更新"],
      ["confirm", "(action: 'confirm') => void", "确认"],
      ["cancel", "(action: 'cancel') => void", "取消（取消按钮或遮罩）"],
      ["open / opened", "() => void", "打开开始 / 结束"],
      ["close / closed", "() => void", "关闭开始 / 结束"],
    ],
    slots: [
      ["default", "正文内容（message 为空时渲染）"],
      ["title", "标题插槽"],
    ],
    methods: [
      ["confirm() / cancel()", "组件实例方法，等价点击确认/取消"],
      [
        "showDialog(options) / showConfirmDialog(options)",
        "函数式 API，返回 Promise<'confirm' | 'cancel'>",
      ],
      ["closeDialog(action?)", "函数式模式下主动关闭"],
    ],
    cssVars: [],
    demoPage: "/pages/dialog/index",
    compatNotes: {
      全部: "函数式 API 需在当前页面挂载 <kt-dialog></kt-dialog>；beforeClose 返回 Promise 时确认按钮进入加载态；层级与遮罩逐端真机验证",
    },
  },
  {
    id: "grid",
    name: "Grid",
    zh: "宫格",
    tags: ["<kt-grid>", "<kt-grid-item>"],
    category: "navigation",
    summary: "宫格入口，支持列数、间距、边框、点击态、方形模式与图标角标。",
    apiTypes: ["kt-grid/types.ts", "kt-grid-item/types.ts"],
    example: `<kt-grid :column-num="4" clickable>
  <kt-grid-item icon="home" text="首页" badge="3" />
  <kt-grid-item icon="cart" text="购物车" />
</kt-grid>`,
    events: [
      ["click", "(event) => void", "kt-grid-item：点击宫格项（grid 或 item clickable 为 true）"],
    ],
    slots: [
      ["icon", "kt-grid-item：图标插槽"],
      ["default", "kt-grid-item：附加内容"],
    ],
    methods: [],
    cssVars: [],
    demoPage: "/pages/grid/index",
    compatNotes: {
      全部: "square 使用 padding-top: 100%（不支持端由 min-height: 88px 兜底，B 级）；边框为容器外框 + item 右/底边框拼接；square 固定 1:1，窄列宽（约 70px）下 icon+text 可能纵向溢出，建议 icon-only 或精简文案",
    },
  },
  {
    id: "sticky",
    name: "Sticky",
    zh: "吸顶",
    tags: ["<kt-sticky>"],
    category: "display",
    summary:
      "吸顶容器，基于 position: sticky 提供顶部偏移、层级与背景色，并通过异步 IntersectionObserver 暴露吸顶状态与节流 scroll 事件。",
    apiTypes: ["kt-sticky/types.ts"],
    example: `<kt-sticky :offset-top="0" background="var(--kt-background)" @scroll="onStickyScroll">
  <view>{{ isFixed ? '已吸顶' : '未吸顶' }} · scrollTop = {{ scrollTop }}</view>
</kt-sticky>`,
    events: [
      [
        "scroll",
        "(payload: { scrollTop: number; isFixed: boolean }) => void",
        "节流滚动事件（约 200ms），载荷为 { scrollTop, isFixed }",
      ],
    ],
    slots: [["default", "吸顶内容"]],
    methods: [],
    cssVars: [],
    demoPage: "/pages/nav/index",
    compatNotes: {
      全部: "依赖 position: sticky，不支持端降级为普通流式；祖先链上任意 `overflow: hidden/auto/scroll` 会破坏 position: sticky（需滚动容器不裁剪）；isFixed 仅由异步 createIntersectionObserver（1px 哨兵 + relativeToViewport）计算，scrollTop 通过约 200ms 节流的异步 selectorQuery.scrollOffset 读取；API 不可用端保持 isFixed=false 且不触发 scroll（B 级，逐端真机验证）",
      "Web / H5":
        "P2 新增（#22）isFixed / scroll 事件未随 87fcdb4 基线重新验收，按代码已实现待验收；页面/祖先 overflow:hidden 会破坏 position:sticky，需滚动容器不裁剪；其余差异同上",
    },
    compatStatus: {
      zh: "已验收 A（87fcdb4 基线）；P2 新增待验收",
      en: "Accepted A (87fcdb4 baseline); P2 additions pending acceptance",
    },
  },
  {
    id: "navbar",
    name: "NavBar",
    zh: "导航栏",
    tags: ["<kt-navbar>"],
    category: "navigation",
    summary: "顶部导航栏，固定高 46px，支持左右文案/图标、插槽、fixed 占位与顶部安全区。",
    apiTypes: ["kt-navbar/types.ts"],
    example: `<kt-navbar title="Kite UI" left-text="返回" right-text="菜单"
  @click-left="onBack" @click-right="onMenu" />`,
    events: [
      ["clickLeft", "() => void", "点击左侧区域"],
      ["clickRight", "() => void", "点击右侧区域"],
    ],
    slots: [
      ["left", "左侧插槽"],
      ["title", "标题插槽"],
      ["right", "右侧插槽"],
    ],
    methods: [],
    cssVars: [],
    demoPage: "/pages/nav/index",
    compatNotes: {
      全部: "fixed 时 placeholder 高度 = 46px + --kt-safe-area-top（safe-area-inset-top 为 true）；不做动态测高/滚动渐变",
    },
  },
  {
    id: "tabs",
    name: "Tabs",
    zh: "标签页",
    tags: ["<kt-tabs>", "<kt-tab>"],
    category: "navigation",
    summary:
      "标签页，支持 scroll-view 横向滚动标题栏、line / card 两种风格、指示条位移过渡、懒渲染、禁用/红点、自定义主色与吸顶。",
    apiTypes: ["kt-tabs/types.ts", "kt-tab/types.ts"],
    example: `<kt-tabs v-model="active" @change="onChange">
  <kt-tab name="1" title="选项 1"><text>内容 1</text></kt-tab>
  <kt-tab name="2" title="选项 2" dot><text>内容 2</text></kt-tab>
</kt-tabs>`,
    events: [
      ["update:modelValue", "(name: string) => void", "v-model 切换"],
      ["change", "(name: string) => void", "标签切换"],
    ],
    slots: [["default", "kt-tab 实例；kt-tab 默认插槽为标签内容"]],
    methods: [],
    cssVars: [],
    demoPage: "/pages/tabs/index",
    compatNotes: {
      全部: "标题栏为 scroll-view 横向滚动（scroll-into-view 自动滚入选中项），不再限制单屏标签数；line 指示条位置由异步 createSelectorQuery 测量并做 transform 位移过渡，测量不可用端降级为 active 项内固定静态指示条（B 级）；card 型为分段卡片高亮；不提供 swipeable 手势；scroll-view / scroll-into-view 行为需逐端真机验收",
      "Web / H5":
        "P2 新增（#17）scroll-view 横向滚动、card 型与指示条位移未随 87fcdb4 基线重新验收，按代码已实现待验收；其余差异同上",
    },
    compatStatus: {
      zh: "已验收 A（87fcdb4 基线）；P2 新增待验收",
      en: "Accepted A (87fcdb4 baseline); P2 additions pending acceptance",
    },
  },
  {
    id: "tabbar",
    name: "Tabbar",
    zh: "标签栏",
    tags: ["<kt-tabbar>", "<kt-tabbar-item>"],
    category: "navigation",
    summary: "自定义底部标签栏，支持受控切换、固定底部与占位、底部安全区、角标与 beforeChange。",
    apiTypes: ["kt-tabbar/types.ts", "kt-tabbar-item/types.ts"],
    example: `<kt-tabbar v-model="active">
  <kt-tabbar-item name="home" icon="home" text="首页" />
  <kt-tabbar-item name="cart" icon="cart" text="购物车" badge="3" />
</kt-tabbar>`,
    events: [
      ["update:modelValue", "(name: string) => void", "v-model 切换"],
      ["change", "(name: string) => void", "标签切换（beforeChange 通过后）"],
    ],
    slots: [
      ["default", "kt-tabbar：kt-tabbar-item 列表"],
      ["icon", "kt-tabbar-item：图标插槽"],
      ["default", "kt-tabbar-item：文字插槽"],
    ],
    methods: [],
    cssVars: [],
    demoPage: "/pages/tabbar/index",
    compatNotes: {
      全部: "fixed 默认 true + placeholder 占位（50px + --kt-safe-area-bottom）；无 route 路由模式（B 级）；角标定位逐端真机验证",
    },
  },
  {
    id: "loading",
    name: "Loading",
    zh: "加载",
    tags: ["<kt-loading>"],
    category: "feedback",
    summary:
      "加载提示，支持 circular / spinner / dots 三种样式、尺寸颜色、文案与垂直排列，适配暗黑模式。",
    apiTypes: ["kt-loading/types.ts"],
    example: `<kt-loading></kt-loading>
<kt-loading type="spinner" text="加载中..."></kt-loading>
<kt-loading type="dots" :size="40" color="var(--kt-primary-color)"></kt-loading>`,
    events: [],
    slots: [
      ["default", "加载文案（优先于 text 属性）"],
      ["icon", "自定义加载图标"],
    ],
    methods: [],
    cssVars: [
      ["--kt-loading-text-color", "var(--kt-text-color-2)", "文案颜色"],
      ["--kt-loading-text-font-size", "var(--kt-font-size-md)", "文案字号"],
      ["--kt-loading-spinner-color", "var(--kt-gray-5)", "加载图标颜色"],
      ["--kt-loading-spinner-size", "30px", "加载图标尺寸"],
      ["--kt-loading-spinner-duration", "0.8s", "spinner 旋转周期"],
    ],
    demoPage: "/pages/loading/index",
    compatNotes: {
      全部: "CSS 旋转/透明度动画与暗黑模式 token 逐端真机验证；dots 为 Kite 扩展类型",
    },
  },
  {
    id: "skeleton",
    name: "Skeleton",
    zh: "骨架屏",
    tags: ["<kt-skeleton>"],
    category: "display",
    summary:
      "骨架屏占位，支持标题、头像、图片、段落行、圆角与透明度闪烁动效，loading 切换真实内容。",
    apiTypes: ["kt-skeleton/types.ts"],
    example: `<kt-skeleton title :row="3"></kt-skeleton>
<kt-skeleton avatar title :row="2" round></kt-skeleton>
<kt-skeleton :loading="false"><view>真实内容</view></kt-skeleton>`,
    events: [],
    slots: [
      ["default", "loading=false 时渲染的真实内容"],
      ["loading", "loading=true 时完全替换默认骨架屏"],
      ["template", "替换头像 + 内容骨架模板"],
      ["avatar", "自定义头像占位"],
      ["title", "自定义标题占位"],
      ["image", "自定义图片占位"],
      ["row", "自定义段落行（作用域 index）"],
    ],
    methods: [],
    cssVars: [
      ["--kt-skeleton-duration", "1.2s", "闪烁动画周期"],
      ["--kt-skeleton-paragraph-height", "16px", "标题与段落行高度"],
      ["--kt-skeleton-paragraph-background", "var(--kt-active-color)", "标题与段落行背景"],
      ["--kt-skeleton-paragraph-margin-top", "var(--kt-padding-sm)", "段落行之间的上间距"],
      ["--kt-skeleton-title-width", "40%", "标题默认宽度"],
      ["--kt-skeleton-avatar-size", "32px", "头像默认尺寸"],
      ["--kt-skeleton-avatar-background", "var(--kt-active-color)", "头像背景"],
      ["--kt-skeleton-image-size", "96px", "图片占位默认尺寸"],
      ["--kt-skeleton-image-radius", "24px", "image-shape=round 时的圆角"],
    ],
    demoPage: "/pages/skeleton/index",
    compatNotes: {
      全部: "仅使用 opacity 动画与 view 样式，不依赖伪元素与 DOM 测量；五端渲染细节待真机验收",
    },
  },
  {
    id: "notify",
    name: "Notify",
    zh: "消息通知",
    tags: ["<kt-notify>"],
    category: "feedback",
    summary:
      "顶部/底部消息通知条，支持 primary / success / danger / warning、自定义颜色背景、时长与函数式调用，与 Toast 共用页面宿主挂载机制。",
    apiTypes: ["kt-notify/types.ts"],
    example: `<kt-notify></kt-notify>
import { showNotify, closeNotify } from '@/uni_modules/kite-ui/index'
showNotify({ type: 'success', message: '保存成功' })
showNotify({ message: '自定义颜色', color: '#ad0000', background: '#ffe1e1' })`,
    events: [
      ["update:show", "(value: boolean) => void", "v-model:show 更新"],
      ["click", "(event: any) => void", "点击通知面板"],
      ["open / opened", "() => void", "打开开始 / 结束"],
      ["close / closed", "() => void", "关闭开始 / 结束"],
      ["clickOverlay", "() => void", "点击遮罩（overlay=true 且 close-on-click-overlay）"],
    ],
    slots: [["default", "自定义通知内容（优先于 message 属性）"]],
    methods: [
      ["showNotify(options | string)", "显示通知；字符串等价于 { message }，默认 3000ms 自动关闭"],
      ["closeNotify()", "关闭当前通知并清除计时"],
      ["setNotifyDefaultOptions(options)", "修改 showNotify 的默认配置"],
      ["resetNotifyDefaultOptions()", "重置 showNotify 默认配置"],
      ["<kt-notify> 实例 show(options) / close()", "组件方法，等价于上述函数"],
    ],
    cssVars: [
      ["--kt-notify-text-color", "var(--kt-white)", "通知文字颜色"],
      ["--kt-notify-padding", "var(--kt-padding-xs) var(--kt-padding-md)", "通知内边距"],
      ["--kt-notify-font-size", "var(--kt-font-size-md)", "通知字号"],
      ["--kt-notify-line-height", "var(--kt-line-height-md)", "通知行高"],
      ["--kt-notify-primary-background", "var(--kt-primary-color)", "primary 背景色"],
      ["--kt-notify-success-background", "var(--kt-success-color)", "success 背景色"],
      ["--kt-notify-danger-background", "var(--kt-danger-color)", "danger 背景色"],
      ["--kt-notify-warning-background", "var(--kt-warning-color)", "warning 背景色"],
    ],
    demoPage: "/pages/notify/index",
    compatNotes: {
      全部: "函数式 API 需在当前页面挂载 <kt-notify></kt-notify> 宿主；安全区、遮罩与 setTimeout 计时逐端真机验证",
    },
  },
  {
    id: "action-sheet",
    name: "ActionSheet",
    zh: "动作面板",
    tags: ["<kt-action-sheet>"],
    category: "feedback",
    summary:
      "底部动作面板，支持选项图标/描述/禁用/加载、标题描述、取消按钮、遮罩点击关闭与底部安全区，复用 kt-popup。",
    apiTypes: ["kt-action-sheet/types.ts"],
    example: `<kt-action-sheet
  v-model:show="show"
  :actions="actions"
  description="选择操作"
  cancel-text="取消"
  close-on-click-action
  @select="onSelect"
/>`,
    events: [
      ["update:show", "(value: boolean) => void", "v-model:show 更新"],
      ["select", "(action: KtActionSheetAction, index: number) => void", "点击选项"],
      ["cancel", "() => void", "点击取消按钮或关闭图标"],
      ["open / opened", "() => void", "打开开始 / 结束"],
      ["close / closed", "() => void", "关闭开始 / 结束"],
      ["clickOverlay", "() => void", "点击遮罩（close-on-click-overlay）"],
    ],
    slots: [
      ["default", "选项列表之后的额外面板内容"],
      ["title", "自定义标题"],
      ["description", "自定义描述"],
      ["action", "自定义选项内容（作用域 action / index）"],
      ["cancel", "自定义取消按钮内容"],
    ],
    methods: [],
    cssVars: [
      ["--kt-action-sheet-max-height", "80%", "面板最大高度"],
      ["--kt-action-sheet-header-height", "48px", "标题栏高度"],
      ["--kt-action-sheet-header-font-size", "var(--kt-font-size-lg)", "标题字号"],
      ["--kt-action-sheet-description-color", "var(--kt-text-color-2)", "描述文字颜色"],
      ["--kt-action-sheet-description-font-size", "var(--kt-font-size-md)", "描述字号"],
      ["--kt-action-sheet-description-line-height", "var(--kt-line-height-md)", "描述行高"],
      ["--kt-action-sheet-item-background", "var(--kt-background-2)", "选项与取消按钮背景"],
      ["--kt-action-sheet-item-font-size", "var(--kt-font-size-lg)", "选项字号"],
      ["--kt-action-sheet-item-line-height", "var(--kt-line-height-lg)", "选项行高"],
      ["--kt-action-sheet-item-text-color", "var(--kt-text-color)", "选项文字颜色"],
      [
        "--kt-action-sheet-item-disabled-text-color",
        "var(--kt-text-color-3)",
        "禁用/加载项文字颜色",
      ],
      ["--kt-action-sheet-item-icon-size", "18px", "选项图标尺寸"],
      ["--kt-action-sheet-item-icon-margin-right", "var(--kt-padding-xs)", "选项图标右间距"],
      ["--kt-action-sheet-subname-color", "var(--kt-text-color-2)", "选项副标题颜色"],
      ["--kt-action-sheet-subname-font-size", "var(--kt-font-size-sm)", "选项副标题字号"],
      ["--kt-action-sheet-subname-line-height", "var(--kt-line-height-sm)", "选项副标题行高"],
      ["--kt-action-sheet-close-icon-size", "22px", "关闭图标尺寸"],
      ["--kt-action-sheet-close-icon-color", "var(--kt-gray-5)", "关闭图标颜色"],
      ["--kt-action-sheet-close-icon-padding", "0 var(--kt-padding-md)", "关闭图标左右内边距"],
      ["--kt-action-sheet-cancel-text-color", "var(--kt-gray-7)", "取消按钮文字颜色"],
      ["--kt-action-sheet-cancel-padding-top", "var(--kt-padding-xs)", "取消按钮上方间隙高度"],
      ["--kt-action-sheet-cancel-padding-color", "var(--kt-background)", "取消按钮上方间隙背景"],
      ["--kt-action-sheet-loading-icon-size", "22px", "加载项图标尺寸"],
    ],
    demoPage: "/pages/action-sheet/index",
    compatNotes: {
      全部: "复用 kt-popup 的 fixed 层级、transform 动画、遮罩与底部安全区；scroll-view 最大高度 80% 与按压态逐端真机验证",
    },
  },
  {
    id: "swipe-cell",
    name: "SwipeCell",
    zh: "滑动单元格",
    tags: ["<kt-swipe-cell>"],
    category: "feedback",
    summary:
      "滑动单元格，支持左右操作插槽、滑动阻尼与回弹、before-close 拦截与 open/close 方法/事件。",
    apiTypes: ["kt-swipe-cell/types.ts"],
    example: `<kt-swipe-cell name="demo" @click="onClick" @open="onOpen" @close="onClose">
  <template v-slot:right>
    <view class="action">删除</view>
  </template>
  <kt-cell title="滑动单元格" label="左滑显示操作按钮" />
</kt-swipe-cell>`,
    events: [
      ["open", "(payload: { position, name }) => void", "展开某一侧面板"],
      ["close", "(payload: { position, name }) => void", "关闭面板（受 before-close 约束）"],
      ["click", "(payload: { position, name, event }) => void", "点击左侧/右侧按钮或单元格"],
    ],
    slots: [
      ["default", "单元格内容"],
      ["left", "左侧操作面板"],
      ["right", "右侧操作面板"],
    ],
    methods: [
      ["open(position?)", "展开指定侧（默认 right）"],
      ["close()", "关闭当前面板（受 before-close 约束）"],
    ],
    cssVars: [],
    demoPage: "/pages/swipe-cell/index",
    webH5Accepted: false,
    compatNotes: {
      全部: "手势用 @touchmove 位移差值锁定方向，纵向手势交页面滚动；面板宽度优先 left-width/right-width，未传时异步 createSelectorQuery 测量",
      "HarmonyOS next":
        "触摸坐标以 clientX/clientY 为准，方向锁定一致；异步测量不可用时请显式传 left-width/right-width",
      微信小程序: "无法阻止滚动穿透，横向锁定后可能轻微带动页面滚动（B 级）",
    },
  },
  {
    id: "pull-refresh",
    name: "PullRefresh",
    zh: "下拉刷新",
    tags: ["<kt-pull-refresh>"],
    category: "feedback",
    summary:
      "下拉刷新容器，v-model 控制加载态，支持拉下/松开/加载/成功文案、下拉位移与松手回弹、refresh 与 success 事件。",
    apiTypes: ["kt-pull-refresh/types.ts"],
    example: `<kt-pull-refresh v-model="loading" @refresh="onRefresh" @success="onSuccess">
  <view>下拉刷新 (页面滚动)</view>
</kt-pull-refresh>`,
    events: [
      ["update:modelValue", "(value: boolean) => void", "v-model 加载态更新"],
      ["refresh", "() => void", "松手越过阈值，开始刷新"],
      ["success", "() => void", "刷新成功动画结束"],
    ],
    slots: [
      ["default", "可下拉刷新的内容"],
      ["head", "自定义头部内容"],
    ],
    methods: [["refresh()", "以编程方式触发一次刷新"]],
    cssVars: [
      ["--kt-pull-refresh-head-font-size", "var(--kt-font-size-sm)", "头部文案字号"],
      ["--kt-pull-refresh-head-text-color", "var(--kt-gray-6)", "头部文案颜色"],
    ],
    demoPage: "/pages/pull-refresh/index",
    webH5Accepted: false,
    compatNotes: {
      全部: "页面滚动用 selectViewport().scrollOffset 异步判断是否在顶部；scroll-view 内需传 scroll-target；无法读取滚动位置的端降级为始终允许从顶部下拉（B 级）",
      微信小程序:
        "小程序页面滚动位置读取受限，需用 scroll-view + scroll-target 才能准确判断顶部（B 级）",
    },
  },
  {
    id: "area",
    name: "Area",
    zh: "省市区选择",
    tags: ["<kt-area>"],
    category: "business",
    summary:
      "省市区三级联动选择：底部弹层三列滚动，内置常用地区数据，可用 area-list 换成完整地区树。",
    apiTypes: ["kt-area/types.ts"],
    example: `<kt-area v-model:show="show" v-model="area" @confirm="onConfirm" />`,
    events: [
      ["update:modelValue", "(value: KtAreaValue) => void", "确认后更新选中的省市区"],
      ["update:show", "(value: boolean) => void", "v-model:show 更新"],
      ["confirm", "(value: KtAreaValue) => void", "点击确认，返回 { province, city, district }"],
      ["cancel", "() => void", "点击取消或遮罩关闭"],
      ["open / opened", "() => void", "打开开始 / 结束"],
      ["close / closed", "() => void", "关闭开始 / 结束"],
      ["clickOverlay", "() => void", "点击遮罩（close-on-click-overlay 为 true 时）"],
    ],
    slots: [],
    methods: [
      ["open()", "请求打开（emit update:show）"],
      ["close()", "请求关闭（emit update:show）"],
    ],
    cssVars: [],
    demoPage: "/pages/business/index",
    webH5Accepted: false,
    compatNotes: { 微信小程序: "三列 scroll-view 嵌套滚动与惯性滚动需真机确认" },
  },
  {
    id: "contact-card",
    name: "ContactCard",
    zh: "联系人卡片",
    tags: ["<kt-contact-card>"],
    category: "business",
    summary: "联系人信息卡片：展示姓名 / 电话 / 备注并可编辑，另提供新增联系人占位卡。",
    apiTypes: ["kt-contact-card/types.ts"],
    example: `<kt-contact-card name="王小明" tel="13800000000" info="wangxm@example.com" @edit="onEdit" />
<kt-contact-card type="add" @click="onAdd" />`,
    events: [
      ["click", "(event) => void", "点击卡片（新增卡与可编辑卡均触发）"],
      ["edit", "(event) => void", "可编辑模式下点击卡片或编辑图标"],
    ],
    slots: [
      ["default", "新增卡文案（优先于内置文案）"],
      ["info", "备注行内容（优先于 info 属性）"],
    ],
    methods: [],
    cssVars: [],
    demoPage: "/pages/business/index",
    webH5Accepted: false,
    compatNotes: {},
  },
  {
    id: "coupon",
    name: "Coupon",
    zh: "优惠券",
    tags: ["<kt-coupon>"],
    category: "business",
    summary: "优惠券卡片：左侧金额 + 右侧信息，支持可用条件、禁用原因与列表选中态。",
    apiTypes: ["kt-coupon/types.ts"],
    example: `<kt-coupon title="新人专享券" :value="50" condition="满 200 可用" description="全场可用" show-select @click="onSelect" />`,
    events: [["click", "(event) => void", "点击可用优惠券；不可用时点击不触发"]],
    slots: [["description", "描述行内容（优先于 description 属性）"]],
    methods: [],
    cssVars: [],
    demoPage: "/pages/business/index",
    webH5Accepted: false,
    compatNotes: {},
  },
  {
    id: "address-edit",
    name: "AddressEdit",
    zh: "地址编辑",
    tags: ["<kt-address-edit>"],
    category: "business",
    summary:
      "地址编辑表单：收货人 / 手机号 / 地区 / 详细地址 / 邮编 / 默认开关，组合 kt-field、kt-cell 与 kt-area。",
    apiTypes: ["kt-address-edit/types.ts"],
    example: `<kt-address-edit v-model="address" :show-delete="true" @save="onSave" @remove="onRemove" />`,
    events: [
      ["update:modelValue", "(value: KtAddressInfo) => void", "任一字段变化时更新完整表单值"],
      ["change", "(value: KtAddressInfo) => void", "字段变化（等同 update:modelValue 的变更通知）"],
      ["save", "(value: KtAddressInfo) => void", "点击保存"],
      ["remove", "(value: KtAddressInfo) => void", "点击删除（show-delete 为 true 时）"],
    ],
    slots: [],
    methods: [
      ["save()", "触发保存（等价点击保存按钮）"],
      ["remove()", "触发删除（等价点击删除按钮）"],
    ],
    cssVars: [],
    demoPage: "/pages/business/index",
    webH5Accepted: false,
    compatNotes: { 微信小程序: "内嵌 kt-area 弹层与 form 区域层级需真机确认" },
  },
  {
    id: "address-list",
    name: "AddressList",
    zh: "地址列表",
    tags: ["<kt-address-list>"],
    category: "business",
    summary:
      "地址列表：逐项展示收货人 / 电话 / 地区 / 详细地址，支持选择、编辑、删除与底部新增按钮。",
    apiTypes: ["kt-address-list/types.ts"],
    example: `<kt-address-list :list="list" :show-delete="true" @select="onSelect" @edit="onEdit" @del="onDel" @add="onAdd" />`,
    events: [
      [
        "select",
        "(item: KtAddressInfo, index: number) => void",
        "点击列表项（selectable 为 true 时）",
      ],
      ["edit", "(item: KtAddressInfo, index: number) => void", "点击编辑图标"],
      [
        "del",
        "(item: KtAddressInfo, index: number) => void",
        "点击删除图标（show-delete 为 true 时）",
      ],
      ["add", "() => void", "点击底部新增按钮"],
    ],
    slots: [],
    methods: [],
    cssVars: [],
    demoPage: "/pages/business/index",
    webH5Accepted: false,
    compatNotes: {},
  },
];

// Demo route / group mapping (single source for KtDemo + KtPreviewDock + generated pages).
// group is the component id used by the playground `group` query param; merged demo pages
// (layout / display / media / nav) use one group per component.
const DEMO_MAP = {
  button: ["button", "button"],
  cell: ["cell", "cell"],
  form: ["form", "form"],
  field: ["form", "field"],
  input: ["form", "input"],
  icon: ["icon", "icon"],
  popup: ["popup", "popup"],
  "row-col": ["layout", "row-col"],
  space: ["layout", "space"],
  text: ["display", "text"],
  divider: ["display", "divider"],
  tag: ["display", "tag"],
  badge: ["display", "badge"],
  image: ["media", "image"],
  empty: ["media", "empty"],
  collapse: ["collapse", "collapse"],
  toast: ["toast", "toast"],
  dialog: ["dialog", "dialog"],
  loading: ["loading", "loading"],
  skeleton: ["skeleton", "skeleton"],
  notify: ["notify", "notify"],
  "action-sheet": ["action-sheet", "action-sheet"],
  grid: ["grid", "grid"],
  sticky: ["nav", "sticky"],
  navbar: ["nav", "navbar"],
  tabs: ["tabs", "tabs"],
  tabbar: ["tabbar", "tabbar"],
  "config-provider": ["config-provider", "config-provider"],
  "swipe-cell": ["swipe-cell", "swipe-cell"],
  "pull-refresh": ["pull-refresh", "pull-refresh"],
  area: ["business", "area"],
  "contact-card": ["business", "contact-card"],
  coupon: ["business", "coupon"],
  "address-edit": ["business", "address-edit"],
  "address-list": ["business", "address-list"],
};
for (const comp of KITE_COMPONENTS) {
  const m = DEMO_MAP[comp.id];
  if (m != null) {
    comp.route = m[0];
    comp.group = m[1];
  }
}

KITE_COMPONENTS.push({
  id: "config-provider",
  name: "ConfigProvider",
  zh: "全局配置",
  tags: ["<kt-config-provider>"],
  category: "basic",
  summary:
    "全局配置组件：统一提供主题（亮/暗/跟随系统）、语言、主题变量覆盖与层级基准，是主题与多语言的唯一入口。",
  apiTypes: ["kt-config-provider/types.ts"],
  example: `<kt-config-provider theme="dark" locale="en-US" :theme-vars="{ '--kt-primary-color': '#0f766e' }">
  <view class="page"><kt-cell-group><kt-cell title="Theme" value="dark" /></kt-cell-group></view>
</kt-config-provider>`,
  events: [],
  slots: [["default", "页面内容"]],
  methods: [],
  cssVars: [],
  demoPage: "/pages/config-provider/index",
  compatNotes: {
    全部: "主题切换依赖系统主题事件（onAppThemeChange / onHostThemeChange），不支持端只保持 light/dark 显式切换",
  },
});

// Sidebar order (basic / form / feedback / display / navigation / business).
const KITE_ORDER = [
  "button",
  "cell",
  "form",
  "field",
  "input",
  "config-provider",
  "icon",
  "image",
  "row-col",
  "popup",
  "space",
  "toast",
  "action-sheet",
  "dialog",
  "loading",
  "notify",
  "badge",
  "collapse",
  "divider",
  "empty",
  "skeleton",
  "sticky",
  "tag",
  "text",
  "grid",
  "navbar",
  "tabs",
  "tabbar",
  "swipe-cell",
  "pull-refresh",
  "area",
  "contact-card",
  "coupon",
  "address-edit",
  "address-list",
];
KITE_COMPONENTS.sort((a, b) => KITE_ORDER.indexOf(a.id) - KITE_ORDER.indexOf(b.id));

export const KITE_COMPONENT_MAP = Object.fromEntries(KITE_COMPONENTS.map((c) => [c.id, c]));

// 首期 API 差异（条目号见 packages/components/README.md「API 差异（首期）」）。
export const KITE_DIFFS = {
  space: [{ no: 8, text: "使用 CSS gap，App 蒸汽模式需 HBuilderX >= 5.33 基线；低版本间距为 0" }],
  text: [
    {
      no: 9,
      text: "支持单行 ellipsis 与 rows>1 多行省略（原生 max-lines）；不支持端降级单行；type 为单值枚举",
    },
  ],
  empty: [
    { no: 10, text: "默认自绘 160×160 亮/暗插画，按主题切图不用 CSS filter；image/#image 可替换" },
  ],
  collapse: [
    {
      no: 1,
      text: "数组 v-model 固定为 string[]；accordion 模式额外提供单值 v-model:active（active / update:active），两者并存且不引入联合类型",
    },
  ],
  grid: [
    {
      no: 7,
      text: "square 用 padding-top:100%（min-height:88px 兜底）；边框为外框 + item 边框拼接",
    },
  ],
  sticky: [
    {
      no: 6,
      text: "基于 position: sticky，不支持端降级为普通流式；isFixed 仅由异步 createIntersectionObserver 哨兵计算，节流 scroll 事件（约 200ms 的异步 selectorQuery 轮询）在 API 不可用端不触发（B 级）",
    },
  ],
  navbar: [{ no: 5, text: "高度固定 46px，不做动态测高与滚动渐变" }],
  tabs: [
    { no: 2, text: "v-model 名称固定为 string" },
    {
      no: 3,
      text: "标题栏为 scroll-view 横向滚动（不再限制单屏标签数），支持 type=card 与指示条 transform 位移过渡；指示条位置依赖异步测量，测量不可用端降级为固定静态指示条（B 级）；无 swipe-threshold 滚动居中与 swipeable 手势",
    },
    { no: 11, text: "首期不做 swipeable 手势与 animated 切换" },
  ],
  tabbar: [
    { no: 2, text: "v-model 名称固定为 string" },
    { no: 4, text: "仅 v-model 受控，无 route 模式；fixed 与 placeholder 默认 true" },
  ],
  loading: [
    { no: 12, text: "新增 dots 类型与 text 属性；circular 复用 kt-icon 圆环样式（边框旋转）" },
  ],
  skeleton: [
    {
      no: 13,
      text: "单组件合并 Title/Avatar/Paragraph/Image 能力；row-width 仅单值；动画仅 opacity",
    },
  ],
  notify: [{ no: 14, text: "函数式 API 需页面挂载宿主；新增 safe-area-inset-top 与可选 overlay" }],
  "action-sheet": [
    {
      no: 15,
      text: "复用 kt-popup；无 teleport/lock-scroll/close-on-popstate/beforeClose；close-icon 默认 close",
    },
  ],
  "swipe-cell": [
    {
      no: 17,
      text: "不依赖同步 DOM 测量：面板宽度优先 left-width/right-width，未传异步 createSelectorQuery 测量；纵向滚动由方向锁定避让",
    },
  ],
  "pull-refresh": [
    {
      no: 18,
      text: "页面/scroll-view 滚动位置异步读取（selectViewport/scrollOffset）；success 文案展示时长走 success-duration",
    },
  ],
  form: [
    {
      no: 19,
      text: "validate(name?) 返回 Promise<{ valid, errors }> 且不 reject；name 仅支持单字符串；无 colon / scrollToErrorPosition / submitOnEnter；required 仅 boolean（星号由 rules.required 推导）；scrollToError 固定顶部余量 12px",
    },
  ],
  field: [
    {
      no: 20,
      text: "rules 为纯数据规则：pattern 用字符串（无 flags）、message 仅字符串、trigger 单枚举或 'all'、无 formatter；自定义校验拆为独立 validator（同步 string→string）与 asyncValidator（Promise<string>），返回 '' 通过 / 非空错误；disabled/readonly 与 Form 取 OR，showErrorMessage 取 AND",
    },
    {
      no: 21,
      text: "modelValue 固定 string；autosize 仅 boolean + autosizeMinHeight/MaxHeight；focus/blur 事件传当前 string 值而非原生 Event；clearIcon 默认 close（Kite 图标集暂无圆形× 图标，首期用 close 可覆盖）；不实现 keypress/startValidate/endValidate/clickInput",
    },
  ],
  input: [
    {
      no: 22,
      text: "kt-input 为 kt-field 的薄封装（无 label / rules / 校验 / 错误），只转发 input 子集 props 与 update:modelValue/focus/blur/clear/左右图标点击；不暴露 name / label / rules / error / validator",
    },
  ],
};
