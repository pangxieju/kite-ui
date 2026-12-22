import DefaultTheme from "vitepress/theme";
import type { Theme } from "vitepress";
import "./custom.css";
import "./kt-tokens.css";
import ComponentGrid from "./components/ComponentGrid.vue";
import KtDemo from "./components/KtDemo.vue";

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component("ComponentGrid", ComponentGrid);
    app.component("KtDemo", KtDemo);
  },
} satisfies Theme;
