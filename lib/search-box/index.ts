import { DivModule } from 'wok-ui'
import { getWokUiExtI18n } from '../i18n'
import { IconSearch, IconTimes } from '../icons'
import './style.less'

/**
 * 搜索框
 */
export class SearchBox extends DivModule {
  /**
   * 搜索框
   * @param opts
   * @param opts.placeholder 搜索框占位符
   * @param opts.maxLength 搜索框最大长度
   * @param opts.value 搜索框默认值
   * @param opts.onSearch 触发搜索回调
   */
  constructor(opts: {
    placeholder?: string
    maxLength?: number
    value?: string
    /**
     * 触发搜索
     * @param value
     * @returns
     */
    onSearch?: (value: string) => void
  }) {
    super('wok-ui-ext-search-box')
    let value = opts.value || ''
    // 闭包共享引用：input 先 postHandle，clearBtn 后 postHandle，
    // clearBtn.postHandle 执行时 inputRef 一定已经被赋值
    let inputRef: HTMLInputElement | null = null
    let clearBtnRef: HTMLElement | null = null

    const updateClearBtn = () => {
      if (!clearBtnRef || !inputRef) return
      if (inputRef.value) {
        clearBtnRef.classList.add('wok-ui-ext-search-box-clear--visible')
      } else {
        clearBtnRef.classList.remove('wok-ui-ext-search-box-clear--visible')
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
        classNames: 'wok-ui-input',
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
            postHandle(el) {
              inputRef = el as HTMLInputElement
              inputRef.addEventListener('input', () => {
                value = inputRef!.value
                updateClearBtn()
              })
              // input[type="search"]在部分浏览器中还会支持 search事件。当用户点击清除图标时，也会触发这个事件
              inputRef.addEventListener('search', () => {
                if (inputRef!.value === '') {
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
            postHandle(el) {
              clearBtnRef = el as HTMLElement
              clearBtnRef.addEventListener('click', e => {
                e.preventDefault()
                e.stopPropagation()
                if (!inputRef) return
                inputRef.value = ''
                value = ''
                updateClearBtn()
                inputRef.focus()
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
}
