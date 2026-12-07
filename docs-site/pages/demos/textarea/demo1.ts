import { VBox, DivModule } from 'wok-ui'
import { TextArea, showInfo } from 'wok-ui-ext'

export default class Demo1 extends DivModule {
  constructor() {
    super()

    this.addChild(
      new VBox({
        gap: 16,
        children: [
          new TextArea({
            placeholder: '请输入描述',
            rows: 3,
            maxLength: 200,
            onChange: value => showInfo(`当前长度：${value.length}`)
          }),
          new TextArea({
            placeholder: '自动高度：输入更多内容时高度自动增长',
            rows: 2,
            autoHeight: true
          })
        ]
      })
    )

    this.el.style.padding = '24px 0'
  }
}
