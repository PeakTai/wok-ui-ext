---
title: 按钮
order: 12
category: 通用
icon: fa-hand-pointer
description: 按钮组件用于触发操作或提交表单。
---

# 按钮组件

按钮用于触发一个操作，如提交表单、打开弹窗、导航等。

## 按钮类型

通过 `type` 属性设置不同的按钮样式。

```ts
new Button({ text: 'Primary', type: 'primary' })
new Button({ text: 'Default', type: 'default' })
new Button({ text: 'Danger', type: 'danger' })
```

<br>

```demo @docs/pages/demos/button/demo1.ts
```

<br>

## 按钮大小

通过 `size` 属性控制按钮尺寸，支持 `small`、`default`（默认）、`large`。

```ts
new Button({ text: 'Small', size: 'small', type: 'primary' })
new Button({ text: 'Default', type: 'primary' })
new Button({ text: 'Large', size: 'large', type: 'primary' })
```

<br>

```demo @docs/pages/demos/button/demo2.ts
```

<br>

## 禁用状态

设置 `disabled: true` 禁用按钮。

```ts
new Button({ text: 'Disabled', disabled: true })
```

<br>

```demo @docs/pages/demos/button/demo3.ts
```

<br>

## 块级按钮

设置 `block: true` 使按钮占满父容器宽度。

```ts
new Button({ text: 'Block Button', type: 'primary', block: true })
```

<br>

```demo @docs/pages/demos/button/demo4.ts
```

<br>

## 点击事件

通过 `onClick` 回调处理点击。

```ts
new Button({
  text: 'Click me',
  type: 'primary',
  onClick: () => showSuccess('Operation successful')
})
```

<br>

```demo @docs/pages/demos/button/demo5.ts
```

<br>

## 图标按钮

按钮支持同时传入 `icon` 和 `text`，渲染为「图标 + 文本」的组合；也可以只传 `icon`，渲染为纯图标按钮。

### 图标 + 文本

同时传入 `icon` 和 `text`，图标与文本水平排列。

```ts
new Button({ text: 'Search', icon: new IconSearch() })
new Button({ text: 'Edit', icon: new IconEdit(), type: 'primary' })
new Button({ text: 'Upload', icon: new IconCloudUpload(), type: 'success' })
```

<br>

```demo @docs/pages/demos/button/demo7.ts
```

<br>

### 纯图标按钮

只传 `icon`、不传 `text` 即可渲染为纯图标按钮，按钮会自动变为圆形。
推荐通过 `ariaLabel` 提供无障碍标签。

```ts
new Button({ icon: new IconSearch(), ariaLabel: 'Search' })
new Button({ icon: new IconEdit(), type: 'primary', ariaLabel: 'Edit' })
new Button({ icon: new IconTimes(), type: 'danger', ariaLabel: 'Close' })
```

<br>

```demo @docs/pages/demos/button/demo6.ts
```

<br>

## 加载状态

通过 `setLoading` 切换加载态：按钮自动禁用、显示旋转图标，并阻止重复点击。

```ts
const btn = new Button({
  text: 'Submit',
  type: 'primary',
  onClick: () => {
    btn.setLoading(true)
    setTimeout(() => btn.setLoading(false), 2000)
  }
})
```

<br>

```demo @docs/pages/demos/button/demo8.ts
```

<br>

## 参数

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| text | `string` | — | 按钮文本，不传且传入了 `icon` 时为纯图标按钮 |
| type | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'secondary' \| 'dashed' \| 'ghost'` | `'default'` | 按钮类型 |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 按钮尺寸 |
| disabled | `boolean` | `false` | 是否禁用 |
| loading | `boolean` | `false` | 是否处于加载态，加载态下自动禁用并显示旋转图标 |
| block | `boolean` | `false` | 是否占满父容器宽度 |
| formType | `'submit' \| 'reset'` | — | 表单提交类型 |
| icon | [`IconInput`](/zh-CN/icons.html) | — | 按钮图标 |
| ariaLabel | `string` | — | 无障碍标签，纯图标按钮推荐传入 |
| classNames | `string[]` | — | 附加到按钮元素的自定义 class |
| attrs | `Record<string, string>` | — | 附加到按钮元素的自定义属性（如 aria-*、data-*） |
| onClick | `(evt: MouseEvent) => void` | — | 点击回调 |

## 动态方法

按钮创建后，可以通过以下方法在不重新渲染按钮的情况下修改状态，所有方法均返回 `this`，支持链式调用。

```ts
const btn = new Button({ text: 'Submit', type: 'primary' })
btn.setText('Saving...')
btn.setIcon(new IconCircleNotch())
btn.setLoading(true)
```

| 方法 | 类型 | 说明 |
|------|------|------|
| setText | `(text?: string) => this` | 修改按钮文本；不传或传空字符串时移除文本，有图标则自动切换为纯图标按钮 |
| setIcon | `(icon?: IconInput) => this` | 替换按钮图标；不传则移除图标 |
| setDisabled | `(disabled: boolean) => this` | 切换禁用状态；加载态下按钮始终禁用 |
| setType | `(type: ButtonType) => this` | 切换按钮类型 |
| setSize | `(size: ButtonSize) => this` | 切换尺寸档位 |
| setBlock | `(block: boolean) => this` | 切换块级占满宽度 |
| setLoading | `(loading: boolean) => this` | 切换加载态：自动禁用、显示旋转图标并阻止点击回调 |
| setAriaLabel | `(label?: string) => this` | 修改无障碍标签；不传则移除 |
| setOnClick | `(handler?: (evt: MouseEvent) => void) => this` | 替换点击回调；不传则清除 |

<br>

下面的演示展示目标按钮如何被运行时方法实时修改（`setLoading`、`setAriaLabel`、`setOnClick` 不单独演示）：

```demo @docs/pages/demos/button/demo9.ts
```
