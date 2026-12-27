# Kite UI 兼容性验收：回填口径与逐组件待测项

配套文档：`docs/compatibility/acceptance.md`（验收流程与记录表）、`packages/docs/compatibility.md`（文档站兼容性矩阵）、`packages/components/README.md`「API 差异（首期）」。

当前状态：35 个组件代码已全部实现；`pnpm check:components` 162 源文件 0 错；demo 的微信小程序编译已通过（HBuilderX 5.39，2026-12）。**Web/H5 已按构建 `87fcdb4`（2026-12-23）完成抽验并签收（16 项 15 A + 1 P2、无 FAIL，0 P0/0 P1）**；**Android / iOS / 鸿蒙 next / 微信小程序仍待真机实测**，这些端在文档矩阵统一写「待真机验证（代码已实现）」，不得写「已通过」。H5 验收的基线、机型与证据要点见 `docs/compatibility/acceptance.md` 第 5 节与 `packages/docs/compatibility.md`。

## 1. 回填口径（谁、往哪填、填什么）

| 产出           | 文件                                       | 填写人                        | 内容                                                                                                                                    |
| -------------- | ------------------------------------------ | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 五端逐组件结论 | `packages/docs/compatibility.md` 矩阵      | 组件库团队（拿到实测结果后）  | 每格 `A` / `B` / `C`：A=五端可编译且核心交互通过；B=可用但有标注差异；C=该端不可用（首期不允许未标注 C）。备注列保留/补充差异与降级方案 |
| 验收记录表     | `docs/compatibility/acceptance.md` 第 5 节 | 组件库团队                    | 同上结论 + 「差异说明」+ 「验收人/日期」                                                                                                |
| 能力实测结论   | 本文件第 2、3 节勾选 + 结论                | 实测执行人                    | 每个能力项 C1–C19：通过/失败/差异（附现象或报错原文、端、版本）                                                                         |
| 组件页         | `packages/docs/components/*.md` 对应组件   | 文档维护                      | 一行五端兼容性表（引用矩阵）                                                                                                            |
| GitHub issues  | #9（五端验收）、#11（uvue 关键能力实测）   | owner/架构师代发（本机无 gh） | 贴原始控制台输出与结论                                                                                                                  |

回填原则：

1. 只有真机/浏览器跑过的项才可写 `A` / `B`；只编译通过未操作写「编译通过，交互待测」。
2. B 级必须写清：哪一端、什么现象、降级/规避方式（如 sticky 不支持 → 降级普通流式）。
3. 失败项保留原始报错文本（含 HBuilderX 版本、端、基础库版本、demo 页面路径），修复后重新验收再改等级。
4. 任何一端的 1px 边框/字号/间距视觉偏差记 B 级并在「差异说明」写明，不影响主流程。
5. Web/H5 已按构建 `87fcdb4`（2026-12-23，Chromium 153 headless 360×900 DPR1，抽 320/390/520）验收为已验收（A，Space 为 B——P2 容器 computed=flex 已知差异）；Android / iOS / 鸿蒙 next / 微信小程序仍待真机实测，不得回填为已验。

## 2. 全局能力实测单（C1–C19）

「怎么测」均在 `packages/demo` 中操作；每项记录：端 / 结果（通过·差异·失败）/ 现象或报错 / HBuilderX 与端版本。

