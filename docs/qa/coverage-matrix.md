# Kite UI 测试覆盖矩阵（coverage-matrix）

> 配套：`docs/qa/test-cases.md`（同源主用例库）与 `docs/qa/test-cases.csv`（机器可读版）。统计口径以 test-cases.md 为准。
> **总计 347 条用例；其中 P0 97 条、P1 180 条、P2 70 条。** 覆盖 24 个可测组件 + ConfigProvider + 20 条 demo 路由 + 文档站（中/英共 80 页）+ 五端兼容。

## 1. 组件 × 维度矩阵（24 组件）

图例：✓ 已覆盖；— 该组件无此维度（属性/状态不适用或视觉无差异）；标注见脚注。

| #   | 组件（ID 前缀）                | 功能 | 默认 | 语义色 | 尺寸档 | 禁用 | 加载 | 交互 | 暗色 | i18n | 像素 | 五端 |
| --- | ------------------------------ | ---- | ---- | ------ | ------ | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| 1   | Button（TC-BUTTON）            | ✓    | ✓    | ✓      | ✓      | ✓    | ✓    | ✓    | ✓    | ✓    | ✓    | ✓    |
| 2   | Cell/CellGroup（TC-CELL）      | ✓    | ✓    | —      | ✓      | ✓    | —    | ✓    | ✓    | ✓    | ✓    | ✓    |
| 3   | Icon（TC-ICON）                | ✓    | ✓    | ✓      | ✓      | —    | —    | —    | ✓    | —¹   | ✓    | ✓    |
| 4   | Popup（TC-POPUP）              | ✓    | ✓    | —      | ✓      | —    | —    | ✓    | ✓    | —¹   | ✓    | ✓    |
| 5   | Row/Col（TC-ROWCOL）           | ✓    | ✓    | —      | ✓      | —    | —    | —¹   | ✓    | —¹   | ✓    | ✓    |
| 6   | Space（TC-SPACE）              | ✓    | ✓    | —      | ✓      | —    | —    | —¹   | ✓    | —¹   | ✓    | ✓²   |
| 7   | Text/Typography（TC-TEXT）     | ✓    | ✓    | ✓      | ✓      | ✓    | —    | —¹   | ✓    | ✓    | ✓    | ✓    |
| 8   | Divider（TC-DIVIDER）          | ✓    | ✓    | —      | ✓      | —    | —    | —¹   | ✓    | ✓    | ✓    | ✓    |
| 9   | Tag（TC-TAG）                  | ✓    | ✓    | ✓      | ✓      | —    | —    | ✓    | ✓    | ✓    | ✓    | ✓    |
| 10  | Badge（TC-BADGE）              | ✓    | ✓    | ✓      | ✓      | —    | —    | —¹   | ✓    | —¹   | ✓    | ✓    |
| 11  | Image（TC-IMAGE）              | ✓    | ✓    | —      | ✓      | —    | ✓    | —¹   | ✓    | —¹   | ✓    | ✓    |
| 12  | Empty（TC-EMPTY）              | ✓    | ✓    | —      | ✓      | —    | —    | —¹   | ✓    | ✓    | ✓    | ✓    |
| 13  | Collapse（TC-COLLAPSE）        | ✓    | ✓    | —      | ✓      | ✓    | —    | ✓    | ✓    | ✓    | ✓    | ✓    |
| 14  | Toast（TC-TOAST）              | ✓    | ✓    | ✓      | ✓      | —    | ✓    | ✓    | ✓    | ✓    | ✓    | ✓    |
| 15  | Dialog（TC-DIALOG）            | ✓    | ✓    | —      | ✓      | —    | ✓³   | ✓    | ✓    | ✓    | ✓    | ✓    |
| 16  | Grid/GridItem（TC-GRID）       | ✓    | ✓    | —      | ✓      | —    | —    | ✓    | ✓    | ✓    | ✓    | ✓    |
| 17  | Sticky（TC-STICKY）            | ✓    | ✓    | —      | —      | —    | —    | ✓    | ✓    | —¹   | ✓    | ✓    |
| 18  | NavBar（TC-NAVBAR）            | ✓    | ✓    | ✓      | ✓      | —    | —    | ✓    | ✓    | ✓    | ✓    | ✓    |
| 19  | Tabs/Tab（TC-TABS）            | ✓    | ✓    | ✓      | ✓      | ✓    | —    | ✓    | ✓    | ✓    | ✓    | ✓    |
| 20  | Tabbar/TabbarItem（TC-TABBAR） | ✓    | ✓    | ✓      | ✓      | —    | —    | ✓    | ✓    | ✓    | ✓    | ✓    |
| 21  | Loading（TC-LOADING）          | ✓    | ✓    | ✓      | ✓      | —    | ✓    | —¹   | ✓    | ✓    | ✓    | ✓    |
| 22  | Skeleton（TC-SKELETON）        | ✓    | ✓    | —      | ✓      | —    | ✓⁴   | —¹   | ✓    | —¹   | ✓    | ✓    |
| 23  | Notify（TC-NOTIFY）            | ✓    | ✓    | ✓      | ✓      | —    | —    | ✓    | ✓    | ✓    | ✓    | ✓    |
| 24  | ActionSheet（TC-ACTIONSHEET）  | ✓    | ✓    | —      | ✓      | ✓    | ✓    | ✓    | ✓    | ✓    | ✓    | ✓    |
| +   | ConfigProvider（TC-CONFIG）    | ✓    | ✓    | —      | —      | —    | —    | ✓    | ✓    | ✓    | —⁵   | ✓    |

