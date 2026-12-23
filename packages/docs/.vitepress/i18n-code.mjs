// English localization for demo/example *code* strings.
//
// The demo snippets and the import-usage example in component-data.mjs embed
// Chinese UI labels (e.g. `>主要按钮</kt-button>`). Chinese pages keep them;
// English pages must not show Chinese inside code blocks (P1-3). Rather than
// duplicating every snippet per language, we map each distinct Chinese run to
// its English equivalent and rewrite the code when generating en pages.
//
// Each key is a maximal CJK run (CJK + CJK punctuation) captured from the
// snippets. Replacements run longest-first so shorter words never split a
// longer phrase.

const CODE_EN = {
  "三行省略：这是一段很长很长很长很长很长很长很长很长很长很长很长很长很长的文本，用于验证三行省略号效果":
    "Three-line ellipsis: a very long text used to verify the three-line ellipsis effect",
  "两行省略：这是一段很长很长很长很长很长很长很长很长很长的文本，用于验证两行省略号效果":
    "Two-line ellipsis: a very long text used to verify the two-line ellipsis effect",
  "这是一段很长很长很长很长很长很长的文本，用于验证单行省略号效果":
    "This is a very long text used to verify the single-line ellipsis effect",
  很长很长的一段单行省略文本: "very long single-line ellipsis text",
  很长很长的一段两行省略文本: "very long two-line ellipsis text",
  "确定要执行该操作吗？": "Are you sure you want to proceed?",
  "真实内容：列表项标题": "Real content: list item title",
  这是一条文字提示: "This is a text hint",
  这是一段弹窗内容: "This is dialog content",
  "页面挂载宿主：": "Mount host on page: ",
  没有搜索结果: "No search results",
  可点击单元格: "Clickable cell",
  点击整行触发: "click to trigger on the whole row",
  大尺寸单元格: "Large cell",
  右侧默认插槽: "Right default slot",
  期间拦截点击: "Block clicks during",
  无边框导航栏: "Borderless nav bar",
  切换加载状态: "Toggle loading state",
  通知消息示例: "Notification message example",
  自定义颜色: "Custom color",
  折叠内容区: "Collapse content area",
  我是吸顶栏: "I am a sticky bar",
  禁用单元格: "Disabled cell",
  右侧值插槽: "Right value slot",
  可关闭弹层: "Closable popup",
  点击确认后: "After clicking confirm",
  与事件控制: "and event control",
  虚线分割线: "Dashed divider",
  默认展开项: "Default expanded item",
  初始即展开: "Expanded initially",
  固定导航栏: "Fixed nav bar",
  按钮内加载: "Loading inside button",
  加载中选项: "Loading option",
  自定义内容: "Custom content",
  主要按钮: "Primary button",
  朴素圆角: "Plain rounded",
  分组标题: "Group title",
  描述信息: "Description",
  弹层内容: "Popup content",
  选择操作: "Choose action",
  确认操作: "Confirm action",
  保存成功: "Saved successfully",
  折叠标题: "Collapse title",
  居中文字: "Centered text",
  左侧文字: "Left text",
  刷新重试: "Refresh / retry",
  真实内容: "Real content",
  次要文本: "Secondary text",
  强调标题: "Emphasis title",
  通栏按钮: "Block button",
  基础用法: "Basic usage",
  垂直居中: "Vertically centered",
  居中内容: "Centered content",
  底部内容: "Bottom content",
  顶部内容: "Top content",
  圆角弹层: "Rounded popup",
  立即显示: "Show immediately",
  秒后关闭: "seconds later",
  顶部提示: "Top toast",
  底部提示: "Bottom toast",
  异步拦截: "Async intercept",
  秒才关闭: "seconds before closing",
  主色文本: "Primary text",
  禁用文本: "Disabled text",
  右侧文字: "Right text",
  独立徽标: "Standalone badge",
  加载失败: "Load failed",
  属性替换: "property replacement",
  不会展开: "will not expand",
  红点标签: "Dot label",
  不会显示: "will not show",
  绿色主色: "Green primary",
  垂直排列: "Vertical layout",
  描述文字: "Description text",
  禁用选项: "Disabled option",
  面板内容: "Panel content",
  提交中: "Submitting",
  单元格: "Cell",
  可点击: "Clickable",
  加载中: "Loading",
  函数式: "Functional",
  购物车: "Cart",
  值插槽: "Value slot",
  组件式: "Component-based",
  标题一: "Title one",
  带描述: "With description",
  禁用项: "Disabled item",
  手风琴: "Accordion",
  选项卡: "Tab",
  大尺寸: "Large",
  提交: "Submit",
  内容: "Content",
  成功: "Success",
  取消: "Cancel",
  标题: "Title",
  首页: "Home",
  返回: "Back",
  菜单: "Menu",
  选项: "Option",
  搜索: "Search",
  背景: "Background",
  操作: "Action",
  失败: "Failed",
  通过: "via",
  纵向: "Vertical",
  使用: "Use",
  我的: "Mine",
  设置: "Settings",
  收藏: "Favorite",
  可用: "Available",
  禁用: "Disabled",
  标签: "Tag",
  消息: "Message",
  默认: "Default",
  线条: "Line",
  三点: "More",
  分享: "Share",
  一: "1",
  二: "2",
  项: "item",
};

const ENTRIES = Object.entries(CODE_EN).sort((a, b) => b[0].length - a[0].length);
const CJK = /[\u4e00-\u9fff]/;

/** Rewrite Chinese UI labels in a code snippet to English (en pages only). */
export function localizeCode(code, lang) {
  if (lang !== "en" || !code || !CJK.test(code)) return code;
  let out = code;
  for (const [zh, en] of ENTRIES) {
    if (out.includes(zh)) out = out.split(zh).join(en);
  }
  return out;
}
