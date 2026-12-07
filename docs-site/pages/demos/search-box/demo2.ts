import { HBox, VBox } from 'wok-ui'
import { SearchBox, Button, showInfo } from 'wok-ui-ext'

export default class Demo2 extends VBox {
  constructor() {
    const rows: Array<{ size: 'small' | 'default' | 'large'; label: string }> = [
      { size: 'small', label: '小尺寸' },
      { size: 'default', label: '默认尺寸' },
      { size: 'large', label: '大尺寸' }
    ]
    super({
      gap: 16,
      children: rows.map(
        ({ size, label }) =>
          new HBox({
            gap: 12,
            wrap: true,
            align: 'center',
            children: [
              {
                style: { width: '220px' },
                children: new SearchBox({
                  size,
                  placeholder: label,
                  onSearch: value => showInfo(`搜索：${value}`)
                })
              },
              new Button({ text: '搜索', type: 'primary', size })
            ]
          })
      )
    })
  }
}
