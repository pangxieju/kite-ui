// Single source of truth for docs-site languages (architect §1.1).
// Add a language = add an entry here + create docs/<prefix>/ content + add UI strings below.
export const DOCS_LOCALES = [
  {
    key: "root",
    code: "zh-CN",
    prefix: "",
    dir: "root",
    label: "简体中文",
    labelEn: "Simplified Chinese",
  },
  {
    key: "en",
    code: "en-US",
    prefix: "/en/",
    dir: "en",
    label: "English",
    labelEn: "English",
    link: "/en/",
  },
];

// Per-locale site UI strings (nav / sidebar / search / footer / outline / docFooter / editLink / status).
export const UI = {
  root: {
    label: "简体中文",
    nav: {
      guide: "指南",
      components: "组件",
      compatibility: "兼容性",
      changelog: "更新日志",
      faq: "FAQ",
    },
    sidebar: {
      guide: "开发指南",
      components: "组件",
      overview: "组件总览",
      reference: "参考",
      composable: "组合式 API",
      formGroup: "表单组件（二期）",
      businessGroup: "业务组件（二期）",
    },
    search: {
      button: { buttonText: "搜索文档", buttonAriaLabel: "搜索文档" },
      modal: {
        noResultsText: "没有找到相关结果",
        resetButtonTitle: "清除查询",
        footer: { selectText: "选择", navigateText: "切换", closeText: "关闭" },
      },
    },
    outline: { level: [2, 3], label: "本页目录" },
    docFooter: { prev: "上一页", next: "下一页" },
    returnToTopLabel: "回到顶部",
    darkModeSwitchLabel: "外观",
    lightModeSwitchTitle: "切换到亮色模式",
    darkModeSwitchTitle: "切换到暗色模式",
    sidebarMenuLabel: "菜单",
    langMenuLabel: "语言",
    footer: { message: "基于 MIT 许可发布。", copyright: "Copyright © 2026 Kite UI contributors" },
    editLinkText: "在 GitHub 上编辑此页",
    outlineTitle: "本页目录",
    preview: { title: "手机预览", open: "新窗口打开", comingSoon: "在线预览即将开放" },
    langFallback: "此页暂无对应语言版本，已返回该语言首页",
  },
  en: {
    label: "English",
    nav: {
      guide: "Guide",
      components: "Components",
      compatibility: "Compatibility",
      changelog: "Changelog",
      faq: "FAQ",
    },
    sidebar: {
      guide: "Development Guide",
      components: "Components",
      overview: "Overview",
      reference: "Reference",
      composable: "Composition API",
      formGroup: "Form (phase 2)",
      businessGroup: "Business (phase 2)",
    },
    search: {
      button: { buttonText: "Search docs", buttonAriaLabel: "Search docs" },
      modal: {
        noResultsText: "No results found",
        resetButtonTitle: "Reset search",
        footer: { selectText: "to select", navigateText: "to navigate", closeText: "to close" },
      },
    },
    outline: { level: [2, 3], label: "On this page" },
    docFooter: { prev: "Previous page", next: "Next page" },
    returnToTopLabel: "Return to top",
    darkModeSwitchLabel: "Appearance",
    lightModeSwitchTitle: "Switch to light theme",
    darkModeSwitchTitle: "Switch to dark theme",
    sidebarMenuLabel: "Menu",
    langMenuLabel: "Language",
    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © 2026 Kite UI contributors",
    },
    editLinkText: "Edit this page on GitHub",
    outlineTitle: "On this page",
    preview: {
      title: "Mobile preview",
      open: "Open in new window",
      comingSoon: "Preview coming soon",
    },
    langFallback:
      "This page is not available in the selected language yet; returned to its home page",
  },
};
