# 业务组件

业务组件面向电商等高频业务场景。首期 20 个基础组件中暂不包含业务组件，以下为后续规划。

## 后续规划（候补）

| 组件                      | 标签                   | 规划阶段 | 说明                         |
| ------------------------- | ---------------------- | -------- | ---------------------------- |
| AddressEdit / AddressList | `<kt-address-edit>` 等 | 二期     | 地址编辑与地址列表           |
| ContactCard / ContactList | `<kt-contact-card>` 等 | 二期     | 联系人卡片与列表             |
| Coupon / CouponList       | `<kt-coupon>` 等       | 二期     | 优惠券与优惠券列表           |
| SubmitBar / GoodsAction   | `<kt-submit-bar>` 等   | 二期     | 提交订单栏与商品操作栏       |
| SKU / Card / ImagePreview | `<kt-sku>` 等          | 二期     | 商品规格选择、卡片与图片预览 |

> 业务组件将严格避免依赖浏览器 DOM 或 Web 专属能力，确保 App 端与小程序端可用。

## 相关

- [组件总览](/components/)
- [表单组件](/components/form)
- [兼容性表格](/compatibility)
