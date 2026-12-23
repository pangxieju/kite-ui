import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitepress";
import { KITE_COMPONENTS, KITE_CATEGORIES } from "./component-data.mjs";
import { DOCS_LOCALES, UI } from "./locales.mjs";

// 站点部署在 GitHub Pages 的同域子路径 /kite-ui/（自定义域名 https://pangxieju.com/kite-ui/）。
// 注意：head 中的链接不会自动叠加 base，必须自己拼上 docsBase；
// themeConfig.logo 的 /logo/logo-mark.svg 由 VitePress 自动叠加 base。
const docsBase = process.env.DOCS_BASE ?? "/kite-ui/";

// 版本号单一来源：packages/components/package.json（不在配置里硬编码）。
const here = path.dirname(fileURLToPath(import.meta.url));
const compPkg = JSON.parse(
  fs.readFileSync(path.resolve(here, "../../components/package.json"), "utf8"),
);
const version = compPkg.version;

const GUIDE_PAGES = {
  root: [
    ["介绍", "/", "intro"],
    ["快速上手", "/guide/getting-started", "getting-started"],
    ["进阶用法", "/guide/advanced", "advanced"],
    ["主题定制", "/guide/theming", "theming"],
    ["暗黑模式", "/guide/dark-mode", "dark-mode"],
    ["国际化", "/guide/i18n", "i18n"],
    ["五端兼容性", "/compatibility", "compatibility"],
    ["常见问题", "/faq", "faq"],
    ["更新日志", "/changelog", "changelog"],
    ["贡献指南", "/guide/contributing", "contributing"],
    ["设计资源", "/guide/design-resources", "design-resources"],
  ],
  en: [
    ["Introduction", "/en/", "intro"],
    ["Getting Started", "/en/guide/getting-started", "getting-started"],
    ["Advanced Usage", "/en/guide/advanced", "advanced"],
    ["Theming", "/en/guide/theming", "theming"],
    ["Dark Mode", "/en/guide/dark-mode", "dark-mode"],
    ["Internationalization", "/en/guide/i18n", "i18n"],
    ["Compatibility", "/en/compatibility", "compatibility"],
    ["FAQ", "/en/faq", "faq"],
    ["Changelog", "/en/changelog", "changelog"],
    ["Contributing", "/en/guide/contributing", "contributing"],
    ["Design Resources", "/en/guide/design-resources", "design-resources"],
  ],
};

const CATEGORY_TITLES = {
  root: Object.fromEntries(KITE_CATEGORIES.map((c) => [c.key, c.title])),
  en: Object.fromEntries(KITE_CATEGORIES.map((c) => [c.key, c.titleEn])),
};

const componentText = (c, key) => (key === "root" ? `${c.name} ${c.zh}` : c.name);

function buildSidebar(key) {
  const ui = UI[key].sidebar;
  const prefix = key === "root" ? "" : "/en";
  const guide = [
    {
      text: ui.guide,
      items: GUIDE_PAGES[key].map(([text, link]) => ({ text, link })),
    },
    {
      text: ui.components,
      items: [
        { text: ui.overview, link: `${prefix}/components/` },
        ...KITE_CATEGORIES.filter((c) => c.key !== "form" && c.key !== "business").map((cat) => ({
          text: CATEGORY_TITLES[key][cat.key],
          collapsed: false,
          items: KITE_COMPONENTS.filter((c) => c.category === cat.key).map((c) => ({
            text: componentText(c, key),
            link: `${prefix}/components/${c.id}`,
          })),
        })),
        {
          text: ui.formGroup,
          link: `${prefix}/components/form`,
        },
        {
          text: ui.businessGroup,
          link: `${prefix}/components/business`,
        },
        { text: ui.composable, link: `${prefix}/guide/i18n#api` },
      ],
    },
    {
      text: ui.reference,
      items: [
        {
          text: GUIDE_PAGES[key].find((g) => g[2] === "compatibility")[0],
          link: `${prefix}/compatibility`,
        },
        {
          text: GUIDE_PAGES[key].find((g) => g[2] === "changelog")[0],
          link: `${prefix}/changelog`,
        },
        { text: GUIDE_PAGES[key].find((g) => g[2] === "faq")[0], link: `${prefix}/faq` },
      ],
    },
  ];
  return guide;
}

