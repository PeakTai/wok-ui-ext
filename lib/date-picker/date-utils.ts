import { ConvertibleModule, getI18n, SubModulesOpt } from 'wok-ui'
import type { FormControlSize } from '../form/text-input'
import { IconTimes } from '../icons'

/**
 * 日期选择器触发器的尺寸 class，尺寸档位与 TextInput / Button 一致
 */
export function datePickerSizeClass(size?: FormControlSize): string {
  return size && size !== 'default' ? `wok-ui-ext-date-picker-trigger--${size}` : ''
}

/**
 * 日期选择器触发器的基础类名：
 * 复用表单控件外观基类，使校验反馈样式（.wok-ui-ext-form-control ~ .invalid-feedback / .wok-ui-invalid-feedback）自动生效
 */
export const DATE_PICKER_TRIGGER_CLASSES = [
  'wok-ui-ext-form-control',
  'wok-ui-ext-date-picker-trigger'
]

/**
 * 归一化为当月 1 日 00:00
 */
export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

/**
 * 按月比较两个日期：返回负数表示 a 所在月份早于 b，0 表示同月，正数表示晚于
 */
export function compareYearMonth(a: Date, b: Date): number {
  return (a.getFullYear() - b.getFullYear()) * 12 + (a.getMonth() - b.getMonth())
}

/**
 * 按当前 i18n 语言格式化年月，如「2026年12月」「December 2026」
 */
export function formatYearMonth(date: Date): string {
  return new Intl.DateTimeFormat(getI18n().getLang(), {
    year: 'numeric',
    month: 'long'
  }).format(date)
}

/**
 * 按当前 i18n 语言格式化年份，如「2026年」「2026」
 */
export function formatYear(date: Date): string {
  return new Intl.DateTimeFormat(getI18n().getLang(), { year: 'numeric' }).format(date)
}

/**
 * 获取指定年月的天数
 */
export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

/**
 * 获取指定年月第一天是星期几（0=周日, 6=周六）
 */
export function getFirstDayOfWeek(year: number, month: number): number {
  return new Date(year, month, 1).getDay()
}

/**
 * 判断两个日期是否是同一天
 */
export function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate()
}

/**
 * 判断 date 是否在 [start, end] 范围内（含边界）
 */
export function isDateInRange(date: Date, start: Date, end: Date): boolean {
  const t = date.getTime()
  return t >= start.getTime() && t <= end.getTime()
}

/**
 * 比较两个日期：返回负数表示 a < b，0 表示相等，正数表示 a > b
 */
export function compareDate(a: Date, b: Date): number {
  return a.getTime() - b.getTime()
}

/**
 * 日期增加/减少月份
 */
export function addMonths(date: Date, n: number): Date {
  const d = new Date(date)
  d.setMonth(d.getMonth() + n)
  return d
}

/**
 * 格式化日期为 yyyy-MM-dd
 */
export function formatDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * 格式化日期时间为 yyyy-MM-dd HH:mm
 */
export function formatDateTime(date: Date): string {
  const h = String(date.getHours()).padStart(2, '0')
  const m = String(date.getMinutes()).padStart(2, '0')
  return `${formatDate(date)} ${h}:${m}`
}

/**
 * 取日期的零时（丢弃时分秒）
 */
export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/**
 * 用指定日期 + 时分组合出一个新的 Date
 */
export function setTime(date: Date, hour: number, minute: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour, minute)
}

/**
 * 格式化日期为 yyyy年M月d日
 */
export function formatDateCN(date: Date): string {
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`
}

/**
 * 将 min / max / disabledDate 合并为一个统一的日期禁用回调。
 * min 和 max 支持传 Date 或带错误信息的对象。
 */
export function combineDateConstraints(
  min?: Date | { min: Date; errMsg: string },
  max?: Date | { max: Date; errMsg: string },
  disabledDate?: (date: Date) => boolean
): (date: Date) => boolean {
  const minDate = min instanceof Date ? min : min?.min
  const maxDate = max instanceof Date ? max : max?.max
  return (date: Date) => {
    if (minDate && compareDate(date, minDate) < 0) return true
    if (maxDate && compareDate(date, maxDate) > 0) return true
    return disabledDate?.(date) ?? false
  }
}

/**
 * 解析 yyyy-MM-dd 字符串为 Date
 */
export function parseDate(str: string): Date | null {
  const match = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)
  if (!match) return null
  const d = new Date(+match[1], +match[2] - 1, +match[3])
  if (isNaN(d.getTime())) return null
  return d
}

/**
 * 生成日历网格数据，固定 42 个格子（6行×7列）
 */
export interface CalendarDay {
  date: Date
  /** 该日期实际所属的月份（可能与当前视图月份不同） */
  month: number
  day: number
  /** 是否属于当前视图月份 */
  isCurrentMonth: boolean
}

export function getCalendarDays(year: number, month: number): CalendarDay[] {
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfWeek(year, month)
  const days: CalendarDay[] = []

  // 填充上月末尾
  const prevMonthDays = getDaysInMonth(year, month - 1) // month-1 可能为 -1，但 Date 会自动处理
  const prevMonth = month === 0 ? 11 : month - 1
  const prevYear = month === 0 ? year - 1 : year
  for (let i = firstDay - 1; i >= 0; i--) {
    const day = prevMonthDays - i
    days.push({
      date: new Date(prevYear, prevMonth, day),
      month: prevMonth,
      day,
      isCurrentMonth: false
    })
  }

  // 当月
  for (let d = 1; d <= daysInMonth; d++) {
    days.push({
      date: new Date(year, month, d),
      month,
      day: d,
      isCurrentMonth: true
    })
  }

  // 填充下月开头
  const remaining = 42 - days.length
  const nextMonth = month === 11 ? 0 : month + 1
  const nextYear = month === 11 ? year + 1 : year
  for (let d = 1; d <= remaining; d++) {
    days.push({
      date: new Date(nextYear, nextMonth, d),
      month: nextMonth,
      day: d,
      isCurrentMonth: false
    })
  }

  return days
}

/** 中文星期缩写 */
export const WEEK_DAYS = ['日', '一', '二', '三', '四', '五', '六']

/** 中文月份名 */
export const MONTH_NAMES = [
  '1月', '2月', '3月', '4月', '5月', '6月',
  '7月', '8月', '9月', '10月', '11月', '12月'
]

/**
 * 构建日期类组件共用的触发器：左侧文本 + 右侧清除按钮
 * （清除按钮仅在 hasValue 且未禁用时渲染）
 */
export function buildDatePickerTrigger(opts: {
  classes: string[]
  text: string
  hasValue: boolean
  disabled: boolean
  onClick: () => void
  onClear: () => void
  onTrigger?: (el: HTMLElement) => void
}): SubModulesOpt {
  const children: ConvertibleModule[] = [
    {
      tag: 'span',
      classNames: 'wok-ui-ext-date-picker-text',
      innerText: opts.text
    }
  ]
  if (opts.hasValue && !opts.disabled) {
    children.push({
      tag: 'span',
      classNames: 'wok-ui-ext-date-picker-clear',
      children: new IconTimes(),
      onClick: (e: MouseEvent) => {
        e.stopPropagation()
        opts.onClear()
      }
    })
  }
  return {
    classNames: [
      ...opts.classes,
      opts.disabled ? 'disabled' : '',
      opts.hasValue ? '' : 'placeholder'
    ],
    children,
    onClick: opts.onClick,
    postHandle: el => opts.onTrigger?.(el)
  }
}
