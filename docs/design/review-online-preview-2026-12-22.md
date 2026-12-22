# 在线预览视觉复核（main 83bf64c / playground 已上线）

日期：2026-12-22 · 复核：UI交互设计师 · 环境：线上 https://pangxieju.com/kite-ui/（main `83bf64c`，Docs workflow 已部署；playground 已发布）+ 1440 桌面 / 390 移动 / 亮暗

## 结论

**通过**（对应当前 main 的 v1「每示例内嵌 375 预览框」形态）。无 P0；3 项 P2 建议。
说明：#23 描述的 v2「右侧 375×812 常驻手机模拟器 + 21 页双语」在 PR #26（`712923a`，未合并）分支上，未部署到线上，本次线上复核覆盖 main 的 v1 形态；v2 视觉差异由 PR #26 复核记录覆盖，合并部署后需按 v2 再复核一次。

## 实测结果

| 项 | 结果 |
| --- | --- |
| playground 直链 `https://pangxieju.com/kite-ui/playground/` | 200；`index.html` 200（989B）；`assets/uni.*.css`、`assets/index-*.js`（365KB）、`assets/index-*.css` 均 200 |
| 组件页 iframe 真实加载（无降级） | Button 7/7、Collapse 5/5、Tabbar 3/3、Typography Text（合并页 display 系列）4/4 iframe 全部 loaded，`fallback = 0` |
| `embed=1` 隐藏导航 | iframe 内 `uni-page-head` `display:none`、高度 0，无重复导航栏 |
| block 只显示目标块 | 每个 iframe 仅 1 个 `.demo-block`；block id 正确（如 `types`、`collapse-basic`/`collapse-default-open`/`collapse-disabled`/`collapse-accordion`、`text-basic`/`text-sizes`/`text-clamp`/`text-disabled`） |
| 亮暗同步 | 文档切亮/暗后 iframe URL `theme` 随之切换（dark→light），iframe body 背景由 `rgb(0,0,0)` 变 `rgb(247,248,250)`，无需手动刷新 |
| 语言同步 | 文档站目前仅 zh-CN 有组件页（英文仅 guide），无法在真实组件页验证 `locale=en-US`；代码按文档 `lang` 生成 `locale` 参数（待 PR #26 双语上线后复核） |
| 390 移动端 | 文档 `scrollWidth = innerWidth = 390` 无横向溢出；预览框 314×418，iframe 内无横向滚动 |
| 超时/失败降级 | 未发布状态下的占位已在前几轮验证（文案「在线预览即将开放」，无 404 链接）；本次「断网 8s 超时」无法用 CDP 离线稳定复现（离线会同时切断文档站资源，结果不可信），建议开发用可控手段（临时屏蔽 `playground/*` 仅测 iframe）确认 |

## P2 建议（不阻塞）

1. **合并组件页预览内重复标题**：text/divider/tag/badge/image/empty/navbar/sticky/layout 这类「一页多组件」的 demo，iframe 内仍显示 demo 页的组件分组标题与描述（如「Text 文本 / 语义色、字号档位、单行省略」），与文档页 H1+描述重复。建议 `embed` 模式同时隐藏 `.demo-group-title`（及其 desc），只留 demo-block。
2. **固定 480 高度观感**：内容短（Button）下方大片空白，内容长（Text）出现 iframe 内竖向滚动条。可接受（v1 固定高），如要更像 Vant，可按内容 postMessage 自适应，或桌面高降到 400。
3. **「新窗口打开」在桌面体验**：打开的是全宽裸 demo 页（无手机壳/最大宽限制，大片留白）。建议 playground 页面自身 `max-width: 420px; margin: 0 auto`，或入口改为打开组件页的手机预览（PR #26 v2 已解决）。

## 截图

本地 `C:/Users/gtr7/.orca/bots/ui/memory/shots3/`：`playground.png`、`button-preview.png`（暗）、`button-preview-light.png`（亮）、`text-preview.png`、`button-mobile-preview.png`、`offline-fallback.png`（可按需提供）。
