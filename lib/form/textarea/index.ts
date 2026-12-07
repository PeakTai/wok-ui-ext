import { TextArea as WokUiTextArea, TextAreaOpts as WokUiTextAreaOpts } from 'wok-ui'
import { applyFormControlSkin, FormControlSize, toWokUiSize } from '../text-input'
import './style.less'

export interface TextAreaOpts extends Omit<WokUiTextAreaOpts, 'size'> {
  /**
   * 尺寸，与 wok-ui-ext 的 Button 保持一致
   */
  size?: FormControlSize
}

/**
 * 多行文本输入框
 *
 * 继承 wok-ui 的 `TextArea`（行数、自动高度、必填 / 长度校验、输入法组合、禁用等行为全部复用），
 * 构造后把内部 `<textarea>` 的外观切换为 wok-ui-ext 样式，与 TextInput、Button 尺寸对齐。
 */
export class TextArea extends WokUiTextArea {
  constructor(opts: TextAreaOpts) {
    super({
      ...opts,
      size: toWokUiSize(opts.size)
    })
    const textarea = this.el.querySelector('textarea')
    if (textarea) {
      applyFormControlSkin(textarea, opts.size)
      textarea.classList.add('wok-ui-ext-textarea')
    }
  }
}
