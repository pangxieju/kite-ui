// Per-component demo blocks for the docs pages (title + description + preview + code).
// `route` is the packages/demo page name; `block` is the demo-block block-id inside that page
// (the docs KtDemo loads /demo/#/pages/<route>/index?embed=1&block=<block>&theme=..&locale=..).
//
// Demo pages (15) -> component pages (20):
//   button -> button | cell -> cell | icon -> icon | popup -> popup | toast -> toast | dialog -> dialog
//   layout -> row-col, space | display -> text, divider, tag, badge | media -> image, empty
//   grid -> grid | collapse -> collapse | nav -> navbar, sticky | tabs -> tabs | tabbar -> tabbar
//
// Block id note: single-component pages use the spec section 5 ids verbatim (route button -> block types).
// Merged pages (layout/display/media/nav) prefix the id with the component to keep ids unique in one
// demo page: row-col basic -> row-basic? no: row-col uses plain ids (basic/gutter/justify-offset, sizes/direction),
// display uses text-*, divider-*, tag-*, badge-*; media uses image-*, empty-*; nav uses navbar-*, sticky-*.
const d = (block, title, desc, code, lang) => ({ block, title, desc, code, lang: lang || "vue" });

// Form / Field / Input share the packages/demo form page (route "form"): its
// seven demo blocks feed the three component docs pages. `form` (kt-form)
// shows the whole page, `field` (kt-field) every block that uses kt-field, and
// `input` (kt-input, a thin field wrapper) only the kt-input block.
const formDemoBlocks = [
  d(
    "basic",
    "基础用法",
    "原生输入框，支持 v-model 双向绑定与 clear 清除",
    `<kt-field v-model="basic" label="Username" placeholder="Enter your username" clearable />
<text>Current input: {{ basic }}</text>`,
  ),
  d(
    "rules",
    "表单校验",
    "kt-form + rules 校验：required / pattern；submit 通过派发 submit，失败派发 failed",
    `<kt-form ref="formRef" :show-error="true" @submit="onSubmit" @failed="onFailed">
  <kt-field v-model="name" name="name" label="Username" placeholder="Enter your username" :rules="nameRules" />
  <kt-field v-model="phone" name="phone" label="Phone" placeholder="Enter phone number" :rules="phoneRules" />
  <kt-button type="primary" size="small" @click="submitForm">Submit</kt-button>
  <kt-button size="small" @click="resetForm">Reset</kt-button>
</kt-form>`,
  ),
  d(
    "password",
    "密码输入",
    "type=password，右侧 clear 清除",
    `<kt-field v-model="password" type="password" label="Password" placeholder="Enter your password" clearable />`,
  ),
  d(
    "textarea",
    "文本域与字数",
    "type=textarea，maxlength=50 与 show-word-limit 字数统计",
    `<kt-field v-model="remark" type="textarea" label="Remark" placeholder="Enter a remark" :maxlength="50" show-word-limit :autosize="true" />`,
  ),
  d(
    "error",
    "错误态",
    "error 受控错误态：输入变红并显示 error-message",
    `<kt-field v-model="email" label="Email" placeholder="Enter your email" error error-message="Invalid email address" />`,
  ),
  d(
    "extra",
    "行尾插槽",
    "#extra 插槽在行尾追加操作（如发送验证码），不挤压输入区",
    `<kt-field v-model="code" label="Code" placeholder="Enter the code">
  <template v-slot:extra>
    <kt-button type="primary" size="small" @click="sendCode">Send</kt-button>
  </template>
</kt-field>`,
  ),
  d(
    "input",
    "kt-input 输入框",
    "kt-input 为 kt-field 的薄封装，无 label / 校验 / 错误",
    `<kt-input v-model="keyword" placeholder="Search content" left-icon="search" clearable />`,
  ),
];

