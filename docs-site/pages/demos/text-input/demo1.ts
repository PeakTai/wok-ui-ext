import { VBox } from 'wok-ui'
import { TextInput, showInfo } from 'wok-ui-ext'

export default class Demo1 extends VBox {
  constructor() {
    super({
      gap: 16,
      children: [
        new TextInput({
          placeholder: '请输入内容',
          onChange: value => showInfo(`当前值：${value}`)
        }),
        new TextInput({
          placeholder: '必填，2 ~ 16 个字符',
          required: true,
          minLength: 2,
          maxLength: 16
        }),
        new TextInput({
          value: '不可编辑',
          disabled: true
        })
      ]
    })
  }
}
