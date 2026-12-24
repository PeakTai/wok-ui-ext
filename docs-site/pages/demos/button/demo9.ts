import { HBox, VBox, createDomModule } from 'wok-ui'
import { Button, IconSearch, IconEdit, IconCloudUpload } from 'wok-ui-ext'

export default class Demo9 extends VBox {
  constructor() {
    super({ gap: 12, align: 'left', children: [] })
    // 被控制的目标按钮
    const target = new Button({ text: 'Target', icon: new IconSearch(), type: 'primary' })
    // 控制器：每个按钮演示一个运行时方法
    const controls = new HBox({
      gap: 12,
      wrap: true,
      children: [
        new Button({
          text: 'setText("Saved")',
          onClick: () => target.setText('Saved')
        }),
        new Button({
          text: 'setIcon(IconEdit)',
          onClick: () => target.setIcon(new IconEdit())
        }),
        new Button({
          text: 'setIcon(IconCloudUpload)',
          onClick: () => target.setIcon(new IconCloudUpload())
        }),
        new Button({
          text: 'setType("danger")',
          onClick: () => target.setType('danger')
        }),
        new Button({
          text: 'setType("primary")',
          onClick: () => target.setType('primary')
        }),
        new Button({
          text: 'setSize("large")',
          onClick: () => target.setSize('large')
        }),
        new Button({
          text: 'setSize("small")',
          onClick: () => target.setSize('small')
        }),
        new Button({
          text: 'setSize("default")',
          onClick: () => target.setSize('default')
        }),
        new Button({
          text: 'setBlock(true)',
          onClick: () => target.setBlock(true)
        }),
        new Button({
          text: 'setBlock(false)',
          onClick: () => target.setBlock(false)
        }),
        new Button({
          text: 'setDisabled(true)',
          onClick: () => target.setDisabled(true)
        }),
        new Button({
          text: 'setDisabled(false)',
          onClick: () => target.setDisabled(false)
        })
      ]
    })
    this.addChild(
      createDomModule({
        tag: 'p',
        style: { margin: '0' },
        innerText: 'Click the controls below to update the target button at runtime:'
      })
    )
    this.addChild(controls)
    this.addChild(target)
  }
}