export const KITE_DEMOS = {
  button: {
    route: "button",
    demos: [
      d(
        "types",
        "按钮类型",
        "type 支持 default / primary / success / warning / danger / text。",
        `<kt-button type="default">Default</kt-button>
<kt-button type="primary">Primary</kt-button>
<kt-button type="success">Success</kt-button>
<kt-button type="warning">Warning</kt-button>
<kt-button type="danger">Danger</kt-button>
<kt-button type="text">Text</kt-button>`,
      ),
      d(
        "plain",
        "朴素按钮",
        "plain：透明底 + 类型色边框与文字。",
        `<kt-button type="primary" plain>Primary</kt-button>
<kt-button type="success" plain>Success</kt-button>
<kt-button type="danger" plain>Danger</kt-button>`,
      ),
      d(
        "sizes",
        "按钮尺寸",
        "large 50 / default 44 / small 32 / mini 24。",
        `<kt-button type="primary" size="large">Large</kt-button>
<kt-button type="primary">Default</kt-button>
<kt-button type="primary" size="small">Small</kt-button>
<kt-button type="primary" size="mini">Mini</kt-button>`,
      ),
      d(
        "shape",
        "形状与图标按钮",
        "round 胶囊、square 直角、block 通栏、icon-only 仅图标。",
        `<kt-button type="primary" round>Round</kt-button>
<kt-button type="primary" square>Square</kt-button>
<kt-button type="primary" icon-only icon="search" />
<kt-button type="primary" block>通栏按钮</kt-button>`,
      ),
      d(
        "icon-loading",
        "图标与加载",
        "icon 前置图标；loading 时显示加载指示且不触发 click。",
        `<kt-button type="primary" icon="search">搜索</kt-button>
<kt-button type="primary" :loading="loading" loading-text="提交中">提交</kt-button>`,
      ),
      d(
        "disabled-block",
        "禁用",
        "disabled：不透明度 0.5，不派发 click。",
        `<kt-button type="primary" disabled>Disabled</kt-button>
<kt-button type="primary" plain disabled>Plain Disabled</kt-button>`,
      ),
      d(
        "color",
        "自定义颜色",
        "首期无 color prop，用 custom-style 覆盖背景（差异见 API 差异条目说明）。",
        `<kt-button type="primary" custom-style="background-color: var(--kt-warning-color);">Warning 背景</kt-button>`,
      ),
    ],
  },
  cell: {
    route: "cell",
    demos: [
      d(
        "basic",
        "基础用法",
        "CellGroup 提供分组标题与边框，Cell 支持 title / label / value / icon。",
        `<kt-cell-group title="基础用法">
  <kt-cell title="单元格" value="内容" />
  <kt-cell title="单元格" value="内容" label="描述信息" />
  <kt-cell title="单元格" value="内容" icon="setting" is-link />
</kt-cell-group>`,
      ),
      d(
        "clickable",
        "可点击与箭头",
        "clickable / isLink 自动追加右箭头并触发 click。",
        `<kt-cell title="可点击单元格" label="点击整行触发 click" clickable @click="onClick" />
<kt-cell title="垂直居中" value="center" icon="user" center clickable />`,
      ),
      d(
        "disabled",
        "禁用",
        "disabled：不透明度 0.5，不触发 click。",
        `<kt-cell title="禁用单元格" value="disabled" clickable disabled />`,
      ),
      d(
        "inset",
        "分组与插槽",
        "inset 圆角分组、size=large、#title 插槽与默认插槽。",
        `<kt-cell-group inset title="分组标题">
  <kt-cell title="大尺寸单元格" value="large" size="large" />
  <kt-cell title="右侧默认插槽"><kt-button type="primary" size="mini">操作</kt-button></kt-cell>
</kt-cell-group>`,
      ),
      d(
        "value-slot",
        "自定义右侧插槽",
        "`#value` 插槽优先于 value 属性。",
        `<kt-cell title="右侧值插槽">
  <template v-slot:value><text>值插槽</text></template>
</kt-cell>`,
      ),
    ],
  },
  icon: {
    route: "icon",
    demos: [
      d(
        "basic",
        "全部图标",
        "首期 30 个语义图标，默认 16px，颜色继承正文文本色。",
        `<kt-icon name="star-filled" :size="22" color="var(--kt-warning-color)" />
<kt-icon name="success" :size="22" color="var(--kt-success-color)" />
<kt-icon name="loading" :size="22" />`,
      ),
      d(
        "sizes",
        "尺寸档位",
        "12 / 16 / 22 / 28 / 32。",
        `<kt-icon name="star-filled" :size="12" />
<kt-icon name="star-filled" :size="16" />
<kt-icon name="star-filled" :size="22" />
<kt-icon name="star-filled" :size="28" />
<kt-icon name="star-filled" :size="32" />`,
      ),
      d(
        "color-badge",
        "着色与角标",
        "color 任意 CSS 颜色；dot 显示 8px 红点。",
        `<kt-icon name="fail" :size="22" color="var(--kt-danger-color)" />
<kt-icon name="cart" :size="22" dot color="var(--kt-text-color)" />`,
      ),
      d(
        "src",
        "图片回退",
        "未知图标名或字体不可用时，用 src 渲染图片。",
        `<kt-icon name="custom" src="/static/demo-image.png" :size="28" />`,
      ),
    ],
  },
  popup: {
    route: "popup",
    demos: [
      d(
        "position",
        "弹出位置",
        "center / bottom / top / left / right，圆角与安全区自动处理。",
        `<kt-popup v-model:show="centerShow" position="center">居中内容</kt-popup>
<kt-popup v-model:show="bottomShow" position="bottom">底部内容</kt-popup>
<kt-popup v-model:show="topShow" position="top">顶部内容</kt-popup>`,
      ),
      d(
        "round",
        "圆角与直角",
        "round 默认 false（直角）；round=true 为圆角面板。",
        `<kt-popup v-model:show="show" position="center" :round="true">
  <view>圆角弹层</view>
</kt-popup>`,
      ),
      d(
        "overlay",
        "遮罩与关闭事件",
        "close-on-click-overlay=false 时必须点按钮关闭；open / closed / clickOverlay 事件。",
        `<kt-popup v-model:show="show" position="bottom" :close-on-click-overlay="false"
  @open="onOpen" @closed="onClosed" @click-overlay="onClickOverlay">...</kt-popup>`,
      ),
      d(
        "options",
        "动效时长",
        "duration 单位秒，0 为立即显隐。",
        `<kt-popup v-model:show="show" :duration="0">立即显示</kt-popup>`,
      ),
      d(
        "closeable",
        "可关闭",
        "closeable 在右上角显示 22px 关闭图标，点击触发 close 并关闭弹层。",
        `<kt-popup v-model:show="show" position="center" :round="true" closeable
  @close="onClose">
  <view>可关闭弹层</view>
</kt-popup>`,
      ),
    ],
  },
  toast: {
    route: "toast",
    demos: [
      d(
        "basic",
        "基础用法",
        "页面挂载 `<kt-toast>` 宿主后调用函数式 API；默认 2000ms 自动关闭。",
        `import { showToast } from '@/uni_modules/kite-ui/index'
showToast({ message: '这是一条文字提示' })
showToast({ message: '3 秒后关闭', duration: 3000 })`,
      ),
      d(
        "position",
        "位置",
        "position 支持 center（默认）/ top / bottom（各距边 10% 屏高）。",
        `showToast({ message: '顶部提示', position: 'top' })
showToast({ message: '底部提示', position: 'bottom' })`,
      ),
      d(
        "status",
        "状态",
        "loading / success / fail；加载态默认不自动关闭且拦截点击。",
        `showLoadingToast({ message: '加载中...', forbidClick: true, duration: 0 })
showSuccessToast({ message: '成功' })
showFailToast({ message: '失败' })
closeToast()`,
      ),
      d(
        "options",
        "禁止点击与时长",
        "forbidClick 期间拦截底层点击；新提示替换旧提示并重置计时。",
        `showToast({ message: '期间拦截点击', forbidClick: true, duration: 1500 })`,
      ),
    ],
  },
  dialog: {
    route: "dialog",
    demos: [
      d(
        "functional",
        "函数式调用",
        "showDialog 提示框（仅确认）、showConfirmDialog 确认框（取消 + 确认），返回 Promise<'confirm' | 'cancel'>。",
        `import { showDialog, showConfirmDialog } from '@/uni_modules/kite-ui/index'
showDialog({ title: '标题', message: '这是一段弹窗内容' })
showConfirmDialog({ title: '确认操作', message: '确定要执行该操作吗？' }).then((action) => {})`,
      ),
      d(
        "before-close",
        "异步关闭 beforeClose",
        "返回 Promise 时确认按钮进入加载态并禁止重复点击。",
        `showConfirmDialog({
  title: '异步拦截',
  message: '点击确认后 1 秒才关闭',
  beforeClose: (action) => new Promise((resolve) => setTimeout(() => resolve(true), 1000)),
})`,
      ),
      d(
        "component",
        "组件式调用",
        "v-model:show 控制显隐，支持 title / message / show-cancel-button 与 confirm / cancel 事件。",
        `<kt-dialog v-model:show="show" title="组件式 Dialog" message="通过 props 与事件控制" show-cancel-button
  @confirm="onConfirm" @cancel="onCancel" />`,
      ),
    ],
  },
  "row-col": {
    route: "layout",
    demos: [
      d(
        "basic",
        "基础栅格",
        "24 列栅格，通过 span 设置列宽。",
        `<kt-row>
  <kt-col :span="12"><view>A</view></kt-col>
  <kt-col :span="12"><view>B</view></kt-col>
</kt-row>
<kt-row>
  <kt-col :span="8"><view>8</view></kt-col>
  <kt-col :span="8"><view>8</view></kt-col>
  <kt-col :span="8"><view>8</view></kt-col>
</kt-row>`,
      ),
      d(
        "gutter",
        "列间距",
        "gutter 为列间距（行负边距 + 列左右 padding）。",
        `<kt-row :gutter="16">
  <kt-col :span="8"><view>8</view></kt-col>
  <kt-col :span="8"><view>8</view></kt-col>
  <kt-col :span="8"><view>8</view></kt-col>
</kt-row>`,
      ),
      d(
        "justify-offset",
        "对齐与偏移",
        "justify / align 控制对齐；offset 以列数偏移。",
        `<kt-row justify="center">
  <kt-col :span="8"><view>center</view></kt-col>
</kt-row>
<kt-row justify="space-between">
  <kt-col :span="8"><view>A</view></kt-col>
  <kt-col :span="8"><view>B</view></kt-col>
</kt-row>
<kt-row>
  <kt-col :span="8" :offset="8"><view>offset 8</view></kt-col>
</kt-row>`,
      ),
    ],
  },
  space: {
    route: "layout",
    demos: [
      d(
        "sizes",
        "尺寸档位",
        "small 4 / default 8 / large 12。",
        `<kt-space size="small"><view>A</view><view>B</view></kt-space>
<kt-space><view>A</view><view>B</view></kt-space>
<kt-space size="large"><view>A</view><view>B</view></kt-space>`,
      ),
      d(
        "direction",
        "方向与对齐",
        "direction=column 纵向排列，align 控制交叉轴对齐，wrap 允许换行。",
        `<kt-space direction="column" align="start">
  <kt-tag type="primary">纵向 A</kt-tag>
  <kt-tag type="success">纵向 B</kt-tag>
</kt-space>
<kt-space :size="8" wrap align="center">...</kt-space>`,
      ),
    ],
  },
  text: {
    route: "display",
    demos: [
      d(
        "text-basic",
        "类型与样式",
        "type 支持 default / primary / success / warning / danger / secondary / plain / strong / italic。",
        `<kt-text type="primary" text="primary 主色文本" />
<kt-text type="secondary" text="secondary 次要文本" />
<kt-text type="strong" size="xl" text="strong 强调标题" />`,
      ),
      d(
        "text-sizes",
        "字号",
        "xs~display 档位或数字 px。",
        `<kt-text size="xs" text="xs 10" />
<kt-text size="lg" text="lg 16" />
<kt-text size="xxl" text="xxl 20" />
<kt-text :size="24" text="24px" />`,
      ),
      d(
        "text-clamp",
        "单行省略",
        "ellipsis + rows 默认 1：单行省略。",
        `<kt-text ellipsis text="这是一段很长很长很长很长很长很长的文本，用于验证单行省略号效果" />`,
      ),
      d(
        "text-clamp-2",
        "两行省略",
        "ellipsis + rows=2；超过两行显示省略号（不支持 max-lines 的端降级单行）。",
        `<kt-text ellipsis :rows="2" text="两行省略：这是一段很长很长很长很长很长很长很长很长很长的文本，用于验证两行省略号效果" />`,
      ),
      d(
        "text-clamp-3",
        "三行省略",
        "ellipsis + rows=3；超过三行显示省略号（不支持 max-lines 的端降级单行）。",
        `<kt-text ellipsis :rows="3" text="三行省略：这是一段很长很长很长很长很长很长很长很长很长很长很长很长很长的文本，用于验证三行省略号效果" />`,
      ),
      d(
        "text-disabled",
        "禁用",
        "type=disabled 使用 --kt-text-color-4。",
        `<kt-text type="disabled" text="disabled 禁用文本" />`,
      ),
    ],
  },
  divider: {
    route: "display",
    demos: [
      d("divider-basic", "基础用法", "水平分割线，左右外边距 16。", `<kt-divider />`),
      d(
        "divider-content",
        "内容位置",
        "content 或默认插槽提供文字，content-position 控制左 / 中 / 右。",
        `<kt-divider content="居中文字" />
<kt-divider content="左侧文字" content-position="left" />
<kt-divider content="右侧文字" content-position="right" />`,
      ),
      d(
        "divider-dashed",
        "虚线",
        "dashed 使用 border-style: dashed（逐端验证）。",
        `<kt-divider dashed content="虚线分割线" />`,
      ),
      d(
        "divider-vertical",
        "竖线",
        "vertical：1px 宽、1em 高、左右 8px 间距。",
        `<kt-divider vertical />`,
      ),
    ],
  },
  tag: {
    route: "display",
    demos: [
      d(
        "tag-types",
        "类型与 plain",
        "default / primary / success / warning / danger；实心与 plain 两态。",
        `<kt-tag text="default" />
<kt-tag type="primary" text="primary" />
<kt-tag type="primary" plain text="plain primary" />
<kt-tag type="danger" plain text="plain danger" />`,
      ),
      d(
        "tag-sizes",
        "尺寸",
        "large：高 32、字号 14。",
        `<kt-tag type="success" size="large" text="large" />`,
      ),
      d(
        "tag-round",
        "胶囊圆角",
        "round 使用 --kt-radius-max。",
        `<kt-tag type="primary" round text="round" />`,
      ),
      d(
        "tag-closeable",
        "可关闭",
        "closeable 显示 12px 关闭图标并触发 close 事件。",
        `<kt-tag type="primary" closeable text="closeable" @close="onClose" />`,
      ),
    ],
  },
  badge: {
    route: "display",
    demos: [
      d(
        "badge-basic",
        "数字与上限",
        "max 默认 99，超出显示 99+；content=0 且 showZero=false 时隐藏。",
        `<kt-badge content="3" />
<kt-badge content="120" :max="99" />
<kt-badge content="0" :show-zero="false" />`,
      ),
      d("badge-dot", "圆点", "dot 显示 8×8 红点。", `<kt-badge dot />`),
      d(
        "badge-color",
        "颜色",
        "color 覆盖背景色（默认 --kt-danger-color）。",
        `<kt-badge content="new" color="var(--kt-primary-color)" />`,
      ),
      d(
        "badge-standalone",
        "独立展示",
        "无子元素时直接展示徽标。",
        `<kt-badge content="独立徽标" />
<kt-badge content="99+" />`,
      ),
      d(
        "badge-wrapper",
        "包裹角标",
        "包裹子元素时角标绝对定位到右上角（absolute + translate(50%,-50%)）。",
        `<kt-badge content="5"><view class="box"><kt-icon name="cart" :size="22" /></view></kt-badge>
<kt-badge dot><view class="box"><kt-icon name="user" :size="22" /></view></kt-badge>`,
      ),
    ],
  },
  image: {
    route: "media",
    demos: [
      d(
        "image-basic",
        "基础与 fit",
        "fit 支持 fill / contain / cover（none、scale-down 近似映射到 uni image mode）。",
        `<kt-image src="/static/demo-image.png" :width="110" :height="80" fit="fill" radius="4" />
<kt-image src="/static/demo-image.png" :width="110" :height="80" fit="contain" radius="4" />
<kt-image src="/static/demo-image.png" :width="110" :height="80" fit="cover" radius="4" />`,
      ),
      d(
        "image-round",
        "圆角与圆形",
        "radius 数值圆角；round 为 50% 圆形。",
        `<kt-image src="/static/demo-image.png" :width="120" :height="80" radius="8" />
<kt-image src="/static/demo-image.png" :width="80" :height="80" round />`,
      ),
      d(
        "image-loading-error",
        "加载与失败占位",
        "加载中显示内置占位；失败显示失败占位并触发 error；lazy-load 仅在 page / scroll-view 内生效。",
        `<kt-image src="/static/not-exists.png" :width="100" :height="100" @error="onError" />
<kt-image src="/static/demo-image.png" :width="120" :height="80" :lazy-load="true" />`,
      ),
      d(
        "image-slots",
        "自定义插槽",
        "`#error` 插槽自定义失败占位（首期无 `#loading` 插槽）。",
        `<kt-image src="/static/not-exists.png" :width="100" :height="100">
  <template v-slot:error><text>加载失败</text></template>
</kt-image>`,
      ),
    ],
  },
  empty: {
    route: "media",
    demos: [
      d(
        "empty-basic",
        "默认插画",
        "默认 160×160 自绘插画，按 ConfigProvider 解析后的主题切换 light/dark 资源。",
        `<kt-empty />`,
      ),
      d(
        "empty-custom-image",
        "自定义图片",
        "image 属性或 #image 插槽完全替换默认插画。",
        `<kt-empty image="/static/demo-image.png" description="使用 image 属性替换" />`,
      ),
      d(
        "empty-action",
        "底部操作",
        "description 覆盖描述（默认走 i18n）；底部默认插槽放操作按钮。",
        `<kt-empty description="没有搜索结果">
  <kt-button type="primary" size="small">刷新重试</kt-button>
</kt-empty>`,
      ),
    ],
  },
  grid: {
    route: "grid",
    demos: [
      d(
        "basic",
        "基础用法",
        "4 列带边框宫格。",
        `<kt-grid :column-num="4">
  <kt-grid-item icon="home" text="首页" />
  <kt-grid-item icon="cart" text="购物车" />
  <kt-grid-item icon="user" text="我的" />
  <kt-grid-item icon="setting" text="设置" />
</kt-grid>`,
      ),
      d(
        "clickable",
        "可点击与角标",
        "clickable 让全部项可点；item 支持 badge 与 dot。",
        `<kt-grid :column-num="4" clickable>
  <kt-grid-item icon="cart" text="购物车" badge="3" />
  <kt-grid-item icon="user" text="我的" dot />
  <kt-grid-item icon="star" text="收藏" badge="99+" />
  <kt-grid-item icon="setting" text="设置" />
</kt-grid>`,
      ),
      d(
        "column-num",
        "列数",
        "column-num 支持 3 / 5 等任意列数。",
        `<kt-grid :column-num="3">...</kt-grid>
<kt-grid :column-num="5" :border="false">...</kt-grid>`,
      ),
      d(
        "gutter",
        "间距",
        "gutter 为 item 左右 padding。",
        `<kt-grid :column-num="4" :gutter="12" :border="false">...</kt-grid>`,
      ),
      d(
        "square",
        "方形宫格",
        "square 让高度等于宽度（padding-top: 100%，min-height: 88px 兜底）；窄列宽下建议 icon-only，避免文字纵向溢出。",
        `<kt-grid :column-num="4" :square="true" :border="false">
  <kt-grid-item icon="home" />
  <kt-grid-item icon="cart" />
  <kt-grid-item icon="user" />
  <kt-grid-item icon="setting" />
</kt-grid>`,
      ),
    ],
  },
  collapse: {
    route: "collapse",
    demos: [
      d(
        "basic",
        "基础用法",
        "v-model 为 string[]，点击标题切换。",
        `<kt-collapse v-model="active">
  <kt-collapse-item name="1" title="标题一" value="内容">内容</kt-collapse-item>
  <kt-collapse-item name="2" title="带描述" label="描述信息">内容</kt-collapse-item>
</kt-collapse>`,
      ),
      d(
        "default-open",
        "默认展开",
        "v-model 初值 `['1']` 即可默认展开。",
        `<kt-collapse v-model="activeDefault">
  <kt-collapse-item name="1" title="默认展开项" value="内容">初始即展开</kt-collapse-item>
</kt-collapse>`,
      ),
      d(
        "disabled",
        "禁用",
        "disabled 项不透明度 0.5 且不响应点击。",
        `<kt-collapse-item name="d1" title="禁用项" disabled>不会展开</kt-collapse-item>`,
      ),
      d(
        "accordion",
        "手风琴模式",
        "accordion：同时只展开一项（v-model 仍为 string[]）。",
        `<kt-collapse v-model="active2" accordion>
  <kt-collapse-item name="a" title="手风琴 1">内容</kt-collapse-item>
  <kt-collapse-item name="b" title="手风琴 2">内容</kt-collapse-item>
</kt-collapse>`,
      ),
      d(
        "accordion-active",
        "手风琴单值 v-model:active",
        "accordion 场景可用 `active` / `update:active`（`v-model:active`）直接绑定单个 string；原数组 v-model 保留且同步，空字符串表示全部收起，不依赖 DOM 测量。",
        `<kt-collapse v-model:active="activeName" accordion>
  <kt-collapse-item name="a" title="手风琴 1">内容</kt-collapse-item>
  <kt-collapse-item name="b" title="手风琴 2">内容</kt-collapse-item>
</kt-collapse>`,
      ),
      d(
        "multi",
        "多开 + 无边框 + 图标",
        "border=false，左侧 icon。",
        `<kt-collapse v-model="active3" :border="false">
  <kt-collapse-item name="a" title="项 A" icon="setting">A 内容</kt-collapse-item>
  <kt-collapse-item name="b" title="项 B" icon="user">B 内容</kt-collapse-item>
</kt-collapse>`,
      ),
    ],
  },
  sticky: {
    route: "nav",
    demos: [
      d(
        "sticky-basic",
        "吸顶",
        "基于 position: sticky，z-index 99，background 设置不透明底色。",
        `<kt-sticky :offset-top="0" :z-index="99" background="var(--kt-background)">
  <view>我是吸顶栏</view>
</kt-sticky>`,
      ),
      d(
        "sticky-offset",
        "顶部偏移",
        "offset-top 设置吸顶距顶距离（px）。",
        `<kt-sticky :offset-top="8" background="var(--kt-background)">
  <view>offset-top = 8</view>
</kt-sticky>`,
      ),
      d(
        "sticky-event",
        "吸顶状态事件",
        "监听节流 `scroll` 事件返回 `{ scrollTop, isFixed }`：`isFixed` 仅由异步 `uni.createIntersectionObserver`（1px 哨兵 + relativeToViewport）计算，`scrollTop` 通过约 200ms 节流的异步 selectorQuery 读取；API 不可用端保持 `isFixed=false` 且不触发事件（B 级）。",
        `<kt-sticky :offset-top="0" background="var(--kt-background)" @scroll="onStickyScroll">
  <view>{{ fixed ? '已吸顶' : '未吸顶' }} · scrollTop = {{ scrollTop }}</view>
</kt-sticky>`,
      ),
    ],
  },
  navbar: {
    route: "nav",
    demos: [
      d(
        "navbar-basic",
        "基础用法",
        "title / left-text / right-text，事件 clickLeft、clickRight。",
        `<kt-navbar title="Kite UI" left-text="返回" right-text="菜单"
  @click-left="onBack" @click-right="onMenu" />`,
      ),
      d(
        "navbar-slots",
        "左右图标",
        "left-arrow / left-icon / right-icon。",
        `<kt-navbar title="搜索" :left-arrow="true" right-icon="search" />`,
      ),
      d(
        "navbar-border",
        "无边框",
        "border=false 去掉底部分隔线。",
        `<kt-navbar title="无边框导航栏" :border="false" left-text="返回" right-text="菜单" />`,
      ),
      d(
        "navbar-fixed",
        "固定顶部",
        "fixed + placeholder 占位；safe-area-inset-top 适配状态栏（46px + 安全区）。",
        `<kt-navbar title="固定导航栏" fixed :placeholder="true" :safe-area-inset-top="true" />`,
      ),
    ],
  },
  tabs: {
    route: "tabs",
    demos: [
      d(
        "basic",
        "基础用法",
        "v-model 为字符串 name；lazyRender 默认 true（首次激活才渲染内容）。",
        `<kt-tabs v-model="active">
  <kt-tab name="1" title="选项卡 1">内容 1</kt-tab>
  <kt-tab name="2" title="选项卡 2">内容 2</kt-tab>
</kt-tabs>`,
      ),
      d(
        "disabled",
        "禁用与红点",
        "disabled 标签不可点；dot 在标题右上显示红点。",
        `<kt-tabs v-model="active">
  <kt-tab name="x1" title="可用">可用</kt-tab>
  <kt-tab name="x2" title="红点标签" dot>红点标签</kt-tab>
  <kt-tab name="x3" title="禁用" disabled>不会显示</kt-tab>
</kt-tabs>`,
      ),
      d(
        "border",
        "无边框",
        "border=false 去掉标题栏底部分隔线。",
        `<kt-tabs v-model="active" :border="false">
  <kt-tab name="a" title="标签 A">内容</kt-tab>
  <kt-tab name="b" title="标签 B">内容</kt-tab>
</kt-tabs>`,
      ),
      d(
        "custom",
        "自定义主色与吸顶",
        "color 覆盖主色；sticky + offset-top 吸顶。",
        `<kt-tabs v-model="active" sticky :offset-top="0" color="var(--kt-success-color)">
  <kt-tab name="a" title="绿色主色">内容</kt-tab>
  <kt-tab name="b" title="标签 B">内容</kt-tab>
</kt-tabs>`,
      ),
      d(
        "card",
        "卡片型标签",
        '`type="card"` 渲染分段卡片标题栏，同样支持横向滚动与溢出。',
        `<kt-tabs v-model="active" type="card">
  <kt-tab name="c1" title="选项 1">卡片型标签内容</kt-tab>
  <kt-tab name="c2" title="选项 2">卡片型标签内容</kt-tab>
  <kt-tab name="c3" title="选项 3">卡片型标签内容</kt-tab>
</kt-tabs>`,
      ),
      d(
        "scroll",
        "长标题横向滚动",
        "标题栏为 `scroll-view` 横向滚动，取消单屏标签数限制；选中项通过 `scroll-into-view` 自动滚入，line 指示条由异步 `createSelectorQuery` 测量后做 transform 位移过渡；测量不可用端降级为 active 项内固定静态指示条（B 级），滚入位置跨端可能为贴边而非居中；不提供 swipeable 手势。",
        `<kt-tabs v-model="active">
  <kt-tab name="s1" title="推荐内容">内容</kt-tab>
  <kt-tab name="s2" title="关注动态">内容</kt-tab>
  <kt-tab name="s3" title="热门榜单">内容</kt-tab>
  <kt-tab name="s4" title="视频精选推荐">内容</kt-tab>
  <kt-tab name="s5" title="同城生活服务">内容</kt-tab>
  <kt-tab name="s6" title="直播与短视频精选">内容</kt-tab>
</kt-tabs>`,
      ),
    ],
  },
  tabbar: {
    route: "tabbar",
    demos: [
      d(
        "basic",
        "基础用法（fixed）",
        "v-model 受控切换；fixed 与 placeholder 默认 true，底部安全区默认开启。",
        `<kt-tabbar v-model="active">
  <kt-tabbar-item name="home" icon="home" text="首页" />
  <kt-tabbar-item name="cart" icon="cart" text="购物车" />
  <kt-tabbar-item name="message" icon="like" text="消息" />
  <kt-tabbar-item name="user" icon="user" text="我的" />
</kt-tabbar>`,
      ),
      d(
        "badge",
        "角标与红点",
        "badge 显示数字角标，dot 显示红点。",
        `<kt-tabbar v-model="active" :fixed="false">
  <kt-tabbar-item name="home" icon="home" text="首页" badge="2" />
  <kt-tabbar-item name="cart" icon="cart" text="购物车" />
  <kt-tabbar-item name="user" icon="user" text="我的" dot />
</kt-tabbar>`,
      ),
      d(
        "non-fixed",
        "非固定",
        "fixed=false 随文档流排布（适合嵌入页面/弹层）。",
        `<kt-tabbar v-model="active" :fixed="false" :safe-area-inset-bottom="false">
  <kt-tabbar-item name="home" icon="home" text="首页" />
  <kt-tabbar-item name="cart" icon="cart" text="购物车" />
</kt-tabbar>`,
      ),
    ],
  },
  "config-provider": {
    route: "config-provider",
    demos: [
      d(
        "theme",
        "主题切换",
        "theme 支持 light / dark / auto；auto 跟随宿主系统主题，切换后整棵子树消费对应 --kt-* token。",
        `<kt-config-provider theme="dark">
  <view class="page">
    <kt-cell-group><kt-cell title="Theme" value="dark" /></kt-cell-group>
  </view>
</kt-config-provider>`,
      ),
      d(
        "locale",
        "语言切换",
        "locale 动态切换当前语言；语言包需先用 Locale.use(lang, messages) 注册（内置 zh-CN）。",
        `import { Locale } from '@/uni_modules/kite-ui/index'
import enUS from '@/uni_modules/kite-ui/locale/lang/en-US'
Locale.use('en-US', enUS)

<kt-config-provider locale="en-US">
  <kt-empty />
</kt-config-provider>`,
      ),
      d(
        "theme-vars",
        "主题变量覆盖",
        "theme-vars 覆盖任意 --kt-* token（键可带或不带 --kt- 前缀），只作用于 ConfigProvider 子树。",
        `<kt-config-provider :theme-vars="{ '--kt-primary-color': '#0f766e', '--kt-radius-lg': '12px' }">
  <kt-button type="primary">Brand color</kt-button>
</kt-config-provider>`,
      ),
    ],
  },
  loading: {
    route: "loading",
    demos: [
      d(
        "type",
        "加载类型",
        "circular（默认，复用 kt-icon 圆环样式）/ spinner（12 线条）/ dots（Kite 扩展）。",
        `<kt-loading text="默认 circular"></kt-loading>
<kt-loading type="spinner" text="spinner 12 线条"></kt-loading>
<kt-loading type="dots" text="dots 三点"></kt-loading>`,
      ),
      d(
        "text",
        "文案与排列",
        "使用 text 属性或默认插槽；vertical 让图标与文案纵向排列。",
        `<kt-loading text="加载中..."></kt-loading>
<kt-loading type="spinner" vertical text="垂直排列"></kt-loading>`,
      ),
      d(
        "color",
        "尺寸与颜色",
        "size 同时设置宽高；color 覆盖图标颜色，text-color 单独控制文案颜色。",
        `<kt-loading color="var(--kt-primary-color)" text="自定义颜色"></kt-loading>
<kt-loading type="spinner" :size="40" color="var(--kt-success-color)"
  text-color="var(--kt-success-color)" text="大尺寸"></kt-loading>
<kt-loading type="dots" :size="40" color="var(--kt-warning-color)"></kt-loading>`,
      ),
      d(
        "usage",
        "按钮与页面加载",
        "独立组件可放在按钮、列表或页面任意位置；暗黑模式自动跟随 --kt-* token。",
        `<kt-button type="primary" :loading="true" text="按钮内加载"></kt-button>
<kt-loading type="spinner" :size="18" text="加载中..."></kt-loading>`,
      ),
    ],
  },
  skeleton: {
    route: "skeleton",
    demos: [
      d(
        "basic",
        "基础用法",
        "title + row=3 默认最后一行 60% 宽度；round 开启胶囊圆角。",
        `<kt-skeleton title :row="3"></kt-skeleton>
<kt-skeleton title :row="2" round></kt-skeleton>`,
      ),
      d(
        "avatar",
        "头像与段落",
        "avatar + avatar-size + avatar-shape；有头像时内容区顶部留 8px。",
        `<kt-skeleton avatar title :row="2" :avatar-size="40"></kt-skeleton>
<kt-skeleton avatar avatar-shape="square" title :row="2"></kt-skeleton>`,
      ),
      d(
        "image",
        "图片占位",
        "image 显示 96×96 图片占位与内置图标；image-shape=round 为 24px 圆角。",
        `<kt-skeleton image image-shape="round" title :row="2"></kt-skeleton>
<kt-skeleton image :image-size="64" :row="2"></kt-skeleton>`,
      ),
      d(
        "loading",
        "加载切换",
        "loading=true 显示骨架屏，loading=false 渲染默认插槽真实内容；可切换 animate。",
        `<kt-skeleton :loading="loading" title :row="3">
  <text>真实内容：列表项标题</text>
</kt-skeleton>
<kt-button type="primary" @click="loading = !loading">切换加载状态</kt-button>`,
      ),
    ],
  },
  notify: {
    route: "notify",
    demos: [
      d(
        "type",
        "通知类型",
        "primary / success / danger（默认）/ warning，showNotify 支持字符串或选项对象。",
        `<kt-notify></kt-notify>
import { showNotify } from '@/uni_modules/kite-ui/index'
showNotify({ type: 'primary', message: '通知消息示例' })
showNotify({ type: 'success', message: '通知消息示例' })
showNotify({ type: 'danger', message: '通知消息示例' })
showNotify({ type: 'warning', message: '通知消息示例' })`,
      ),
      d(
        "position",
        "位置与时长",
        "position=bottom 从底部滑入；duration 控制自动关闭毫秒数，0 常驻需手动 closeNotify。",
        `<kt-notify></kt-notify>
showNotify({ position: 'bottom', message: '通知消息示例', duration: 2000 })
showNotify({ type: 'success', message: '通知消息示例', duration: 0 })
closeNotify()`,
      ),
      d(
        "custom",
        "自定义颜色",
        "color 控制文字颜色，background 覆盖类型背景色。",
        `showNotify({ message: '通知消息示例', color: '#ad0000', background: '#ffe1e1', duration: 2000 })`,
      ),
      d(
        "component",
        "组件式与安全区",
        "v-model:show 控制显隐；safe-area-inset-top 在顶部增加安全区内边距，overlay 打开遮罩。",
        `<kt-notify
  v-model:show="show"
  type="primary"
  message="通知消息示例"
  :duration="0"
  :safe-area-inset-top="true"
  :overlay="true"
></kt-notify>`,
      ),
    ],
  },
  "action-sheet": {
    route: "action-sheet",
    demos: [
      d(
        "basic",
        "基础用法",
        "actions 数组渲染选项；close-on-click-action 点击选项后自动关闭，select 事件返回 action 与 index。",
        `<kt-action-sheet
  v-model:show="show"
  :actions="actions"
  close-on-click-action
  @select="onSelect"
/>`,
      ),
      d(
        "cancel",
        "取消按钮与描述",
        "description 显示在选项上方并带分割线；cancel-text 提供取消按钮，点击触发 cancel 事件。",
        `<kt-action-sheet
  v-model:show="show"
  :actions="actions"
  description="描述文字"
  cancel-text="取消"
  close-on-click-action
  @select="onSelect"
  @cancel="onCancel"
/>`,
      ),
      d(
        "status",
        "选项状态",
        "支持 icon、subname、color、disabled 与 loading；禁用/加载项不触发点击。",
        `<kt-action-sheet
  v-model:show="show"
  :actions="[
    { name: '分享', icon: 'star', subname: '描述文字' },
    { name: '收藏', icon: 'delete', color: 'var(--kt-danger-color)' },
    { name: '禁用选项', disabled: true },
    { name: '加载中选项', loading: true },
  ]"
  cancel-text="取消"
/>`,
      ),
      d(
        "component",
        "自定义内容与圆角",
        "title + 默认插槽可自定义面板内容；round 默认 true，safe-area-inset-bottom 适配底部安全区。",
        `<kt-action-sheet v-model:show="show" title="自定义内容" cancel-text="取消">
  <view style="padding: 16px">面板内容</view>
</kt-action-sheet>`,
      ),
    ],
  },
  "swipe-cell": {
    route: "swipe-cell",
    demos: [
      d(
        "basic",
        "基础用法",
        "左滑露出右侧操作按钮，点按触发 click 事件。",
        `<kt-swipe-cell @click="onClick" @open="onOpen" @close="onClose">
  <template v-slot:right>
    <view class="action">删除</view>
  </template>
  <kt-cell title="滑动单元格" label="左滑显示操作按钮" />
</kt-swipe-cell>`,
      ),
      d(
        "left",
        "左右双向操作",
        "同时提供 left / right 具名插槽。",
        `<kt-swipe-cell>
  <template v-slot:left><view class="action">收藏</view></template>
  <template v-slot:right><view class="action">删除</view></template>
  <kt-cell title="左右滑动展开操作" />
</kt-swipe-cell>`,
      ),
      d(
        "before-close",
        "before-close 拦截",
        "before-close 返回 false 时阻止关闭并回弹。",
        `<kt-swipe-cell :before-close="beforeClose">
  <template v-slot:right><view class="action">删除</view></template>
  <kt-cell title="before-close 拦截示例" />
</kt-swipe-cell>`,
      ),
      d(
        "methods",
        "通过方法控制",
        "ref 调用 open('right') / close() 并监听 open / close 事件。",
        `<kt-swipe-cell ref="cellRef" @open="onOpen" @close="onClose">
  <template v-slot:right><view class="action">删除</view></template>
  <kt-cell title="滑动单元格" />
</kt-swipe-cell>
<kt-button @click="cellRef.open('right')">打开右侧</kt-button>`,
      ),
      d(
        "disabled",
        "禁用",
        "disabled 时不可滑动，也不触发 click。",
        `<kt-swipe-cell disabled>
  <template v-slot:right><view class="action">删除</view></template>
  <kt-cell title="禁用滑动" />
</kt-swipe-cell>`,
      ),
    ],
  },
  "pull-refresh": {
    route: "pull-refresh",
    demos: [
      d(
        "basic",
        "基础用法",
        "v-model 控制加载态，松手触发 refresh，完成后回弹显示 success。",
        `<kt-pull-refresh v-model="loading" @refresh="onRefresh" @success="onSuccess">
  <view class="content">下拉刷新 (页面滚动)</view>
</kt-pull-refresh>`,
      ),
      d(
        "scroll-view",
        "scroll-view 内使用",
        "滚动容器为 scroll-view 时传入 scroll-target 选择器。",
        `<scroll-view class="scroll" scroll-y style="height: 220px">
  <kt-pull-refresh v-model="loading" scroll-target=".scroll" @refresh="onRefresh">
    <view style="padding: 16px">列表项</view>
  </kt-pull-refresh>
</scroll-view>`,
      ),
    ],
  },
  form: { route: "form", demos: formDemoBlocks },
  field: { route: "form", demos: formDemoBlocks.filter((item) => item.block !== "input") },
  input: { route: "form", demos: formDemoBlocks.filter((item) => item.block === "input") },
  area: {
    route: "business",
    demos: [
      d(
        "area",
        "省市区选择",
        "底部弹层三列选择，v-model 返回 { province, city, district }。",
        `<kt-area v-model:show="areaShow" v-model="area" @confirm="onAreaConfirm" />`,
      ),
    ],
  },
  "contact-card": {
    route: "business",
    demos: [
      d(
        "contact",
        "联系人卡片",
        "可编辑联系人卡与新增联系人占位卡，分别触发 edit / click。",
        `<kt-contact-card name="王小明" tel="13800000000" info="wangxm@example.com" @edit="onContactEdit" />
<kt-contact-card type="add" @click="onContactClick" />`,
      ),
    ],
  },
  coupon: {
    route: "business",
    demos: [
      d(
        "coupon",
        "优惠券",
        "支持金额、条件、描述、禁用原因与选中态；不可用券点击不触发。",
        `<kt-coupon
  v-for="(c, index) in coupons"
  :key="index"
  :title="c.title"
  :value="c.value"
  :condition="c.condition"
  :description="c.description"
  :reason="c.reason"
  :usable="c.usable"
  :selected="c.selected"
  :show-select="true"
  @click="onCouponClick(index)"
/>`,
      ),
    ],
  },
  "address-edit": {
    route: "business",
    demos: [
      d(
        "address-edit",
        "地址编辑",
        "收货人 / 手机号 / 地区 / 详细地址 / 邮编 / 默认开关，保存与删除事件。",
        `<kt-address-edit
  v-model="address"
  :show-delete="true"
  @save="onAddressSave"
  @remove="onAddressRemove"
/>`,
      ),
    ],
  },
  "address-list": {
    route: "business",
    demos: [
      d(
        "address-list",
        "地址列表",
        "列表项选择、编辑与删除，底部新增按钮。",
        `<kt-address-list
  :list="list"
  :show-delete="true"
  :add-button-text="addText"
  @select="onListSelect"
  @edit="onListEdit"
  @del="onListDelete"
  @add="onListAdd"
/>`,
      ),
    ],
  },
};
