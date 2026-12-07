---
title: Text Input
order: 61.1
category: Data Entry
icon: fa-i-cursor
description: Text input component with size and validation support.
---

# Text Input

`TextInput` fully inherits the wok-ui component with the same name — input method composition, required / length / custom validation, blur, autofocus and disabled behaviors are all reused. Only the style class of the internal `<input>` is replaced with wok-ui-ext's own class, so it adopts the unified ext appearance.

Size tiers are exactly the same as `Button`, so an input and a button on the same row line up.

## Basic Usage

```ts
import { TextInput } from 'wok-ui-ext'

new TextInput({
  placeholder: 'Enter content',
  onChange: (value) => console.log(value)
})
```

<br>

```demo @docs/pages/demos/text-input/demo1.ts
```

<br>

## Sizes

Supports `small` / `default` / `large` sizes. Padding and font size all come from global tokens and are exactly the same as `Button`:

| Size | Vertical padding | Horizontal padding | Font size |
|------|------------------|--------------------|-----------|
| `small` | `--padding-xxs` | `--padding-sm` | `--font-size-xs` |
| `default` | `--padding-xs` | `--padding-md` | `--font-size-small` |
| `large` | `--padding-sm` | `--padding-lg` | `--font-size-body` |

```ts
new TextInput({
  size: 'large',
  placeholder: 'Large size'
})
```

<br>

```demo @docs/pages/demos/text-input/demo2.ts
```

<br>

## Variants: Tel / Password

`TelInput` makes mobile devices show a numeric keypad, and `PasswordInput` masks the input with dots. Their parameters are exactly the same as `TextInput` (including `size`, validation, etc.); only the input type differs.

```ts
import { TelInput, PasswordInput } from 'wok-ui-ext'

new TelInput({ placeholder: 'Enter phone number' })
new PasswordInput({ placeholder: 'Enter password' })
```

<br>

```demo @docs/pages/demos/text-input/demo3.ts
```

<br>

## Parameters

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
| `onChange` | `(val: string) => void` | — | Change callback (not fired during IME composition) |
| `onBlur` | `() => void` | — | Blur callback |

## Methods

| Method | Description |
|------|------|
| `setValue(value)` | Set the value without re-rendering, triggering `onChange` and validation |
| `focus()` | Focus the input |
| `validate()` | Trigger validation manually and return whether it passed |
| `setDisabled(disabled)` | Set the disabled state dynamically |

## Notes

- When used inside a `Form`, it is recognized automatically and participates in the overall validation
- During Chinese IME composition, `onChange` is not fired frequently; it is called only after the text is committed
