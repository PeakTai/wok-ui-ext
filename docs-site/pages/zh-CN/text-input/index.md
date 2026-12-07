---
title: 文本输入
order: 61.1
category: 数据录入
icon: fa-i-cursor
description: 文本输入框组件，支持尺寸、校验等。
---

# 文本输入

`TextInput` 完整继承 wok-ui 的同名组件，输入法组合、必填 / 长度 / 自定义校验、失焦、自动聚焦、禁用等行为全部复用，仅在内部把 `<input>` 的样式类名替换为 wok-ui-ext 自己的类，从而应用 ext 的统一外观。

尺寸档位与 `Button` 完全一致，因此同一行里输入框与按钮可以对齐。

## 基本用法

```ts
import { TextInput } from 'wok-ui-ext'

new TextInput({
  placeholder: '请输入内容',
  onChange: (value) => console.log(value)
})
```

<br>

```demo @docs/pages/demos/text-input/demo1.ts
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
new TextInput({
  size: 'large',
  placeholder: '大尺寸'
})
```

<br>

```demo @docs/pages/demos/text-input/demo2.ts
```

<br>

## 变体：电话号码 / 密码

`TelInput` 让移动端弹出数字键盘，`PasswordInput` 将输入内容以圆点隐藏。两者的参数与 `TextInput` 完全一致（同样支持 `size`、校验等），仅输入类型不同。

```ts
import { TelInput, PasswordInput } from 'wok-ui-ext'

new TelInput({ placeholder: '请输入电话号码' })
new PasswordInput({ placeholder: '请输入密码' })
```

<br>

```demo @docs/pages/demos/text-input/demo3.ts
```

<br>

## 参数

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
| `onChange` | `(val: string) => void` | — | 值变化回调（输入法组合期间不触发） |
| `onBlur` | `() => void` | — | 失去焦点回调 |

## 方法

| 方法 | 说明 |
|------|------|
| `setValue(value)` | 设置输入值（无需重新渲染），并触发 `onChange` 与校验 |
| `focus()` | 让输入框获得焦点 |
| `validate()` | 手动触发校验，返回是否通过 |
| `setDisabled(disabled)` | 动态设置禁用状态 |

## 说明

- 在 `Form` 中使用时会被自动识别并参与整体校验，无需额外处理
- 中文输入法输入过程中不会频繁触发 `onChange`，仅在文字上屏后回调
