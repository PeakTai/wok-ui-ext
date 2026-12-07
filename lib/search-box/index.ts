import { DivModule } from 'wok-ui'
import { getWokUiExtI18n } from '../i18n'
import { IconSearch, IconTimes } from '../icons'
import './style.less'

/**
 * 搜索框
 */
export class SearchBox extends DivModule {
  private inputEl: HTMLInputElement | null = null
  private clearBtnEl: HTMLElement | null = null

  /**
   * 搜索框
   * @param opts
   * @param opts.placeholder 搜索框占位符
   * @param opts.maxLength 搜索框最大长度
   * @param opts.value 搜索框默认值
   * @param opts.size 尺寸，与 Button 保持一致
   * @param opts.onSearch 触发搜索回调
   */
  constructor(opts: {
    placeholder?: string
    maxLength?: number
    value?: string
    /**
     * 尺寸，与 wok-ui-ext 的 Button 保持一致：
     * small（--padding-xxs / --padding-sm + --font-size-xs）、
     * default（--padding-xs / --padding-md + --font-size-small）、
     * large（--padding-sm / --padding-lg + --font-size-body）
     */
    size?: 'small' | 'default' | 'large'
    /**
     * 触发搜索
     * @param value
     * @returns
     */
    onSearch?: (value: string) => void
  }) {
    super('wok-ui-ext-search-box')
    let value = opts.value || ''
    const sizeClass =
      opts.size && opts.size !== 'default' ? `wok-ui-ext-search-box-input--${opts.size}` : ''

    const updateClearBtn = () => {
      if (!this.clearBtnEl || !this.inputEl) return
      if (this.inputEl.value) {
        this.clearBtnEl.classList.add('wok-ui-ext-search-box-clear--visible')
      } else {
        this.clearBtnEl.classList.remove('wok-ui-ext-search-box-clear--visible')
      }
    }

    this.addChild({
      tag: 'form',
      events: {
        submit: (e: Event) => {
          e.preventDefault()
          if (!opts.onSearch) return
          const fValue = value.trim()
          opts.onSearch(fValue)
        }
      },
      children: {
        classNames: ['wok-ui-ext-search-box-input', sizeClass],
        children: [
          new IconSearch(),
          {
            tag: 'input',
            attrs: {
              type: 'search',
              placeholder: opts.placeholder || getWokUiExtI18n().buildMsg('search-box-placeholder'),
              maxLength: typeof opts.maxLength === 'number' ? `${opts.maxLength}` : '',
              value
            },
            postHandle: (el: Element) => {
              this.inputEl = el as HTMLInputElement
              this.inputEl.addEventListener('input', () => {
                value = this.inputEl!.value
                updateClearBtn()
              })
              // input[type="search"]在部分浏览器中还会支持 search事件。当用户点击清除图标时，也会触发这个事件
              this.inputEl.addEventListener('search', () => {
                if (this.inputEl!.value === '') {
                  opts.onSearch?.('')
                }
              })
              // 若 clearBtn 已就位（默认值场景），同步初始显隐状态
              updateClearBtn()
            }
          },
          {
            tag: 'span',
            classNames: 'wok-ui-ext-search-box-clear',
            children: new IconTimes(),
            postHandle: (el: Element) => {
              this.clearBtnEl = el as HTMLElement
              this.clearBtnEl.addEventListener('click', e => {
                e.preventDefault()
                e.stopPropagation()
                if (!this.inputEl) return
                this.inputEl.value = ''
                value = ''
                updateClearBtn()
                this.inputEl.focus()
                opts.onSearch?.('')
              })
              // input 的 postHandle 先执行，这里补一次同步（默认值场景）
              updateClearBtn()
            }
          }
        ]
      }
    })
  }

  /**
   * 设置搜索框的值（无需重新渲染），不会触发 `onSearch`
   */
  setValue(value: string): void {
    if (!this.inputEl) return
    this.inputEl.value = value
    this.inputEl.dispatchEvent(new Event('input'))
  }

  /**
   * 让搜索框获得焦点
   */
  focus(): void {
    this.inputEl?.focus()
  }
}
