import { defineConfig } from "vitepress";
import { KITE_COMPONENTS, KITE_CATEGORIES } from "./component-data.mjs";

// 站点部署在 GitHub Pages 的同域子路径 /kite-ui/（自定义域名 https://pangxieju.com/kite-ui/）。
// 注意：head 中的链接不会自动叠加 base，必须自己拼上 docsBase；
// themeConfig.logo 的 /logo.svg 由 VitePress 自动叠加 base。
const docsBase = process.env.DOCS_BASE ?? "/kite-ui/";

const componentNavItems = (link: string, textOf: (c) => string) =>
  KITE_CATEGORIES.map((cat) => ({
    text: cat.title,
    items: KITE_COMPONENTS.filter((c) => c.category === cat.key).map((c) => ({
      text: textOf(c),
      link: `${link}${c.id}`,
    })),
  }));

const zhSidebar = [
  {
    text: "开始",
    items: [
      { text: "快速开始", link: "/guide/getting-started" },
      { text: "主题定制", link: "/guide/theming" },
      { text: "暗黑模式", link: "/guide/dark-mode" },
      { text: "国际化", link: "/guide/i18n" },
      { text: "贡献指南", link: "/guide/contributing" },
    ],
  },
  {
    text: "组件",
    items: [
      { text: "组件总览", link: "/components/" },
      { text: "表单组件（二期）", link: "/components/form" },
      { text: "业务组件（二期）", link: "/components/business" },
    ],
  },
  ...componentNavItems("/components/", (c) => `${c.name} ${c.zh}`),
  {
    text: "参考",
    items: [
      { text: "兼容性表格", link: "/compatibility" },
      { text: "更新日志", link: "/changelog" },
      { text: "FAQ", link: "/faq" },
    ],
  },
];

const enSidebar = [
  {
    text: "Guide",
    items: [
      { text: "Getting Started", link: "/en/guide/getting-started" },
      { text: "概览（简体中文）", link: "/" },
    ],
  },
];

export default defineConfig({
  lang: "zh-CN",
  title: "Kite UI",
  description:
    "面向 uni-app X 的移动端 UI 组件库：一套 UTS/Vue 代码覆盖 Android、iOS、鸿蒙 next、Web H5 与微信小程序，设计与命名对齐 Vant 4。",
  base: docsBase,
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ["meta", { name: "theme-color", content: "#1989fa" }],
    ["link", { rel: "icon", href: `${docsBase}favicon.ico` }],
    ["link", { rel: "icon", type: "image/png", href: `${docsBase}favicon.png` }],
    ["link", { rel: "apple-touch-icon", href: `${docsBase}apple-touch-icon.png` }],
  ],
  locales: {
    root: {
      label: "简体中文",
      lang: "zh-CN",
      themeConfig: {
        nav: [
          { text: "指南", link: "/guide/getting-started", activeMatch: "/guide/" },
          { text: "组件", link: "/components/", activeMatch: "/components/" },
          { text: "兼容性", link: "/compatibility" },
          { text: "更新日志", link: "/changelog" },
          { text: "FAQ", link: "/faq" },
        ],
        sidebar: zhSidebar,
      },
    },
    en: {
      label: "English (partial)",
      lang: "en-US",
      link: "/en/",
      themeConfig: {
        nav: [
          { text: "Guide", link: "/en/guide/getting-started" },
          { text: "Components (中文)", link: "/components/" },
        ],
        sidebar: enSidebar,
      },
    },
  },
  themeConfig: {
    logo: { src: "/logo.svg", alt: "Kite UI" },
    siteTitle: "Kite UI",
    socialLinks: [{ icon: "github", link: "https://github.com/pangxieju/kite-ui" }],
    // 本地搜索：构建时生成索引，无需外部服务
    search: {
      provider: "local",
      options: {
        translations: {
          button: { buttonText: "搜索文档", buttonAriaLabel: "搜索文档" },
          modal: {
            noResultsText: "没有找到相关结果",
            resetButtonTitle: "清除查询",
            footer: {
              selectText: "选择",
              navigateText: "切换",
              closeText: "关闭",
            },
          },
        },
      },
    },
    outline: { level: [2, 3], label: "本页目录" },
    docFooter: { prev: "上一页", next: "下一页" },
    returnToTopLabel: "回到顶部",
    darkModeSwitchLabel: "外观",
    sidebarMenuLabel: "菜单",
    langMenuLabel: "语言",
    footer: {
      message: "基于 MIT 许可发布。",
      copyright: "Copyright © 2026 Kite UI contributors",
    },
    editLink: {
      pattern: "https://github.com/pangxieju/kite-ui/edit/main/packages/docs/:path",
      text: "在 GitHub 上编辑此页",
    },
  },
});
