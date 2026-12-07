import {
  NumberInput as WokUiNumberInput,
  NumberInputOpts as WokUiNumberInputOpts
} from 'wok-ui'
import { applyFormControlSkin, FormControlSize, toWokUiSize } from '../text-input'

export interface NumberInputOpts extends Omit<WokUiNumberInputOpts, 'size'> {
  /**
   * 尺寸，与 wok-ui-ext 的 Button 保持一致
   */
  size?: FormControlSize
}

/**
 * 数字输入框
 *
 * 继承 wok-ui 的 `NumberInput`（最大值 / 最小值 / 步长 / 校验等行为全部复用），
 * 构造后把内部 `<input>` 的外观切换为 wok-ui-ext 样式，与 TextInput、Button 尺寸对齐。
 */
export class NumberInput extends WokUiNumberInput {
  constructor(opts: NumberInputOpts) {
    super({
      ...opts,
      size: toWokUiSize(opts.size)
    })
    applyFormControlSkin(this.input, opts.size)
  }

  /**
   * 设置数值（无需重新渲染组件），并触发 onChange 与校验；传 `undefined` 清空输入
   */
  setValue(value?: number): void {
    this.input.value = value == null ? '' : `${value}`
    this.input.dispatchEvent(new Event('input'))
  }
}
