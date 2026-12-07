import { VBox, HBox } from 'wok-ui'
import { TelInput, PasswordInput, Button } from 'wok-ui-ext'

export default class Demo3 extends VBox {
  constructor() {
    super({
      gap: 16,
      children: [
        new TelInput({
          placeholder: '请输入电话号码',
          value: '13800138000'
        }),
        new PasswordInput({
          placeholder: '请输入密码',
          required: true,
          minLength: 6
        }),
        new HBox({
          gap: 12,
          wrap: true,
          align: 'center',
          children: [
            {
              style: { width: '200px' },
              children: new PasswordInput({ size: 'large', placeholder: '大尺寸密码' })
            },
            new Button({ text: '登录', type: 'primary', size: 'large' })
          ]
        })
      ]
    })
  }
}