| ID  | 能力                     | 怎么测（demo 入口）                                                                                                                                   | 期望 / 失败时降级或修复                                                                                                           | 影响组件                                                                              |
| --- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| C1  | 五端编译与启动           | HBuilderX 运行到 H5 / Android 基座 / iOS / 鸿蒙 / 微信小程序，打开 `pages/index/index`                                                                | 控制台无报错；有报错贴原文                                                                                                        | 全部                                                                                  |
| C2  | `var(--kt-*)` token 生效 | 任意页面看按钮主色、圆角、字号是否与规范一致                                                                                                          | 颜色/圆角/字号取到 token 值；失败则查 ConfigProvider 内联变量与 vars.scss 引入                                                    | 全部                                                                                  |
| C3  | 亮/暗主题切换            | 首页点 `Theme` 按钮切 light / dark / auto                                                                                                             | 全部组件跟着换色；`kt-empty` 切 light/dark 插画；auto 跟随系统                                                                    | 全部、Empty                                                                           |
| C4  | 按压/禁用反馈            | Button/Cell/Tag/Grid/Tabbar 按住、Button 禁用                                                                                                         | 按下一刻变色/变透明（无 :hover 残留）；禁用 0.5 且不触发事件                                                                      | Button、Cell、Tag、Grid、Tabbar、Collapse                                             |
| C5  | fixed 层级与遮罩         | Popup 五个方向、Dialog、Toast、NavBar fixed、Tabbar fixed                                                                                             | 层级正确（Toast 最高、遮罩盖住页面）；遮罩点击关闭符合各组件默认值；不被原生导航栏/tabbar 意外遮挡                                | Popup、Dialog、Toast、NavBar、Tabbar                                                  |
| C6  | 安全区                   | Popup bottom、NavBar `safe-area-inset-top`、Tabbar 默认                                                                                               | 底部/顶部避让刘海与横条；App/小程序取 `--uni-safe-area-inset-*`，H5 取 `env()`；可被 `--kt-safe-area-*` 覆盖                      | Popup、NavBar、Tabbar                                                                 |
| C7  | 图标字体                 | `pages/icon/index` 看 30 个图标与 `loading` 圆环                                                                                                      | 30 个图标均为字形、颜色随 `color`；失败则图标空白或乱码，回退 `src` 图片并在 Icon 文档标注                                        | Icon、Button、Cell、Collapse、Grid、Tabs、Tabbar、Navbar、Empty、Image、Toast、Dialog |
| C8  | 动效                     | Popup 进出位移、Dialog/Toast 淡入、Collapse 箭头 rotate、Tabs 指示条 transform 位移过渡（异步测量）、loading 旋转                                     | 动画平滑；不支持端：Popup 直接显隐、loading 静态圆环、Tabs 降级为固定静态指示条（B 级标注）                                       | Popup、Dialog、Toast、Collapse、Tabs、Icon、Button                                    |
| C9  | 文本截断                 | Cell 右侧超长 value、NavBar 超长 title、Text `ellipsis`                                                                                               | 单行省略；多行不截断（按原样换行）；不可用端 B 级标注                                                                             | Cell、NavBar、Text                                                                    |
| C10 | `position: sticky`       | `pages/nav/index` 滚动看 Sticky（含 sticky-event 的 isFixed/scrollTop）、`pages/tabs/index` sticky 标签栏                                             | 吸顶生效；isFixed 由异步 IntersectionObserver 哨兵计算，scrollTop 约 200ms 节流轮询；不支持端降级普通流式且 isFixed=false（B 级） | Sticky、Tabs                                                                          |
| C11 | CSS `gap`                | `pages/layout/index` Space 行/列间距                                                                                                                  | 8/12px 间距生效；App 需 HBuilderX >= 5.33 蒸汽模式，低版本间距为 0（用 Row/Col gutter 或 margin 替代）                            | Space                                                                                 |
| C12 | 百分比 padding           | `pages/grid/index`、`:square="true"` 示例（可临时加）                                                                                                 | Grid square 高度=宽度；不支持端由 `min-height: 88px` 兜底（B 级）                                                                 | Grid/GridItem                                                                         |
| C13 | 负边距                   | `pages/layout/index` `gutter=16` 行                                                                                                                   | 左右不留额外空隙；不支持端 B 级，改用列内 padding 方案                                                                            | Row/Col                                                                               |
| C14 | 图片/静态资源            | `pages/media/index` Image 正常图、Empty 默认插画（亮/暗）                                                                                             | `/uni_modules/kite-ui/static/...` 路径可加载；`/static/demo-image.png` 可加载；否则记为失败并修资源路径                           | Image、Empty                                                                          |
| C15 | image mode 与事件        | `pages/media/index` fill/contain/cover/round、坏图触发 `@error`                                                                                       | 裁剪符合预期；坏图显示错误占位且 `@error` 触发                                                                                    | Image                                                                                 |
| C16 | i18n                     | 首页切 `Locale`，看 Dialog 默认按钮、Empty 默认文案                                                                                                   | 中文/英文切换正确、不溢出                                                                                                         | Dialog、Empty、全部弹层                                                               |
| C17 | v-model 双向             | Popup `v-model:show`、Dialog `v-model:show`、Collapse `v-model`（`string[]`）与 `v-model:active`（accordion 单值）、Tabs/Tabbar `v-model`（`string`） | 值变化与 UI 同步；受控模式不被内部覆盖；Collapse 两套 v-model 并存                                                                | Popup、Dialog、Collapse、Tabs、Tabbar                                                 |
| C18 | 异步拦截                 | `pages/dialog/index` 异步 beforeClose（1 秒 loading）；Tabbar `before-change`（demo 未放按钮，可临时测）                                              | 确认按钮 loading 且禁用重复点击；返回 false 不关闭/不切换                                                                         | Dialog、Tabbar                                                                        |
| C19 | 定时器与页面生命周期     | Toast 显示中返回上一页/切后台；Popup/Dialog 打开时返回键                                                                                              | 无残留报错/闪退；`setTimeout` 计时在后台行为记录（如暂停需文档标注）                                                              | Toast、Dialog、Popup                                                                  |

