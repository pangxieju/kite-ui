# Kite UI 测试用例库（test-cases）

> 版本：v1（2026-12-23）· 适用：Kite UI 首期 20 组件 + Loading / Skeleton / Notify / ActionSheet（共 24 个可测组件）+ ConfigProvider + 文档站 + H5 playground。
> 基线：H5 已验收构建 `87fcdb4`（入口 `?v=87fcdb4`），主题 auto/light/dark，i18n zh-CN/en-US。
> 字段：`ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据`。
> 类型取值：功能 / 视觉 / 兼容 / 回归 / 易用。优先级：P0 阻塞发布 / P1 重要 / P2 一般。端：H5 为必测端；App（Android/iOS）、鸿蒙 next、微信小程序标注「待真机/待 appid」。数值阈值来源：Vant 4.10.2 变量（`docs/design/reference/vant-4.10.2-vars.txt`）、像素规范（`docs/design/vant-pixel-parity-spec.md`，下称「规范」）、组件源码与 `theme/tokens.json`；源码与规范冲突时以源码为准并在条目内注明。
> 证据列：`待执行` 表示用例已编制、尚未留证；已执行项标注证据目录。既有像素/主题/i18n 抽验证据见 `C:/Users/gtr7/orca/workspaces/kite-ui/final-pixel/.qa/`（`shots/`、`out/`、`REPORT-*.md`）。

---

## 一、ENV / 构建（TC-ENV）

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-ENV-001 | ENV/构建 | 功能 | P0 | playground 已发布（docs-preview 分支产物） | 访问 `https://pangxieju.com/kite-ui/playground/index.html?v=87fcdb4#/pages/index/index` | index.html 返回 200；页面正常渲染首页，无白屏/无控制台未捕获异常 | H5 必测 | h5-playground §2 入口 | 待执行 |
| TC-ENV-002 | ENV/构建 | 回归 | P0 | 已取到 playground.json | 读 `playground/index.html` 引用的 `playground/playground.json` | `sourceCommit=87fcdb4`（或当前发布提交），字段 sourceBranch、publishedAt 存在且与发布记录一致 | H5 必测 | preview.js resolvePlaygroundVersion · h5-playground §3 | 待执行（对照 .qa/REPORT） |
| TC-ENV-003 | ENV/构建 | 回归 | P1 | 已打开任意 playground 页面 | 查看页面入口 URL 与 iframe src 中的版本参数 | 入口与 iframe URL 均带 `?v=87fcdb4`（`?v=` 为 sourceCommit 或 publishedAt），刷新后仍带同版本号；版本号变化即刻使旧缓存失效 | H5 必测 | preview.js versionedPlaygroundUrl · 缓存隐患注释 | 待执行 |
| TC-ENV-004 | ENV/构建 | 功能 | P0 | 无 | 遍历 20 条 demo 路由逐一打开（见 TC-NAV-001~020） | 20 条路由全部可达，均无 404、无白屏、无脚本报错 | H5 必测 | pages.json | 待执行 |
| TC-ENV-005 | ENV/构建 | 功能 | P1 | 已打开某路由 | 浏览器地址为 hash 形式 `#/pages/button/index`，直接刷新页面 | hash 路由刷新不触发服务端 404，页面仍在原路由渲染 | H5 必测 | h5-playground §2 刷新/404 | 待执行 |
| TC-ENV-006 | ENV/构建 | 功能 | P1 | 已部署产物 | 查看资源根路径（JS/CSS 引用） | 资源基路径为 `/kite-ui/playground/`，JS/CSS 加载 200，无 404 资源 | H5 必测 | manifest.json h5.router.base | 待执行 |
| TC-ENV-007 | ENV/构建 | 功能 | P0 | 仓库已 `pnpm install` | 运行 `pnpm docs:build`（DOCS_BASE=/kite-ui/） | 构建成功，生成 `packages/docs/.vitepress/dist`；若 docs-preview 存在则 playground 一并拷入 dist/playground | Web/CI | acceptance §7 · packages/docs build | 待执行 |
| TC-ENV-008 | ENV/构建 | 功能 | P1 | 组件真源存在 | 运行 `pnpm build:npm` | 生成 npm 产物，`uni_modules/kite-ui` 结构与 `package.json` files 一致（main/types/exports 指向存在文件） | Node/CI | packages/components package.json | 待执行 |
| TC-ENV-009 | ENV/构建 | 功能 | P1 | 组件真源存在 | 运行 `pnpm check:components` | 组件 SFC 解析、模板编译、TS 转换、import 解析、tokens.json 与 vars.scss/tokens.ts 覆盖校验全部通过，0 错误 | Node/CI | acceptance §7 | 待执行 |
| TC-ENV-010 | ENV/构建 | 功能 | P1 | 仓库已安装依赖 | 运行 `pnpm lint`、`pnpm check:locales`、`pnpm check:demo:i18n`、`pnpm check:docs:i18n`、`pnpm check:docs:link` | Prettier+ESLint 通过；locale key 一致；demo/docs i18n 文案无缺失；文档站链接无死链 | Node/CI | package.json scripts | 待执行 |
| TC-ENV-011 | ENV/构建 | 兼容 | P0 | HBuilderX ≥5.39 + 微信开发者工具 | `pnpm sync:demo` 后运行 `pnpm demo:build:mp-weixin`，产物导入微信开发者工具 | mp-weixin 编译通过，0 编译错误；基础库版本在支持范围 | 微信小程序（待真机/appid） | acceptance §4.5 | 待执行 |
| TC-ENV-012 | ENV/构建 | 功能 | P0 | 已部署产物 | 检查 `playground/index.html` 与 `playground/playground.json` 是否存在，并 DOCTYPE/资源完整 | 两文件存在；index.html 含应用挂载点与带 hash 的 assets 引用；playground.json 可解析 | H5 必测 | publish-playground.mjs | 待执行 |
| TC-ENV-013 | ENV/构建 | 兼容 | P1 | HBuilderX 安装 | 记录构建用 HBuilderX 版本与构建模式 | 版本 ≥5.33（蒸汽模式），低于 5.33 不支持；记录具体版本号与构建日期 | H5/App/小程序/鸿蒙 | acceptance §1 版本门槛 | 待执行 |
| TC-ENV-014 | ENV/构建 | 功能 | P1 | 文档站已部署 | 在文档组件页触发预览探测；另在 playground 不存在时加载文档页 | 探测 `HEAD playground/index.html` 200 时渲染手机壳 iframe + 新窗口按钮；缺失时显示「在线预览尚未发布…」占位卡片，不出现破图/404 iframe | Web/CI | h5-playground §4 KtDemo 降级 | 待执行 |

---

## 二、NAV / 预览框架（TC-NAV）

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-NAV-001 | NAV/框架 | 功能 | P0 | H5 playground 可用 | 打开 `#/pages/index/index` | 首页渲染；含组件总览卡片/入口，点击可跳转对应组件 demo 页 | H5 必测 | pages.json index | 待执行 |
| TC-NAV-002 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/config-provider/index`，导航栏标题 | 页面标题显示「ConfigProvider」，页面渲染 theme/locale/theme-vars 三个 demo 块 | H5 必测 | pages.json config-provider | 待执行 |
| TC-NAV-003 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/button/index` | 导航栏标题「Button」，渲染 types/plain/sizes/shape/icon-loading/disabled-block/color 块，无白屏 | H5 必测 | pages.json button | 待执行 |
| TC-NAV-004 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/cell/index` | 标题「Cell」，渲染 basic/clickable/disabled/inset/value-slot 块 | H5 必测 | pages.json cell | 待执行 |
| TC-NAV-005 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/icon/index` | 标题「Icon」，渲染 basic/sizes/color-badge/src 块 | H5 必测 | pages.json icon | 待执行 |
| TC-NAV-006 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/popup/index` | 标题「Popup」，渲染 position/round/overlay/options/closeable 块 | H5 必测 | pages.json popup | 待执行 |
| TC-NAV-007 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/toast/index` | 标题「Toast」，渲染 basic/position/status/options 块 | H5 必测 | pages.json toast | 待执行 |
| TC-NAV-008 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/dialog/index` | 标题「Dialog」，渲染 functional/before-close/component 块 | H5 必测 | pages.json dialog | 待执行 |
| TC-NAV-009 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/loading/index` | 标题「Loading」，渲染 type/text/color/usage 块 | H5 必测 | pages.json loading | 待执行 |
| TC-NAV-010 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/skeleton/index` | 标题「Skeleton」，渲染 basic/avatar/image/loading 块 | H5 必测 | pages.json skeleton | 待执行 |
| TC-NAV-011 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/notify/index` | 标题「Notify」，渲染 type/position/custom/component 块 | H5 必测 | pages.json notify | 待执行 |
| TC-NAV-012 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/action-sheet/index` | 标题「ActionSheet」，渲染 basic/cancel/status/component 块 | H5 必测 | pages.json action-sheet | 待执行 |
| TC-NAV-013 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/layout/index` | 标题「Layout / Space」，渲染 row-col 组（basic/gutter/justify-offset）与 space 组（sizes/direction） | H5 必测 | pages.json layout | 待执行 |
| TC-NAV-014 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/display/index` | 标题「Text / Divider / Tag / Badge」，渲染 text/divider/tag/badge 四组共 19 块 | H5 必测 | pages.json display | 待执行 |
| TC-NAV-015 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/media/index` | 标题「Image / Empty」，渲染 image（basic/round/loading-error/slots）与 empty（basic/custom-image/action）块 | H5 必测 | pages.json media | 待执行 |
| TC-NAV-016 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/grid/index` | 标题「Grid」，渲染 basic/clickable/column-num/gutter/square 块 | H5 必测 | pages.json grid | 待执行 |
| TC-NAV-017 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/collapse/index` | 标题「Collapse」，渲染 basic/default-open/disabled/accordion/multi 块 | H5 必测 | pages.json collapse | 待执行 |
| TC-NAV-018 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/nav/index` | 标题「NavBar / Sticky」，渲染 navbar（basic/slots/border/fixed）与 sticky（basic/offset）块 | H5 必测 | pages.json nav | 待执行 |
| TC-NAV-019 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/tabs/index` | 标题「Tabs」，渲染 basic/disabled/border/custom 块 | H5 必测 | pages.json tabs | 待执行 |
| TC-NAV-020 | NAV/框架 | 功能 | P0 | 首页已打开 | 打开 `#/pages/tabbar/index` | 标题「Tabbar」，渲染 basic/badge/non-fixed 块 | H5 必测 | pages.json tabbar | 待执行 |
| TC-NAV-021 | NAV/框架 | 功能 | P0 | 任一非 embed demo 页 | 查看页头区域 | 显示页面标题、描述、「兼容状态」条、主题按钮、语言按钮；页头仅在非 embed 显示 | H5 必测 | demo-page 模板 | 待执行 |
| TC-NAV-022 | NAV/框架 | 功能 | P1 | 非 embed 页 | 点击页头「主题」按钮连续三次 | 标签按 跟随系统→亮色→暗色→跟随系统 循环；每次即时生效无需刷新 | H5 必测 | demo-settings cycleDemoTheme | 已执行（.qa/REPORT theme-runtime） |
| TC-NAV-023 | NAV/框架 | 功能 | P1 | 非 embed 页 | 点击页头「语言」按钮 | 语言在 中文↔English 间切换，页头与 demo 文案即时更新，主题不变 | H5 必测 | demo-settings toggleDemoLocale | 待执行 |
| TC-NAV-024 | NAV/框架 | 功能 | P0 | 嵌入文档站预览 | 给 URL 追加 `embed=1` | 隐藏 demo 页头、兼容说明与页头按钮；仅显示 demo 块；无系统页头/导航栏 | H5 必测 | demo-page hideNavigationInEmbed · KtDemo | 已执行（.qa/REPORT embed） |
| TC-NAV-025 | NAV/框架 | 功能 | P1 | 桌面视口 ≥480 | 打开 `?frame=1`（无 embed） | 页面居中 360px 手机列，两侧页面底色，左右各 1px 边框；列内 .demo-block 宽 344px | H5 必测 | new-window-spec §3.1 · demo-page demo-frame | 已执行（.qa/REPORT frame-520） |
| TC-NAV-026 | NAV/框架 | 功能 | P1 | 手机视口 ≤480 | 打开 `?frame=1`（无 embed） | 列宽 100%、无左右边框、无水平 padding，内容宽=视口宽，无横向滚动 | H5 必测 | new-window-spec §3.2 · .qa/REPORT frame-360/390 | 已执行 |
| TC-NAV-027 | NAV/框架 | 功能 | P1 | 同时给 `?embed=1&frame=1` | 打开该 URL | embed 优先，frame 被忽略；按 embed 模式渲染（无手机列） | H5 必测 | new-window-spec §1 互斥 | 待执行 |
| TC-NAV-028 | NAV/框架 | 功能 | P1 | 非 embed 页且有多个块 | 打开 `?block=<存在的块id>` | 页面滚动定位到 `#block-<id>` 对应块，其它块仍显示（不隐藏） | H5 必测 | demo-page scrollToQueryBlock | 待执行 |
| TC-NAV-029 | NAV/框架 | 功能 | P1 | embed 模式 | 打开 `?embed=1&block=<id>` | 仅显示该 blockId 的块，其余块隐藏；未知 block 回退显示全部块 | H5 必测 | demo-block visible · activeBlock | 待执行 |
| TC-NAV-030 | NAV/框架 | 功能 | P1 | embed 模式，合并页 | 打开 `?embed=1&group=row-col`（layout 页） | 仅显示 group=row-col 的块；group 与页面不匹配的块隐藏 | H5 必测 | demo-block group 过滤 | 待执行 |
| TC-NAV-031 | NAV/框架 | 功能 | P1 | 任意页 | 给 URL 追加 `?theme=dark` 与 `?theme=light` 分别冷加载 | 页面底色/文本随 theme 参数切换：dark 底 #000/文本 #f5f5f5，light 底 #f7f8fa/文本 #323233 | H5 必测 | demo-settings applyDemoQueryString | 已执行（.qa/REPORT theme-cold） |
| TC-NAV-032 | NAV/框架 | 功能 | P1 | 任意页 | 给 URL 追加 `?locale=en-US` | demo 文案切英文，无 CJK 残留（英文页 CJK=0） | H5 必测 | demo-settings locale 参数 | 已执行（.qa/REPORT i18n 0% CJK） |
| TC-NAV-033 | NAV/框架 | 功能 | P1 | 文档站组件页 | 点击预览 dock 头部「新窗口打开」 | 新窗口 URL 带 `frame=1` 且无 `embed=1`，携带当前 group/block/theme/locale | H5 必测 | preview.js buildFullUrl · new-window-spec §2 | 待执行 |
| TC-NAV-034 | NAV/框架 | 功能 | P2 | 文档站 | 切换文档站语言/主题，观察预览 iframe | iframe URL 的 theme/locale 参数同步更新，iframe 随之重载生效 | Web(桌面) | preview.js usePreviewThemeLocale | 待执行 |

