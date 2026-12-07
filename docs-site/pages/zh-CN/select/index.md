---
title: 下拉选择
order: 61.3
category: 数据录入
icon: fa-caret-down
description: 下拉选择组件，基于浮层实现，支持尺寸与键盘操作。
---

# 下拉选择

`Select` 不使用浏览器原生 `<select>`，而是基于「触发器 + 浮层」实现（内部使用 `FloatingLayer`）：

- **外观完全可控**：下拉面板位置、样式、滚动、选项截断都由组件控制，不再受浏览器差异影响
- **主题化箭头**：下拉箭头是一个 SVG 图标（`currentColor`），颜色跟随主题变量，悬浮与展开时变为主色，展开时旋转 180°
- **长文本优雅截断**：触发器内部为 flex 布局，文字区自适应剩余宽度并自动省略，不会与箭头重叠
- **键盘导航与无障碍**：支持 ↑ / ↓ 移动高亮、Enter 确认、Esc 关闭，并提供 `role="combobox"` / `listbox` / `option` 等 ARIA 语义
- **行为兼容**：继承 wok-ui 的 `FormInput`，参与 `Form` 整体校验、显示校验反馈等行为与 wok-ui `Select` 一致

尺寸档位与 `Button` 完全一致，可与同尺寸按钮放在同一行对齐。

## 基本用法

```ts
import { Select } from 'wok-ui-ext'

new Select({
  placeholder: '请选择部门',
  options: [
    { label: '前端', value: 'frontend' },
    { label: '后端', value: 'backend' }
  ],
  onChange: (value) => console.log(value)
})
```

<br>

```demo @docs/pages/demos/select/demo1.ts
```

<br>

## 尺寸、长文本与状态

下面的示例中，每一档尺寸都把 `Select` 与 `Button` 放在同一行，可以直接对比高度是否对齐；同时展示了超长选项自动省略、不与下拉箭头重叠，以及禁用、占位符等状态。下拉项支持键盘导航（聚焦后按 ↑ / ↓ 移动、Enter 选中、Esc 关闭）。

```demo @docs/pages/demos/select/demo2.ts
```

<br>

## 参数

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `size` | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸，与 `Button` 一致 |
| `value` | `string` | — | 默认选中的值 |
| `placeholder` | `string` | — | 无选中值时显示的占位文案；设置后不再默认选中第一项 |
| `options` | `Array<{ label: string; value: string; disabled?: boolean } \| string>` | — | 选项列表。字符串会同时用作 `label` 与 `value`；单选项可设置 `disabled` |
| `required` | `boolean \| string` | `false` | 是否必填。为字符串时作为错误提示文案 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `onChange` | `(val: string) => void` | — | 选中值变化回调 |

## 方法

| 方法 | 说明 |
|------|------|
| `validate()` | 手动触发校验，返回是否通过 |
| `getValue()` | 获取当前选中的值 |
| `setDisabled(disabled)` | 动态设置禁用状态 |

## 说明

- 未传 `value` 且未指定 `placeholder` 时，行为与原生 `<select>` 一致，默认选中第一项
- 在 `Form` 中使用时会被自动识别并参与整体校验
- 全局同时只允许一个下拉浮层打开，点击外部或按 Esc 关闭
