import { Module } from 'wok-ui'
import { IconInput, IconCircleNotch, resolveIcon } from '../icons'
import './style.less'

/**
 * 按钮尺寸
 */
export type ButtonSize = 'small' | 'default' | 'large'

/**
 * 按钮类型
 */
export type ButtonType =
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'default'
  | 'secondary'
  | 'dashed'
  | 'ghost'

const SIZE_CLASSES = ['wok-ui-ext-small', 'wok-ui-ext-default', 'wok-ui-ext-large']
const TYPE_CLASSES = [
  'wok-ui-ext-primary',
  'wok-ui-ext-success',
  'wok-ui-ext-warning',
  'wok-ui-ext-danger',
  'wok-ui-ext-default',
  'wok-ui-ext-secondary',
  'wok-ui-ext-dashed',
  'wok-ui-ext-ghost'
]

/**
 * 按钮参数。
 * icon 与 text 至少需要传一个：
 * - 只传 icon：纯图标按钮
 * - 只传 text：文本按钮
 * - 都传：图标 + 文本按钮
 */
export type ButtonOpts = {
  size?: ButtonSize
  type?: ButtonType
  ariaLabel?: string
  classNames?: string[]
  attrs?: Record<string, string>
  disabled?: boolean
  loading?: boolean
  formType?: 'submit' | 'reset'
  onClick?: (evt: MouseEvent) => void
  block?: boolean
} & ({ icon: IconInput; text?: string } | { icon?: IconInput; text: string })

/**
 * 按钮
 *
 * 支持在运行时通过 `setText` / `setIcon` / `setDisabled` / `setType` / `setSize` /
 * `setBlock` / `setLoading` / `setAriaLabel` / `setOnClick` 局部修改按钮，
 * 无需重新创建或重新渲染整个按钮。
 */
export class Button extends Module {
  private get btn(): HTMLButtonElement {
    return this.el as HTMLButtonElement
  }
  private size?: ButtonSize
  private type?: ButtonType
  private block: boolean
  private disabled: boolean
  private loading: boolean
  private text?: string
  private icon?: IconInput
  private readonly iconContainer: HTMLElement
  private readonly loadingContainer: HTMLElement
  private readonly textContainer: HTMLElement
  private onClickHandler?: (evt: MouseEvent) => void

  /**
   * 按钮组件
   * @param opts
   * @param opts.size 按钮大小
   * @param opts.type 按钮类型：
   * primary 主要按钮，作用是触发主要操作；
   * success 成功按钮，作用是表示成功操作；
   * warning 警告按钮，作用是表示警告操作；
   * danger 危险按钮，作用是表示危险操作；
   * default 默认按钮，作用是表示普通操作；
   * secondary 次要按钮，作用是表示次要操作。
   * @param opts.disabled 是否禁用
   * @param opts.loading 是否处于加载态，加载态下自动禁用并显示旋转图标
   * @param opts.formType 表单类型
   * @param opts.icon 按钮图标
   * @param opts.text 按钮文本，不传且传入了 icon 时为纯图标按钮
   * @param opts.ariaLabel 无障碍标签，纯图标按钮推荐传入
   * @param opts.classNames 附加到按钮元素的自定义 class
   * @param opts.attrs 附加到按钮元素的自定义属性（如 aria-*、data-*）
   */
  constructor(opts: ButtonOpts) {
    const el = document.createElement('button')
    super(el)
    this.size = opts.size
    this.type = opts.type
    this.block = !!opts.block
    this.disabled = !!opts.disabled
    this.loading = !!opts.loading
    this.text = opts.text
    this.icon = opts.icon
    this.onClickHandler = opts.onClick
    el.classList.add('wok-ui-ext-btn')
    if (opts.classNames) {
      el.classList.add(...opts.classNames)
    }
    if (opts.attrs) {
      for (const [key, value] of Object.entries(opts.attrs)) {
        el.setAttribute(key, value)
      }
    }
    if (opts.formType === 'submit') {
      el.type = 'submit'
    } else if (opts.formType === 'reset') {
      el.type = 'reset'
    } else {
      el.type = 'button'
    }
    if (opts.ariaLabel) {
      el.setAttribute('aria-label', opts.ariaLabel)
    }
    // 图标、加载图标、文本三个槽位固定存在，通过显隐控制，避免反复增删子模块
    this.iconContainer = document.createElement('span')
    this.iconContainer.className = 'wok-ui-ext-btn-icon'
    this.loadingContainer = document.createElement('span')
    this.loadingContainer.className = 'wok-ui-ext-btn-loading'
    this.textContainer = document.createElement('span')
    this.textContainer.className = 'wok-ui-ext-btn-text'
    el.appendChild(this.iconContainer)
    el.appendChild(this.loadingContainer)
    el.appendChild(this.textContainer)
    // 加载图标固定挂载一次，后续只控制显隐；首次隐藏时 formatter 不单独创建
    const loadingIcon = new IconCircleNotch()
    loadingIcon.mount(this.loadingContainer)
    el.addEventListener('click', evt => {
      if (this.loading) {
        return
      }
      this.onClickHandler?.(evt)
    })
    this.applySize()
    this.applyType()
    this.applyBlock()
    this.applyIcon()
    this.applyText()
    this.applyLoading()
  }