脚注：

1. 该组件为纯展示/布局/无文案组件，i18n 仅随父级文案或不可见，故不单列 i18n；交互不适用（无点击态）或仅在宿主内体现。
2. Space 的 App 端 CSS `gap` 需 HBuilderX ≥5.33，属版本门槛（TC-SPACE-007）。
3. Dialog 的「加载」指 `beforeClose` 期间确认按钮 loading（TC-DIALOG-005）。
4. Skeleton 的「加载」指 `loading=false` 时渲染真实内容插槽（TC-SKELETON-006）。
5. ConfigProvider 无独立外观，像素对齐并入其 owning 组件与 THEME/PIXEL 节。

## 2. 20 条 demo 路由 × 用例数

| #   | 路由（#/pages/…/index） | 标题                         | 主要组件               | 关联用例数                                           |
| --- | ----------------------- | ---------------------------- | ---------------------- | ---------------------------------------------------- |
| 1   | index                   | Kite UI                      | 首页/入口              | 1                                                    |
| 2   | config-provider         | ConfigProvider               | ConfigProvider         | 7（NAV-002 + CONFIG×6）                              |
| 3   | button                  | Button                       | Button                 | 14（NAV-003 + BUTTON×13）                            |
| 4   | cell                    | Cell                         | Cell/CellGroup         | 12（NAV-004 + CELL×11）                              |
| 5   | icon                    | Icon                         | Icon                   | 9（NAV-005 + ICON×8）                                |
| 6   | popup                   | Popup                        | Popup                  | 10（NAV-006 + POPUP×9）                              |
| 7   | toast                   | Toast                        | Toast                  | 10（NAV-007 + TOAST×9）                              |
| 8   | dialog                  | Dialog                       | Dialog                 | 10（NAV-008 + DIALOG×9）                             |
| 9   | loading                 | Loading                      | Loading                | 9（NAV-009 + LOADING×8）                             |
| 10  | skeleton                | Skeleton                     | Skeleton               | 9（NAV-010 + SKELETON×8）                            |
| 11  | notify                  | Notify                       | Notify                 | 10（NAV-011 + NOTIFY×9）                             |
| 12  | action-sheet            | ActionSheet                  | ActionSheet            | 11（NAV-012 + ACTIONSHEET×10）                       |
| 13  | layout                  | Layout / Space               | Row/Col + Space        | 17（NAV-013 + ROWCOL×8 + SPACE×8）                   |
| 14  | display                 | Text / Divider / Tag / Badge | Text+Divider+Tag+Badge | 33（NAV-014 + TEXT×8 + DIVIDER×7 + TAG×9 + BADGE×8） |
| 15  | media                   | Image / Empty                | Image + Empty          | 17（NAV-015 + IMAGE×9 + EMPTY×7）                    |
| 16  | grid                    | Grid                         | Grid/GridItem          | 10（NAV-016 + GRID×9）                               |
| 17  | collapse                | Collapse                     | Collapse/CollapseItem  | 9（NAV-017 + COLLAPSE×8）                            |
| 18  | nav                     | NavBar / Sticky              | NavBar + Sticky        | 16（NAV-018 + NAVBAR×9 + STICKY×6）                  |
| 19  | tabs                    | Tabs                         | Tabs/Tab               | 10（NAV-019 + TABS×9）                               |
| 20  | tabbar                  | Tabbar                       | Tabbar/TabbarItem      | 9（NAV-020 + TABBAR×8）                              |
| —   | **路由小计**            |                              |                        | **233**                                              |

