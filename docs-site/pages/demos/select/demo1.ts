import { VBox } from 'wok-ui'
import { Select, showInfo } from 'wok-ui-ext'

export default class Demo1 extends VBox {
  constructor() {
    super({
      children: [
        new Select({
          placeholder: '请选择部门',
          options: [
            { label: '前端', value: 'frontend' },
            { label: '后端', value: 'backend' },
            { label: '测试', value: 'qa' },
            { label: '产品', value: 'product' }
          ],
          onChange: value => showInfo(`选择了：${value}`)
        })
      ]
    })
  }
}
