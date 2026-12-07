import { PasswordInput as WokUiPasswordInput, TextInputOpts as WokUiTextInputOpts } from 'wok-ui'
import { applyFormControlSkin, FormControlSize, toWokUiSize } from '../text-input'

export interface PasswordInputOpts extends Omit<WokUiTextInputOpts, 'size'> {
  /**
   * 尺寸，与 wok-ui-ext 的 Button 保持一致
   */
  size?: FormControlSize
}

/**
 * 密码输入框
 *
 * 继承 wok-ui 的 `PasswordInput`（输入内容以圆点隐藏），
 * 构造后把内部 `<input>` 的外观切换为 wok-ui-ext 样式，与 TextInput、Button 尺寸对齐。
 */
export class PasswordInput extends WokUiPasswordInput {
  constructor(opts: PasswordInputOpts) {
    super({
      ...opts,
      size: toWokUiSize(opts.size)
    })
    applyFormControlSkin(this.input, opts.size)
  }
}
