import { RadioGroup, HBox, DivModule } from 'wok-ui'
import {
  Form,
  FormItem,
  Select,
  TextInput,
  SpacerRelaxed,
  showModal,
  Button,
  Switch
} from 'wok-ui-ext'

export default class Demo1 extends DivModule {
  private labelSize: 'default' | 'small' = 'default'
  private labelPosition: 'top' | 'left' = 'left'
  private labelAlign: 'left' | 'right' = 'right'
  private formData = {
    name: '',
    gender: 'prefer-not-to-say',
    department: '',
    email: ''
  }

  constructor() {
    super()
    this.render()
  }

  private render(): void {
    this.empty()
    this.addChild(
      new HBox({
        gap: 24,
        children: [
          new Switch({
            label: 'Small label',
            checked: this.labelSize === 'small',
            onChange: checked => {
              this.labelSize = checked ? 'small' : 'default'
              this.render()
            }
          }),
          new Switch({
            label: 'Label on top',
            checked: this.labelPosition === 'top',
            onChange: checked => {
              this.labelPosition = checked ? 'top' : 'left'
              this.render()
            }
          }),
          new Switch({
            label: 'Label align left',
            checked: this.labelAlign === 'left',
            onChange: checked => {
              this.labelAlign = checked ? 'left' : 'right'
              this.render()
            }
          })
        ]
      }),
      new SpacerRelaxed(),
      new Form({
        labelWidth: 110,
        labelBold: true,
        labelSize: this.labelSize,
        labelPosition: this.labelPosition,
        labelAlign: this.labelAlign,
        children: [
          new FormItem({
            label: 'Name',
            required: true,
            input: new TextInput({
              value: this.formData.name,
              placeholder: 'Enter your name',
              required: true,
              minLength: 2,
              maxLength: 16,
              onChange: val => (this.formData.name = val)
            })
          }),
          new SpacerRelaxed(),
          new FormItem({
            label: 'Gender',
            input: new RadioGroup({
              value: this.formData.gender,
              inline: true,
              options: [
                { label: 'Male', value: 'male' },
                { label: 'Female', value: 'female' },
                { label: 'Prefer not to say', value: 'prefer-not-to-say' }
              ],
              onChange: val => (this.formData.gender = val)
            })
          }),
          new SpacerRelaxed(),
          new FormItem({
            label: 'Department',
            required: true,
            input: new Select({
              value: this.formData.department,
              required: 'Please select a department',
              options: [
                { label: 'Select a department', value: '' },
                { label: 'Frontend', value: 'frontend' },
                { label: 'Backend', value: 'backend' },
                { label: 'QA', value: 'qa' },
                { label: 'Product', value: 'product' }
              ],
              onChange: val => (this.formData.department = val)
            })
          }),
          new SpacerRelaxed(),
          new FormItem({
            label: 'Email',
            required: true,
            input: new TextInput({
              value: this.formData.email,
              placeholder: 'Enter your email',
              required: 'Please enter your email',
              validator: val => {
                if (val && !/^[\w.+-]+@[\w-]+(\.[\w-]+)+$/.test(val)) {
                  return { valid: false, msg: 'Invalid email format' }
                }
                return { valid: true }
              },
              onChange: val => (this.formData.email = val)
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
            width: 480,
            body: {
              tag: 'pre',
              style: {
                margin: '0',
                maxHeight: '360px',
                overflow: 'auto'
              },
              innerText: JSON.stringify(this.formData, null, 2)
            },
            buttons: { confirm: true },
            onConfirm: () => modal.close()
          })
        }
      })
    )
  }
}
