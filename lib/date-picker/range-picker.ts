import { FormInput, getI18n, ValidateResult } from 'wok-ui'
import { CalendarPanel } from './calendar-panel'
import { DatePickerLayer } from './layer'
import { formatDate, compareDate, addMonths, combineDateConstraints, datePickerSizeClass, DATE_PICKER_TRIGGER_CLASSES, buildDatePickerTrigger } from './date-utils'

export type DateRange = [Date, Date]

export class DateRangePicker extends FormInput {
  private value?: DateRange
  /** 是否已选好开始日期、正在等待选择结束日期 */
  private picking = false
  private hoveredDate?: Date
  private popup?: DatePickerLayer
  private triggerEl!: HTMLElement

  constructor(
    private readonly opts: {
      value?: DateRange
      placeholder?: string
      /**
       * 尺寸，与 TextInput / Button 保持一致
       */
      size?: 'small' | 'default' | 'large'
      required?: boolean | string
      min?: Date | { min: Date; errMsg: string }
      max?: Date | { max: Date; errMsg: string }
      disabled?: boolean
      disabledDate?: (date: Date) => boolean
      onChange?: (range?: DateRange) => void
    }
  ) {
    super('wok-ui-ext-date-range-picker')
    this.el.classList.add('wok-ui-ext-date-picker')
    this.value = opts.value
    this.render()
  }

  /**
   * 清空后重新构建内容
   */
  private render(): void {
    this.empty()
    this.addChild(
      buildDatePickerTrigger({
        classes: [...DATE_PICKER_TRIGGER_CLASSES, datePickerSizeClass(this.opts.size)],
        text: this.rangeText(),
        hasValue: !!this.value,
        disabled: !!this.opts.disabled,
        onClick: () => {
          if (this.opts.disabled) return
          this.togglePopup()
        },
        onClear: () => this.clear(),
        onTrigger: el => {
          this.triggerEl = el
        }
      })
    )
  }

  /**
   * 清空已选范围：关闭弹层、重置选择状态、刷新显示、触发校验与 onChange
   */
  private clear(): void {
    this.value = undefined
    this.picking = false
    this.hoveredDate = undefined
    this.popup?.destroy()
    this.render()
    this.validate()
    this.opts.onChange?.(undefined)
  }

  private rangeText(): string {
    if (!this.value) {
      return this.opts.placeholder ?? '请选择日期范围'
    }
    const [start, end] = this.value
    if (this.picking) {
      return `${formatDate(start)} ~ 结束日期`
    }
    return `${formatDate(start)} ~ ${formatDate(end)}`
  }

  private togglePopup(): void {
    if (this.popup) {
      this.popup.destroy()
      return
    }
    this.hoveredDate = undefined
    this.picking = false
    const valueOnOpen = this.value

    const today = new Date()
    // 选择过程中只高亮已选的开始日期，便于 hover 预览剩余范围
    const selected = () => (this.picking && this.value ? [this.value[0]] : (this.value ?? []))
    const target = this.value?.[0] ?? today
    const leftYear = target.getFullYear()
    const leftMonth = target.getMonth()
    const rightDate = addMonths(new Date(leftYear, leftMonth, 1), 1)
    const disabledDate = combineDateConstraints(this.opts.min, this.opts.max, this.opts.disabledDate)

    const buildPanel = (year: number, month: number) =>
      new CalendarPanel({
        year,
        month,
        selectedDates: selected,
        today,
        disabledDate,
        onDayClick: date => this.handleDayClick(date, disabledDate),
        onDayHover: date => {
          this.hoveredDate = date
          this.popup?.setHoveredDate(date)
        },
        onMonthChange: () => {}
      })

    // 两个面板并排需要约 610px，窄屏放不下时只渲染一个面板，通过面板上的翻月/翻年按钮切换月份
    const panels =
      window.innerWidth < 640
        ? [buildPanel(leftYear, leftMonth)]
        : [buildPanel(leftYear, leftMonth), buildPanel(rightDate.getFullYear(), rightDate.getMonth())]
    const popup = new DatePickerLayer({
      target: this.el,
      panels,
      onClose: () => {
        if (this.popup !== popup) {
          return
        }
        this.popup = undefined
        this.hoveredDate = undefined
        // 未选完结束日期就关闭弹层，放弃这次选择，回到打开前的范围
        if (this.picking) {
          this.picking = false
          this.value = valueOnOpen
          this.render()
        }
      }
    })
    this.popup = popup
    popup.mount(document.body)
  }

  private handleDayClick(date: Date, disabledDate: (date: Date) => boolean): void {
    if (disabledDate(date)) return

    if (!this.picking) {
      // 选择开始日期；若已有完整范围，则从新的开始日期重新选择
      this.value = [date, date]
      this.picking = true
      this.hoveredDate = date
      this.render()
      this.popup?.refresh()
      this.popup?.setHoveredDate(date)
      return
    }

    const start = this.value ? this.value[0] : date
    this.value = compareDate(date, start) < 0 ? [date, start] : [start, date]
    this.picking = false
    this.hoveredDate = undefined
    this.popup?.destroy()
    this.render()
    this.validate()
    this.opts.onChange?.(this.value)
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
    const [start, end] = this.value
    if (this.opts.min) {
      const minDate = this.opts.min instanceof Date ? this.opts.min : this.opts.min.min
      if (compareDate(start, minDate) < 0) {
        return {
          valid: false,
          msg:
            this.opts.min instanceof Date
              ? getI18n().buildMsg('form-err-min', formatDate(minDate))
              : this.opts.min.errMsg
        }
      }
    }
    if (this.opts.max) {
      const maxDate = this.opts.max instanceof Date ? this.opts.max : this.opts.max.max
      if (compareDate(end, maxDate) > 0) {
        return {
          valid: false,
          msg:
            this.opts.max instanceof Date
              ? getI18n().buildMsg('form-err-max', formatDate(maxDate))
              : this.opts.max.errMsg
        }
      }
    }
    return { valid: true }
  }

  validate(): boolean {
    const validateRes = this.validateResult()
    // 根据是否有效，显示反馈信息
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
   * 获取当前选中的日期范围，未选择时为 undefined
   */
  getValue(): DateRange | undefined {
    return this.value
  }

  /**
   * 设置选中的日期范围（不会重新创建组件），并触发校验与 onChange；传 undefined 清空
   */
  setValue(range?: DateRange): void {
    this.value = range
    this.picking = false
    this.hoveredDate = undefined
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
