import { VBox } from 'wok-ui'
import { NumberInput, showInfo } from 'wok-ui-ext'

export default class Demo1 extends VBox {
  constructor() {
    super({
      gap: 16,
      children: [
        new NumberInput({
          placeholder: '请输入年龄',
          min: 1,
          max: 150,
          value: 18,
          onChange: value => showInfo(`当前值：${value}`)
        }),
        new NumberInput({
          placeholder: '步长为 10',
          step: 10
        }),
        new NumberInput({
          placeholder: '必填',
          required: true
        }),
        new NumberInput({
          value: 100,
          disabled: true
        })
      ]
    })
  }
}
