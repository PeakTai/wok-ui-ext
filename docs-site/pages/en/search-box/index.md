---
title: Search Box
order: 62
category: Data Entry
icon: fa-search
description: Search box component for quick search.
---

# Search Box

SearchBox is used for quick search.

## Basic Usage

```ts
new SearchBox({
  onSearch: (value) => console.log('search', value)
})
```

<br>

```demo @docs/pages/demos/search-box/demo1.ts
```

<br>

## Custom Placeholder

```ts
new SearchBox({
  placeholder: 'Search...',
  onSearch: (value) => {}
})
```

<br>

## Sizes

The search box supports `small` / `default` / `large` sizes. Its padding and font size are exactly the same as `Button`, so it lines up with a button of the same size in one row.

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

## Parameters

| Parameter | Type | Default | Description |
|------|------|--------|------|
| placeholder | `string` | — | Placeholder |
| maxLength | `number` | — | Maximum length |
| value | `string` | — | Default value |
| size | `'small' \| 'default' \| 'large'` | `'default'` | Size, consistent with `Button` |
| onSearch | `(value: string) => void` | — | Search callback |

## Methods

| Method | Description |
|------|------|
| `setValue(value)` | Set the value without re-rendering; does not trigger `onSearch` |
| `focus()` | Focus the search box |
