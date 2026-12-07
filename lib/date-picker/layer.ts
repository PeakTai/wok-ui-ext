import { Module, SubModulesOpt } from 'wok-ui'
import { FloatingLayer } from '../floating-layer'
import './style.less'

/**
 * 浮层内面板需要实现的最小接口
 */
export interface DatePanel extends Module {
  refresh(): void
  /** 范围选择时的 hover 预览，月份面板无需实现 */
  setHoveredDate?(hovered: Date | undefined): void
}

/**
 * 日期选择浮层。挂载到 body，由 FloatingLayer 提供定位、滚动跟随、自动关闭。
 * 单选包含一个日历面板，范围选择包含两个；日期时间选择可以在底部追加时间栏。
 */
export class DatePickerLayer extends FloatingLayer {
  private readonly panels: DatePanel[]
  private readonly footer?: SubModulesOpt

  constructor(opts: {
    target: HTMLElement
    panels: DatePanel[]
    /** 面板下方追加的内容，如时间选择栏 */
    footer?: SubModulesOpt
    onClose?: () => void
  }) {
    super({ target: opts.target, placement: 'bottomLeft', offset: 6, onClose: opts.onClose })
    this.el.classList.add('wok-ui-ext-date-picker-popup')
    if (opts.panels.length > 1) {
      this.el.classList.add('wok-ui-ext-date-range-popup')
    }
    this.panels = opts.panels
    this.footer = opts.footer
  }

  protected buildContent(): void {
    if (this.panels.length > 1) {
      this.panels.forEach(panel => {
        this.addChild({
          classNames: 'wok-ui-ext-date-range-panel',
          children: panel
        })
      })
    } else {
      this.addChild(this.panels[0])
    }
    if (this.footer) {
      this.addChild(this.footer)
    }
  }

  /** 重绘面板，用于切换月份等需要整体重新构建内容的场景 */
  refresh(): void {
    this.panels.forEach(p => p.refresh())
  }

  /** 局部更新每个面板的 hover 预览 class */
  setHoveredDate(hovered: Date | undefined): void {
    this.panels.forEach(p => p.setHoveredDate?.(hovered))
  }
}
