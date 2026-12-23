---
title: 月份选择器
order: 60.5
category: 数据录入
icon: fa-calendar
description: 月份选择器组件用于选择某一年中的月份。
---

# 月份选择器

月份选择器（MonthPicker）用于选择某一年中的某个月份。点击触发器弹出月份面板，顶部显示当前年份，可左右切换年份；面板内按 2 列 × 6 行展示 12 个月份。有值时触发器右侧会显示清除按钮，点击可一键清空。

## 基本用法

```ts
new MonthPicker({})
new MonthPicker({ placeholder: '请选择月份' })
```

<br>

```demo @docs/pages/demos/month-picker/demo1.ts
```

<br>

## 尺寸

支持 `small` / `default` / `large` 三种尺寸，内边距与字号全部取自全局 token，与 `TextInput`、`Button` 完全一致：

| 尺寸 | 纵向内边距 | 横向内边距 | 字号 |
|------|-----------|-----------|------|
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

## 参数

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| value | `Date` | — | 初始值，任意日期都会归一化为该月 1 日 |
| placeholder | `string` | `请选择月份` | 占位提示文字 |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸，与 `TextInput` / `Button` 一致 |
| required | `boolean \| string` | — | 是否必填，传字符串可自定义提示 |
| min | `Date \| { min: Date; errMsg: string }` | — | 最小可选月份（按月比较） |
| max | `Date \| { max: Date; errMsg: string }` | — | 最大可选月份（按月比较） |
| disabled | `boolean` | `false` | 是否禁用 |
| disabledMonth | `(date: Date) => boolean` | — | 自定义禁用某个月份，参数为该月 1 日 |
| onChange | `(date?: Date) => void` | — | 选择/清空时的回调 |

## 方法

| 方法 | 说明 |
|------|------|
| `getValue()` | 获取当前选中的月份（该月 1 日），未选择时为 `undefined` |
| `setValue(date?)` | 设置选中的月份（不会重新创建组件），并触发校验与 `onChange`；传 `undefined` 清空 |
| `focus()` | 让选择器获得焦点 |

## 返回值说明

- 值为 `Date` 类型，恒为选中月份的 **1 日 00:00（本地时间）**，如选中「2026 年 12 月」得到 `new Date(2026, 11, 1)`
- 未选择或清空时为 `undefined`
- `min` / `max` / `disabledMonth` 均按「月」粒度比较，不会因为边界日期是月中而整月不可选
