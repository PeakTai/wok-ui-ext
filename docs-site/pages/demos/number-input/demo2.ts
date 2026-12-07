import { HBox, VBox, DivModule } from 'wok-ui'
import { NumberInput, Button } from 'wok-ui-ext'
import type { FormControlSize } from 'wok-ui-ext'

export default class Demo2 extends DivModule {
  constructor() {
    super()

    const rows: Array<{ size: FormControlSize; label: string }> = [
      { size: 'small', label: '小尺寸' },
      { size: 'default', label: '默认尺寸' },
      { size: 'large', label: '大尺寸' }
    ]

    // 同一尺寸的数字输入框与按钮放在一行，直观对比高度是否对齐
    this.addChild(
      new VBox({
        gap: 16,
        children: rows.map(
          ({ size, label }) =>
            new HBox({
              gap: { row: 12, column: 12 },
              wrap: true,
              align: 'center',
              children: [
                {
                  style: { width: '160px' },
                  children: new NumberInput({ size, placeholder: label })
                },
                new Button({ text: label, size })
              ]
            })
        )
      })
    )

    this.el.style.padding = '24px 0'
  }
}