> 框架级用例（不绑定单一路由）：ENV 14 + NAV 框架扩展 14（NAV-021~034）+ THEME 13 + I18N 14 + PIXEL 26 + COMPAT 18 + REG 15 = **114**。
> 路由小计 233 + 框架 114 = **347**（与主用例库总计一致）。

## 3. 文档站页面清单（中/英各 40 页，共 80 页）

| 分组              | 页面（每语种）                                                                                                                                                                                            | 数量                                    |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| 根页              | index（首页）、changelog、compatibility、faq                                                                                                                                                              | 4                                       |
| 指南 guide        | getting-started、theming、dark-mode、i18n、design-resources、advanced、api-differences、contributing                                                                                                      | 8                                       |
| 组件页 components | button、cell、icon、popup、row-col、space、text、divider、tag、badge、image、empty、collapse、toast、dialog、grid、sticky、navbar、tabs、tabbar、loading、skeleton、notify、action-sheet、config-provider | 25                                      |
| 组件目录概览      | components/index、components/business、components/form                                                                                                                                                    | 3                                       |
| **每语种小计**    |                                                                                                                                                                                                           | **40**                                  |
| **中+英合计**     |                                                                                                                                                                                                           | **80**（其中组件 API 详情页 25×2 = 50） |

文档站用例覆盖：主题（TC-THEME）、i18n（TC-I18N）、像素（TC-PIXEL 第 1~7、25 项，1440×900 桌面）、预览框架（TC-NAV embed/frame/block/新窗口）、构建与死链（TC-ENV/TC-REG）。

## 4. 五端兼容覆盖情况

| 端         | 覆盖状态                      | 说明                                                                                                   |
| ---------- | ----------------------------- | ------------------------------------------------------------------------------------------------------ |
| Web / H5   | ✅ 已抽验签收（构建 87fcdb4） | 16 项抽验 15 A + 1 P2、无 FAIL；原始 QA 证据未随仓库留存（原 QA 工作树已清理）。所有 TC 均含 H5 必测。 |
| Android    | ⏳ 待真机                     | 代码已实现，按 acceptance §4.1 待实测（TC-COMPAT-002~004）                                             |
| iOS        | ⏳ 待真机（需签名）           | 按 acceptance §4.2 待实测（TC-COMPAT-005~007）                                                         |
| 鸿蒙 next  | ⏳ 待真机（DevEco）           | 按 acceptance §4.3 待实测（TC-COMPAT-008~010）                                                         |
| 微信小程序 | ⏳ 待真机 / 待 appid          | mp-weixin 编译已通过（HBuilderX 5.39）；真机待 appid（TC-COMPAT-011~013/017）                          |

## 5. 按类型 / 优先级统计

| 维度   | 分布                                                                        |
| ------ | --------------------------------------------------------------------------- |
| 类型   | 功能 160 · 视觉 146 · 兼容 23 · 回归 17 · 易用 1                            |
| 优先级 | P0 97 · P1 180 · P2 70                                                      |
| 模块数 | 32 个模块分节（ENV、NAV、CONFIG、24 组件、THEME、I18N、PIXEL、COMPAT、REG） |

**机器可复算口径（与 CSV 一致）**：以 `docs/qa/test-cases.csv` 为准——去掉表头后的数据行数 = 总用例数 **347**；按第 4 列（`优先级`）精确等于 `P0`/`P1`/`P2` 分别计数 = **P0 97 / P1 180 / P2 70**；按第 3 列（`类型`）计数见上表。等价复算：对 `test-cases.md` 中每张用例表的数据行（以 `| TC-` 开头）按第 4 列计数，结果相同。注意：直接 `grep -c "P0" docs/qa/test-cases.md` 得到的 ~103 会把表头说明、“差 >1px → P0”、“2 P0 + 3 P1”等正文引用计入，**不是用例口径**。

## 6. 覆盖结论

- 24 个可测组件全部覆盖「默认 / 语义色（适用）/ 尺寸 / 禁用（适用）/ 加载（适用）/ 交互（适用）/ 暗色 / i18n（适用）/ 像素 / 五端」维度，满足「每组件 ≥ 默认、语义色、尺寸、禁用、加载、交互、暗色、中英、边界」要求。
- 20 条 demo 路由全部覆盖可达性与标题；文档站 80 页纳入主题/i18n/像素/预览框架验收。
- 五端：H5 已签收；其余四端均有明确真机步骤与记录表回填用例（待真机/待 appid）。
- 共 **347 条**（≥240 目标达标：24 组件平均 8.6 条，另含框架/主题/i18n/像素/兼容/回归 145 条）。