---

## 三、ConfigProvider 专项（TC-CONFIG）

> ConfigProvider 为唯一主题/语言入口；24 个可测组件中不单列，但其 theme/locale/theme-vars 行为为 THEME / I18N 用例的前置。源码：`kt-config-provider/types.ts`（theme 默认 auto，colorScheme 别名非空时优先，locale 默认 zh-CN，themeVars 支持全名与短名 key，zIndexBase 默认 0）。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-CONFIG-001 | ConfigProvider | 功能 | P0 | demo config-provider 页 theme 块 | 依次将 theme 设为 light / dark / auto | 对应根节点 class 为 kt-theme-light / kt-theme-dark；auto 跟随系统（系统亮→light）；页面底色随主题变化 | H5 必测；App/小程序/鸿蒙 待真机 | KtConfigProviderProps.theme · 规范 §2.3 | 已执行（.qa/REPORT theme-cold/runtime） |
| TC-CONFIG-002 | ConfigProvider | 功能 | P1 | theme 与 colorScheme 同时设置且 colorScheme 非空 | 将 theme=dark、colorScheme=light | colorScheme（light）优先，最终解析为亮色；两者均为空/auto 时回落 theme | H5 必测 | KtConfigProviderProps.colorScheme 注释 | 待执行 |
| TC-CONFIG-003 | ConfigProvider | 功能 | P0 | demo config-provider 页 locale 块 | 将 locale 在 zh-CN / en-US 间切换 | 内置组件文案（确认/取消/关闭/暂无数据等）随 locale 切换，无缺失 key 警告 | H5 必测；App/小程序/鸿蒙 待真机 | KtConfigProviderProps.locale · locale 词典 | 已执行（.qa/REPORT i18n） |
| TC-CONFIG-004 | ConfigProvider | 功能 | P1 | demo config-provider 页 theme-vars 块 | 设置 themeVars 为 `{ "--kt-primary-color": "#0f766e" }` 与短名 `{ "primary-color": "#0f766e" }` | 两种写法均生效，primary 相关组件渲染为 #0f766e；仅影响子树 | H5 必测 | KtConfigProviderProps.themeVars | 待执行 |
| TC-CONFIG-005 | ConfigProvider | 功能 | P2 | 设置 zIndexBase=1000 | 打开 popup/toast 等弹层 | 所有 Kite 层 z-index 在基础值上叠加 1000，仍保持相对层级（overlay<popup<toast） | H5 必测 | KtConfigProviderProps.zIndexBase · tokens z-index | 待执行 |
| TC-CONFIG-006 | ConfigProvider | 易用 | P2 | 全 App 仅放置一个 provider | 检查 App 根节点 | 全局仅一个 provider 实例；页面内重复放置会互相覆盖全局 theme/locale（文档提示风险） | H5 必测 | config.ts 单例注释 | 待执行 |

---

## 四、Button（TC-BUTTON）

