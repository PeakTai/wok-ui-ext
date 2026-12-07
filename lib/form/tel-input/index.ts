import { TelInput as WokUiTelInput, TextInputOpts as WokUiTextInputOpts } from 'wok-ui'
import { applyFormControlSkin, FormControlSize, toWokUiSize } from '../text-input'

export interface TelInputOpts extends Omit<WokUiTextInputOpts, 'size'> {
  /**
   * 尺寸，与 wok-ui-ext 的 Button 保持一致
   */
  size?: FormControlSize
}

/**
 * 电话号码输入框
 *
 * 继承 wok-ui 的 `TelInput`（输入时移动端会弹出数字键盘），
 * 构造后把内部 `<input>` 的外观切换为 wok-ui-ext 样式，与 TextInput、Button 尺寸对齐。
 */
export class TelInput extends WokUiTelInput {
  constructor(opts: TelInputOpts) {
    super({
      ...opts,
      size: toWokUiSize(opts.size)
    })
    applyFormControlSkin(this.input, opts.size)
  }
}
