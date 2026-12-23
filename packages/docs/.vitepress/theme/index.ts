import DefaultTheme from "vitepress/theme";
import type { Theme } from "vitepress";
import "./custom.css";
import "./pixel-v3.css";
import "./kt-tokens.css";
import Layout from "./Layout.vue";
import ComponentGrid from "./components/ComponentGrid.vue";
import KtAsset from "./components/KtAsset.vue";
import KtDemo from "./components/KtDemo.vue";
import KtHomeIntro from "./components/KtHomeIntro.vue";
import KtPhoneFrame from "./components/KtPhoneFrame.vue";
import KtPreviewDock from "./components/KtPreviewDock.vue";

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component("ComponentGrid", ComponentGrid);
    app.component("KtAsset", KtAsset);
    app.component("KtDemo", KtDemo);
    app.component("KtHomeIntro", KtHomeIntro);
    app.component("KtPhoneFrame", KtPhoneFrame);
    app.component("KtPreviewDock", KtPreviewDock);
  },
} satisfies Theme;
