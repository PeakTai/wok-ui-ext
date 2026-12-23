---
title: Month Picker
order: 60.5
category: Data Entry
icon: fa-calendar
description: Month picker component for selecting a month of a year.
---

# Month Picker

MonthPicker is used to select a month of a year. Click the trigger to open the month panel; the header shows the current year and can switch years left/right, with 12 months laid out in 2 columns × 6 rows. When a value is selected, a clear button appears on the right of the trigger to reset it to empty.

## Basic Usage

```ts
new MonthPicker({})
new MonthPicker({ placeholder: 'Please select a month' })
```

<br>

```demo @docs/pages/demos/month-picker/demo1.ts
```

<br>

## Sizes

Supports `small` / `default` / `large` sizes. Padding and font size all come from global tokens and are exactly the same as `TextInput` and `Button`:

| Size | Vertical padding | Horizontal padding | Font size |
|------|------------------|--------------------|-----------|
| `small` | `--padding-xxs` | `--padding-sm` | `--font-size-xs` |
| `default` | `--padding-xs` | `--padding-md` | `--font-size-small` |
| `large` | `--padding-sm` | `--padding-lg` | `--font-size-body` |

```ts
new MonthPicker({ size: 'large' })
```

<br>

```demo @docs/pages/demos/month-picker/demo2.ts
```

<br>

## Parameters

| Parameter | Type | Default | Description |
|------|------|--------|------|
| value | `Date` | — | Initial value; any date is normalized to the 1st day of its month |
| placeholder | `string` | `Please select a month` | Placeholder text |
| size | `'small' \| 'default' \| 'large'` | `'default'` | Size, consistent with `TextInput` / `Button` |
| required | `boolean \| string` | — | Whether required; pass a string for a custom message |
| min | `Date \| { min: Date; errMsg: string }` | — | Minimum selectable month (compared by month) |
| max | `Date \| { max: Date; errMsg: string }` | — | Maximum selectable month (compared by month) |
| disabled | `boolean` | `false` | Whether disabled |
| disabledMonth | `(date: Date) => boolean` | — | Custom disabled month; the argument is the 1st day of that month |
| onChange | `(date?: Date) => void` | — | Callback when selected or cleared |

## Methods

| Method | Description |
|------|------|
| `getValue()` | Get the selected month (the 1st day), or `undefined` when empty |
| `setValue(date?)` | Set the month without recreating the component, triggering validation and `onChange`; pass `undefined` to clear |
| `focus()` | Focus the picker |

## Value

- The value is a `Date`, always the **1st day at 00:00 (local time)** of the selected month, e.g. selecting December 2026 yields `new Date(2026, 11, 1)`
- `undefined` when nothing is selected or after clearing
- `min` / `max` / `disabledMonth` are compared by month, so a mid-month boundary date does not disable the whole month
