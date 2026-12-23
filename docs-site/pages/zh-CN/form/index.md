---
title: 表单
order: 66
category: 数据录入
icon: fa-edit
description: 表单组件
---

# 表单

wok-ui-ext 在 wok-ui 表单体系之上，扩展了 `Form` 与 `FormItem` 组件，用于更快捷地搭建带标题、统一布局的表单。此外还提供了 `showFormModal` 快捷函数，用于在模态框中内嵌表单。

> 说明：wok-ui-ext 不再通过全局样式覆盖 wok-ui 的原生表单控件。需要 ext 风格请使用「文本输入」「数字输入」「下拉选择」三个独立文档页面提供的组件；直接使用 wok-ui 的组件时，会保持 wok-ui 原本的外观。

## 扩展的 Form 与 FormItem

### Form

扩展的 `Form` 在 wok-ui `Form` 的基础上，增加了输入框标题（label）相关的配置项，配合 `FormItem` 使用可以统一控制所有条目的标题宽度与布局。

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `labelWidth` | `string \| number` | `120px` | 输入框标题的宽度 |
| `labelPosition` | `'top' \| 'left'` | `'left'` | 标题在上方还是左侧 |
| `labelBold` | `boolean` | `false` | 标题是否加粗 |
| `labelSize` | `'default' \| 'small'` | `'default'` | 标题字号档位，`small` 使用小号字（用于嵌入编辑器等紧凑场景） |
| `labelAlign` | `'left' \| 'right'` | `'right'` | 标题水平对齐方式，仅 `labelPosition: 'left'` 时生效（`top` 布局始终左对齐）；国际化长标题场景建议使用 `left` |

其余选项（`children`、`onSubmit`、`autocomplete`、`feedbackMode` 等）与 wok-ui `Form` 完全一致，详情请参阅 wok-ui 表单文档。

### FormItem

`FormItem` 是表单条目容器，默认水平布局：左边标题、右边输入控件。内部通过 CSS 变量 `--form-label-width` 控制标题宽度，因此既可以整体由外层 `Form` 统一控制，也可以通过 `labelWidth` 单独指定某一条目的宽度。

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `label` | `ConvertibleModule` | — | 标题内容 |
| `labelWidth` | `number \| string` | — | 标题宽度（px 或 CSS 长度），不传时继承 Form 的 `labelWidth` |
| `required` | `boolean` | `false` | 是否必填，为 `true` 时标题前显示红色星号 |
| `labelPosition` | `'top' \| 'left'` | — | 标题位置，不传时继承 Form 的 `labelPosition`；传值可局部覆盖（如在 top 表单中让某一项标题与控件同行） |
| `input` | `SubModulesOpt` | — | 内容输入模块，一般传入 wok-ui 的表单输入组件 |

> 注意：`FormItem` 只是容器，它内部的输入控件依然会被 `Form` 递归识别并参与整体校验，无需额外处理。

## 完整示例

下面是一个综合示例：使用扩展的 `Form` + `FormItem` 组合 wok-ui-ext 的 `TextInput`、`Select` 以及 wok-ui 的 `RadioGroup` 等表单项，包含必填、长度、格式校验。点击提交后，表单会先整体校验，全部通过后弹出一个模态框，以格式化 JSON 的形式展示提交的数据。

