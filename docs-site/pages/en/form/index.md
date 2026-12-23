---
title: Form
order: 66
category: Data Entry
icon: fa-edit
description: Form component
---

# Form

On top of the wok-ui form system, wok-ui-ext extends the `Form` and `FormItem` components for building labeled, consistently laid out forms more quickly. It also provides the `showFormModal` shortcut function for embedding a form in a modal.

> Note: wok-ui-ext no longer overrides wok-ui native form controls through global styles. For the ext style, use the components documented in the separate Text Input / Number Input / Select pages; wok-ui components keep their original appearance.

## Extended Form and FormItem

### Form

The extended `Form` adds configuration options related to input labels on top of the wok-ui `Form`; used together with `FormItem`, it can uniformly control the label width and layout of all items.

| Parameter | Type | Default | Description |
|------|------|--------|------|
| `labelWidth` | `string \| number` | `120px` | Width of the input label |
| `labelPosition` | `'top' \| 'left'` | `'left'` | Whether the label is on top or on the left |
| `labelBold` | `boolean` | `false` | Whether the label is bold |
| `labelSize` | `'default' \| 'small'` | `'default'` | Label font size, `small` uses a smaller font (useful for compact embedded editors) |
| `labelAlign` | `'left' \| 'right'` | `'right'` | Horizontal alignment of the label, only takes effect with `labelPosition: 'left'` (`top` layout is always left-aligned); use `left` for long i18n labels |

The remaining options (`children`, `onSubmit`, `autocomplete`, `feedbackMode`, etc.) are exactly the same as the wok-ui `Form`. For details, please refer to the wok-ui form documentation.

### FormItem

`FormItem` is a form item container with a default horizontal layout: label on the left, input control on the right. Internally, the label width is controlled by the CSS variable `--form-label-width`, so it can either be uniformly controlled by the outer `Form`, or a single item's width can be specified individually via `labelWidth`.

| Parameter | Type | Default | Description |
|------|------|--------|------|
| `label` | `ConvertibleModule` | — | Label content |
| `labelWidth` | `number \| string` | — | Label width (px or CSS length); inherits the `Form`'s `labelWidth` when not set |
| `required` | `boolean` | `false` | Whether required; when `true`, a red asterisk is shown before the label |
| `labelPosition` | `'top' \| 'left'` | — | Label position; inherits the `Form`'s `labelPosition` when not set, and can override locally (e.g. put a single item's label inline with its control in a top-labeled form) |
| `input` | `SubModulesOpt` | — | Content input module; usually a wok-ui form input component |

> Note: `FormItem` is only a container. The input control inside it is still recursively recognized by the `Form` and participates in the overall validation, with no extra handling needed.

## Complete Example

Here is a comprehensive example: it combines the extended `Form` + `FormItem` with wok-ui-ext's `TextInput` and `Select` as well as wok-ui's `RadioGroup` form items, including required, length and format validation. After clicking submit, the form is first validated as a whole; when everything passes, a modal pops up showing the submitted data as formatted JSON.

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

`showFormModal` is a shortcut function provided by wok-ui-ext for embedding an extended `Form` (which uses `labelPosition: 'top'` internally) in a modal, automatically chaining the complete "validate → submit → close" flow:

1. Clicking the modal's confirm button first triggers the `Form` overall validation
2. When all validation passes, `handleSubmit` is called
3. After the Promise returned by `handleSubmit` resolves, the modal closes automatically
4. If the Promise rejects, the error message is shown as a warning toast and the modal stays open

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
    // Override the form's default labelPosition (top inside showFormModal) to show the label inline with the switch
    // and narrow the label width with labelWidth so the label sits further left and the control follows right after it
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

| Parameter | Type | Default | Description |
|------|------|--------|------|
| `width` | `number` | `500` | Modal width (px) |
| `title` | `string` | — | Modal title |
| `formContent` | `SubModulesOpt` | — | Form content; the inner Form uses `labelPosition: 'top'` |
| `handleSubmit` | `() => Promise<void>` | — | Submit handler; the modal closes automatically on resolve, and shows a warning toast on reject |
| `confirmButtonText` | `string` | `确定` | Confirm button text |
| `onShown` | `() => void` | — | Triggered after the modal entrance animation completes |

> Tip: For a form with only a single text input, the `quickInput` function from wok-ui-ext is recommended, as it is simpler and more efficient.

<br>

```demo @docs/pages/demos/form/demo2.ts
```
