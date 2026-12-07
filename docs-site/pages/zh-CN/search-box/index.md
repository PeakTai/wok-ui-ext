---
title: 搜索框
order: 62
category: 数据录入
icon: fa-search
description: 搜索框组件，用于快速搜索。
---

# 搜索框

搜索框（SearchBox）用于快速搜索。

## 基本用法

```ts
new SearchBox({
  onSearch: (value) => console.log('search', value)
})
```

<br>

```demo @docs/pages/demos/search-box/demo1.ts
```

<br>

## 自定义占位符

```ts
new SearchBox({
  placeholder: 'Search...',
  onSearch: (value) => {}
})
```

<br>

## 尺寸

搜索框支持 `small` / `default` / `large` 三种尺寸，内边距与字号和 `Button` 完全一致，可与同尺寸按钮放在同一行对齐。

```ts
new SearchBox({
  size: 'large',
  placeholder: 'Search...',
  onSearch: (value) => {}
})
```

<br>

```demo @docs/pages/demos/search-box/demo2.ts
```

<br>

## 参数

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| placeholder | `string` | — | 占位符 |
| maxLength | `number` | — | 最大长度 |
| value | `string` | — | 默认值 |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸，与 `Button` 一致 |
| onSearch | `(value: string) => void` | — | 搜索回调 |

## 方法

| 方法 | 说明 |
|------|------|
| `setValue(value)` | 设置搜索框的值（无需重新渲染），不会触发 `onSearch` |
| `focus()` | 让搜索框获得焦点 |
