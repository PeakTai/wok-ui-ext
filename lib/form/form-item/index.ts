import { ConvertibleModule, DivModule, SubModulesOpt } from 'wok-ui'
import './style.less'

/**
 * 表单条目，水平布局，左边标题，右边是输入框
 */
export class FormItem extends DivModule {
  constructor(
    private opts: {
      /**
       * 标题
       */
      label: ConvertibleModule
      /**
       * 标题宽度，单位像素或 CSS 长度字符串；不传时继承 Form 的 labelWidth
       */
      labelWidth?: number | string
      /**
       * 必填标识，如果为 true ，则会在标题上显示出一个红色星号来提示用户条目必填
       */
      required?: boolean
      /**
       * 标题位置，不传时继承 Form 的 labelPosition；传值可局部覆盖（如在 top 表单中让某一项标题与控件同行）
       */
      labelPosition?: 'top' | 'left'
      /**
       * 内容输入模块
       */
      input: SubModulesOpt
    }
  ) {
    super('wok-ui-ext-form-item')
    if (opts.labelWidth !== undefined) {
      // 局部覆盖表单的 labelWidth
      const labelWidth = typeof opts.labelWidth === 'number' ? `${opts.labelWidth}px` : opts.labelWidth
      this.el.style.setProperty('--form-label-width', labelWidth)
    }
    if (opts.labelPosition) {
      this.el.classList.add(`wok-ui-ext-form-item-label-${opts.labelPosition}`)
    }
    this.addChild(
      {
        classNames: ['wok-ui-ext-form-label', opts.required ? 'required' : ''],
        children: this.opts.label
      },
      {
        classNames: ['wok-ui-ext-form-field'],
        children: this.opts.input
      }
    )
  }
}
