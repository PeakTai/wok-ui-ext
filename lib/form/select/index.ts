import { FormInput, getI18n, ValidateResult } from 'wok-ui'
import { FloatingLayer } from '../../floating-layer'
import { IconChevronDown } from '../../icons'
import './style.less'

export interface SelectOption {
  label: string
  value: string
  disabled?: boolean
}

export interface SelectOpts {
  /**
   * 尺寸，与 Button 保持一致
   */
  size?: 'small' | 'default' | 'large'
  /**
   * 必填
   */
  required?: boolean | string
  /**
   * 是否禁用
   */
  disabled?: boolean
  /**
   * 默认值
   */
  value?: string
  /**
   * 无选中值时显示的占位文案。设置后不会再默认选中第一个选项
   */
  placeholder?: string
  /**
   * 无障碍标签，无可见文本标签时用于说明用途
   */
  ariaLabel?: string
  /**
   * 选项
   */
  options: Array<SelectOption | string>
  /**
   * 变化监听
   * @param val
   */
  onChange?: (val: string) => void
}

/** 当前打开的 Select，全局同时只允许一个下拉层 */
let activeSelect: Select | null = null
let uidSeed = 0

/**
 * 下拉选项浮层。挂载到 body，定位、滚动跟随、外部点击/Esc 关闭由 FloatingLayer 负责。
 */
class SelectOptionLayer extends FloatingLayer {
  private readonly items: SelectOption[]
  private readonly itemEls: HTMLElement[] = []
  private readonly onPick: (index: number) => void
  private readonly onActiveChange?: (index: number) => void
  private activeIndex = -1

  constructor(opts: {
    target: HTMLElement
    items: SelectOption[]
    selectedValue: string
    onPick: (index: number) => void
    onActiveChange?: (index: number) => void
    onClose?: () => void
  }) {
    super({ target: opts.target, placement: 'bottomLeft', offset: 4, onClose: opts.onClose })
    this.el.classList.add('wok-ui-ext-select-layer')
    this.el.setAttribute('role', 'listbox')
    this.items = opts.items
    this.onPick = opts.onPick
    this.onActiveChange = opts.onActiveChange
    // 初始高亮：已选项（没有则第一项可选项）
    const selectedIndex = this.items.findIndex(item => item.value === opts.selectedValue)
    this.activeIndex = selectedIndex >= 0 ? selectedIndex : this.items.findIndex(item => !item.disabled)
  }

  protected buildContent(): void {
    const idBase = this.el.id
    this.items.forEach((item, index) => {
      this.addChild({
        tag: 'div',
        classNames: [
          'wok-ui-ext-select-option',
          item.value === this.__selectedValue ? 'selected' : '',
          item.disabled ? 'disabled' : ''
        ],
        attrs: {
          id: `${idBase}-option-${index}`,
          role: 'option',
          'aria-selected': item.value === this.__selectedValue ? 'true' : 'false',
          'aria-disabled': item.disabled ? 'true' : 'false'
        },
        innerText: item.label,
        postHandle: el => {
          this.itemEls[index] = el
          if (index === this.activeIndex) {
            el.classList.add('active')
          }
        },
        events: {
          mouseenter: () => this.setActiveIndex(index, false)
        },
        onClick: () => {
          if (!item.disabled) {
            this.onPick(index)
          }
        }
      })
    })
  }

  private __selectedValue = ''

  /** 记录选中值，供构建时标记 selected */
  setSelectedValue(value: string): void {
    this.__selectedValue = value
  }

  /** 挂载前的准备：设置 listbox id、最小宽度 */
  prepare(listboxId: string, minWidth: number): void {
    this.el.id = listboxId
    this.el.style.minWidth = `${minWidth}px`
  }

  /** 当前高亮项索引 */
  getActiveIndex(): number {
    return this.activeIndex
  }

  /**
   * 设置高亮项。
   * @param index 目标索引
   * @param scroll 是否滚动到可视区（键盘导航时为 true）
   */
  setActiveIndex(index: number, scroll = true): void {
    if (index < 0 || index >= this.items.length) return
    const prev = this.itemEls[this.activeIndex]
    prev?.classList.remove('active')
    this.activeIndex = index
    const el = this.itemEls[index]
    el?.classList.add('active')
    if (scroll) {
      el?.scrollIntoView({ block: 'nearest' })
    }
    this.onActiveChange?.(index)
  }

  /** 键盘上下移动高亮，跳过禁用项，循环 */
  moveActive(delta: 1 | -1): void {
    const len = this.items.length
    if (!len) return
    let next = this.activeIndex
    for (let i = 0; i < len; i++) {
      next = (next + delta + len) % len
      if (!this.items[next].disabled) {
        this.setActiveIndex(next)
        return
      }
    }
  }

  /** 确认当前高亮项 */
  confirm(): void {
    const item = this.items[this.activeIndex]
    if (item && !item.disabled) {
      this.onPick(this.activeIndex)
    }
  }
}

/**
 * 下拉选择。
 *
 * 采用「触发器 + FloatingLayer」实现，不使用浏览器原生 `<select>`：
 * - 下拉面板样式、位置、滚动完全可控，支持长选项自动省略、图形化箭头跟随主题色
 * - 支持键盘导航（↑/↓ 移动、Enter 确认、Esc 关闭）与基础 ARIA 语义
 * - 行为与 wok-ui Select 兼容：继承 FormInput，参与表单校验、显示校验反馈
 */
