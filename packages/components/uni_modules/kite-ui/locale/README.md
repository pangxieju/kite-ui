# Kite UI Locale

组件库内置文案的语言包目录。

## 目录

```text
locale/
  index.ts            # Locale.use / Locale.add / useCurrentLang / ktTranslate / useKtLocale
  lang/<lang>.ts      # 39 个语言包（文件名与 Vant 4 一致）
```

- 默认语言 `zh-CN`，`locale/index.ts` 只静态引入 `lang/zh-CN.ts`（默认语言与回退基线），其余 38 个语言包由业务按需引入，不增大默认包。
- 消息值为扁平字符串 `Record<string, string>`，key 集合在 39 个文件间完全一致：

| key | 说明 | 来源 |
| --- | --- | --- |
| `confirm` | Dialog 确认按钮默认文案 | Vant 4（MIT） |
| `cancel` | Dialog 取消按钮默认文案 | Vant 4（MIT） |
| `loading` | Toast loading 默认文案 | Vant 4（MIT） |
| `delete` | 通用删除文案（预留，便于从 Vant 迁移） | Vant 4（MIT） |
| `ktEmpty` | Empty 默认描述 | Kite UI |
| `ktClose` | 通用关闭文案 | Kite UI |

## 来源与许可

共享 key（`confirm` / `cancel` / `loading` / `delete`）的译文移植自 [Vant 4](https://github.com/youzan/vant) `packages/vant/src/locale/lang/<lang>.ts`（MIT License, Copyright (c) 2016-present Youzan），每个语言文件头部已注明来源；Kite 特有 key（`ktEmpty` / `ktClose`）由 Kite UI 贡献者翻译。

## 使用

```ts
import { Locale, useCurrentLang } from '@/uni_modules/kite-ui/index'
import enUS from '@/uni_modules/kite-ui/locale/lang/en-US'

Locale.use('en-US', enUS) // 注册并切换
Locale.add({ 'en-US': { confirm: 'OK' } }) // 覆盖/扩展
const current = useCurrentLang() // Ref<string>
```

或通过 `<kt-config-provider locale="en-US">` 切换（需先 `Locale.use('en-US', enUS)` 注册）。

RTL 语言（`ar-SA` / `fa-IR` / `he-IL`）只提供文案，不做布局镜像（与 Vant 一致）。

## 校验

```sh
pnpm check:locales
```

校验 39 个文件集合、key 集合与 `zh-CN` 完全一致、无空值、无重复 key、`package.json` exports 覆盖 `./locale` 与 `./locale/lang/*`。
