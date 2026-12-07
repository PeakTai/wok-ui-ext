---
title: Textarea
order: 61.15
category: Data Entry
icon: fa-align-left
description: Multi-line text input with sizes and auto height.
---

# Textarea

`TextArea` fully inherits the wok-ui component with the same name — rows, auto height, required / length validation, IME composition, blur, autofocus and disabled behaviors are all reused. Only the style class of the internal `<textarea>` is replaced, so it adopts the unified ext appearance.

## Basic Usage

```ts
import { TextArea } from 'wok-ui-ext'

new TextArea({
  placeholder: 'Enter description',
  rows: 3,
  maxLength: 200,
  onChange: (value) => console.log(value)
})
```

<br>

```demo @docs/pages/demos/textarea/demo1.ts
```

<br>

## Auto Height

When `autoHeight: true` is set, the `<textarea>` grows with its content; combine it with `rows` to set the minimum number of lines.

```ts
new TextArea({
  rows: 2,
  autoHeight: true
})
```

<br>

## Parameters

In addition to all `TextInput` parameters, it supports:

| Parameter | Type | Default | Description |
|------|------|--------|------|
| `rows` | `number` | `3` | Default number of rows |
| `autoHeight` | `boolean` | `false` | Whether to grow with content |

Full parameter list:

| Parameter | Type | Default | Description |
|------|------|--------|------|
| `size` | `'small' \| 'default' \| 'large'` | `'default'` | Size, consistent with `Button` (wok-ui uses `sm` / `default` / `lg`) |
| `value` | `string` | — | Initial value |
| `placeholder` | `string` | — | Placeholder |
| `required` | `boolean \| string` | `false` | Whether required; when a string, it is used as the error message |
| `minLength` | `number \| { minLength: number; errMsg: string }` | — | Minimum length, with customizable error message |
| `maxLength` | `number \| { maxLength: number; errMsg: string }` | — | Maximum length, with customizable error message |
| `validator` | `(val: string) => ValidateResult` | — | Custom validator returning `{ valid: true }` or `{ valid: false, msg }` |
| `disabled` | `boolean` | `false` | Whether disabled |
| `autofocus` | `boolean` | `false` | Focus automatically after mount |
| `onChange` | `(val: string) => void` | — | Change callback |
| `onBlur` | `() => void` | — | Blur callback |
| `rows` | `number` | `3` | Default number of rows |
| `autoHeight` | `boolean` | `false` | Whether to grow with content |

## Methods

| Method | Description |
|------|------|
| `focus()` | Focus the textarea |
| `setValue(value)` | Set the content and trigger `onChange` and validation |
| `validate()` | Trigger validation manually and return whether it passed |
| `setDisabled(disabled)` | Set the disabled state dynamically |

## Notes

- When used inside a `Form`, it is recognized automatically and participates in the overall validation
- The textarea uses a larger corner radius and allows vertical resizing
