---
title: 多行文本
order: 61.15
category: 数据录入
icon: fa-align-left
description: 多行文本输入框，支持尺寸与自动高度。
---

# 多行文本

`TextArea` 完整继承 wok-ui 的同名组件，行数、自动高度、必填 / 长度校验、输入法组合、失焦、自动聚焦、禁用等行为全部复用，仅在内部替换 `<textarea>` 的样式类名，从而应用 ext 的统一外观。

## 基本用法

```ts
import { TextArea } from 'wok-ui-ext'

new TextArea({
  placeholder: '请输入描述',
  rows: 3,
  maxLength: 200,
  onChange: (value) => console.log(value)
})
```

<br>

```demo @docs/pages/demos/textarea/demo1.ts
```

<br>

## 自动高度

设置 `autoHeight: true` 后，`<textarea>` 的高度会随内容自动增长；可配合 `rows` 设置最小行数。

```ts
new TextArea({
  rows: 2,
  autoHeight: true
})
```

<br>

## 参数

在 `TextInput` 全部参数的基础上，额外支持：

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `rows` | `number` | `3` | 默认行数 |
| `autoHeight` | `boolean` | `false` | 是否自动高度 |

完整参数如下：

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `size` | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸，与 `Button` 一致（wok-ui 对应为 `sm` / `default` / `lg`） |
| `value` | `string` | — | 初始值 |
| `placeholder` | `string` | — | 占位提示 |
| `required` | `boolean \| string` | `false` | 是否必填。为字符串时作为错误提示文案 |
| `minLength` | `number \| { minLength: number; errMsg: string }` | — | 最小长度，可自定义错误信息 |
| `maxLength` | `number \| { maxLength: number; errMsg: string }` | — | 最大长度，可自定义错误信息 |
| `validator` | `(val: string) => ValidateResult` | — | 自定义校验，返回 `{ valid: true }` 或 `{ valid: false, msg }` |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `autofocus` | `boolean` | `false` | 挂载后自动聚焦 |
| `onChange` | `(val: string) => void` | — | 值变化回调 |
| `onBlur` | `() => void` | — | 失去焦点回调 |
| `rows` | `number` | `3` | 默认行数 |
| `autoHeight` | `boolean` | `false` | 是否自动高度 |

## 方法

| 方法 | 说明 |
|------|------|
| `focus()` | 让输入框获得焦点 |
| `setValue(value)` | 设置内容并触发 `onChange` 与校验 |
| `validate()` | 手动触发校验，返回是否通过 |
| `setDisabled(disabled)` | 动态设置禁用状态 |

## 说明

- 在 `Form` 中使用时会被自动识别并参与整体校验
- 多行文本使用较大的圆角并允许纵向拖拽调整高度
