import DefaultTheme from "vitepress/theme";
import type { Theme } from "vitepress";
import "./custom.css";
import "./kt-tokens.css";

export default {
  extends: DefaultTheme,
} satisfies Theme;
