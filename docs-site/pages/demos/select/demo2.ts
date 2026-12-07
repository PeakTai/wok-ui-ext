import { HBox, VBox, DivModule } from 'wok-ui'
import { Select, Button } from 'wok-ui-ext'
import type { FormControlSize } from 'wok-ui-ext'

export default class Demo2 extends DivModule {
  constructor() {
    super()

    const rows: Array<{ size: FormControlSize; label: string }> = [
      { size: 'small', label: '小尺寸' },
      { size: 'default', label: '默认尺寸' },
      { size: 'large', label: '大尺寸' }
    ]

    // 同一尺寸的下拉框与按钮放在一行，直观对比高度是否对齐
    const sizeRows = rows.map(
      ({ size, label }) =>
        new HBox({
          gap: { row: 12, column: 12 },
          wrap: true,
          align: 'center',
          children: [
            {
              style: { width: '150px' },
              children: new Select({ size, options: [label, '选项二'], onChange: () => {} })
            },
            new Button({ text: label, size })
          ]
        })
    )

    // flex 布局 + 长选项：文字应自动省略，不与箭头重叠；空间不足时自动换行
    const longOptions = [
      { label: '上级评下属', value: 'subordinate' },
      { label: 'KuaiWeiZhangQiDong-这是一个很长的选项文本用于验证截断', value: 'long' },
      { label: '全部状态', value: 'all' }
    ]
    const longTextRow = new HBox({
      gap: { row: 12, column: 12 },
      wrap: true,
      children: [
        new Select({ value: 'subordinate', options: longOptions, onChange: () => {} }),
        new Select({ value: 'long', options: longOptions, onChange: () => {} }),
        new Select({ value: 'all', options: longOptions, onChange: () => {} })
      ]
    })

    // 禁用 / 占位符
    const stateRow = new HBox({
      gap: { row: 12, column: 12 },
      wrap: true,
      children: [
        new Select({ disabled: true, value: 'all', options: longOptions, onChange: () => {} }),
        new Select({ placeholder: '请选择', options: longOptions, onChange: () => {} })
      ]
    })

    this.addChild(
      new VBox({
        gap: 16,
        children: [...sizeRows, longTextRow, stateRow]
      })
    )

    this.el.style.padding = '24px 0'
  }
}