  private applySize(): void {
    this.btn.classList.remove(...SIZE_CLASSES)
    if (this.size) {
      this.btn.classList.add(`wok-ui-ext-${this.size}`)
    }
  }

  private applyType(): void {
    this.btn.classList.remove(...TYPE_CLASSES)
    if (this.type) {
      this.btn.classList.add(`wok-ui-ext-${this.type}`)
    }
  }

  private applyBlock(): void {
    this.btn.classList.toggle('wok-ui-ext-block', this.block)
  }

  private applyDisabled(): void {
    this.btn.disabled = this.disabled || this.loading
  }

  private applyIcon(): void {
    this.iconContainer.innerHTML = ''
    if (this.icon) {
      // 图标可能是 svg、字体图标或图片，统一放进同一个容器，共用尺寸与颜色规则
      const iconModule = resolveIcon(this.icon)
      if (iconModule.getParent()) {
        // resolveIcon 直接返回传入的 SvgIcon / RemoteSvgIcon 实例时可能已挂载过，
        // 这里先解除旧挂载再放入新容器
        iconModule.getParent()?.destroy()
      }
      iconModule.mount(this.iconContainer)
    }
    this.iconContainer.style.display = this.icon ? '' : 'none'
    this.btn.classList.toggle('wok-ui-ext-icon-only', !!this.icon && !this.text)
  }

  private applyText(): void {
    this.textContainer.innerText = this.text ?? ''
    this.textContainer.style.display = this.text ? '' : 'none'
    this.btn.classList.toggle('wok-ui-ext-icon-only', !!this.icon && !this.text)
  }

  private applyLoading(): void {
    this.loadingContainer.style.display = this.loading ? '' : 'none'
    this.btn.classList.toggle('wok-ui-ext-loading', this.loading)
    this.applyDisabled()
  }

  /**
   * 修改按钮文本。传空字符串或不传时移除文本，
   * 若按钮存在图标则自动切换为纯图标按钮。
   */
  setText(text?: string): this {
    this.text = text || undefined
    this.applyText()
    return this
  }

  /**
   * 替换按钮图标，不传则移除图标。
   */
  setIcon(icon?: IconInput): this {
    this.icon = icon
    this.applyIcon()
    return this
  }

  /**
   * 切换禁用状态。处于加载态时按钮始终禁用，退出加载态后恢复为这里的设置。
   */
  setDisabled(disabled: boolean): this {
    this.disabled = disabled
    this.applyDisabled()
    return this
  }

  /**
   * 切换按钮类型。
   */
  setType(type: ButtonType): this {
    this.type = type
    this.applyType()
    return this
  }

  /**
   * 切换尺寸档位。
   */
  setSize(size: ButtonSize): this {
    this.size = size
    this.applySize()
    return this
  }

  /**
   * 切换块级占满宽度。
   */
  setBlock(block: boolean): this {
    this.block = block
    this.applyBlock()
    return this
  }

  /**
   * 切换加载态。加载态下按钮自动禁用、显示旋转图标，并阻止点击回调。
   */
  setLoading(loading: boolean): this {
    this.loading = loading
    this.applyLoading()
    return this
  }

  /**
   * 修改无障碍标签，不传则移除。
   */
  setAriaLabel(label?: string): this {
    if (label) {
      this.btn.setAttribute('aria-label', label)
    } else {
      this.btn.removeAttribute('aria-label')
    }
    return this
  }

  /**
   * 替换点击回调，不传则清除。
   */
  setOnClick(handler?: (evt: MouseEvent) => void): this {
    this.onClickHandler = handler
    return this
  }
}
