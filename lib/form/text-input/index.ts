import { TextInput as WokUiTextInput, TextInputOpts as WokUiTextInputOpts } from 'wok-ui'
import './style.less'

/** ext 尺寸档位，与 Button 保持一致 */
export type FormControlSize = 'small' | 'default' | 'large'

/**
 * 将 ext 尺寸映射为 wok-ui 的尺寸参数（wok-ui 只有 sm / default / lg）
 */
export function toWokUiSize(size?: FormControlSize): 'sm' | 'lg' | undefined {
  return size === 'small' ? 'sm' : size === 'large' ? 'lg' : undefined
}

/**
 * 把 wok-ui 输入元素的外观切换为 wok-ui-ext 样式：
 * 覆盖类名、移除 wok-ui 基于 getSize() 设置的字体变量、追加尺寸 class。
 * TextInput / NumberInput 共用，避免重复。
 */
export function applyFormControlSkin(
  input: HTMLInputElement | HTMLTextAreaElement,
  size?: FormControlSize
): void {
  // 给 FormInput 根节点打标记，用于统一 ext 输入的校验反馈样式
  input.parentElement?.classList.add('wok-ui-ext-form-input')
  // 彻底覆盖类名，丢弃 wok-ui 的 .wok-ui-input 样式
  input.className = 'wok-ui-ext-form-control'
  // 移除 wok-ui 基于 getSize() 设置的字号变量
  input.style.removeProperty('--input-font-size')
  // 尺寸 class，与 Button 的 .wok-ui-ext-small / .wok-ui-ext-large 完全一致
  if (size && size !== 'default') {
    input.classList.add(`wok-ui-ext-${size}`)
  }
}

export interface TextInputOpts extends Omit<WokUiTextInputOpts, 'size'> {
  /**
   * 尺寸，与 wok-ui-ext 的 Button 保持完全一致：
   * small（--padding-xxs / --padding-sm + --font-size-xs）、
   * default（--padding-xs / --padding-md + --font-size-small）、
   * large（--padding-sm / --padding-lg + --font-size-body）
   */
  size?: FormControlSize
}

/**
 * 文本输入框
 *
 * 完整继承 wok-ui 的 `TextInput`（输入法组合、必填 / 长度 / 自定义校验、失焦、自动聚焦、
 * 禁用等行为全部复用），仅在构造完成后覆盖内部 `<input>` 的外观类名，
 * 从而使用 wok-ui-ext 的样式，并与 Button 的尺寸档位完全对齐。
 */
export class TextInput extends WokUiTextInput {
  constructor(opts: TextInputOpts) {
    super({
      ...opts,
      size: toWokUiSize(opts.size)
    })
    applyFormControlSkin(this.input, opts.size)
  }

  /**
   * 设置输入值（无需重新渲染组件），并触发 onChange 与校验
   */
  setValue(value: string): void {
    this.input.value = value
    this.input.dispatchEvent(new Event('input'))
  }
}
