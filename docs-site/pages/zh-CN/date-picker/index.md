---
title: 日期选择器
order: 60
category: 数据录入
icon: fa-calendar
description: 日期选择器组件用于选择日期或日期范围。
---

# 日期选择器

日期选择器（DatePicker）用于选择单个日期，日期范围选择器（DateRangePicker）用于选择日期区间。有值时触发器右侧会显示清除按钮，点击可一键清空。

## 基本用法

最简单的日期选择器，点击弹出日历面板。

```ts
new DatePicker({})
new DatePicker({ placeholder: 'Choose a date' })
```

<br>

```demo @docs/pages/demos/date-picker/demo1.ts
```

面板头部提供两组导航按钮：单箭头切换上一月 / 下一月，双箭头快速切换上一年 / 下一年。

<br>

## 尺寸

支持 `small` / `default` / `large` 三种尺寸，内边距与字号全部取自全局 token，与 `TextInput`、`Button` 完全一致：

| 尺寸 | 纵向内边距 | 横向内边距 | 字号 |
|------|-----------|-----------|------|
| `small` | `--padding-xxs` | `--padding-sm` | `--font-size-xs` |
| `default` | `--padding-xs` | `--padding-md` | `--font-size-small` |
| `large` | `--padding-sm` | `--padding-lg` | `--font-size-body` |

`DatePicker`、`DateRangePicker`、`DateTimePicker` 均支持该参数。

```ts
new DatePicker({ size: 'large' })
```

<br>

```demo @docs/pages/demos/date-picker/demo9.ts
```

<br>

## 日期范围

使用 `DateRangePicker` 选择日期区间。点击输入框弹出双月面板，依次点击开始日期与结束日期完成选择。

```ts
new DateRangePicker({})
```

<br>

```demo @docs/pages/demos/date-picker/demo2.ts
```

<br>

## 日期时间

使用 `DateTimePicker` 同时选择日期和时间。弹层底部为时间选择栏，分钟默认 60 个选项（间隔 1 分钟）。点选日期或调整时间不会立即生效，点击「确定」后才提交并触发 `onChange`；点击外部或按 Esc 取消本次修改。可通过 `defaultTime` 设置默认时分，`minuteStep` 调整分钟选项间隔。

```ts
new DateTimePicker({
  defaultTime: { hour: 9, minute: 0 }
})
```

<br>

```demo @docs/pages/demos/date-picker/demo8.ts
```

<br>

## 默认值

通过 `value` 传入初始值。日期范围的起止日期相同时（例如选择“今天”），也是一个合法的完整区间。

```ts
const today = new Date()

new DatePicker({ value: today })
new DateRangePicker({
  value: [new Date(today.getFullYear(), today.getMonth(), 1), today]
})
```

<br>

```demo @docs/pages/demos/date-picker/demo7.ts
```

<br>

## 禁用状态

设置 `disabled: true` 禁用选择器。

```ts
new DatePicker({ disabled: true })
new DateRangePicker({ disabled: true })
```

<br>

```demo @docs/pages/demos/date-picker/demo3.ts
```

<br>

## 日期限制

通过 `min` 和 `max` 属性限制可选日期范围。

```ts
const today = new Date()
const minDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 7)
const maxDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7)

new DatePicker({
  min: minDate,
  max: maxDate
})
```

<br>

```demo @docs/pages/demos/date-picker/demo4.ts
```

<br>

## 禁用特定日期

通过 `disabledDate` 回调自定义禁用逻辑。

```ts
new DatePicker({
  disabledDate: date => {
    const today = new Date()
    return date.getDay() === 0 || date.getDay() === 6 || date < today
  }
})
```

<br>

```demo @docs/pages/demos/date-picker/demo5.ts
```

<br>

## 事件监听

通过 `onChange` 回调监听日期变化。

```ts
new DatePicker({
  onChange: date => {
    console.log('Selected:', date)
  }
})

new DateRangePicker({
  onChange: range => {
    console.log('Start:', range?.[0], 'End:', range?.[1])
  }
})
```

<br>

```demo @docs/pages/demos/date-picker/demo6.ts
```

<br>

## 方法

`DatePicker`、`DateRangePicker`、`DateTimePicker` 均提供以下方法：

| 方法 | 说明 |
|------|------|
| `getValue()` | 获取当前选中的值，未选择时为 `undefined` |
| `setValue(value?)` | 设置选中的值（不会重新创建组件），并触发校验与 `onChange`；传 `undefined` 清空 |
| `focus()` | 让选择器获得焦点 |

## 参数

### DatePicker

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| value | `Date` | — | 初始日期 |
| placeholder | `string` | `请选择日期` | 占位提示文字 |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸，与 `TextInput` / `Button` 一致 |
| required | `boolean \| string` | — | 是否必填，字符串为自定义错误信息 |
| min | `Date \| { min: Date; errMsg: string }` | — | 最小可选日期 |
| max | `Date \| { max: Date; errMsg: string }` | — | 最大可选日期 |
| disabled | `boolean` | `false` | 是否禁用 |
| disabledDate | `(date: Date) => boolean` | — | 禁用特定日期的回调 |
| onChange | `(date?: Date) => void` | — | 日期变化时的回调 |

### DateTimePicker

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| value | `Date` | — | 初始日期时间（含时分） |
| placeholder | `string` | `请选择日期时间` | 占位提示文字 |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸，与 `TextInput` / `Button` 一致 |
| required | `boolean \| string` | — | 是否必填，字符串为自定义错误信息 |
| min | `Date \| { min: Date; errMsg: string }` | — | 最小日期时间，面板按天禁用、校验按完整时间比较 |
| max | `Date \| { max: Date; errMsg: string }` | — | 最大日期时间，面板按天禁用、校验按完整时间比较 |
| disabled | `boolean` | `false` | 是否禁用 |
| disabledDate | `(date: Date) => boolean` | — | 禁用特定日期的回调 |
| defaultTime | `{ hour: number; minute: number }` | `{ hour: 0, minute: 0 }` | 无初始值时的默认时分 |
| minuteStep | `number` | `1` | 分钟选项间隔 |
| onChange | `(date?: Date) => void` | — | 点击确定后日期时间变化的回调 |

### DateRangePicker

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| value | `[Date, Date]` | — | 初始日期范围 |
| placeholder | `string` | `请选择日期范围` | 占位提示文字 |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸，与 `TextInput` / `Button` 一致 |
| required | `boolean \| string` | — | 是否必填，字符串为自定义错误信息 |
| min | `Date \| { min: Date; errMsg: string }` | — | 最小可选日期 |
| max | `Date \| { max: Date; errMsg: string }` | — | 最大可选日期 |
| disabled | `boolean` | `false` | 是否禁用 |
| disabledDate | `(date: Date) => boolean` | — | 禁用特定日期的回调 |
| onChange | `(range?: [Date, Date]) => void` | — | 日期范围变化时的回调 |

## 类型

```ts
type DateRange = [Date, Date]
```