function buildNav(key) {
  const ui = UI[key].nav;
  const prefix = key === "root" ? "" : "/en";
  return [
    { text: ui.guide, link: `${prefix}/guide/getting-started`, activeMatch: `${prefix}/guide/` },
    { text: ui.components, link: `${prefix}/components/`, activeMatch: `${prefix}/components/` },
    { text: ui.compatibility, link: `${prefix}/compatibility` },
    { text: ui.changelog, link: `${prefix}/changelog` },
    { text: ui.faq, link: `${prefix}/faq` },
  ];
}

const localeEntries = Object.fromEntries(
  DOCS_LOCALES.map((loc) => {
    const ui = UI[loc.key === "en" ? "en" : "root"];
    const key = loc.key === "en" ? "en" : "root";
    return [
      loc.key,
      {
        label: loc.key === "en" ? "English" : ui.label,
        lang: loc.code,
        ...(loc.link ? { link: loc.link } : {}),
        themeConfig: {
          nav: buildNav(key),
          sidebar: buildSidebar(key),
          outline: ui.outline,
          docFooter: ui.docFooter,
          returnToTopLabel: ui.returnToTopLabel,
          darkModeSwitchLabel: ui.darkModeSwitchLabel,
          lightModeSwitchTitle: ui.lightModeSwitchTitle,
          darkModeSwitchTitle: ui.darkModeSwitchTitle,
          sidebarMenuLabel: ui.sidebarMenuLabel,
          langMenuLabel: ui.langMenuLabel,
          footer: ui.footer,
          editLink: {
            pattern: `https://github.com/pangxieju/kite-ui/edit/main/packages/docs/:path`,
            text: ui.editLinkText,
          },
          search: {
            provider: "local",
            options: { translations: ui.search },
          },
        },
      },
    ];
  }),
);

export default defineConfig({
  lang: "zh-CN",
  title: "Kite UI",
  description:
    "面向 uni-app X 的移动端 UI 组件库：一套 UTS/Vue 代码覆盖 Android、iOS、鸿蒙 next、Web H5 与微信小程序，设计与命名对齐 Vant 4。",
  base: docsBase,
  cleanUrls: true,
  vite: {
    define: {
      __DOCS_BUILD_ID__: JSON.stringify(
        process.env.GITHUB_RUN_ID || process.env.GITHUB_SHA || process.env.BUILD_ID || "dev",
      ),
    },
  },
  lastUpdated: true,
  appearance: true,
  head: [
    ["meta", { name: "theme-color", content: "#1989fa" }],
    ["link", { rel: "icon", href: `${docsBase}favicon.ico` }],
    ["link", { rel: "icon", type: "image/png", href: `${docsBase}favicon.png` }],
    ["link", { rel: "apple-touch-icon", href: `${docsBase}apple-touch-icon.png` }],
  ],
  locales: localeEntries,
  themeConfig: {
    logo: { src: "/logo/logo-mark.svg", alt: "Kite UI", width: 28, height: 28 },
    siteTitle: "Kite UI",
    socialLinks: [{ icon: "github", link: "https://github.com/pangxieju/kite-ui" }],
    i18nRouting: true,
    version,
    // 组件页右侧手机模拟器（KtPreviewDock）读取的映射真源由 component-data.mjs 提供；
    // KtDemo 通过 frontmatter 的 demoRoute/demoGroup 与 prop block 定位到 playground。
    outline: { level: [2, 3], label: "本页目录" },
    footer: { message: "基于 MIT 许可发布。" },
  },
});
