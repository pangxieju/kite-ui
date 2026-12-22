import { defineConfig } from "vitepress";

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
      { text: "基础组件", link: "/components/basic" },
      { text: "反馈组件", link: "/components/feedback" },
      { text: "展示组件", link: "/components/display" },
      { text: "导航组件", link: "/components/navigation" },
      { text: "表单组件", link: "/components/form" },
      { text: "业务组件", link: "/components/business" },
    ],
  },
  {
    text: "参考",
    items: [
      { text: "兼容性表格", link: "/compatibility" },
      { text: "更新日志", link: "/changelog" },
      { text: "FAQ", link: "/faq" },
    ],
  },
];

export default defineConfig({
  lang: "zh-CN",
  title: "Kite UI",
  description:
    "面向 uni-app X 的移动端 UI 组件库：一套 UTS/Vue 代码覆盖 Android、iOS、鸿蒙 next、Web H5 与微信小程序，设计与命名对齐 Vant 4。",
  base: process.env.DOCS_BASE ?? "/kite-ui/",
  cleanUrls: true,
  lastUpdated: true,
  head: [["meta", { name: "theme-color", content: "#1989fa" }]],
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
      label: "English",
      lang: "en-US",
      link: "/en/",
      themeConfig: {
        nav: [{ text: "Guide", link: "/en/guide/getting-started" }],
        sidebar: [
          {
            text: "Guide",
            items: [{ text: "Getting Started", link: "/en/guide/getting-started" }],
          },
        ],
      },
    },
  },
  themeConfig: {
    socialLinks: [{ icon: "github", link: "https://github.com/pangxieju/kite-ui" }],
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
