import { Button, IconCloudUpload } from 'wok-ui-ext'

export default class Demo8 extends Button {
  constructor() {
    super({
      text: 'Submit',
      icon: new IconCloudUpload(),
      type: 'primary',
      onClick: () => {
        this.setLoading(true)
        setTimeout(() => this.setLoading(false), 2000)
      }
    })
  }
}
  　