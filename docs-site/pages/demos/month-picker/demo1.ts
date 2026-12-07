import { Spacer, HBox, Text, DivModule } from 'wok-ui'
import { MonthPicker, formatYearMonth } from 'wok-ui-ext'

export default class Demo1 extends DivModule {
  private readonly text = new Text('→ undefined')

  constructor() {
    super()
    this.addChild(
      new Spacer('sm'),
      new HBox({
        gap: 16,
        align: 'center',
        children: [
          new MonthPicker({
            onChange: date => {
              this.text.setText(`→ ${date ? formatYearMonth(date) : 'undefined'}`)
            }
          }),
          this.text
        ]
      }),
      new Spacer('normal')
    )
  }
}
