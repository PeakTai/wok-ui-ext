import {
  FormItem,
  Select,
  TextInput,
  SpacerRelaxed,
  showFormModal,
  showSuccess,
  Button,
  Switch
} from 'wok-ui-ext'

export default class Demo2 extends Button {
  constructor() {
    super({
      text: 'Open Form Modal',
      type: 'primary',
      onClick: () => {
        // Form data
        const formData = {
          name: '',
          department: '',
          active: true
        }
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
            // Simulate an API request; the modal closes automatically on success
            await new Promise(resolve => setTimeout(resolve, 800))
            showSuccess(`Member added: ${formData.name} (${formData.department}), active: ${formData.active}`)
          }
        })
      }
    })
  }
}
