---
title: 数字输入
order: 61.2
category: 数据录入
icon: fa-sort-numeric-up
description: 数字输入框组件，支持最小值、最大值、步长等。
---

# 数字输入

`NumberInput` 完整继承 wok-ui 的同名组件，最小值 / 最大值 / 步长 / 必填 / 自定义校验、失焦、禁用等行为全部复用，仅在内部替换 `<input>` 的样式类名，从而应用 ext 的统一外观。

尺寸档位与 `Button` 完全一致，可与同尺寸按钮放在同一行对齐。

## 基本用法

```ts
import { NumberInput } from 'wok-ui-ext'

new NumberInput({
  placeholder: '请输入年龄',
  min: 1,
  max: 150,
  onChange: (value) => console.log(value)
})
```

<br>

```demo @docs/pages/demos/number-input/demo1.ts
```

<br>

## 尺寸

支持 `small` / `default` / `large` 三种尺寸，内边距与字号全部取自全局 token，与 `Button` 完全一致：

| 尺寸 | 纵向内边距 | 横向内边距 | 字号 |
|------|-----------|-----------|------|
| `small` | `--padding-xxs` | `--padding-sm` | `--font-size-xs` |
| `default` | `--padding-xs` | `--padding-md` | `--font-size-small` |
| `large` | `--padding-sm` | `--padding-lg` | `--font-size-body` |

```ts
new NumberInput({
  size: 'large',
  placeholder: '大尺寸'
})
```

<br>

```demo @docs/pages/demos/number-input/demo2.ts
```

<br>

## 参数

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `size` | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸，与 `Button` 一致（wok-ui 对应为 `sm` / `default` / `lg`） |
| `value` | `number` | — | 初始值 |
| `placeholder` | `string` | — | 占位提示 |
| `min` | `number \| { min: number; errMsg: string }` | — | 最小值，可自定义错误信息 |
| `max` | `number \| { max: number; errMsg: string }` | — | 最大值，可自定义错误信息 |
| `step` | `number` | — | 步长 |
| `required` | `boolean \| string` | `false` | 是否必填。为字符串时作为错误提示文案 |
| `validator` | `(val: number) => ValidateResult` | — | 自定义校验，返回 `{ valid: true }` 或 `{ valid: false, msg }` |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `onChange` | `(val?: number) => void` | — | 值变化回调，清空时为 `undefined` |
| `onBlur` | `() => void` | — | 失去焦点回调 |

## 方法

| 方法 | 说明 |
|------|------|
| `setValue(value?)` | 设置数值（无需重新渲染），并触发 `onChange` 与校验；传 `undefined` 清空输入 |
| `focus()` | 让输入框获得焦点 |
| `validate()` | 手动触发校验，返回是否通过 |
| `setDisabled(disabled)` | 动态设置禁用状态 |

## 说明

- 在 `Form` 中使用时会被自动识别并参与整体校验
- 输入的值为非数字或为空时，`onChange` 的参数为 `undefined`
