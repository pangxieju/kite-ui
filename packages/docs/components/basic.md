# 基础组件

基础组件提供最常用的交互与布局能力，是其他业务组件的基础。

## 组件列表

| 组件                | 标签                            | 状态                     | 说明                                                                                                         |
| ------------------- | ------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------ |
| Button              | `<kt-button>`                   | 待真机验证（代码已实现） | 高度 24 / 32 / 44 / 56，支持 default/primary/success/warning/danger/text、plain/round/square/block/加载/禁用 |
| Icon                | `<kt-icon>`                     | 待真机验证（代码已实现） | 内置图标字体（由 `@kite-ui/icons` 生成 glyph 表），支持尺寸、颜色与图片兜底                                  |
| Cell / CellGroup    | `<kt-cell>` / `<kt-cell-group>` | 待真机验证（代码已实现） | 列表项与分组容器，支持 inset、title、value、icon、clickable、disabled                                        |
| Popup               | `<kt-popup>`                    | 待真机验证（代码已实现） | 遮罩与弹出层，支持 center/bottom/top/left/right、圆角、遮罩点击关闭                                          |
| Layout（Row / Col） | `<kt-row>` / `<kt-col>`         | 规划中                   | 24 栅格布局，基于 flex 实现，适配 App 端 ucss 子集                                                           |
| Space               | `<kt-space>`                    | 规划中                   | 间距容器，支持水平/垂直方向与尺寸档位                                                                        |

> 已实现组件仅完成静态检查，尚未真机验证；真机未验收前统一标记「待真机验证（代码已实现）」，不得写“已通过”。验收后将补充各组件独立文档页、演示与 Props / Events / Slots / 方法 / CSS 变量表格，并同步更新 [兼容性表格](/compatibility)。

## 相关

- [组件总览](/components/)
- [反馈组件](/components/feedback)
- [兼容性表格](/compatibility)
