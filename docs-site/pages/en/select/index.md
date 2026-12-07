---
title: Select
order: 61.3
category: Data Entry
icon: fa-caret-down
description: Dropdown select based on a floating layer, with sizes and keyboard support.
---

# Select

`Select` does not use a native `<select>`; it is implemented as a trigger + floating layer (using `FloatingLayer` internally):

- **Fully controllable appearance**: the dropdown panel's position, style, scrolling and option truncation are all controlled by the component, no longer affected by browser differences
- **Themed arrow**: the dropdown arrow is an SVG icon (`currentColor`) whose color follows theme variables, turning into the primary color on hover/open, and rotating 180° when open
- **Graceful truncation**: the trigger uses a flex layout; the text area takes the remaining width and truncates with an ellipsis, never overlapping the arrow
- **Keyboard navigation and accessibility**: ↑ / ↓ to move the highlight, Enter to confirm, Esc to close, plus ARIA semantics such as `role="combobox"` / `listbox` / `option`
- **Compatible behavior**: inherits wok-ui's `FormInput`, participating in the `Form` overall validation and showing validation feedback exactly like the wok-ui `Select`

Size tiers are exactly the same as `Button`, so it lines up with a button of the same size in one row.

## Basic Usage

```ts
import { Select } from 'wok-ui-ext'

new Select({
  placeholder: 'Select a department',
  options: [
    { label: 'Frontend', value: 'frontend' },
    { label: 'Backend', value: 'backend' }
  ],
  onChange: (value) => console.log(value)
})
```

<br>

```demo @docs/pages/demos/select/demo1.ts
```

<br>

## Sizes, Long Text and States

In the example below, each size tier places `Select` and `Button` on the same row so you can compare their heights directly. It also shows an overly long option being truncated without overlapping the dropdown arrow, as well as the disabled and placeholder states. The dropdown supports keyboard navigation (focus, then ↑ / ↓ to move, Enter to select, Esc to close).

```demo @docs/pages/demos/select/demo2.ts
```

<br>

## Parameters

| Parameter | Type | Default | Description |
|------|------|--------|------|
| `size` | `'small' \| 'default' \| 'large'` | `'default'` | Size, consistent with `Button` |
| `value` | `string` | — | Default selected value |
| `placeholder` | `string` | — | Text shown when nothing is selected; when set, the first option is no longer selected by default |
| `options` | `Array<{ label: string; value: string; disabled?: boolean } \| string>` | — | Option list. A string is used as both `label` and `value`; an individual option can be `disabled` |
| `required` | `boolean \| string` | `false` | Whether required; when a string, it is used as the error message |
| `disabled` | `boolean` | `false` | Whether disabled |
| `onChange` | `(val: string) => void` | — | Callback when the selected value changes |

## Methods

| Method | Description |
|------|------|
| `validate()` | Trigger validation manually and return whether it passed |
| `getValue()` | Get the currently selected value |
| `setDisabled(disabled)` | Set the disabled state dynamically |

## Notes

- When `value` is not set and `placeholder` is not specified, the behavior matches a native `<select>`: the first option is selected by default
- When used inside a `Form`, it is recognized automatically and participates in the overall validation
- Only one dropdown layer can be open globally; it closes when clicking outside or pressing Esc
