import { DivModule } from 'wok-ui'
import { Collapse } from 'wok-ui-ext'

export default class Demo6 extends DivModule {
  constructor() {
    super()
    this.addChild(
      new Collapse({
        ghost: true,
        flush: true,
        items: [
          { title: 'Panel 1', content: 'Flush mode without horizontal padding', defaultOpen: true },
          { title: 'Panel 2', content: 'Text aligns with the divider' }
        ]
      })
    )
  }
}