export class Select extends FormInput {
  private readonly uid = `wok-ui-ext-select-${uidSeed++}`
  private layer: SelectOptionLayer | null = null
  private triggerEl!: HTMLElement
  private labelEl!: HTMLElement
  private readonly options: SelectOption[]
  private value: string

  constructor(private readonly opts: SelectOpts) {
    super('wok-ui-ext-select')
    // 与其它 ext 输入组件一致，标记 FormInput 根节点以统一校验反馈样式
    this.el.classList.add('wok-ui-ext-form-input')
    this.options = opts.options.map(opt =>
      typeof opt === 'string' ? { label: opt, value: opt } : opt
    )
    // 与原生 select 行为对齐：未传 value 时默认选中第一项；指定 placeholder 时不默认选中
    this.value =
      opts.value ?? (opts.placeholder ? '' : (this.options[0]?.value ?? ''))
    this.buildTrigger()
  }

  private buildTrigger(): void {
    const sizeClass = this.opts.size && this.opts.size !== 'default' ? `wok-ui-ext-${this.opts.size}` : ''
    const classNames = ['wok-ui-ext-select-trigger', 'wok-ui-ext-form-control']
    if (sizeClass) classNames.push(sizeClass)
    if (this.opts.disabled) classNames.push('disabled')

    this.addChild({
      classNames,
      attrs: {
        role: 'combobox',
        tabindex: this.opts.disabled ? '-1' : '0',
        'aria-haspopup': 'listbox',
        'aria-expanded': 'false',
        'aria-controls': `${this.uid}-listbox`
      },
      children: [
        {
          classNames: 'wok-ui-ext-select-label',
          postHandle: el => {
            this.labelEl = el
          }
        },
        new IconChevronDown()
      ],
      postHandle: el => {
        this.triggerEl = el
        if (this.opts.ariaLabel) {
          el.setAttribute('aria-label', this.opts.ariaLabel)
        }
      },
      onClick: () => {
        if (!this.opts.disabled) this.toggle()
      }
    })

    this.triggerEl.addEventListener('keydown', e => this.handleKeydown(e))
    this.updateDisplay()
  }

  private updateDisplay(): void {
    const matched = this.options.find(opt => opt.value === this.value)
    const text = matched ? matched.label : this.opts.placeholder || ''
    this.labelEl.innerText = text
    this.triggerEl.classList.toggle('placeholder', !matched)
  }

  private toggle(): void {
    if (this.layer) {
      this.layer.destroy()
      return
    }
    if (activeSelect && activeSelect !== this) {
      activeSelect.closeLayer()
    }
    this.openLayer()
  }

  private closeLayer(): void {
    this.layer?.destroy()
  }

  private openLayer(): void {
    const layer = new SelectOptionLayer({
      target: this.triggerEl,
      items: this.options,
      selectedValue: this.value,
      onPick: index => this.pick(index),
      onActiveChange: index => {
        this.triggerEl.setAttribute('aria-activedescendant', `${this.uid}-option-${index}`)
      },
      onClose: () => {
        if (this.layer === layer) {
          this.layer = null
          this.triggerEl.classList.remove('open')
          this.triggerEl.setAttribute('aria-expanded', 'false')
          this.triggerEl.removeAttribute('aria-activedescendant')
          if (activeSelect === this) activeSelect = null
        }
      }
    })
    // 下拉层 id、选中值、最小宽度与触发器一致
    layer.prepare(`${this.uid}-listbox`, this.triggerEl.offsetWidth)
    layer.setSelectedValue(this.value)
    this.layer = layer
    activeSelect = this
    this.triggerEl.classList.add('open')
    this.triggerEl.setAttribute('aria-expanded', 'true')
    layer.mount(document.body)
  }

  private pick(index: number): void {
    const opt = this.options[index]
    if (!opt || opt.disabled) return
    this.value = opt.value
    this.updateDisplay()
    this.closeLayer()
    this.validate()
    this.opts.onChange?.(opt.value)
  }

  private handleKeydown(e: KeyboardEvent): void {
    if (this.opts.disabled) return
    if (!this.layer) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        this.toggle()
      }
      return
    }
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        this.layer.moveActive(1)
        break
      case 'ArrowUp':
        e.preventDefault()
        this.layer.moveActive(-1)
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        this.layer.confirm()
        break
      case 'Escape':
        e.preventDefault()
        this.layer.destroy()
        break
      case 'Tab':
        this.layer.destroy()
        break
      default:
        break
    }
  }

  private __validate(val: string): ValidateResult {
    if (this.opts.required) {
      if (!val) {
        return {
          valid: false,
          msg:
            typeof this.opts.required === 'string'
              ? this.opts.required
              : getI18n().buildMsg('form-err-required')
        }
      }
    }
    return { valid: true }
  }

  validate(): boolean {
    const validateRes = this.__validate(this.value)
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

  /** 获取当前值 */
  getValue(): string {
    return this.value
  }

  setDisabled(disabled: boolean): void {
    this.opts.disabled = disabled
    this.triggerEl.classList.toggle('disabled', disabled)
    this.triggerEl.setAttribute('tabindex', disabled ? '-1' : '0')
    if (disabled) {
      this.closeLayer()
    }
  }

  override destroy(): void {
    this.closeLayer()
    super.destroy()
  }
}
