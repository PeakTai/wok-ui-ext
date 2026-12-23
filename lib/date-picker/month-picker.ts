import { FormInput, getI18n, ValidateResult } from 'wok-ui'
import { DatePickerLayer } from './layer'
import { MonthPanel } from './month-panel'
import { compareYearMonth, datePickerSizeClass, DATE_PICKER_TRIGGER_CLASSES, formatYearMonth, startOfMonth, buildDatePickerTrigger } from './date-utils'

/**
 * 月份选择器。值为选中月份的 1 日（本地时间），未选择时为 undefined。
 */
export class MonthPicker extends FormInput {
  private value?: Date
  private panelYear: number
  private popup?: DatePickerLayer
  private triggerEl!: HTMLElement

  constructor(
    private readonly opts: {
      /** 初始值，任意日期都会归一化为该月 1 日 */
      value?: Date
      placeholder?: string
      /**
       * 尺寸，与 TextInput / Button 保持一致
       */
      size?: 'small' | 'default' | 'large'
      required?: boolean | string
      min?: Date | { min: Date; errMsg: string }
      max?: Date | { max: Date; errMsg: string }
      disabled?: boolean
      /** 自定义禁用某个月份，参数为该月 1 日 */
      disabledMonth?: (date: Date) => boolean
      onChange?: (date?: Date) => void
    }
  ) {
    super('wok-ui-ext-month-picker')
    this.value = opts.value ? startOfMonth(opts.value) : undefined
    this.panelYear = (this.value ?? new Date()).getFullYear()
    this.render()
  }

  /**
   * 清空后重新构建内容
   */
  private render(): void {
    this.empty()
    this.buildContent()
  }

  private buildContent(): void {
    this.addChild(
      buildDatePickerTrigger({
        classes: [...DATE_PICKER_TRIGGER_CLASSES, datePickerSizeClass(this.opts.size)],
        text: this.value ? formatYearMonth(this.value) : (this.opts.placeholder ?? '请选择月份'),
        hasValue: !!this.value,
        disabled: !!this.opts.disabled,
        onClick: () => {
          if (this.opts.disabled) return
          this.togglePopup()
        },
        onClear: () => this.setValue(undefined),
        onTrigger: el => {
          this.triggerEl = el
          el.setAttribute('role', 'combobox')
          el.setAttribute('aria-haspopup', 'dialog')
          el.setAttribute('aria-expanded', 'false')
          el.tabIndex = 0
        }
      })
    )
  }

  private togglePopup(): void {
    // 已打开则关闭
    if (this.popup) {
      this.popup.destroy()
      return
    }
    this.panelYear = (this.value ?? new Date()).getFullYear()

    const panel = new MonthPanel({
      year: this.panelYear,
      selectedMonth: () => this.value,
      today: new Date(),
      isDisabledMonth: date => this.isMonthDisabled(date),
      onSelect: date => this.selectMonth(date),
      onYearChange: year => {
        this.panelYear = year
      }
    })
    const popup = new DatePickerLayer({
      target: this.el,
      panels: [panel],
      onClose: () => {
        if (this.popup === popup) {
          this.popup = undefined
          this.triggerEl.setAttribute('aria-expanded', 'false')
        }
      }
    })
    this.popup = popup
    this.triggerEl.setAttribute('aria-expanded', 'true')
    popup.mount(document.body)
  }

  private selectMonth(date: Date): void {
    if (this.isMonthDisabled(date)) return

    this.value = startOfMonth(date)
    this.popup?.destroy()
    this.render()
    this.validate()
    this.opts.onChange?.(this.value)
  }

  /**
   * 判断某个月份是否被禁用（按“月”粒度比较 min / max）
   */
  private isMonthDisabled(date: Date): boolean {
    const month = startOfMonth(date)
    if (this.opts.min) {
      const minDate = this.opts.min instanceof Date ? this.opts.min : this.opts.min.min
      if (compareYearMonth(month, minDate) < 0) {
        return true
      }
    }
    if (this.opts.max) {
      const maxDate = this.opts.max instanceof Date ? this.opts.max : this.opts.max.max
      if (compareYearMonth(month, maxDate) > 0) {
        return true
      }
    }
    return this.opts.disabledMonth?.(month) ?? false
  }

  private validateResult(): ValidateResult {
    if (!this.value) {
      if (this.opts.required) {
        return {
          valid: false,
          msg:
            typeof this.opts.required === 'string'
              ? this.opts.required
              : getI18n().buildMsg('form-err-required')
        }
      }
      return { valid: true }
    }
    if (this.opts.min) {
      const minDate = this.opts.min instanceof Date ? this.opts.min : this.opts.min.min
      if (compareYearMonth(this.value, minDate) < 0) {
        return {
          valid: false,
          msg:
            this.opts.min instanceof Date
              ? getI18n().buildMsg('form-err-min', formatYearMonth(minDate))
              : this.opts.min.errMsg
        }
      }
    }
    if (this.opts.max) {
      const maxDate = this.opts.max instanceof Date ? this.opts.max : this.opts.max.max
      if (compareYearMonth(this.value, maxDate) > 0) {
        return {
          valid: false,
          msg:
            this.opts.max instanceof Date
              ? getI18n().buildMsg('form-err-max', formatYearMonth(maxDate))
              : this.opts.max.errMsg
        }
      }
    }
    return { valid: true }
  }

  validate(): boolean {
    const validateRes = this.validateResult()
    if (validateRes.valid) {
      this.triggerEl.classList.remove('invalid')
      this.hideInvalidFeedback()
    } else {
      this.triggerEl.classList.add('invalid')
      this.showInvalidFeedback(validateRes.msg)
    }
    return validateRes.valid
  }

  /**
   * 获取当前选中的月份（该月 1 日），未选择时为 undefined
   */
  getValue(): Date | undefined {
    return this.value
  }

  /**
   * 设置选中的月份（不会重新创建组件），并触发校验与 onChange；传 undefined 清空
   */
  setValue(date?: Date): void {
    this.value = date ? startOfMonth(date) : undefined
    this.popup?.destroy()
    this.render()
    this.validate()
    this.opts.onChange?.(this.value)
  }

  /**
   * 让选择器获得焦点
   */
  focus(): void {
    this.triggerEl?.focus()
  }

  override destroy(): void {
    this.popup?.destroy()
    super.destroy()
  }
}
