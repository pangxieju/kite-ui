# Getting Started

> English documentation is partial (this page + the home page only). Please refer to the [简体中文快速开始](/guide/getting-started) and [组件总览](/components/) for complete details.

## Requirements

- HBuilderX >= 5.33 (steam mode) with the uni-app X compiler; versions below 5.33 (including 5.26) are unsupported (`kt-space` CSS `gap` on App requires 5.33+)
- WeChat Mini Program: platform requires HBuilderX 4.41+, but the Kite UI baseline is >= 5.33
- Node.js >= 22 (repository tooling and docs site only)

## Access

Copy `packages/components/uni_modules/kite-ui` into your project `uni_modules/` directory and enable easycom:

```json
{
  "easycom": {
    "autoscan": true
  }
}
```

Components use the `kt-` prefix, e.g. `<kt-button>`, and CSS variables use `--kt-*`.

## Links

- [Home](/en/)
- [中文：快速开始](/guide/getting-started)
- [中文：兼容性表格](/compatibility)
