---
title: Number Input
order: 61.2
category: Data Entry
icon: fa-sort-numeric-up
description: Number input component with min, max and step support.
---

# Number Input

`NumberInput` fully inherits the wok-ui component with the same name — min / max / step / required / custom validation, blur and disabled behaviors are all reused. Only the style class of the internal `<input>` is replaced, so it adopts the unified ext appearance.

Size tiers are exactly the same as `Button`, so it lines up with a button of the same size in one row.

## Basic Usage

```ts
import { NumberInput } from 'wok-ui-ext'

new NumberInput({
  placeholder: 'Enter your age',
  min: 1,
  max: 150,
  onChange: (value) => console.log(value)
})
```

<br>

```demo @docs/pages/demos/number-input/demo1.ts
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
new NumberInput({
  size: 'large',
  placeholder: 'Large size'
})
```

<br>

```demo @docs/pages/demos/number-input/demo2.ts
```

<br>

## Parameters

| Parameter | Type | Default | Description |
|------|------|--------|------|
| `size` | `'small' \| 'default' \| 'large'` | `'default'` | Size, consistent with `Button` (wok-ui uses `sm` / `default` / `lg`) |
| `value` | `number` | — | Initial value |
| `placeholder` | `string` | — | Placeholder |
| `min` | `number \| { min: number; errMsg: string }` | — | Minimum value, with customizable error message |
| `max` | `number \| { max: number; errMsg: string }` | — | Maximum value, with customizable error message |
| `step` | `number` | — | Step |
| `required` | `boolean \| string` | `false` | Whether required; when a string, it is used as the error message |
| `validator` | `(val: number) => ValidateResult` | — | Custom validator returning `{ valid: true }` or `{ valid: false, msg }` |
| `disabled` | `boolean` | `false` | Whether disabled |
| `onChange` | `(val?: number) => void` | — | Change callback; `undefined` when cleared |
| `onBlur` | `() => void` | — | Blur callback |

## Methods

| Method | Description |
|------|------|
| `setValue(value?)` | Set the number without re-rendering, triggering `onChange` and validation; pass `undefined` to clear |
| `focus()` | Focus the input |
| `validate()` | Trigger validation manually and return whether it passed |
| `setDisabled(disabled)` | Set the disabled state dynamically |

## Notes

- When used inside a `Form`, it is recognized automatically and participates in the overall validation
- When the input is not a number or empty, the `onChange` argument is `undefined`