```ts
import { RadioGroup, HBox } from 'wok-ui'
import { Form, FormItem, TextInput, Select, SpacerRelaxed, showModal, Button } from 'wok-ui-ext'

const formData = {
  name: '',
  gender: 'prefer-not-to-say',
  department: '',
  email: ''
}

new Form({
  labelWidth: 110,
  labelBold: true,
  labelSize: 'small',
  children: [
    new FormItem({
      label: 'Name',
      required: true,
      input: new TextInput({
        value: formData.name,
        placeholder: 'Enter your name',
        required: true,
        minLength: 2,
        maxLength: 16,
        onChange: val => (formData.name = val)
      })
    }),
    new SpacerRelaxed(),
    new FormItem({
      label: 'Gender',
      input: new RadioGroup({
        value: formData.gender,
        inline: true,
        options: [
          { label: 'Male', value: 'male' },
          { label: 'Female', value: 'female' },
          { label: 'Prefer not to say', value: 'prefer-not-to-say' }
        ],
        onChange: val => (formData.gender = val)
      })
    }),
    new SpacerRelaxed(),
    new FormItem({
      label: 'Department',
      required: true,
      input: new Select({
        value: formData.department,
        required: 'Please select a department',
        options: [
          { label: 'Select a department', value: '' },
          { label: 'Frontend', value: 'frontend' },
          { label: 'Backend', value: 'backend' },
          { label: 'QA', value: 'qa' },
          { label: 'Product', value: 'product' }
        ],
        onChange: val => (formData.department = val)
      })
    }),
    new SpacerRelaxed(),
    new FormItem({
      label: 'Email',
      required: true,
      input: new TextInput({
        value: formData.email,
        placeholder: 'Enter your email',
        required: 'Please enter your email',
        validator: val => {
          if (val && !/^[\w.+-]+@[\w-]+(\.[\w-]+)+$/.test(val)) {
            return { valid: false, msg: 'Invalid email format' }
          }
          return { valid: true }
        },
        onChange: val => (formData.email = val)
      })
    }),
    new SpacerRelaxed(),
    new FormItem({
      label: '',
      input: new HBox({
        gap: 12,
        children: [
          new Button({ text: 'Submit', type: 'primary', formType: 'submit' }),
          new Button({ text: 'Reset', formType: 'reset' })
        ]
      })
    })
  ],
  onSubmit: () => {
    const modal = showModal({
      title: 'Submitted Data',
      body: {
        tag: 'pre',
        style: {
          margin: '0',
          maxHeight: '360px',
          overflow: 'auto'
        },
        innerText: JSON.stringify(formData, null, 2)
      },
      buttons: { confirm: true },
      onConfirm: () => modal.close()
    })
  }
})
```

<br>

```demo @docs/pages/demos/form/demo1.ts
```

<br>

## showFormModal

`showFormModal` 是 wok-ui-ext 提供的快捷函数，用于在模态框中内嵌一个扩展 `Form`（内部使用 `labelPosition: 'top'`），自动串联「校验 → 提交 → 关闭」的完整流程：

1. 点击弹窗的确认按钮，会先触发 `Form` 整体校验
2. 校验全部通过后调用 `handleSubmit`
3. `handleSubmit` 返回的 Promise resolve 后自动关闭弹窗
4. 如果 Promise reject，则以警告 toast 展示错误信息，弹窗保持打开

```ts
showFormModal({
  title: 'Add Member',
  width: 480,
  formContent: [
    new FormItem({
      label: 'Name',
      required: true,
      input: new TextInput({
        placeholder: 'Enter your name',
        required: true,
        onChange: val => (formData.name = val)
      })
    }),
    new SpacerRelaxed(),
    new FormItem({
      label: 'Department',
      required: true,
      // Select 为 wok-ui-ext 提供的 Select，用法与 wok-ui 一致
      input: new Select({
        required: 'Please select a department',
        options: [
          { label: 'Select a department', value: '' },
          { label: 'Frontend', value: 'frontend' },
          { label: 'Backend', value: 'backend' },
          { label: 'QA', value: 'qa' },
          { label: 'Product', value: 'product' }
        ],
        onChange: val => (formData.department = val)
      })
    }),
    new SpacerRelaxed(),
    // 局部覆盖表单默认的 labelPosition（showFormModal 内为 top），让标题与开关同行
    // 并用 labelWidth 收窄该短标题的宽度，使标题更靠左、控件紧随其后
    new FormItem({
      label: 'Active',
      labelPosition: 'left',
      labelWidth: 60,
      input: new Switch({
        checked: formData.active,
        onChange: checked => (formData.active = checked)
      })
    })
  ],
  handleSubmit: async () => {
    // Call the API; the modal closes automatically on success
  }
})
```

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `width` | `number` | `500` | 模态框宽度（px） |
| `title` | `string` | — | 模态框标题 |
| `formContent` | `SubModulesOpt` | — | 表单内容，内部 Form 使用 `labelPosition: 'top'` |
| `handleSubmit` | `() => Promise<void>` | — | 提交处理函数，resolve 后自动关闭弹窗，reject 时以警告 toast 提示 |
| `confirmButtonText` | `string` | `确定` | 确认按钮文案 |
| `onShown` | `() => void` | — | 模态框入场动画完成后触发 |

> 提示：如果只是单个文本框的表单，推荐使用 wok-ui-ext 的 `quickInput` 函数，更加简洁高效。

<br>

```demo @docs/pages/demos/form/demo2.ts
```
