---
title: 文本
order: 10
category: 通用
icon: fa-font
description: 文本组件，提供多种预设样式。
---

# 文本

文本（Text）组件提供多种预设样式，用于不同层级的文本展示。

## 标题

```ts
new TitleLarge('Large Title')
new Title('Standard Title')
new Subtitle('Subtitle')
```

<br>

```demo @docs/pages/demos/text/demo1.ts
```

<br>

## 嵌入图标

`text` 参数支持 `SubModulesOpt`，可以传入模块数组，将图标等模块与文字组合展示。

```ts
new Title({
  text: [new IconInfoCircle(), ' 带图标的标题']
})
new BodyText({
  text: [new IconInfoCircle(), ' 正文也可以嵌入图标']
})
```

<br>

```demo @docs/pages/demos/text/demo7.ts
```

<br>

## 正文

```ts
new BodyText('Body text')
new SecondaryText('Secondary text')
new TertiaryText('Tertiary text')
```

<br>

```demo @docs/pages/demos/text/demo4.ts
```

<br>

## 尺寸

```ts
new SmallText('Small text')
new TinyText('Tiny text')
```

<br>

```demo @docs/pages/demos/text/demo5.ts
```

<br>

## 状态

```ts
new MutedText('Muted text')
new DisabledText('Disabled text')
new StrongText('Strong text')
```

<br>

```demo @docs/pages/demos/text/demo6.ts
```

<br>

## 对齐方式

通过 `align` 参数设置文本对齐方式，支持 `left`、`center`、`right`。

```ts
new BodyText({ text: 'Left Aligned', align: 'left' })
new BodyText({ text: 'Center Aligned', align: 'center' })
new BodyText({ text: 'Right Aligned', align: 'right' })
```

<br>

```demo @docs/pages/demos/text/demo2.ts
```

<br>

## 颜色

通过 `color` 参数指定文本颜色，支持任意合法的 CSS 颜色值。

最常见的场景是从主题中获取颜色值，这样文本颜色能与当前主题保持一致：

```ts
import { getTheme, BodyText } from 'wok-ui-ext'

const { primary, success, danger } = getTheme()
new BodyText({ text: '主色文本', color: primary })
new BodyText({ text: '成功色文本', color: success })
new BodyText({ text: '危险色文本', color: danger })
```

也可以直接指定任意颜色值：

```ts
new BodyText({ text: '任意颜色', color: '#ff6b35' })
new BodyText({ text: '任意颜色', color: 'rgb(120, 80, 255)' })
```

<br>

```demo @docs/pages/demos/text/demo8.ts
```

<br>

> `DisabledText` 用于表达禁用状态，为保证状态语义一致，不支持指定 `color`。

## 点击事件

通过 `onClick` 回调处理文本点击。

```ts
new BodyText({
  text: 'Click me',
  onClick: () => showSuccess('Text clicked')
})
```

<br>

```demo @docs/pages/demos/text/demo3.ts
```

<br>

## 参数

所有文本组件支持相同的参数：

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| text | `SubModulesOpt` | — | 文本内容，支持字符串、模块或模块数组（可嵌入图标等） |
| align | `'left' \| 'center' \| 'right'` | — | 对齐方式 |
| color | `string` | — | 文字颜色，可传任意 CSS 颜色值，建议从 `getTheme()` 获取主题色；`DisabledText` 不支持 |
| onClick | `(evt: MouseEvent) => void` | — | 点击回调 |

## 方法

所有文本组件都提供以下运行时方法，适合在不重建组件的情况下动态刷新内容与颜色：

| 方法 | 签名 | 说明 |
|------|------|------|
| setText | `(text: SubModulesOpt) => void` | 更新文本内容，参数与构造函数的 `text` 一致；旧内容模块会被销毁后重新渲染 |
| setColor | `(color?: string) => void` | 修改文字颜色，支持任意合法 CSS 颜色值；不传参则恢复组件默认颜色 |

```ts
import { getTheme, Title, IconInfoCircle } from 'wok-ui-ext'

const title = new Title('初始标题')

// 更新内容，同样支持嵌入图标等模块
title.setText([new IconInfoCircle(), ' 已更新标题'])

// 修改颜色；不传参恢复默认颜色
title.setColor(getTheme().danger)
title.setColor()
```

> `DisabledText` 同样继承这两个方法，但它的语义是禁用状态，不建议调用 `setColor` 覆盖禁用色。

## 组件列表

| 组件 | 标签 | 用途 |
|------|------|------|
| TitleLarge | h1 | 页面主标题 |
| Title | h2 | 卡片/区域标题 |
| Subtitle | h3 | 分类标题 |
| BodyText | span | 主要内容 |
| SecondaryText | span | 辅助信息 |
| TertiaryText | span | 备注信息 |
| SmallText | span | 标签、时间戳 |
| TinyText | span | 角标、提示 |
| MutedText | span | 占位符、非重要信息 |
| DisabledText | span | 禁用状态文字 |
| StrongText | span | 重点突出 |
