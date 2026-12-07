import { DivModule } from 'wok-ui'
import { Select } from '../form/select'

/**
 * 时间选择控件：小时 + 分钟两个下拉框，下拉框复用 ext Select。
 */
export class TimePanel extends DivModule {
  private hourSelect!: Select
  private minuteSelect!: Select

  constructor(
    private readonly opts: {
      hour: number
      minute: number
      /** 分钟间隔，默认 1 */
      minuteStep?: number
      onChange?: (hour: number, minute: number) => void
    }
  ) {
    super('wok-ui-ext-time-panel')
    const step = opts.minuteStep ?? 1
    const hours = Array.from({ length: 24 }, (_, h) => h)
    const minutes: number[] = []
    for (let m = 0; m < 60; m += step) {
      minutes.push(m)
    }

    this.hourSelect = new Select({
      ariaLabel: '小时',
      options: hours.map(h => ({ label: TimePanel.pad(h), value: String(h) })),
      value: String(opts.hour),
      onChange: () => this.emitChange()
    })
    this.minuteSelect = new Select({
      ariaLabel: '分钟',
      options: minutes.map(m => ({ label: TimePanel.pad(m), value: String(m) })),
      // 目标值可能与 minuteStep 不对齐，回落到首个选项
      value: String(minutes.includes(opts.minute) ? opts.minute : (minutes[0] ?? 0)),
      onChange: () => this.emitChange()
    })

    this.addChild(
      this.hourSelect,
      { classNames: 'wok-ui-ext-time-separator', children: ':' },
      this.minuteSelect
    )
  }

  getValue(): { hour: number; minute: number } {
    return {
      hour: Number(this.hourSelect.getValue()),
      minute: Number(this.minuteSelect.getValue())
    }
  }

  private emitChange(): void {
    const { hour, minute } = this.getValue()
    this.opts.onChange?.(hour, minute)
  }

  private static pad(n: number): string {
    return String(n).padStart(2, '0')
  }
}