## 3. 逐组件必测项（demo 页面 → 关键步骤）

| #   | 组件                    | demo 页                    | 必测交互步骤                                                                                | 重点能力                 | 已知 B 级候选                                                                                    |
| --- | ----------------------- | -------------------------- | ------------------------------------------------------------------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------ |
| 1   | Button                  | `pages/button/index`       | 点各类型/尺寸/plain/round/square/iconOnly/block；切换 loading 时点不动；disabled 不触发     | C2 C4 C7 C8              | loading 旋转（不支持 rotate 时静态圆环）                                                         |
| 2   | Cell / CellGroup        | `pages/cell/index`         | 点 clickable（箭头自动出现）、disabled 无事件、inset 圆角裁剪、slot 渲染、label 换行        | C2 C4 C9                 | inset `overflow: hidden` 圆角                                                                    |
| 3   | Icon                    | `pages/icon/index`         | 30 个图标、5 档尺寸、4 种颜色、dot、loading 圆环                                            | C2 C7 C8                 | 字体加载失败端回退 `src`                                                                         |
| 4   | Popup                   | `pages/popup/index`        | 五个方向打开/关闭、点遮罩关闭、圆角、底部安全区                                             | C2 C5 C6 C8 C17          | 遮罩层级/安全区差异                                                                              |
| 5   | Toast                   | `pages/toast/index`        | 文字/顶部/底部/加载中/成功/失败/3 秒/手动关闭；连续调用替换                                 | C2 C5 C8 C19             | 后台 `setTimeout` 计时                                                                           |
| 6   | Dialog                  | `pages/dialog/index`       | 函数式基础/确认/异步 beforeClose（loading）、组件式 v-model:show、点遮罩不关闭              | C2 C5 C8 C16 C17 C18 C19 | 弹层层级差异                                                                                     |
| 7   | Layout Row/Col          | `pages/layout/index`       | 24/12/8 栅格、gutter=16、justify/offset                                                     | C2 C13                   | gutter 负边距                                                                                    |
| 8   | Space                   | `pages/layout/index`       | 行/列间距、size=large                                                                       | C2 C11                   | App < 5.33 无间距（基线外）                                                                      |
| 9   | Typography              | `pages/display/index`      | 10 种 type、size、单行 ellipsis                                                             | C2 C9                    | italic 斜体、ellipsis 支持                                                                       |
| 10  | Divider                 | `pages/display/index`      | 默认/带文字左中右/dashed/vertical                                                           | C2                       | dashed 与竖线渲染                                                                                |
| 11  | Tag                     | `pages/display/index`      | 5 种 type、plain、round、large、closeable 点关闭计数                                        | C2 C4 C7                 | —                                                                                                |
| 12  | Badge                   | `pages/display/index`      | 数字/120 截断 99+/dot/自定义色/0 隐藏/容器角标定位                                          | C2 C7                    | 角标 absolute+translate 定位                                                                     |
| 13  | Image                   | `pages/media/index`        | 基础/圆角/圆形、fill/contain/cover、坏图占位与 error 计数                                   | C2 C7 C14 C15            | mode 映射、错误态                                                                                |
| 14  | Empty                   | `pages/media/index`        | 默认插画（切换亮/暗看两套图）、自定义 description、底部按钮 slot                            | C2 C3 C14 C16            | 静态资源路径、清晰度                                                                             |
| 15  | Grid / GridItem         | `pages/grid/index`         | 4/3/5 列、边框、clickable 点击反馈、badge/dot、gutter=12                                    | C2 C4 C7 C12             | square 百分比 padding；边框拼接                                                                  |
| 16  | Collapse / CollapseItem | `pages/collapse/index`     | 展开/收起、手风琴（数组 v-model 与 v-model:active 单值）、禁用项、border=false、箭头旋转    | C2 C4 C7 C8 C17          | 箭头 rotate；无高度动画（0.2s 渐显）；P2 新增单值 v-model:active，不依赖 DOM 测量                |
| 17  | Sticky                  | `pages/nav/index`          | 滚动列表看吸顶栏是否固定在顶部、sticky-event 的 isFixed 与 scrollTop 联动                   | C2 C10                   | `position: sticky` 不支持端降级；isFixed/scroll 依赖异步观察器与轮询，API 不可用端不触发（B 级） |
| 18  | NavBar                  | `pages/nav/index`          | 基础/左右文本/右图标/事件计数、固定顶部+placeholder+安全区开关                              | C2 C5 C6 C9              | 安全区取值、fixed 层级                                                                           |
| 19  | Tabs / Tab              | `pages/tabs/index`         | 切换标签、长标题横向滚动、type=card、指示条位移、懒渲染、dot、禁用项、自定义主色、sticky    | C2 C8 C10 C17            | scroll-view 横向滚动；指示条异步测量（不可用端降级静态指示条，B 级）；无 swipeable 手势          |
| 20  | Tabbar / TabbarItem     | `pages/tabbar/index`       | 固定底部切换、非固定切换、badge/dot、placeholder 占位、安全区                               | C2 C4 C5 C6 C7 C17       | 角标定位；无 route 模式                                                                          |
| 21  | SwipeCell               | `pages/swipe-cell/index`   | 左滑/右滑展开、点按钮触发 click、before-close 拦截（实例不关闭）、open/close 方法、disabled | C4 C8 C17 C18            | 横向手势方向锁定、面板宽度测量                                                                   |
| 22  | PullRefresh             | `pages/pull-refresh/index` | 下拉位移/阻尼、松手 refresh、v-model 结束后 success 文案、scroll-view 内 scroll-target      | C8 C17 C19               | 滚动位置异步读取（页面 / scroll-view）                                                           |
| 23  | Area                    | `pages/business/index`     | 打开地区弹层、三列切换省/市/区、确认返回 { province, city, district }、取消/遮罩关闭        | C2 C5 C6 C8 C17          | 三列 scroll-view 嵌套滚动与惯性滚动                                                              |
| 24  | ContactCard             | `pages/business/index`     | 联系人卡点击触发 edit/click、新增占位卡点击触发 click、info 行与默认插槽                    | C2 C4                    | —                                                                                                |
| 25  | Coupon                  | `pages/business/index`     | 可用券点击切换选中、禁用券点击无事件、reason 展示、show-select 图标                         | C2 C4                    | 缺口/虚线装饰依赖绝对定位                                                                        |
| 26  | AddressEdit             | `pages/business/index`     | 填写收货人/手机号、选择地区、填写详细地址/邮编、切换默认开关、保存/删除事件                 | C2 C4 C5 C6 C16 C17      | 内嵌 kt-area 弹层层级、form 区域与键盘避让                                                       |
| 27  | AddressList             | `pages/business/index`     | 点击列表项触发 select、编辑/删除图标事件、底部新增按钮、默认标签                            | C2 C4 C16                | —                                                                                                |

## 4. 实测结果回贴模板（owner 贴给开发用）

每端一段，可多行；控制台报错请整段原文粘贴：

```text
端: Android 基座 / iOS / 鸿蒙 next / H5(Chrome) / 微信小程序
HBuilderX: 5.39  端版本: Android 14 / 微信基础库 3.x / Chrome 1xx
页面: pages/grid/index
编译: 通过 / 失败（贴控制台原文）
现象: 通过 / 差异描述（如「square 高度未等于宽度」） / 失败（贴报错）
截图: 可选
```

拿到结果后由组件库团队更新 `packages/docs/compatibility.md`、`docs/compatibility/acceptance.md` 第 5 节与本文件对应能力项，并把结论同步到 GitHub issue #9 / #11。
