import { Form as WokUIForm, FormOpts as WokUIFormOpts } from 'wok-ui'

export interface FormOpts extends WokUIFormOpts {
  /**
   * 输入框标题的宽度
   */
  labelWidth?: string | number
  /**
   * 输入框标题在上还是在左，默认在左
   */
  labelPosition?: 'top' | 'left'
  /**
   * label 是否加粗，默认false
   */
  labelBold?: boolean
  /**
   * label 字号档位，默认 default，small 为小号字（用于嵌入编辑器等紧凑场景）
   */
  labelSize?: 'default' | 'small'
  /**
   * label 水平对齐方式，默认 right（仅 labelPosition: left 时生效；top 布局始终左对齐）
   */
  labelAlign?: 'left' | 'right'
}

/**
 * 表单，在原 wok-ui 表单的基础上增加了输入框标题相关的选项，配合 FormItem 使用
 */
export class Form extends WokUIForm {
  constructor(opt: FormOpts) {
    super(opt)
    if (opt.labelPosition === 'top') {
      this.el.classList.add('wok-ui-ext-form-label-top')
    } else if (opt.labelWidth) {
      // 仅 left 布局下设置表级 label 宽度；top 布局时保持默认，供局部 left 项回退
      this.el.style.setProperty(
        '--form-label-width',
        typeof opt.labelWidth === 'number' ? `${opt.labelWidth}px` : opt.labelWidth
      )
    }
    if (opt.labelBold) {
      this.el.classList.add('wok-ui-ext-form-label-bold')
    }
    if (opt.labelSize === 'small') {
      this.el.classList.add('wok-ui-ext-form-label-size-small')
    }
    if (opt.labelAlign === 'left') {
      this.el.classList.add('wok-ui-ext-form-label-align-left')
    }
  }
}
