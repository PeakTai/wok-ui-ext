import { FullRenderingModule, SubModulesOpt } from 'wok-ui'
import { IconAngleLeft, IconAngleRight } from '../icons'
import { formatYear, formatYearMonth } from './date-utils'

/**
 * 月份选择面板。
 * 头部显示年份并支持左右切换年，内容为 2 列 × 6 行的月份网格。
 */
export class MonthPanel extends FullRenderingModule {
  private year: number
  private readonly selectedMonth: () => Date | undefined
  private readonly today: Date
  private readonly isDisabledMonth: (date: Date) => boolean
  private readonly onSelect: (date: Date) => void
  private readonly onYearChange?: (year: number) => void

  constructor(opts: {
    year: number
    /** 当前选中的月份，返回该月 1 日 */
    selectedMonth?: () => Date | undefined
    today?: Date
    isDisabledMonth?: (date: Date) => boolean
    onSelect: (date: Date) => void
    onYearChange?: (year: number) => void
  }) {
    super('wok-ui-ext-month-panel')
    this.year = opts.year
    this.selectedMonth = opts.selectedMonth ?? (() => undefined)
    this.today = opts.today ?? new Date()
    this.isDisabledMonth = opts.isDisabledMonth ?? (() => false)
    this.onSelect = opts.onSelect
    this.onYearChange = opts.onYearChange
    this.render()
  }

  protected buildContent(): void {
    this.addChild(this.buildHeader())
    this.addChild(this.buildGrid())
  }

  private buildHeader(): SubModulesOpt {
    return {
      classNames: 'wok-ui-ext-calendar-header',
      children: [
        {
          classNames: 'wok-ui-ext-calendar-nav-group',
          children: [
            {
              classNames: 'wok-ui-ext-calendar-nav-btn',
              children: new IconAngleLeft(),
              onClick: () => this.goToPrevYear()
            }
          ]
        },
        {
          classNames: 'wok-ui-ext-calendar-month-label',
          children: formatYear(new Date(this.year, 0, 1))
        },
        {
          classNames: 'wok-ui-ext-calendar-nav-group',
          children: [
            {
              classNames: 'wok-ui-ext-calendar-nav-btn',
              children: new IconAngleRight(),
              onClick: () => this.goToNextYear()
            }
          ]
        }
      ]
    }
  }

  private buildGrid(): SubModulesOpt {
    const selected = this.selectedMonth()
    return {
      classNames: 'wok-ui-ext-month-grid',
      children: add => {
        for (let month = 0; month < 12; month++) {
          const date = new Date(this.year, month, 1)
          const classNames = ['wok-ui-ext-month-cell']
          if (selected && selected.getFullYear() === this.year && selected.getMonth() === month) {
            classNames.push('selected')
          }
          if (this.today.getFullYear() === this.year && this.today.getMonth() === month) {
            classNames.push('current')
          }
          const disabled = this.isDisabledMonth(date)
          if (disabled) {
            classNames.push('disabled')
          }
          add({
            classNames,
            children: formatYearMonth(date),
            onClick: disabled ? undefined : () => this.onSelect(date)
          })
        }
      }
    }
  }

  private goToPrevYear(): void {
    this.year -= 1
    this.render()
    this.onYearChange?.(this.year)
  }

  private goToNextYear(): void {
    this.year += 1
    this.render()
    this.onYearChange?.(this.year)
  }

  /**
   * 重新渲染面板
   */
  refresh(): void {
    this.render()
  }
}