> 源码：`kt-button.uvue` / `types.ts`。demo 路由 `#/pages/button/index`（块 types/plain/sizes/shape/icon-loading/disabled-block/color）。数值：默认高 44、padding 0 15、字号 14、行高 16.8（1.2）、圆角 4（--kt-radius-md）；large 50+满宽、small 32、mini 24；default 边框 #dcdee0 底 #fff。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-BUTTON-001 | Button | 视觉 | P0 | 打开 button 页，定位块 types | 测量第一个 type=default 按钮 | 高 44px（border-box 外框，1px 边框含内）、左右 padding 15px、字号 14px、行高 16.8px、圆角 4px；边框 #dcdee0、底 #fff、文字 #323233 | H5 必测；App/小程序 允许±1px 待真机 | --van-button-default-height / 规范 §3.1 | 待执行 |
| TC-BUTTON-002 | Button | 视觉 | P0 | 块 types | 查看 primary/success/warning/danger/text 五类按钮 | primary 底/边框 #1989fa、success #07c160、warning #ff976a、danger #ee0a24、text 透明底无边框；实心文字白 #fff | H5 必测；App/小程序/鸿蒙 待真机 | 规范 §3.1 · tokens 语义色 | 待执行（.qa 抽样 dark=light） |
| TC-BUTTON-003 | Button | 视觉 | P0 | 块 sizes | 测量 large/default/small/mini 四种尺寸 | large 高 50px 且 width 100%（外框，border-box）；default 高 44px；small 高 32px padding 0 8 字号 12px；mini 高 24px padding 0 4 字号 10px | H5 必测；App/小程序 允许±1px | --van-button-large-height/small/mini | 待执行 |
| TC-BUTTON-004 | Button | 视觉 | P1 | 块 plain | 查看 plain primary/success/danger | 背景透明（暗色 transparent，亮色 #fff）；1px 彩色边框与同色文字；无实心填充 | H5 必测 | --van-button-plain-background | 待执行 |
| TC-BUTTON-005 | Button | 视觉 | P1 | 块 shape | 查看 round / square / icon-only 按钮 | round 圆角 999px；square 圆角 0；icon-only 为方形且宽=高（按尺寸档 24/32/44/50） | H5 必测 | --van-button-round-radius · square | 待执行 |
| TC-BUTTON-006 | Button | 功能 | P1 | 块 icon-loading | 点击「切换加载」，使主按钮进入 loading | loading 态显示 loading 图标（默认大小 20px 量级）+ loadingText，按钮不可再触发 click | H5 必测；App/小程序/鸿蒙 待真机 | --van-button-loading-icon-size | 待执行 |
| TC-BUTTON-007 | Button | 功能 | P1 | 块 disabled-block | 点击 disabled 与 plain disabled 按钮 | 两者 opacity 0.5，点击不触发 click 事件（无计数变化） | H5 必测；App/小程序/鸿蒙 待真机 | --van-button-disabled-opacity | 待执行 |
| TC-BUTTON-008 | Button | 视觉 | P2 | 块 disabled-block | 查看 block 按钮 | 宽度 100%，撑满父容器 | H5 必测 | KtButtonProps.block | 待执行 |
| TC-BUTTON-009 | Button | 功能 | P1 | 块 types，按钮下方计数 | 连续点击 Primary 按钮 5 次 | 计数从 0 递增到 5，无重复/丢失、无报错 | H5 必测；App/小程序/鸿蒙 待真机 | demo onClick 计数 | 待执行 |
| TC-BUTTON-010 | Button | 视觉 | P2 | 块 color | 查看 custom-style 自定义背景按钮 | 按钮背景为 --kt-warning-color(#ff976a)，其余度量不变 | H5 必测 | KtButtonProps.customStyle | 待执行 |
| TC-BUTTON-011 | Button | 视觉 | P1 | 切到暗色（theme=dark） | 查看 primary/success 实心按钮 | 暗色下品牌色与亮色一致（primary #1989fa、success #07c160），文字白；页面底色 #000 | H5 必测；App/小程序/鸿蒙 待真机 | 规范 §2.3 · .qa/REPORT 暗色品牌=亮色 | 已执行 |
| TC-BUTTON-012 | Button | 功能 | P2 | 切 en-US | 查看按钮文案（如含 loading 文案） | 文案切英文，长文案不溢出按钮/不换行溢出 | H5 必测 | i18n · demo-i18n | 待执行 |
| TC-BUTTON-013 | Button | 功能 | P2 | 块 icon-loading | 同时施加 loading 与 disabled，并快速连点 | 按钮既不触发 click 也无状态错乱；loading 优先展示加载态 | H5 必测 | KtButtonProps loading/disabled | 待执行 |

---

## 五、Cell / CellGroup（TC-CELL）

> 源码：`kt-cell.uvue`、`kt-cell-group.uvue`。demo 路由 `#/pages/cell/index`（basic/clickable/disabled/inset/value-slot）。数值：Cell min-height 44（padding 10 + 行高 24）、左右 padding 16；标题 14/24 #323233；label 12/18 #969799；value 14 #969799；右箭头 16px #969799；底 #fff；分割线 #ebedf0；按压底 #f2f3f5；Group 标题 14/16。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-CELL-001 | Cell | 视觉 | P0 | 打开 cell 页，块 basic | 测量普通 Cell | min-height 44px；左右 padding 16px；标题 14px/行高 24px 色 #323233；底 #fff | H5 必测；App/小程序 允许±1px | 规范 §3.2 · --van-cell-* | 待执行 |
| TC-CELL-002 | Cell | 视觉 | P0 | 块 basic（含 value/label） | 查看带 label 与 value 的 Cell | label 12px/18px 色 #969799；value 14px 色 #969799 右对齐单行省略；两者基线对齐 | H5 必测；App/小程序 允许±1px | --van-cell-label-color/value-color | 待执行 |
| TC-CELL-003 | Cell | 视觉 | P0 | 块 basic（isLink） | 查看带右箭头的 Cell | 右箭头尺寸 16px、颜色 #969799（灰-6）；箭头与 value 间距 8px | H5 必测；App/小程序 允许±1px | --van-cell-right-icon-color · 规范 §3.2 | 已执行（.qa/REPORT Cell 箭头 #969799 16×16） |
| TC-CELL-004 | Cell | 视觉 | P1 | 块 basic | 查看 Cell 分割线 | 底部分割线 1px #ebedf0，除最后一项（border=false）外均显示 | H5 必测 | --van-cell-border-color | 待执行 |
| TC-CELL-005 | Cell | 功能 | P1 | 块 clickable | 点击可点击 Cell | 出现按压缩放/按压底 #f2f3f5 反馈，并触发 click 事件 | H5 必测；App/小程序/鸿蒙 待真机 | --van-cell-active-color | 待执行 |
| TC-CELL-006 | Cell | 功能 | P1 | 块 disabled | 点击 disabled Cell | opacity 0.5，点击不触发 click，无按压反馈 | H5 必测；App/小程序/鸿蒙 待真机 | KtCellProps.disabled | 待执行 |
| TC-CELL-007 | Cell | 视觉 | P1 | 块 inset | 查看 inset 分组 | 组合左右外边距 16px、圆角 8px（--kt-radius-lg）、内容裁切；组标题 14px/16px 色 #969799 | H5 必测 | --van-cell-group-inset-* | 待执行 |
| TC-CELL-008 | Cell | 视觉 | P2 | 块 value-slot | 查看使用 value 插槽的 Cell | 插槽内容右对齐渲染，位置与 value 文本一致 | H5 必测 | KtCellProps.value slot | 待执行 |
| TC-CELL-009 | Cell | 视觉 | P1 | 切暗色 | 查看 Cell 底/文字/分割线/箭头 | 底 #1c1c1e、文字 #f5f5f5、分割线 #3a3a3c、箭头 #969799（与亮色同） | H5 必测；App/小程序/鸿蒙 待真机 | 规范 §2.1 暗色 · .qa/REPORT Cell 箭头 | 已执行 |
| TC-CELL-010 | Cell | 功能 | P2 | 切 en-US | 查看长英文标题/描述 | 英文标题不溢出；长标题可换行（center=false 顶部对齐），label 同步英文 | H5 必测 | i18n | 待执行 |
| TC-CELL-011 | Cell | 视觉 | P2 | 块 basic | 查看 center=true 与 size=large 两种 | center=true 垂直居中；size=large 上下 padding 增至 12px、标题 16px | H5 必测 | --van-cell-large-vertical-padding | 待执行 |

---

## 六、Icon（TC-ICON）

> 源码：`kt-icon.uvue`、`glyphs.ts`（首期 30 个图标名）。demo 路由 `#/pages/icon/index`（basic/sizes/color-badge/src）。数值：默认尺寸 16；尺寸档 12/16/22/28/32；颜色继承；dot 8px 危险色。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-ICON-001 | Icon | 视觉 | P0 | 打开 icon 页，块 basic | 查看默认图标 | 尺寸 16×16px；颜色继承父级文字色（无显式 color 时=#323233） | H5 必测；App/小程序 允许±1px | 规范 §3.3 · --kt-icon | 已执行（.qa/REPORT Icon 默认色 inherit） |
| TC-ICON-002 | Icon | 视觉 | P0 | 块 sizes | 查看 12/16/22/28/32 尺寸档 | 各档视觉尺寸分别为 12/16/22/28/32px，比例正确 | H5 必测；App/小程序 允许±1px | 规范 §3.3 尺寸档 | 待执行 |
| TC-ICON-003 | Icon | 视觉 | P1 | 块 basic | 传入 color 与语义色 | color 生效为指定 CSS 颜色；可用 --kt-primary-color 等 token | H5 必测 | KtIconProps.color | 待执行 |
| TC-ICON-004 | Icon | 视觉 | P1 | 块 color-badge | 查看 dot 角标 | 右上角红点 8×8px，颜色 #ee0a24，位置贴右上角 | H5 必测 | --kt-danger-color · 规范 §3.3 | 待执行 |
| TC-ICON-005 | Icon | 功能 | P2 | 块 src | 使用 src 图片回退，或传入未知 name | 字体不可用/未知名字时回退到 src 图片；图片按尺寸渲染，不出现空白方块 | H5 必测；App/小程序/鸿蒙 待真机 | KtIconProps.src | 待执行 |
| TC-ICON-006 | Icon | 功能 | P1 | 块 basic，遍历 30 个图标名 | 逐个渲染 arrow/close/check/success/fail/... 等 30 个 name | 30 个图标全部有字形渲染，无缺字/错位；成功/失败/警告等语义图标形状正确 | H5 必测；App/小程序 待真机 | glyphs.ts 30 图标 | 待执行 |
| TC-ICON-007 | Icon | 视觉 | P1 | 切暗色 | 查看默认色图标 | 暗色下继承文字色 #f5f5f5；dot 仍 #ee0a24 | H5 必测 | 规范 §2.1 暗色 | 待执行 |
| TC-ICON-008 | Icon | 视觉 | P2 | 任意 | 图标与文字混排（如 button 内 icon） | 图标与文字垂直居中对齐，间距按父容器 padding 一致 | H5 必测 | 规范 §3.3 | 待执行 |

---

## 七、Popup（TC-POPUP）

> 源码：`kt-popup.uvue`。demo 路由 `#/pages/popup/index`（position/round/overlay/options/closeable）。数值：底 #fff；默认圆角 0、round 16px；关闭图标 22px #969799 边距 16；遮罩 .7；进出 0.3s。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-POPUP-001 | Popup | 功能 | P0 | 块 position | 依次打开 center/bottom/top/left/right 弹层 | 弹层从对应方向进出，最终停靠在正确位置（bottom 贴底、right 贴右等） | H5 必测；App/小程序/鸿蒙 待真机 | KtPopupProps.position | 待执行 |
| TC-POPUP-002 | Popup | 视觉 | P0 | 块 position | 查看弹层面板与遮罩 | 面板底 #fff；遮罩 rgba(0,0,0,0.7) 覆盖全屏，点击遮罩关闭（closeOnClickOverlay 默认 true） | H5 必测；App/小程序 允许±1px | --van-overlay-background · 规范 §3.4 | 已执行（.qa/REPORT 遮罩 0.7） |
| TC-POPUP-003 | Popup | 视觉 | P1 | 块 round | 打开 round 弹层（bottom） | 弹层上方两角圆角 16px（--kt-radius-xl）；默认非 round 时圆角 0 | H5 必测；App/小程序 允许±1px | --van-popup-round-radius · 规范 §3.4 | 待执行 |
| TC-POPUP-004 | Popup | 视觉 | P1 | 块 closeable | 打开带关闭图标弹层 | 右上角关闭图标 22×22px、颜色 #969799、距边 16px，点击关闭 | H5 必测 | --van-popup-close-icon-size | 待执行 |
| TC-POPUP-005 | Popup | 功能 | P1 | 块 overlay | 设置 overlay=false 打开 | 无遮罩层，面板直接显示；其它行为不变 | H5 必测 | KtPopupProps.overlay | 待执行 |
| TC-POPUP-006 | Popup | 功能 | P1 | 块 options | 设置 duration=0 与 duration=0.3 | duration=0 无动画即时显隐；0.3 时 0.3s transform/opacity 过渡 | H5 必测；App/小程序/鸿蒙 待真机 | --van-popup-transition | 待执行 |
| TC-POPUP-007 | Popup | 功能 | P0 | 任意 blocks | 快速连点打开/关闭、点遮罩关闭 | 无重复弹层堆叠、无状态错乱；关闭后遮罩残留消除 | H5 必测；App/小程序/鸿蒙 待真机 | acceptance §3.2 连点 | 待执行 |
| TC-POPUP-008 | Popup | 视觉 | P1 | 切暗色 | 打开 bottom 弹层 | 面板底 #1c1c1e、遮罩仍 rgba(0,0,0,0.7)、关闭图标 #969799 | H5 必测 | 规范 §2.1 暗色 | 已执行（.qa/REPORT 暗色弹层） |
| TC-POPUP-009 | Popup | 功能 | P2 | 块 position | 切换左右/上下弹层后返回键或关闭 | 关闭后页面可交互，无残留定时器/报错 | H5 必测；App/小程序 待真机 | acceptance §3.2 销毁 | 待执行 |

---

## 八、Row / Col（TC-ROWCOL）

> 源码：`kt-row.uvue`、`kt-col.uvue`。demo 路由 `#/pages/layout/index`，group=row-col（basic/gutter/justify-offset）。数值：24 栅格，col span 为 0..24 比例；gutter 以 item 侧 padding + 行负 margin 实现；justify start/center/end/space-around/space-between；align top/center/bottom；wrap 默认 true。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-ROWCOL-001 | Row/Col | 功能 | P0 | layout 页 group=row-col 块 basic | 查看 span=24/12/12/8/8/8 各行 | 24 占满整行；两个 12 各占一半；三个 8 各占 1/3，宽度随容器等比 | H5 必测；App/小程序/鸿蒙 待真机 | KtColProps.span · 24 栅格 | 待执行 |
| TC-ROWCOL-002 | Row/Col | 功能 | P1 | 块 gutter | 查看 gutter=16 的三列 | 相邻列间距 16px（两侧 padding 8 + 行负 margin -8），列内容仍对齐 | H5 必测；App/小程序 允许±1px | KtRowProps.gutter | 待执行 |
| TC-ROWCOL-003 | Row/Col | 功能 | P1 | 块 justify-offset | 查看 justify=center / space-between | center 居中排列；space-between 首尾贴边均分间距 | H5 必测；App/小程序 待真机 | KtRowProps.justify | 待执行 |
| TC-ROWCOL-004 | Row/Col | 功能 | P1 | 块 justify-offset | 查看 span=8 offset=8 | 该列左偏移 8 列（1/3 宽度），从中间起始 | H5 必测；App/小程序 待真机 | KtColProps.offset | 待执行 |
| TC-ROWCOL-005 | Row/Col | 功能 | P1 | 任意 | 设置 align=top/center/bottom，列高不一 | 列按 align 在交叉轴对齐（top 顶部、center 居中、bottom 底部） | H5 必测；App/小程序 待真机 | KtRowProps.align | 待执行 |
| TC-ROWCOL-006 | Row/Col | 功能 | P2 | 任意 | 列总 span 超过 24 且 wrap=true | 超出列自动换到下一行，不挤压溢出 | H5 必测；App/小程序 待真机 | KtRowProps.wrap | 待执行 |
| TC-ROWCOL-007 | Row/Col | 视觉 | P1 | 切暗色 | 查看栅格容器 | 栅格本身透明/无额外底色；demo 色块随主题换色，无残留白底 | H5 必测 | 规范 §2.1 | 待执行 |
| TC-ROWCOL-008 | Row/Col | 功能 | P2 | 375/414 复测 | 改变视口宽度 | span 比例随容器宽度等比缩放，无横向溢出 | H5 必测（360/375/414） | 规范 §1.1 复测宽度 | 待执行 |

---

## 九、Space（TC-SPACE）

> 源码：`kt-space.uvue`。demo 路由 `#/pages/layout/index`，group=space（sizes/direction）。数值：size small 4 / default 8 / middle 16 / large 12 或数值 px；direction row/column；align start/center/end/baseline；wrap 默认 false。（注：middle=16 以源码为准，与部分文档口径不同，标待核实。）

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-SPACE-001 | Space | 功能 | P0 | layout 页 group=space 块 sizes | 对比 size=small/default/large 三组子元素间距 | small 间距 4px；default 8px；large 12px | H5 必测；App（5.33+ gap）待真机 | KtSpaceProps.size · --kt-padding | 待执行 |
| TC-SPACE-002 | Space | 功能 | P1 | 块 sizes | 设置 size 为数值（如 20） | 子元素间距精确 20px | H5 必测；App/小程序 待真机 | KtSpaceProps.size number | 待执行 |
| TC-SPACE-003 | Space | 功能 | P1 | 块 sizes | 设置 direction=column | 子元素纵向排列，间距为纵向 gap | H5 必测；App/小程序 待真机 | KtSpaceProps.direction | 待执行 |
| TC-SPACE-004 | Space | 功能 | P1 | 块 direction | 设置 align=start/center/end/baseline | 子元素交叉轴按 align 对齐，baseline 文字基线对齐 | H5 必测；App/小程序 待真机 | KtSpaceProps.align | 待执行 |
| TC-SPACE-005 | Space | 功能 | P1 | 块 direction | 设置 wrap，子元素总宽超容器 | 子元素自动换行，换行后行列间距一致 | H5 必测；App/小程序 待真机 | KtSpaceProps.wrap | 待执行 |
| TC-SPACE-006 | Space | 视觉 | P2 | 切暗色 | 查看按钮/tag 组合 | 子元素随主题换色，space 容器本身无底色 | H5 必测 | 规范 §2.1 | 待执行 |
| TC-SPACE-007 | Space | 兼容 | P2 | App 端 HBuilderX 5.33+ | 真机查看 CSS gap 生效 | App 端 gap 生效（5.26 及以下不生效，属版本门槛）；Web 一致 | App 待真机（5.33+） | acceptance 版本差异 · kt-space gap | 待执行 |
| TC-SPACE-008 | Space | 视觉 | P2 | 任意 | 检查容器 display | 源码 inline-flex，父 flex 块化后计算为 flex，视觉等价（历史 P2，不计缺陷） | H5 必测 | acceptance §6 已知差异 Space | 已执行（.qa H5 B 级） |

---

## 十、Text / Typography（TC-TEXT）

> 源码：`kt-text.uvue`。demo 路由 `#/pages/display/index`，group=text（basic/sizes/clamp/clamp-2/clamp-3/disabled）。Vant 无对应组件，按 Vant 文档正文 token（14/20）为明确例外。数值：默认 14px/行高 1.5；type 语义色；ellipsis 单行，rows>1 多行 clamp。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-TEXT-001 | Text | 视觉 | P0 | display 页 group=text 块 basic | 测量默认 Text | 字号 14px、行高 21px（1.5×14）、颜色 #323233 | H5 必测；App/小程序 允许±1px | KtTextProps.size=md · 规范 §3.9 | 待执行 |
| TC-TEXT-002 | Text | 视觉 | P0 | 块 sizes | 查看 xs/sm/md/lg/xl/xxl/xxxl/display 各档 | 对应 10/12/14/16/18/20/24/28px；行高 1.5 倍一致 | H5 必测 | tokens font-size-* | 待执行 |
| TC-TEXT-003 | Text | 视觉 | P1 | 块 basic | 查看 type=primary/success/warning/danger | 颜色分别 #1989fa/#07c160/#ff976a/#ee0a24 | H5 必测 | KtTextProps.type · tokens | 待执行 |
| TC-TEXT-004 | Text | 视觉 | P1 | 块 basic | 查看 type=secondary/plain/disabled/strong/italic | secondary #969799、plain #c8c9cc、disabled 更浅、strong 字重 600、italic 斜体 | H5 必测 | KtTextProps.type | 待执行 |
| TC-TEXT-005 | Text | 功能 | P1 | 块 clamp | 开启 ellipsis，单行超长文本 | 单行末尾省略号截断，不换行、不溢出 | H5 必测 | KtTextProps.ellipsis | 待执行 |
| TC-TEXT-006 | Text | 功能 | P1 | 块 clamp-2 / clamp-3 | rows=2 与 rows=3 超长文本 | 分别精确截断为 2/3 行（line-clamp），第末行省略号；高度=行数×行高 | H5 必测 | KtTextProps.rows · .qa/REPORT #20 | 已执行（.qa/REPORT rows=1/2/3） |
| TC-TEXT-007 | Text | 功能 | P2 | 块 disabled | 查看 disabled 文本 | 视觉变浅（不可交互语义），文本仍可选中复制（若平台支持） | H5 必测 | KtTextProps.type disabled | 待执行 |
| TC-TEXT-008 | Text | 视觉 | P2 | 切暗色 + en | 查看英文长文本暗色 | 暗色文字 #f5f5f5；英文长句按 ellipsis/rows 正确截断 | H5 必测 | 规范 §2.1 | 待执行 |

---

## 十一、Divider（TC-DIVIDER）

> 源码：`kt-divider.uvue`。demo 路由 `#/pages/display/index`，group=divider（basic/content/dashed/vertical）。数值：字号 14、行高 24、文字色 #969799、上下 margin 16、内容左右 padding 16、竖线 1px 高 1em 边距 0 8、线色 #ebedf0。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-DIVIDER-001 | Divider | 视觉 | P0 | display 页 group=divider 块 basic | 测量水平分割线 | 线高 1px、颜色 #ebedf0、上下 margin 16px、横跨容器宽 | H5 必测；App/小程序 允许±1px | --van-divider-margin · 规范 §3.10 | 待执行 |
| TC-DIVIDER-002 | Divider | 视觉 | P0 | 块 content | 查看带文字分割线 | 文字字号 14px、行高 24px、色 #969799；内容左右 padding 16px；默认居中 | H5 必测 | --van-divider-font-size/line-height/content-padding | 待执行 |
| TC-DIVIDER-003 | Divider | 功能 | P1 | 块 content | 设置 contentPosition=left/right | 文字分别靠左/靠右，两侧线长比例变化（left 10%/right 90% 量级） | H5 必测 | KtDividerProps.contentPosition | 待执行 |
| TC-DIVIDER-004 | Divider | 视觉 | P1 | 块 dashed | 查看 dashed 分割线 | 虚线（dashed）1px #ebedf0；不支持虚线的平台回退实线 | H5 必测；App/小程序 待真机 | KtDividerProps.dashed | 待执行 |
| TC-DIVIDER-005 | Divider | 视觉 | P1 | 块 vertical | 查看竖向分割线 | 宽 1px、高 1em、左右 margin 8px、颜色 #ebedf0，与相邻文字居中对齐 | H5 必测；App/小程序 允差 | --van-divider-vertical-margin | 待执行 |
| TC-DIVIDER-006 | Divider | 视觉 | P2 | 切暗色 | 查看分割线 | 线色 #3a3a3c，文字 #707070（次级色） | H5 必测 | 规范 §2.1 暗色 | 待执行 |
| TC-DIVIDER-007 | Divider | 视觉 | P2 | 块 content + en | 查看英文内容分割线 | 英文文字不换行溢出，两侧留白正确 | H5 必测 | i18n | 待执行 |

---

## 十二、Tag（TC-TAG）

> 源码：`kt-tag.uvue`。demo 路由 `#/pages/display/index`，group=tag（types/sizes/round/closeable）。数值（源码为准）：default 高 16、line-height 16、padding 0 4、圆角 2、字号 12；large 高 24、padding 4 8、圆角 4、字号 14；round 999；default 文字 #969799；plain 亮色底 #fff。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-TAG-001 | Tag | 视觉 | P0 | display 页 group=tag 块 types | 查看 default 类型 Tag | 高 16px、line-height 16px、padding 0 4px、圆角 2px、字号 12px；文字 #969799 | H5 必测；App/小程序 允许±1px | --van-tag-* · 规范 §3.11 | 待执行 |
| TC-TAG-002 | Tag | 视觉 | P0 | 块 types | 查看 primary/success/warning/danger | 底/文字对应 #1989fa/#07c160/#ff976a/#ee0a24（实心白字）；语义色与 Button 一致 | H5 必测 | tokens 语义色 | 已执行（.qa/REPORT Tag 底色） |
| TC-TAG-003 | Tag | 视觉 | P1 | 块 sizes | 对比 default 与 large | large 高 24px（border-box 外框）、padding 4 8px、圆角 4px、字号 14px（源码 large 高度 24，非 20） | H5 必测；App/小程序 允差 | --van-tag-large-* · 源码 | 待执行 |
| TC-TAG-004 | Tag | 视觉 | P1 | 块 round | 查看 round Tag | 圆角 999px（胶囊） | H5 必测 | --van-tag-round-radius | 待执行 |
| TC-TAG-005 | Tag | 功能 | P1 | 块 closeable | 点击 Tag 的关闭图标 | 显示 12px 关闭图标；点击触发 close 事件；可受控移除标签 | H5 必测；App/小程序/鸿蒙 待真机 | KtTagProps.closeable | 待执行 |
| TC-TAG-006 | Tag | 视觉 | P1 | 块 types | 查看 plain Tag | 背景透明（亮 #fff）、1px 彩色边框与同色文字 | H5 必测 | --van-tag-plain-background | 待执行 |
| TC-TAG-007 | Tag | 功能 | P2 | 任意 | 设置 clickable 后点击 | 出现按压缩放/透明度反馈并触发 click | H5 必测；App/小程序 待真机 | KtTagProps.clickable | 待执行 |
| TC-TAG-008 | Tag | 视觉 | P1 | 切暗色 | 查看各类型 Tag | 品牌实心底色与亮色一致，白字；页面底 #000，无残留白底 | H5 必测 | 规范 §2.3 | 已执行（.qa/REPORT） |
| TC-TAG-009 | Tag | 视觉 | P2 | 块 types + en | 查看英文文本 Tag | 文本居中无溢出；长文本可在 max-width 内省略 | H5 必测 | i18n | 待执行 |

---

## 十三、Badge（TC-BADGE）

> 源码：`kt-badge.uvue`。demo 路由 `#/pages/display/index`，group=badge（basic/dot/color/standalone/wrapper）。数值：尺寸 16（min-width 16、高 16）、dot 8、padding 0 3、字号 12、字重 600、bg danger #ee0a24、白字、边框 1px 白；max 默认 99 超出显示 `${max}+`；showZero 默认 true。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-BADGE-001 | Badge | 视觉 | P0 | display 页 group=badge 块 basic | 测量数字角标 | 高 16px、min-width 16px、padding 0 3px、圆角 999px、底 #ee0a24、字号 12px、字重 600、白字、1px 白边 | H5 必测；App/小程序 允许±1px | --van-badge-* · 规范 §3.12 | 待执行 |
| TC-BADGE-002 | Badge | 视觉 | P0 | 块 dot | 查看 dot 角标 | 红点 8×8px、min-width 8px、无 padding，颜色 #ee0a24 | H5 必测；App/小程序 允差 | --van-badge-dot-size | 待执行 |
| TC-BADGE-003 | Badge | 功能 | P1 | 块 basic | content=99/100/1000 与 max=99 | content≤99 原样显示；>99 显示「99+」；数字为 0 且 showZero=true 显示「0」 | H5 必测 | KtBadgeProps.max/showZero | 待执行 |
| TC-BADGE-004 | Badge | 功能 | P1 | 块 basic | 设置 visible=false 与 content 为空 | visible=false 隐藏；content 空且非 dot 时隐藏 | H5 必测 | KtBadgeProps.visible | 待执行 |
| TC-BADGE-005 | Badge | 视觉 | P2 | 块 color | 设置 color=自定义色 | 背景为自定义 CSS 颜色，其余度量不变 | H5 必测 | KtBadgeProps.color | 待执行 |
| TC-BADGE-006 | Badge | 视觉 | P1 | 块 wrapper | 查看包裹在 icon/button 上的角标 | 角标贴右上角，1px 白边与宿主背景形成分层 | H5 必测 | KtBadgeProps slot | 待执行 |
| TC-BADGE-007 | Badge | 视觉 | P2 | 块 standalone | 查看独立角标 | 独立渲染，定位不依赖宿主 | H5 必测 | demo badge-standalone | 待执行 |
| TC-BADGE-008 | Badge | 视觉 | P1 | 切暗色 | 查看角标 | 背景 #ee0a24 不变，白字/白边；暗色页面底 #000 下仍清晰 | H5 必测 | 规范 §2.1 | 已执行（.qa/REPORT Badge #ee0a24） |

---

## 十四、Image（TC-IMAGE）

> 源码：`kt-image.uvue`。demo 路由 `#/pages/media/index`，group=image（basic/round/loading-error/slots）。数值：默认宽 100%、高 160px；占位底 #f7f8fa、占位字 14 #969799；loading/error 图标 32px #c8c9cc；fit 默认 fill（none→center、scale-down→aspectFit 映射 uni 模式）；round 圆角 50%。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-IMAGE-001 | Image | 视觉 | P0 | media 页 group=image 块 basic | 查看默认图片 | 宽 100%、高 160px；图片按 src 渲染，无拉伸失真（fit=fill 默认铺满） | H5 必测；App/小程序 允许±1px | KtImageProps width/height · 规范 §3.13 | 待执行 |
| TC-IMAGE-002 | Image | 功能 | P1 | 块 basic | 依次设置 fit=contain/cover/none/scale-down | contain 完整显示留白；cover 裁切填满；none 映射 center；scale-down 映射 aspectFit | H5 必测；App/小程序 待真机 | KtImageProps.fit 映射 | 待执行 |
| TC-IMAGE-003 | Image | 视觉 | P1 | 块 round | 查看 round 图片 | 圆角 50%（圆形），宽高相等时为正圆 | H5 必测；App/小程序 允差 | KtImageProps.round | 待执行 |
| TC-IMAGE-004 | Image | 功能 | P1 | 块 loading-error | 加载中与加载失败两种状态 | 加载中显示 32px loading 图标 #c8c9cc + 占位底 #f7f8fa；失败显示 32px error 图标 #c8c9cc | H5 必测；App/小程序/鸿蒙 待真机 | --van-image-loading/error-icon-* | 待执行 |
| TC-IMAGE-005 | Image | 功能 | P2 | 块 loading-error | 设置 showLoading=false / showError=false | 分别隐藏加载指示/错误态，但占位底仍显示 | H5 必测 | KtImageProps.showLoading/showError | 待执行 |
| TC-IMAGE-006 | Image | 功能 | P2 | 块 basic | 设置 radius 数值/“max” | radius 数值生效为圆角 px；max 为胶囊圆角 999px | H5 必测 | KtImageProps.radius | 待执行 |
| TC-IMAGE-007 | Image | 功能 | P2 | 块 slots | 使用 loading/error 插槽自定义 | 自定义插槽内容替换默认图标，布局不破 | H5 必测 | KtImageProps slots | 待执行 |
| TC-IMAGE-008 | Image | 视觉 | P1 | 切暗色 | 查看占位底/占位字 | 占位底随 token 为 #000（--kt-background）、占位字 #707070；图标 #c8c9cc | H5 必测 | 规范 §2.1 暗色 | 待执行 |
| TC-IMAGE-009 | Image | 兼容 | P2 | App/小程序真机 | 验证 lazyLoad 与 fit 映射 | lazyLoad 仅在 page/scroll-view 内生效；各端图片按 fit 正确裁切 | App/小程序 待真机 | KtImageProps.lazyLoad | 待执行 |

---

## 十五、Empty（TC-EMPTY）

> 源码：`kt-empty.uvue`。demo 路由 `#/pages/media/index`，group=empty（basic/custom-image/action）。数值：padding 32 0；description 14/20 #969799、margin-top 16、左右 padding 60；底部按钮 margin-top 24。插画：源码 `imageSize` 默认 **160**（`kt-empty.uvue:14`；`:38` 注释 @3x 资源按 160px 展示），Kite 自绘亮/暗切图按 160×160 展示，符合规范 §3.14（此前“120”来自 `types.ts` 旧注释「Default 120」与 `acceptance.md §6` 文本，已按源码修正）。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-EMPTY-001 | Empty | 视觉 | P0 | media 页 group=empty 块 basic | 测量空状态容器与描述 | 上下 padding 32px；描述 14px/行高 20px 色 #969799、margin-top 16px、左右 padding 60px | H5 必测；App/小程序 允许±1px | --van-empty-* · 规范 §3.14 | 待执行 |
| TC-EMPTY-002 | Empty | 视觉 | P1 | 块 basic | 查看默认插画尺寸 | 插画 **160×160px**（`.kt-empty__image` width/height=160，@3x 资源按 160 展示）；符合规范 §3.14 | H5 必测；App/小程序 允差 | kt-empty.uvue:14 imageSize=160 · 规范 §3.14 | 待执行 |
| TC-EMPTY-003 | Empty | 功能 | P1 | 块 custom-image | 传入自定义 image URL | 自定义图替换内置插画；imageSize 可控尺寸 | H5 必测；App/小程序/鸿蒙 待真机 | KtEmptyProps.image/imageSize | 待执行 |
| TC-EMPTY-004 | Empty | 功能 | P2 | 块 action | 使用底部 action 插槽（按钮） | 按钮位于描述下方，margin-top 24px | H5 必测 | --van-empty-bottom-margin-top | 待执行 |
| TC-EMPTY-005 | Empty | 视觉 | P1 | 切暗色 | 查看暗色空状态 | 切换为暗色插画（light/dark 切图，不用 CSS filter）；描述 #707070 | H5 必测；App/小程序/鸿蒙 待真机 | acceptance §6 暗色切图 | 待执行 |
| TC-EMPTY-006 | Empty | 功能 | P1 | 任意 | 不传 description 与 locale 切换 | 未传时回退本地化「暂无数据/No data」（ktEmpty key）；切换语言同步 | H5 必测 | locale ktEmpty · 规范 §3.14 | 待执行 |
| TC-EMPTY-007 | Empty | 视觉 | P2 | 块 basic + en | 查看英文描述 | 英文描述不溢出 padding 60 区域，居中 | H5 必测 | i18n | 待执行 |

---

## 十六、Collapse / CollapseItem（TC-COLLAPSE）

> 源码：`kt-collapse.uvue`、`kt-collapse-item.uvue`。demo 路由 `#/pages/collapse/index`（basic/default-open/disabled/accordion/multi）。数值：标题行 min-height 44、padding 10 16、字号 14/24；内容 padding 12 16、字号 14/行高 21、色 #969799、底 #fff；禁用色 #c8c9cc；动画 0.3s。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-COLLAPSE-001 | Collapse | 功能 | P0 | collapse 页块 basic | 点击标题展开/收起 | 内容区展开与收起，箭头方向随之翻转，animate 0.3s 高度过渡 | H5 必测；App/小程序/鸿蒙 待真机 | KtCollapseProps modelValue · 规范 §3.16 | 待执行 |
| TC-COLLAPSE-002 | Collapse | 视觉 | P0 | 块 basic | 测量标题与内容区 | 标题 min-height 44px、左右 padding 16px、字号 14/行高 24；内容 padding 12 16、字号 14/行高 21、色 #969799、底 #fff | H5 必测；App/小程序 允许±1px | --van-collapse-item-content-* | 待执行 |
| TC-COLLAPSE-003 | Collapse | 功能 | P1 | 块 default-open | 初始加载 | 预设的 name 项默认展开，其余收起 | H5 必测 | KtCollapseProps modelValue 初始值 | 待执行 |
| TC-COLLAPSE-004 | Collapse | 功能 | P1 | 块 disabled | 点击 disabled 项标题 | 不展开/收起，标题文字 #c8c9cc（禁用色），无按压反馈 | H5 必测；App/小程序/鸿蒙 待真机 | --van-collapse-item-title-disabled-color | 待执行 |
| TC-COLLAPSE-005 | Collapse | 功能 | P1 | 块 accordion | 展开 A 再展开 B | accordion 下仅一个展开，展开 B 时 A 自动收起 | H5 必测 | KtCollapseProps.accordion | 待执行 |
| TC-COLLAPSE-006 | Collapse | 功能 | P1 | 块 multi | 依次展开多项 | 非 accordion 下可多项同时展开，v-model 数组保留全部 name | H5 必测 | KtCollapseProps modelValue 数组 | 待执行 |
| TC-COLLAPSE-007 | Collapse | 视觉 | P1 | 切暗色 | 查看折叠面板 | 标题/内容底 #1c1c1e、正文 #969799、分割线 #3a3a3c | H5 必测 | 规范 §2.1 暗色 | 待执行 |
| TC-COLLAPSE-008 | Collapse | 功能 | P2 | 任意 + en | 英文标题与内容、快速连点 | 英文文案不溢出；连点多次展开状态不错乱 | H5 必测 | i18n · acceptance §3.2 | 待执行 |

---

## 十七、Toast（TC-TOAST）

> 源码：`kt-toast.uvue` + `composables/toast.ts`（showToast/showLoadingToast/showSuccessToast/showFailToast/closeToast）。demo 路由 `#/pages/toast/index`（basic/position/status/options）。数值：`.kt-toast__box` 为 **content-box**，`width/min-height:88px` + `padding:16px` → **实渲外框约 120×120px**；圆角 8、字号 14/行高 20、白字、底 rgba(0,0,0,.7)、icon 36；文本型 min-width 96（content）+ padding 8 12 → 外框最小宽约 120、max-width 70%。函数式与组件式均覆盖。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-TOAST-001 | Toast | 视觉 | P0 | toast 页块 basic，函数式 showToast | 调用默认型 toast | content-box width/min-height 88px + padding 16px → **实渲外框约 120×120px**；圆角 8px、字号 14/行高 20、白字、底 rgba(0,0,0,0.7) | H5 必测；App/小程序 允许±1px | --van-toast-default-width/height · 规范 §3.5 · kt-toast.uvue:138 content-box | 待执行 |
| TC-TOAST-002 | Toast | 视觉 | P1 | 块 basic | 调用只带文本的 toast | 文本型 min-width 96px（content）+ padding 8 12 → 外框最小宽约 120px；max-width 70%，文字不换行溢出 | H5 必测 | --van-toast-text-* · kt-toast content-box | 待执行 |
| TC-TOAST-003 | Toast | 视觉 | P1 | 块 status | 调用 showSuccessToast / showFailToast / showLoadingToast | 分别展示成功/失败/加载图标（icon 36px），白字，底色 rgba(0,0,0,0.7) | H5 必测；App/小程序/鸿蒙 待真机 | --van-toast-icon-size | 待执行 |
| TC-TOAST-004 | Toast | 功能 | P1 | 块 position | 设置 position=top/middle/bottom | toast 分别停靠顶部/居中/底部（默认居中），距边约 20% | H5 必测 | --van-toast-position-*-distance | 待执行 |
| TC-TOAST-005 | Toast | 功能 | P1 | 块 options | 设置 duration 与 closeToast | duration 到时自动关闭；duration=0 常驻直至 closeToast() 关闭 | H5 必测；App/小程序/鸿蒙 待真机 | KtToastOptions.duration · closeToast | 待执行 |
| TC-TOAST-006 | Toast | 功能 | P1 | 组件式 <kt-toast> | 通过 ref.show(options) 与 ref.close() 控制 | 组件式与函数式表现一致，可编程显示/关闭 | H5 必测 | KtToastExpose.show/close | 待执行 |
| TC-TOAST-007 | Toast | 功能 | P1 | 连续调用 | 快速连续弹多个 toast | 不堆叠多个实例，后一个覆盖前一个，定时器不泄漏 | H5 必测；App/小程序 待真机 | kt-toast 单例状态 | 待执行 |
| TC-TOAST-008 | Toast | 视觉 | P1 | 切暗色 | 查看 toast | 暗色下仍 rgba(0,0,0,0.7) 半透明黑底白字，视觉与亮色一致 | H5 必测 | 规范 §2.3 | 待执行 |
| TC-TOAST-009 | Toast | 功能 | P2 | 任意 + en | 英文提示文本 | 文本型英文不溢出（受 max-width 70% 与换行约束） | H5 必测 | i18n | 待执行 |

---

## 十八、Dialog（TC-DIALOG）

> 源码：`kt-dialog.uvue` + `composables/dialog.ts`（showDialog/showConfirmDialog/closeDialog）。demo 路由 `#/pages/dialog/index`（functional/before-close/component）。数值：宽 320px（小屏 90%）、圆角 16、底 #fff；header padding-top 26、字号 16、字重 600；message 14/20、padding 24、有标题时 #646566；按钮高 48、确认主色。函数式与组件式均覆盖。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-DIALOG-001 | Dialog | 视觉 | P0 | dialog 页块 functional | showDialog 弹出默认对话框 | 宽 320px（`.kt-dialog__panel` 无 padding/border，320 即外框；≤321px 小屏 90%）、圆角 16px、底 #fff；header padding-top 26、字号 16、字重 600 | H5 必测；App/小程序 允许±1px | --van-dialog-width/radius · 规范 §3.6 | 待执行 |
| TC-DIALOG-002 | Dialog | 视觉 | P0 | 块 functional | 测量 message 与按钮区 | message 14/20、padding 24（有标题时色 #646566）；按钮高 48px，确认按钮文字主色 #1989fa | H5 必测；App/小程序 允许±1px | --van-dialog-button-height · 规范 §3.6 | 待执行 |
| TC-DIALOG-003 | Dialog | 功能 | P1 | 块 functional | showConfirmDialog 点击确认/取消 | 返回对应 action（'confirm'/'cancel'）；Promise resolve 正确 | H5 必测；App/小程序/鸿蒙 待真机 | showConfirmDialog Promise | 待执行 |
| TC-DIALOG-004 | Dialog | 功能 | P1 | 块 before-close | 设置 beforeClose 返回 false/Promise false | 点击按钮对话框保持打开；返回 true/确认后关闭 | H5 必测；App/小程序/鸿蒙 待真机 | KtDialogProps.beforeClose | 待执行 |
| TC-DIALOG-005 | Dialog | 功能 | P1 | 块 before-close | beforeClose 中 setKtDialogConfirmLoading(true) | 确认按钮显示 loading，完成后恢复；防重复提交 | H5 必测；App/小程序 待真机 | onKtDialogConfirmLoading · finishKtDialog | 待执行 |
| TC-DIALOG-006 | Dialog | 功能 | P1 | 块 component | 组件式 v-model:show 控制显隐 | 组件式与函数式外观/行为一致，可双向绑定 | H5 必测 | KtDialogProps.show | 待执行 |
| TC-DIALOG-007 | Dialog | 功能 | P2 | 任意 | 设置 closeOnClickOverlay=true 点击遮罩 | 点击遮罩关闭（默认 false 不关闭） | H5 必测 | KtDialogProps.closeOnClickOverlay | 待执行 |
| TC-DIALOG-008 | Dialog | 视觉 | P1 | 切暗色 | 查看对话框 | 底 #1c1c1e、标题 #f5f5f5、遮罩 rgba(0,0,0,0.7)、确认文字 #1989fa | H5 必测 | 规范 §2.3 · .qa/REPORT | 已执行 |
| TC-DIALOG-009 | Dialog | 功能 | P2 | 任意 + en | 英文标题/消息/按钮 | 英文不溢出，按钮文案切 Confirm/Cancel，布局不破 | H5 必测 | i18n | 待执行 |

---

## 十九、Grid / GridItem（TC-GRID）

> 源码：`kt-grid.uvue`、`kt-grid-item.uvue`。demo 路由 `#/pages/grid/index`（basic/clickable/column-num/gutter/square）。数值：column-num 默认 4；gutter 默认 0（item 侧 padding）；border 默认 true（1px 外框+内线）；grid-item content padding 16 8、底 #fff、图标 28、文字 12 #323233、按压底 #f2f3f5；square 方形（padding-top 100%）。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-GRID-001 | Grid | 功能 | P0 | grid 页块 basic | 查看默认 4 列网格 | 每行 4 个 item，均分宽度；带 1px 外框与内分隔线 #ebedf0 | H5 必测；App/小程序/鸿蒙 待真机 | KtGridProps columnNum/border · 规范 §3.15 | 待执行 |
| TC-GRID-002 | Grid | 视觉 | P0 | 块 basic | 测量 grid-item 内容区 | 内容 padding 16 8px、底 #fff、图标 28px、文字 12px 色 #323233 | H5 必测；App/小程序 允许±1px | --van-grid-item-content-padding | 待执行 |
| TC-GRID-003 | Grid | 功能 | P1 | 块 column-num | 设置 column-num=3 与 5 | 分别 3 列、5 列均分，item 宽度等比变化 | H5 必测 | KtGridProps.columnNum | 待执行 |
| TC-GRID-004 | Grid | 功能 | P1 | 块 gutter | 设置 gutter=16 | item 左右各 8px padding 形成 16px 间距，网格线位置正确 | H5 必测；App/小程序 允差 | KtGridProps.gutter | 待执行 |
| TC-GRID-005 | Grid | 视觉 | P1 | 块 square | 查看 square 方形网格 | 每个 item 宽=高（1:1，border-box + padding-top 100%），4 个方形 item 尺寸相等 | H5 必测；App/小程序 待真机 | KtGridProps.square · .qa/REPORT | 已执行（.qa/REPORT Grid square 1:1） |
| TC-GRID-006 | Grid | 功能 | P1 | 块 clickable | 点击可点击 item | 出现按压底 #f2f3f5 反馈，触发 click 事件 | H5 必测；App/小程序/鸿蒙 待真机 | KtGridProps.clickable · 规范 §3.15 | 待执行 |
| TC-GRID-007 | Grid | 视觉 | P2 | 块 basic | 查看 grid-item 的 dot/badge | 图标右上角显示红点 8px 或角标，位置正确 | H5 必测 | KtGridItemProps.dot/badge | 待执行 |
| TC-GRID-008 | Grid | 视觉 | P1 | 切暗色 | 查看网格 | item 底 #1c1c1e、文字 #f5f5f5、网格线 #3a3a3c | H5 必测 | 规范 §2.1 暗色 | 待执行 |
| TC-GRID-009 | Grid | 功能 | P2 | 任意 + en | 英文文字 + 快速连点 | 英文文字不溢出；连点不重复计数/不错乱 | H5 必测 | i18n · acceptance §3.2 | 待执行 |

---

## 二十、Sticky（TC-STICKY）

> 源码：`kt-sticky.uvue`。demo 路由 `#/pages/nav/index`，group=sticky（basic/offset）。数值：z-index 99；offset-top 默认 0；吸顶需边框/底色分层（阴影不承载信息）。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-STICKY-001 | Sticky | 功能 | P0 | nav 页 group=sticky 块 basic | 页面滚动至 sticky 元素到达顶部 | 元素吸顶固定在 offsetTop 位置（默认 0），继续滚动保持吸顶 | H5 必测；App/小程序/鸿蒙 待真机 | KtStickyProps.offsetTop · 规范 §3.17 | 待执行 |
| TC-STICKY-002 | Sticky | 功能 | P1 | 块 offset | 设置 offsetTop=44 | 吸顶位置距顶部 44px（预留导航栏高度），不遮挡 | H5 必测；App/小程序 待真机 | KtStickyProps.offsetTop | 待执行 |
| TC-STICKY-003 | Sticky | 视觉 | P1 | 块 basic | 查看吸顶状态层级/底色 | 吸顶时 z-index 99，有边框/底色分层，内容不被下方穿透 | H5 必测 | --van-sticky-z-index | 待执行 |
| TC-STICKY-004 | Sticky | 功能 | P1 | 块 basic | 滚动回顶部再滚动 | 吸顶/还原切换正常，无抖动、无残留固定 | H5 必测；App/小程序/鸿蒙 待真机 | acceptance §3.2 | 待执行 |
| TC-STICKY-005 | Sticky | 兼容 | P1 | 小程序真机 | 滚动/尺寸测量 | 小程序逻辑层/视图层分离下吸顶仍准确（无同步 DOM 依赖） | 微信小程序 待真机 | acceptance §6 逻辑/视图层 | 待执行 |
| TC-STICKY-006 | Sticky | 视觉 | P2 | 切暗色 | 查看吸顶元素 | 吸顶底色随主题 #1c1c1e，边框 #3a3a3c，无白底残留 | H5 必测 | 规范 §2.1 | 待执行 |

---

## 二十一、NavBar（TC-NAVBAR）

> 源码：`kt-navbar.uvue`。demo 路由 `#/pages/nav/index`，group=navbar（basic/slots/border/fixed）。数值：高度 46、底 #fff、标题 16 #323233 字重 600、左右 padding 16、左侧文字字号 14、图标主色、arrow 16；fixed 占位；border 默认 true；safeAreaInsetTop 默认 false；zIndex 默认 100。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-NAVBAR-001 | NavBar | 视觉 | P0 | nav 页 group=navbar 块 basic | 测量导航栏 | 高 46px、底 #fff（暗 #1c1c1e）、标题 16px/行高 22 字重 600 色 #323233、左右 padding 16px | H5 必测；App/小程序 允许±1px | 规范 §3.18 · --kt-navbar | 待执行 |
| TC-NAVBAR-002 | NavBar | 视觉 | P1 | 块 basic | 查看左侧返回箭头与文字 | 左箭头 16px 主色 #1989fa；左侧文字 14px 主色 | H5 必测 | 规范 §3.18 leftText 14 | 待执行 |
| TC-NAVBAR-003 | NavBar | 功能 | P1 | 块 slots | 使用 left/right 插槽 | 左右插槽内容正确渲染并对齐，点击触发对应事件 | H5 必测；App/小程序/鸿蒙 待真机 | demo navbar-slots | 待执行 |
| TC-NAVBAR-004 | NavBar | 视觉 | P1 | 块 border | 查看底部分割线 | 底部 1px #ebedf0 分割线（border=false 时隐藏） | H5 必测 | KtNavBarProps.border | 待执行 |
| TC-NAVBAR-005 | NavBar | 功能 | P1 | 块 fixed | 设置 fixed=true 滚动页面 | 导航栏固定顶部，placeholder 保持原高度占位（不塌陷） | H5 必测；App/小程序/鸿蒙 待真机 | KtNavBarProps.fixed/placeholder | 待执行 |
| TC-NAVBAR-006 | NavBar | 功能 | P1 | 块 fixed | 设置 safeAreaInsetTop=true（真机刘海） | 顶部增加安全区内边距，标题不被状态栏遮挡 | App/小程序/鸿蒙 待真机 | KtNavBarProps.safeAreaInsetTop | 待执行 |
| TC-NAVBAR-007 | NavBar | 视觉 | P2 | 任意 | 设置 background 自定义色 | 导航栏背景为指定色，标题/图标对比度可辨 | H5 必测 | KtNavBarProps.background | 待执行 |
| TC-NAVBAR-008 | NavBar | 视觉 | P1 | 切暗色 | 查看导航栏 | 底 #1c1c1e、标题 #f5f5f5、border #3a3a3c、箭头主色 | H5 必测 | 规范 §2.1 暗色 | 待执行 |
| TC-NAVBAR-009 | NavBar | 功能 | P2 | 任意 + en | 英文标题/左右文字 | 英文标题居中不溢出，左右文字不遮挡标题 | H5 必测 | i18n | 待执行 |

---

## 二十二、Tabs / Tab（TC-TABS）

> 源码：`kt-tabs.uvue`、`kt-tab.uvue`。demo 路由 `#/pages/tabs/index`（basic/disabled/border/custom）。数值：导航高 44、tab 字号 14/行高 20、未选 #646566（gray-7）、选中 #323233、禁用 #c8c9cc、底线 3×40 主色；card 高 30；首期不支持 swipeable/滚动（功能差异，非像素）。sticky/lazyRender 默认分别 false/true。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-TABS-001 | Tabs | 视觉 | P0 | tabs 页块 basic | 测量导航条与 tab | 导航高 44px；tab 字号 14/行高 20；未选文字 #646566、选中 #323233 | H5 必测；App/小程序 允许±1px | --van-tabs-line-height · 规范 §3.19 | 待执行 |
| TC-TABS-002 | Tabs | 视觉 | P0 | 块 basic | 查看底部指示条 | 底部条 40×3px、颜色主色 #1989fa、圆角；随选中 tab 移动 | H5 必测；App/小程序 允差 | --van-tabs-bottom-bar-* | 已执行（.qa/REPORT Tabs 底条 40×3 #1989fa） |
| TC-TABS-003 | Tabs | 功能 | P1 | 块 basic | 点击不同 tab | 切换选中态，指示条移动到对应 tab，内容区切换到对应 Tab 内容 | H5 必测；App/小程序/鸿蒙 待真机 | KtTabsProps modelValue | 待执行 |
| TC-TABS-004 | Tabs | 功能 | P1 | 块 disabled | 点击 disabled tab | 不可切换，文字 #c8c9cc | H5 必测；App/小程序/鸿蒙 待真机 | --van-tab-disabled-text-color | 待执行 |
| TC-TABS-005 | Tabs | 视觉 | P1 | 块 border | 查看导航底部边框 | 底部 1px #ebedf0（border=true） | H5 必测 | KtTabsProps.border | 待执行 |
| TC-TABS-006 | Tabs | 功能 | P1 | 块 custom | 设置 color/background 与 sticky | 选中色/导航底色自定义生效；sticky=true 时导航吸顶（offsetTop） | H5 必测；App/小程序 待真机 | KtTabsProps color/background/sticky | 待执行 |
| TC-TABS-007 | Tabs | 功能 | P2 | 块 basic | lazyRender 切换已激活/未激活 tab | lazyRender=true 下未激活 tab 内容延迟渲染，激活后渲染一次 | H5 必测 | KtTabsProps.lazyRender | 待执行 |
| TC-TABS-008 | Tabs | 视觉 | P1 | 切暗色 | 查看 tabs | 导航底 #1c1c1e、未选 #969799 量级、选中 #f5f5f5、指示条 #1989fa | H5 必测 | 规范 §2.1 暗色 | 待执行 |
| TC-TABS-009 | Tabs | 功能 | P2 | 任意 + en | 英文 tab 标题 + 连点切换 | 英文标题不溢出；快速连切状态正确 | H5 必测 | i18n | 待执行 |

---

## 二十三、Tabbar / TabbarItem（TC-TABBAR）

> 源码：`kt-tabbar.uvue`、`kt-tabbar-item.uvue`。demo 路由 `#/pages/tabbar/index`（basic/badge/non-fixed）。数值：高度 50、底 #fff、item 字号 12、图标 22、图标下间距 4、选中主色 #1989fa、未选 #323233；fixed 默认 true + placeholder；safeAreaInsetBottom 默认 true；zIndex 默认 200。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-TABBAR-001 | Tabbar | 视觉 | P0 | tabbar 页块 basic | 测量 tabbar 与 item | 高度 50px、底 #fff；item 字号 12px、图标 22px、图标下间距 4px | H5 必测；App/小程序 允许±1px | --van-tabbar-height · 规范 §3.20 | 待执行 |
| TC-TABBAR-002 | Tabbar | 视觉 | P0 | 块 basic | 查看选中/未选 item | 选中图标+文字主色 #1989fa，未选 #323233 | H5 必测；App/小程序 允差 | --van-tabbar-item-active-color | 已执行（.qa/REPORT 选中 #1989fa） |
| TC-TABBAR-003 | Tabbar | 功能 | P1 | 块 basic | 点击各 item | 切换选中态，v-model 同步更新，触发 change | H5 必测；App/小程序/鸿蒙 待真机 | KtTabbarProps modelValue | 待执行 |
| TC-TABBAR-004 | Tabbar | 功能 | P1 | 块 badge | 查看带 badge/dot 的 item | 图标右上角显示角标/红点，位置正确 | H5 必测 | KtTabbarItemProps.badge/dot | 待执行 |
| TC-TABBAR-005 | Tabbar | 功能 | P1 | 块 non-fixed | 设置 fixed=false / true | fixed=false 随文档流；true 固定底部并 placeholder 占位，safeAreaInsetBottom 生效 | H5 必测（安全区真机） | KtTabbarProps.fixed/placeholder | 待执行 |
| TC-TABBAR-006 | Tabbar | 功能 | P2 | 任意 | 设置 beforeChange 返回 false | 切换被取消，停留原选中项 | H5 必测 | KtTabbarProps.beforeChange | 待执行 |
| TC-TABBAR-007 | Tabbar | 视觉 | P1 | 切暗色 | 查看 tabbar | 底 #1c1c1e、未选 #f5f5f5、选中 #1989fa、上边框 #3a3a3c | H5 必测 | 规范 §2.1 暗色 | 待执行 |
| TC-TABBAR-008 | Tabbar | 视觉 | P2 | 任意 + en | 英文文字 | 英文标签不溢出（12px 下可换行/省略），图标对齐 | H5 必测 | i18n | 待执行 |

---

## 二十四、Loading（TC-LOADING）

> 源码（新增组件）：`kt-loading.uvue`。demo 路由 `#/pages/loading/index`（type/text/color/usage）。数值：type circular（默认）/spinner/dots；size 默认 30px；spinner 默认色 --kt-loading-spinner-color（gray-5 #c8c9cc）；文字 14px/行高 20、色 --kt-loading-text-color（#969799）；vertical 默认 false。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-LOADING-001 | Loading | 视觉 | P0 | loading 页块 type | 查看 circular/spinner/dots 三种 | 三种形态均渲染：环形旋转、旋转条、三点；尺寸约 30px | H5 必测；App/小程序 允许±1px | KtLoadingProps.type · tokens loading | 待执行（.qa/REPORT 彩色块） |
| TC-LOADING-002 | Loading | 视觉 | P1 | 块 type | 设置 size=20/40 | 加载指示尺寸精确为 20/40px（数值为 px） | H5 必测 | KtLoadingProps.size | 待执行 |
| TC-LOADING-003 | Loading | 视觉 | P1 | 块 color | 设置 color=自定义色 | 指示颜色为指定色；circular 默认用 spinner 色 #c8c9cc | H5 必测 | KtLoadingProps.color | 待执行 |
| TC-LOADING-004 | Loading | 视觉 | P1 | 块 text | 设置 text | 旁侧显示文字 14px/行高 20、色 #969799；default slot 优先于 text | H5 必测 | --kt-loading-text-* | 待执行 |
| TC-LOADING-005 | Loading | 视觉 | P2 | 块 text | 设置 vertical=true | 指示在上、文字在下（纵向排列），间距 8px | H5 必测 | KtLoadingProps.vertical | 待执行 |
| TC-LOADING-006 | Loading | 功能 | P2 | 块 usage | 查看整页/内联两种用法 | 内联用法与文字同行；整页用法居中显示，不遮挡操作 | H5 必测；App/小程序/鸿蒙 待真机 | demo loading-usage | 待执行 |
| TC-LOADING-007 | Loading | 视觉 | P1 | 切暗色 | 查看加载指示 | 默认色随暗色 token 可辨；自定义品牌色与亮色一致 | H5 必测 | 规范 §2.1 | 待执行 |
| TC-LOADING-008 | Loading | 功能 | P2 | 任意 + en | 英文 loading 文案 | 文案切「Loading...」，与指示对齐不溢出 | H5 必测 | locale loading key | 待执行 |

---

## 二十五、Skeleton（TC-SKELETON）

> 源码（新增组件）：`kt-skeleton.uvue`。demo 路由 `#/pages/skeleton/index`（basic/avatar/image/loading）。数值：paragraph 高 16、margin-top 12；title 宽 40%；avatar 32；image 96、圆角 24；末行宽 60%；占位底 --kt-active-color（亮 #f2f3f5 / 暗 #3a3a3c）；动画 1.2s。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-SKELETON-001 | Skeleton | 视觉 | P0 | skeleton 页块 basic | 查看基础骨架（title + row） | title 宽 40%、高 16px；段落行高 16px、行间距 12px、末行宽 60%；占位底 #f2f3f5（亮） | H5 必测；App/小程序 允许±1px | tokens skeleton-* · 规范新增 | 待执行 |
| TC-SKELETON-002 | Skeleton | 功能 | P1 | 块 basic | 设置 row=3 与 rowWidth 数值 | 渲染 3 行，行宽按 rowWidth 控制，末行仍 60% | H5 必测 | KtSkeletonProps.row/rowWidth | 待执行 |
| TC-SKELETON-003 | Skeleton | 视觉 | P1 | 块 avatar | 开启 avatar | 头像占位 32×32px，默认圆形（avatarShape=square 为方形） | H5 必测 | KtSkeletonProps.avatar/avatarShape | 待执行 |
| TC-SKELETON-004 | Skeleton | 视觉 | P1 | 块 image | 开启 image | 图片占位 96×96px、圆角 24px（imageShape=round 时圆形） | H5 必测 | KtSkeletonProps.image/imageShape | 待执行 |
| TC-SKELETON-005 | Skeleton | 视觉 | P2 | 块 basic | 设置 round=true | title/段落圆角 999px（胶囊条） | H5 必测 | KtSkeletonProps.round | 待执行 |
| TC-SKELETON-006 | Skeleton | 功能 | P1 | 块 loading | 设置 loading=false 并提供默认插槽 | 隐藏骨架，渲染真实内容插槽 | H5 必测 | KtSkeletonProps.loading | 待执行 |
| TC-SKELETON-007 | Skeleton | 视觉 | P2 | 块 basic | 开启/关闭 animate | animate=true 呼吸闪烁 1.2s 循环；false 静态 | H5 必测 | --kt-skeleton-duration | 待执行 |
| TC-SKELETON-008 | Skeleton | 视觉 | P1 | 切暗色 | 查看骨架 | 占位底色暗色 #3a3a3c（随 --kt-active-color），对比适当 | H5 必测 | 规范 §2.1 · .qa/REPORT Skeleton | 已执行（.qa/REPORT 占位灰） |

---

## 二十六、Notify（TC-NOTIFY）

> 源码（新增组件）：`kt-notify.uvue` + `composables/notify.ts`（showNotify/closeNotify/setNotifyDefaultOptions/resetNotifyDefaultOptions）。demo 路由 `#/pages/notify/index`（type/position/custom/component）。数值：type primary/success/danger（默认）/warning；padding 8 16、字号 14/行高 20、白字；duration 3000ms（0 常驻）；position top（默认）/bottom；overlay 默认 false。函数式与组件式均覆盖。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-NOTIFY-001 | Notify | 视觉 | P0 | notify 页块 type | 依次 showNotify type=primary/success/danger/warning | 面板底色分别 #1989fa/#07c160/#ee0a24/#ff976a，白字；顶部横幅全宽 | H5 必测；App/小程序 允许±1px | tokens notify-* · 规范新增 | 已执行（.qa/REPORT Notify primary #1989fa） |
| TC-NOTIFY-002 | Notify | 视觉 | P1 | 块 type | 测量面板内边距与文字 | padding 8 16px、字号 14/行高 20、白字；宽度 100% | H5 必测 | --kt-notify-padding/font-size | 待执行 |
| TC-NOTIFY-003 | Notify | 功能 | P1 | 块 position | 设置 position=top / bottom | 分别从顶部/底部滑入并停靠，其它行为一致 | H5 必测；App/小程序/鸿蒙 待真机 | KtNotifyOptions.position | 待执行 |
| TC-NOTIFY-004 | Notify | 功能 | P1 | 块 type | 设置 duration=0 与 closeNotify | duration=0 常驻；closeNotify() 关闭；默认 3000ms 自动关闭 | H5 必测 | KtNotifyOptions.duration · closeNotify | 待执行 |
| TC-NOTIFY-005 | Notify | 视觉 | P1 | 块 custom | 设置 background/color 自定义 | 面板背景/文字色为指定值，其余度量不变 | H5 必测 | KtNotifyOptions.background/color | 待执行 |
| TC-NOTIFY-006 | Notify | 功能 | P1 | 块 custom | 设置 overlay=true 点击遮罩 | 显示全屏遮罩（0.7），closeOnClickOverlay=true 时点击关闭 | H5 必测；App/小程序/鸿蒙 待真机 | KtNotifyOptions.overlay | 待执行 |
| TC-NOTIFY-007 | Notify | 功能 | P1 | 块 component | 组件式 v-model:show 与 expose show/close | 组件式与函数式一致，可编程显示/关闭 | H5 必测 | KtNotifyExpose.show/close | 待执行 |
| TC-NOTIFY-008 | Notify | 视觉 | P1 | 切暗色 | 查看 notify | 品牌底色与亮色一致，白字；页面底 #000 下横幅清晰 | H5 必测 | 规范 §2.3 | 待执行 |
| TC-NOTIFY-009 | Notify | 功能 | P2 | 任意 + en | 英文消息 + safeAreaInsetTop | 英文不溢出；顶部安全区时下移不被状态栏遮挡（真机） | H5 必测；App 待真机 | KtNotifyOptions.safeAreaInsetTop · i18n | 待执行 |

---

## 二十七、ActionSheet（TC-ACTIONSHEET）

> 源码（新增组件）：`kt-action-sheet.uvue`。demo 路由 `#/pages/action-sheet/index`（basic/cancel/status/component）。数值：header 高 48、字号 16 字重 600；描述 padding 20 16、字号 14/行高 20、色 #969799、下分割线 0.5px；item padding 14 16、字号 16/行高 22；cancel 上 8px 间距、底 --kt-background；关闭图标 22px #c8c9cc；round 默认 true（16px）；overlay 默认 true、closeOnClickOverlay 默认 true、closeOnClickAction 默认 false。无独立函数式 API，仅组件式（v-model:show）。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-ACTIONSHEET-001 | ActionSheet | 功能 | P0 | action-sheet 页块 basic | 打开动作面板并点击某项 | 面板从底部滑入；点击某项触发 select 事件并回调；面板关闭（按 closeOnClickAction） | H5 必测；App/小程序/鸿蒙 待真机 | KtActionSheetProps.actions | 待执行 |
| TC-ACTIONSHEET-002 | ActionSheet | 视觉 | P0 | 块 basic | 测量 header 与 item | header 高 48px、字号 16 字重 600；item padding 14 16、字号 16/行高 22、底 #1c1c1e/#fff | H5 必测；App/小程序 允许±1px | tokens action-sheet-* · 规范新增 | 待执行 |
| TC-ACTIONSHEET-003 | ActionSheet | 视觉 | P1 | 块 basic | 查看描述区 | 描述 padding 20 16、字号 14/行高 20、色 #969799；描述下分割线 0.5px（transform scaleY 0.5） | H5 必测；App/小程序 允差 | .qa/REPORT action-sheet 分割线 0.5px | 已执行（.qa/REPORT） |
| TC-ACTIONSHEET-004 | ActionSheet | 视觉 | P1 | 块 cancel | 查看取消按钮 | 取消按钮独立于选项区，上间距 8px、底色 --kt-background、文字 #646566；cancelText 为空时隐藏 | H5 必测 | KtActionSheetProps.cancelText | 待执行 |
| TC-ACTIONSHEET-005 | ActionSheet | 视觉 | P1 | 块 basic | 查看 round 与关闭图标 | 顶部两角圆角 16px；右上关闭图标 22px #c8c9cc，点击关闭（closeable 默认 true） | H5 必测；App/小程序 允差 | KtActionSheetProps.round/closeable | 待执行 |
| TC-ACTIONSHEET-006 | ActionSheet | 功能 | P1 | 块 status | 某项 disabled 与 loading | disabled 项文字 #c8c9cc 不可点；loading 项显示 22px loading 且忽略点击 | H5 必测；App/小程序/鸿蒙 待真机 | KtActionSheetAction.disabled/loading | 待执行 |
| TC-ACTIONSHEET-007 | ActionSheet | 功能 | P1 | 块 basic | 点击遮罩、设置 closeOnClickOverlay | 遮罩 rgba(0,0,0,0.7)；closeOnClickOverlay=true 时点击遮罩关闭，false 不关闭 | H5 必测 | KtActionSheetProps.closeOnClickOverlay | 已执行（.qa/REPORT 遮罩 0.7） |
| TC-ACTIONSHEET-008 | ActionSheet | 视觉 | P1 | 切暗色 | 查看动作面板 | item 底 #1c1c1e、文字 #f5f5f5、取消区底 #000、遮罩 0.7 | H5 必测 | 规范 §2.1 暗色 | 已执行（.qa/REPORT action-sheet-dark） |
| TC-ACTIONSHEET-009 | ActionSheet | 功能 | P2 | 任意 + en | 英文 title/description/subname | 英文不溢出；subname 12px/18 次级色渲染正确 | H5 必测 | i18n | 待执行 |
| TC-ACTIONSHEET-010 | ActionSheet | 功能 | P1 | 块 component | 组件式 v-model:show 控制 | 与命令式调用外观一致，可双向绑定显隐，关闭后无残留 | H5 必测；App/小程序 待真机 | KtActionSheetProps.show | 待执行 |

---

## 二十八、主题 Theme（TC-THEME）

> 主题由 ConfigProvider 统一驱动，theme=auto/light/dark；解析后根节点 class kt-theme-light / kt-theme-dark。数值见 tokens.json：亮 页底 #f7f8fa / 卡片 #fff / 文本 #323233；暗 页底 #000 / 卡片-2 #1c1c1e / 卡片-3 #37363b / 文本 #f5f5f5 / text-2 #707070 / text-3 #4d4d4d；品牌色亮暗一致。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-THEME-001 | Theme | 视觉 | P0 | 清 storage，系统亮色 | 冷加载任意 demo 页（auto） | 解析为亮色：provider class kt-theme-light，页底 #f7f8fa、文本 #323233 | H5 必测 | 规范 §2.3 · .qa/REPORT auto | 已执行（.qa/REPORT theme-cold auto） |
| TC-THEME-002 | Theme | 视觉 | P0 | 清 storage | `?theme=light` 冷加载 | kt-theme-light；html/body/uni-page-body 底色 #f7f8fa（rgb 247,248,250），文本 #323233 | H5 必测 | .qa/REPORT theme-cold light | 已执行 |
| TC-THEME-003 | Theme | 视觉 | P0 | 清 storage | `?theme=dark` 冷加载 | kt-theme-dark；页底 #000（rgb 0,0,0），文本 #f5f5f5（rgb 245,245,245） | H5 必测 | .qa/REPORT theme-cold dark | 已执行 |
| TC-THEME-004 | Theme | 功能 | P0 | 页面已打开 | 运行时点击页头主题按钮循环切换，全程不刷新 | provider class / inline token / 组件外观 / 页底色即时跟随，性能 timeOrigin 不变（无刷新） | H5 必测 | .qa/REPORT theme-runtime | 已执行 |
| TC-THEME-005 | Theme | 视觉 | P1 | 任意主题 | 检查 html、body、uni-page-body、uni-page 四处底色 | 四处底色一致（亮 #f7f8fa / 暗 #000），无局部白底暴露 | H5 必测 | .qa/REPORT 页底色一致性 | 已执行 |
| TC-THEME-006 | Theme | 视觉 | P1 | 打开 popup/dialog/action-sheet | 查看遮罩 | 遮罩 rgba(0,0,0,0.7)，亮/暗一致 | H5 必测；App/小程序 待真机 | --kt-overlay-color · 规范 §1.2 | 已执行（.qa/REPORT 遮罩 0.7） |
| TC-THEME-007 | Theme | 视觉 | P0 | 切亮/暗对比 | 查看 primary/success/danger/warning 品牌色取值 | 亮暗完全一致：#1989fa / #07c160 / #ee0a24 / #ff976a | H5 必测；App/小程序/鸿蒙 待真机 | 规范 §2.3 · .qa/REPORT 暗色品牌=亮色 | 已执行 |
| TC-THEME-008 | Theme | 视觉 | P1 | 暗色 | 检查文本层级 token | text #f5f5f5、text-2 #707070、text-3 #4d4d4d（次级/三级文字按层级区分） | H5 必测 | 规范 §2.1 暗色 | 待执行 |
| TC-THEME-009 | Theme | 视觉 | P1 | 暗色 | 检查背景层级 token | background #000、background-2 #1c1c1e、background-3 #37363b（页面/卡片/深一层底） | H5 必测 | 规范 §2.1 暗色 | 待执行 |
| TC-THEME-010 | Theme | 视觉 | P2 | 暗色 | 查看卡片与代码块底色 | 卡片/代码块 bg #1c1c1e，与页面 #000 形成层级 | H5 必测 | 规范 §4.1 暗色 | 待执行 |
| TC-THEME-011 | Theme | 视觉 | P2 | 暗色 | 检查阴影 | 暗色 shadow 为 none，改用 1px 边框 + 底色分层（阴影不承载信息） | H5 必测 | 规范 §2.3 · tokens dark shadow none | 待执行 |
| TC-THEME-012 | Theme | 功能 | P2 | 系统深色模式 | auto 下切换系统深/浅色 | 页面随系统即时切换（auto），无需重进 | H5/App 待真机 | 规范 §2.3 | 待执行 |
| TC-THEME-013 | Theme | 功能 | P2 | storage 存 dark | 用 `?theme=light` 打开 | URL theme 优先于 storage，本次加载为亮色，且 URL 不写回 storage | H5 必测 | demo-settings 优先级注释 | 待执行 |

---

## 二十九、国际化 I18N（TC-I18N）

> 机制：ConfigProvider locale（默认 zh-CN）+ Locale.use('en-US', enUS) 预注册；词典 zh-CN/en-US 各含 confirm/cancel/loading/delete/ktEmpty/ktClose 6 个共享 key。优先级：URL locale 参数 > storage > 默认。英文页要求 CJK 字符 = 0。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-I18N-001 | I18N | 功能 | P0 | 任意页 | 点击页头语言按钮切换 zh-CN↔en-US | 全部 demo 文案与内置组件文案即时切换；主题/页面状态保持 | H5 必测 | demo-settings toggleDemoLocale | 待执行 |
| TC-I18N-002 | I18N | 功能 | P1 | 切到 en-US | 刷新页面（同页 reload） | 语言经 storage 保持为 en-US，首帧即为英文 | H5 必测 | demo-settings persist/restore | 待执行 |
| TC-I18N-003 | I18N | 功能 | P1 | storage=en-US | 用 `?locale=zh-CN` 打开 | URL locale 优先，本页为中文；URL 不写回 storage | H5 必测 | applyDemoQueryString 优先级 | 待执行 |
| TC-I18N-004 | I18N | 功能 | P1 | 文档站 iframe 预览 | iframe URL 带 `locale=en-US` | iframe 内 demo 切英文，与文档站语言一致 | H5 必测 | preview.js buildPreviewUrl locale | 待执行 |
| TC-I18N-005 | I18N | 功能 | P1 | 冷启动 | 首次进入英文页观察首帧 | 首帧即英文，无中文闪动（无 FOUC 语言错乱） | H5 必测 | Locale 预注册 + restore | 待执行 |
| TC-I18N-006 | I18N | 功能 | P0 | 切 en-US 后遍历 6 路由 | 抓取页面可见文本，统计 CJK 字符 | 英文页 CJK 字符占比 0%（无中文残留） | H5 必测 | .qa/REPORT i18n 6 路由 0% CJK | 已执行（.qa/REPORT） |
| TC-I18N-007 | I18N | 功能 | P1 | 组件真源 | 运行 `pnpm check:locales` 与 `pnpm check:demo:i18n` | zh-CN 与 en-US 词典 key 集合一致，无缺失/多余 key | Node/CI | locale/lang/*.ts · check:locales | 待执行 |
| TC-I18N-008 | I18N | 功能 | P0 | 展示含内置文案的组件 | 遍历 confirm/cancel/loading/delete/ktEmpty/ktClose 六 key | zh：确认/取消/加载中.../删除/暂无数据/关闭；en：Confirm/Cancel/Loading.../Delete/No data/Close | H5 必测；App/小程序/鸿蒙 待真机 | locale/lang/zh-CN、en-US | 待执行 |
| TC-I18N-009 | I18N | 功能 | P2 | 缺失 key 场景 | 请求一个未注册 key | 回退链：当前语言→zh-CN→key 本身；开发态打印 missing 警告 | H5 必测 | ktTranslate 回退链 | 待执行 |
| TC-I18N-010 | I18N | 视觉 | P1 | en-US | 查看英文长文案布局 | 长英文不溢出容器、不遮挡相邻元素、不破版 | H5 必测 | acceptance §3.4 | 待执行 |
| TC-I18N-011 | I18N | 功能 | P2 | docs 站 | 切换文档站中文/English | 文档站 UI 与组件页内容切换语言，无残留中文/英文 | Web(桌面) | docs i18n manifest | 待执行 |
| TC-I18N-012 | I18N | 功能 | P2 | hash 路由 | 在 hash 内带 `#/pages/x?locale=en-US` | hash 内 query 生效（优先级高于前置 ?query，作为兜底） | H5 必测 | initDemoFromWebLocation | 待执行 |
| TC-I18N-013 | I18N | 功能 | P2 | 文档站切换语言 | 观察预览 dock iframe | iframe locale 参数同步更新并重载，预览语言与文档站一致 | Web(桌面) | preview.js usePreviewThemeLocale | 待执行 |
| TC-I18N-014 | I18N | 功能 | P2 | en-US | 打开含空状态组件（Empty/media） | 空状态描述显示 No data，非中文 | H5 必测 | ktEmpty key | 待执行 |

---

## 三十、像素对齐 PIXEL（TC-PIXEL）

> 口径：规范 §1.2 容差（宽/高/间距 ±1px → 差>1px P0；字号/字重/行高/圆角/边框/颜色/图标尺寸不等 → P0；动效 → P1；截图差异 ≤1%）。组件对比宽 360px（另抽 375/414），文档对比 1440×900。已执行证据见 `C:/Users/gtr7/orca/workspaces/kite-ui/final-pixel/.qa/`（`shots/`、`out/`、`REPORT-*.md`）及审计 `docs/design/vant-pixel-audit-2026-12-22.md`。逐组件阈值见对应组件用例，此处聚焦「像素对齐维度」的验收项。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-PIXEL-001 | PIXEL | 视觉 | P0 | 文档站 1440×900 | 测量顶栏 header | 高 64px、底 #011f3c、标题 22px 白、副标题 13px #999、版本胶囊 高 32 圆角 20 | Web(桌面 1440) | 规范 §4.1 · audit v4 | 已执行（audit-v4） |
| TC-PIXEL-002 | PIXEL | 视觉 | P0 | 文档站 1440 | 测量左侧导航 | 宽 220px、条目字号 16/行高 33、左 padding 32、分组标题 16/28/600 | Web(桌面 1440) | 规范 §4.1 | 已执行（audit-v4） |
| TC-PIXEL-003 | PIXEL | 视觉 | P0 | 文档站 1440 | 测量正文与 H1 | 正文文本宽 767px；H1 34px/51px/400；H2 26/39/400；H3 20/32/600 | Web(桌面 1440) | 规范 §4.1 | 已执行（audit-v4） |
| TC-PIXEL-004 | PIXEL | 视觉 | P1 | 文档站 | 测量正文段落与链接 | p 15px/26px 色 #34495e；链接 #1989fa 无下划线（悬停有） | Web(桌面 1440) | 规范 §4.1 | 待执行 |
| TC-PIXEL-005 | PIXEL | 视觉 | P1 | 文档站 | 测量表格 | 字号 14/21；th 14/600 padding 8 10 8 0；td padding 8 8 8 0；行线 1px #f2f3f5 | Web(桌面 1440) | 规范 §4.1 | 已执行（audit-v4） |
| TC-PIXEL-006 | PIXEL | 视觉 | P1 | 文档站 | 测量代码块 | 字号 14/26；bg #f7f8fa；圆角 20；padding 16 30 16 20；文字 #58727e | Web(桌面 1440) | 规范 §4.1 | 已执行（audit-v4） |
| TC-PIXEL-007 | PIXEL | 视觉 | P1 | 文档站 | 测量 demo 卡片与模拟器 | demo 卡片 圆角 20/padding 28 28 32/宽 767；手机模拟器 360×640 圆角 20 sticky top 96 | Web(桌面 1440) | 规范 §4.1 | 已执行（audit-v4） |
| TC-PIXEL-008 | PIXEL | 视觉 | P0 | 组件宽 360 | Button 默认/尺寸态几何 | 默认高 44/大 50/小 32/mini 24；字号与圆角与 Vant 精确一致（见 TC-BUTTON 系列） | H5 必测；App/小程序 ±1px | 规范 §3.1 | 已执行（audit 源码核对 PASS） |
| TC-PIXEL-009 | PIXEL | 视觉 | P0 | 组件宽 360 | Cell 几何/颜色 | min-height 44、箭头 16 #969799、value/label #969799（见 TC-CELL） | H5 必测；App/小程序 ±1px | 规范 §3.2 | 已执行（单元格箭头 #969799 16×16） |
| TC-PIXEL-010 | PIXEL | 视觉 | P1 | 组件宽 360 | Icon 尺寸/颜色 | 12/16/22/28/32 档；默认 16；dot 8（见 TC-ICON） | H5 必测；App/小程序 ±1px | 规范 §3.3 | 已执行 |
| TC-PIXEL-011 | PIXEL | 视觉 | P1 | 组件宽 360 | Popup 圆角/关闭图标 | round 16px、关闭 22 #969799、遮罩 .7（见 TC-POPUP） | H5 必测；App/小程序 ±1px | 规范 §3.4 | 已执行 |
| TC-PIXEL-012 | PIXEL | 视觉 | P0 | 组件宽 360 | Toast 尺寸 | content-box 88 + padding 16 → 实渲外框约 120×120（非 88 外框）；radius 8、icon 36；文本型 min-width 96（见 TC-TOAST） | H5 必测；App/小程序 ±1px | 规范 §3.5 · --van-toast-default-* · kt-toast content-box | 待执行 |
| TC-PIXEL-013 | PIXEL | 视觉 | P0 | 组件宽 360 | Dialog 几何 | 宽 320（小屏 90%）、radius 16、header 16/600 padding-top 26、按钮高 48（见 TC-DIALOG） | H5 必测；App/小程序 ±1px | 规范 §3.6 | 待执行 |
| TC-PIXEL-014 | PIXEL | 视觉 | P1 | 组件宽 360 | Divider 几何 | 字号 14/行高 24、内容 padding 16、margin 16 0、竖线 0 8（见 TC-DIVIDER） | H5 必测；App/小程序 ±1px | 规范 §3.10 | 待执行 |
| TC-PIXEL-015 | PIXEL | 视觉 | P1 | 组件宽 360 | Tag 几何 | default 高 16、large 高 24、圆角 2/4、round 999（见 TC-TAG） | H5 必测；App/小程序 ±1px | 规范 §3.11 | 待执行 |
| TC-PIXEL-016 | PIXEL | 视觉 | P1 | 组件宽 360 | Badge 几何 | 尺寸 16、dot 8、padding 0 3、字重 600（见 TC-BADGE） | H5 必测；App/小程序 ±1px | 规范 §3.12 | 待执行 |
| TC-PIXEL-017 | PIXEL | 视觉 | P1 | 组件宽 360 | Image 占位/图标 | 占位底 #f7f8fa、字 14 #969799、loading/error 32 #c8c9cc（见 TC-IMAGE） | H5 必测；App/小程序 ±1px | 规范 §3.13 | 待执行 |
| TC-PIXEL-018 | PIXEL | 视觉 | P1 | 组件宽 360 | Empty 尺寸 | padding 32 0、desc 14/20 #969799 margin-top16 padding 0 60；插画 **160×160**（imageSize=160，见 TC-EMPTY） | H5 必测；App/小程序 ±1px | 规范 §3.14 | 待执行 |
| TC-PIXEL-019 | PIXEL | 视觉 | P1 | 组件宽 360 | Grid/GridItem | content padding 16 8、图标 28、文字 12、边框 1px（见 TC-GRID） | H5 必测；App/小程序 ±1px | 规范 §3.15 | 已执行（square 1:1） |
| TC-PIXEL-020 | PIXEL | 视觉 | P1 | 组件宽 360 | Collapse | 标题 min-height 44/字号 14/24；内容 padding 12 16（见 TC-COLLAPSE） | H5 必测；App/小程序 ±1px | 规范 §3.16 | 待执行 |
| TC-PIXEL-021 | PIXEL | 视觉 | P1 | 组件宽 360 | NavBar | 高 46、标题 16/22/600、左右 padding 16、左文字 14（见 TC-NAVBAR） | H5 必测；App/小程序 ±1px | 规范 §3.18 | 待执行 |
| TC-PIXEL-022 | PIXEL | 视觉 | P1 | 组件宽 360 | Tabs | 导航高 44、tab 14/20、底线 3×40（见 TC-TABS） | H5 必测；App/小程序 ±1px | 规范 §3.19 | 已执行（底条 40×3 #1989fa） |
| TC-PIXEL-023 | PIXEL | 视觉 | P1 | 组件宽 360 | Tabbar | 高 50、图标 22、图标下间距 4、字号 12（见 TC-TABBAR） | H5 必测；App/小程序 ±1px | 规范 §3.20 | 待执行 |
| TC-PIXEL-024 | PIXEL | 视觉 | P2 | 组件宽 360 | Space/Row/Col | gutter/间距按 token；col span 比例（见 TC-ROWCOL/TC-SPACE） | H5 必测；App/小程序 ±1px | 规范 §3.7/§3.8 | 待执行 |
| TC-PIXEL-025 | PIXEL | 视觉 | P2 | 文档站暗色 | 文档站暗色 | 页面底 #000、卡片 #1c1c1e、正文 #f5f5f5、次级 #707070、代码块 #1c1c1e | Web(桌面 1440) | 规范 §4.1 暗色 | 已执行（audit-v4） |
| TC-PIXEL-026 | PIXEL | 视觉 | P1 | 组件宽 360 | 截图差异统计 | 同宽裁剪组件区 pixelmatch(threshold 0.1) 差异面积 ≤1%；0.5–1% 记 P1 | H5 必测 | 规范 §1.2 截图差异 | 待执行 |

---

## 三十一、五端兼容 COMPAT（TC-COMPAT）

> 依据 `docs/compatibility/acceptance.md`。判定：任一端无法编译/打开 → 该端 C 级（阻塞）；核心交互不可用 → C 级；仅视觉/动画差异 → B 级（须记录）；首期 20 组件须全部 A/B。H5 已抽验签收 A（构建 87fcdb4），其余四端待真机/待 appid。每端通用步骤：编译启动 → 主流程 → 视觉/主题 → i18n → 记录（每组件每端至少 1 截图/录屏）。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-COMPAT-001 | COMPAT | 兼容 | P0 | H5 playground 构建 87fcdb4 | 按 acceptance §4.4 抽验 16 项用例 | 15 A + 1 P2、无 FAIL（0 P0/0 P1），H5 可签收 | Web/H5 | acceptance §4.4 H5 记录 | 已执行（final-pixel/.qa） |
| TC-COMPAT-002 | COMPAT | 兼容 | P0 | Android 真机/模拟器 + HBuilderX ≥5.33 | 运行 demo 到 Android 基座，打开各组件页 | Q20 组件均能编译启动、主流程通过、无未捕获异常；每端结果 A/B | Android 待真机 | acceptance §4.1 | 待执行 |
| TC-COMPAT-003 | COMPAT | 兼容 | P1 | Android | 验证 NavBar/Popup/Tabbar 安全区与返回键 | 安全区/状态栏正确，返回键关闭弹层，无遮挡 | Android 待真机 | acceptance §4.1 | 待执行 |
| TC-COMPAT-004 | COMPAT | 兼容 | P1 | Android | 切换系统深色主题并重进页面 | 暗色跟随生效，文字/背景对比正常 | Android 待真机 | acceptance §3.3/§4.1 | 待执行 |
| TC-COMPAT-005 | COMPAT | 兼容 | P0 | iOS 真机 + 签名 | 运行到 iOS 真机，打开各组件页 | 编译启动、主流程通过、无崩溃；结果 A/B | iOS 待真机 | acceptance §4.2 | 待执行 |
| TC-COMPAT-006 | COMPAT | 兼容 | P1 | iOS 刘海/底部横条机型 | 验证安全区与滚动 | NavBar 顶部、Tabbar 底部分别适配刘海与 Home 条；长列表滚动正常 | iOS 待真机 | acceptance §4.2 | 待执行 |
| TC-COMPAT-007 | COMPAT | 兼容 | P2 | iOS | 检查字体渲染与动效 | 字体度量与 H5 一致，弹层/折叠动效 0.3s 平滑 | iOS 待真机 | acceptance §4.2 | 待执行 |
| TC-COMPAT-008 | COMPAT | 兼容 | P0 | 鸿蒙 next DevEco 环境 + 设备 | 运行 demo 到鸿蒙 next | 可编译运行、主流程通过；记录未对齐项（能降级 B，阻塞 C） | 鸿蒙 next 待真机 | acceptance §4.3 | 待执行 |
| TC-COMPAT-009 | COMPAT | 兼容 | P1 | 鸿蒙 next | 重点验证弹层/滚动/导航/图标渲染 | Popup/Toast/Dialog/Notify 弹层、Sticky/Tabs 滚动、NavBar 导航、Icon 字形渲染正常 | 鸿蒙 next 待真机 | acceptance §4.3 | 待执行 |
| TC-COMPAT-010 | COMPAT | 兼容 | P2 | 鸿蒙 next | 记录 API 未对齐项及降级 | 每个未对齐项有降级方案；阻塞项阻止发布并标注 C | 鸿蒙 next 待真机 | acceptance §4.3/§6 | 待执行 |
| TC-COMPAT-011 | COMPAT | 兼容 | P0 | HBuilderX ≥5.39 + 微信开发者工具 + appid | 运行到微信小程序模拟器，确认基础库 | 编译通过、基础库在支持范围、主流程通过 | 微信小程序 待真机/appid | acceptance §4.5 | 待执行 |
| TC-COMPAT-012 | COMPAT | 兼容 | P1 | 微信小程序 | 重点验证 Sticky/Tabs/Collapse 逻辑层/视图层分离场景 | 无同步 DOM 依赖，滚动/吸顶/切换准确 | 微信小程序 待真机 | acceptance §4.5/§6 | 待执行 |
| TC-COMPAT-013 | COMPAT | 兼容 | P2 | 微信小程序 | Skyline 实验特性（非默认路径） | 默认不纳入验收；若启用单独记录版本与差异，不替代 WebView 结论 | 微信小程序 待真机 | acceptance §4.5 | 待执行 |
| TC-COMPAT-014 | COMPAT | 兼容 | P1 | App 端 | 检查 ucss 子集与默认 flex | 样式仅用受支持 ucss 与 --kt-*，不使用 document/window 专有能力，默认 flex 正常 | App 待真机 | acceptance §6 ucss | 待执行 |
| TC-COMPAT-015 | COMPAT | 兼容 | P1 | 各端 | 回填每组件记录表（A/B/C/—） | `packages/components/COMPATIBILITY.md` 与 docs compatibility 表同步，差异说明与降级方案齐全 | 五端 | acceptance §5 | 待执行 |
| TC-COMPAT-016 | COMPAT | 兼容 | P0 | 全部真机验收完成 | 汇总五端综合级别 | 首期 20 组件全部达 A 或 B，否则不得发布 | 五端 | acceptance §2 | 待执行 |
| TC-COMPAT-017 | COMPAT | 兼容 | P1 | 微信 appid 前提 | 确认小程序 appid 配置 | 已配置有效 appid 与基础库；无 appid 无法真机预览（阻塞真机验收） | 微信小程序 待 appid | acceptance §1 | 待执行 |
| TC-COMPAT-018 | COMPAT | 兼容 | P2 | Space 组件 | 查看 App 端 gap（HBuilderX 5.33+） | 5.33+ gap 生效；5.26 及以下不生效，属版本门槛（已知差异） | App 待真机（5.33+） | acceptance §1/§6 | 待执行 |

---

## 三十二、回归 REG（TC-REG）

> 回归门禁：每次发布前跑自动化（lint/docs:build/check:components/check:locales 等）+ 关键页冒烟；发版后按清单回归 24 组件与四端记录；`?v=` 缓存与产物一致性检查。

| ID | 模块 | 类型 | 优先级 | 前置 | 步骤 | 预期 | 端 | 关联 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-REG-001 | REG | 回归 | P0 | 发布前 | 运行 `pnpm lint` + `pnpm docs:build` + `pnpm check:components` + `pnpm check:locales` + `pnpm check:demo:i18n` + `pnpm check:docs:i18n` + `pnpm check:docs:link` | 全部通过（0 error）；docs 构建产物生成 | Node/CI | package.json scripts | 待执行 |
| TC-REG-002 | REG | 回归 | P0 | 已部署 | 检查版本与入口：playground.json sourceCommit、index.html ?v、入口 200 | 版本号与本次发布提交一致；入口 200；资源无 404 | H5 必测 | ENV-002/003 | 待执行 |
| TC-REG-003 | REG | 回归 | P0 | 已部署 | 冒烟关键页 6 条（index/button/cell/popup/display/media） | 6 条均 200、渲染正常、无脚本错误 | H5 必测 | 冒烟 key pages | 待执行 |
| TC-REG-004 | REG | 回归 | P1 | 已发布新产物 | 强刷/清缓存前后对比 ?v 变化 | 旧 ?v 缓存不复用已删除资源；新 ?v 加载新产物无 404 | H5 必测 | preview.js 缓存注释 | 待执行 |
| TC-REG-005 | REG | 回归 | P0 | 新版本发布 | 24 组件逐页主流程冒烟（每页点 1 个核心交互） | 24 组件区块渲染、点击/弹层/切换正常，无报错 | H5 必测；App/小程序 待真机 | acceptance §3.2 | 待执行 |
| TC-REG-006 | REG | 回归 | P1 | 发布前 | 亮/暗两态遍历关键组件 | 主题切换正常，无白底/对比异常；品牌色一致 | H5 必测 | THEME 系列 | 待执行 |
| TC-REG-007 | REG | 回归 | P1 | 发布前 | 中/英两语遍历关键页 | 英文页 CJK=0，文案无缺失，布局不破 | H5 必测 | I18N 系列 | 待执行 |
| TC-REG-008 | REG | 回归 | P1 | 发布前 | 新组件回归 Loading/Skeleton/Notify/ActionSheet | 四组件暗色品牌=亮色、交互正常、无回归 | H5 必测 | .qa/REPORT #1~#4 | 已执行（.qa/REPORT） |
| TC-REG-009 | REG | 回归 | P0 | 历史 2 P0 + 3 P1 | 复核历史缺陷（如多行省略、Cell 箭头、Icon 默认色、Button 图标尺寸、frame 页头） | 历史 P0/P1 均已修复且不回归 | H5 必测 | .qa/REPORT ⑦ 回归 | 已执行（.qa/REPORT） |
| TC-REG-010 | REG | 回归 | P2 | Space 组件 | 复核 Space 容器 display P2 已知差异 | 仍为 flex（视觉等价），记录为 B 级已知差异，不计缺陷 | H5 必测 | acceptance §6 | 已执行（.qa H5 B） |
| TC-REG-011 | REG | 回归 | P1 | docs 站 | `pnpm docs:build` + 死链扫描 + 预览探测 | 构建成功、无死链、playground 探测 200 或占位正常 | Web/CI | check:docs:link · probe | 待执行 |
| TC-REG-012 | REG | 回归 | P1 | 发布 playground | 发布到 docs-preview 后触发 docs workflow | playground 挂载到 /kite-ui/playground/，线上可访问；未发布时降级占位 | H5/CI | h5-playground §3 | 待执行 |
| TC-REG-013 | REG | 回归 | P2 | 发布流程 | 执行 `pnpm changeset status` / 版本号核对 | 版本号与 changeset 记录一致，CHANGELOG 更新 | Node/CI | changeset | 待执行 |
| TC-REG-014 | REG | 回归 | P1 | 已部署 | 扫描全站资源 404（JS/CSS/字体/图片/插画） | 关键资源（icon-font、empty 切图、logo）全部 200，无 404 | H5 必测 | 静态资源清单 | 待执行 |
| TC-REG-015 | REG | 回归 | P2 | 发版后 | 72 小时内线上巡检 | 无新增线上报错/白屏反馈；监控正常 | H5/线上 | 发版后巡检 | 待执行 |
