import { FullRenderingModule, type ConvertibleModule } from 'wok-ui'
import { getDocsI18n } from '@docs/i18n'
import { FontAwesomeIcon, type FontAwesomeIconClass } from './font-awesome'

/** 搜索结果页面的渲染数据 */
export interface SearchResultPage {
  path: string
  title: string
  category?: string
  icon?: string
  content: string
  terms: string[]
}

/** 生成命中摘要：取第一个命中词前后各 radius 个字符，超出部分加省略号 */
function makeSnippet(content: string, terms: string[], radius = 30): string {
  const lower = content.toLowerCase()
  let first = -1
  let firstTerm = ''
  for (const t of terms) {
    const i = lower.indexOf(t.toLowerCase())
    if (i !== -1 && (first === -1 || i < first)) {
      first = i
      firstTerm = t
    }
  }
  if (first === -1) return content.slice(0, radius * 2)
  const start = Math.max(0, first - radius)
  const end = Math.min(content.length, first + firstTerm.length + radius)
  return (start > 0 ? '…' : '') + content.slice(start, end) + (end < content.length ? '…' : '')
}

/** 将文本按命中词切成 [普通文本, <em>命中</em>, ...]，重叠区间合并，大小写不敏感 */
function highlightParts(text: string, terms: string[]): ConvertibleModule[] {
  const ranges: Array<[number, number]> = []
  const lower = text.toLowerCase()
  for (const t of terms) {
    const q = t.toLowerCase()
    if (!q) continue
    let idx = lower.indexOf(q)
    while (idx !== -1) {
      ranges.push([idx, idx + q.length])
      idx = lower.indexOf(q, idx + q.length)
    }
  }
  if (!ranges.length) return [text]
  ranges.sort((a, b) => a[0] - b[0])
  const merged: Array<[number, number]> = [ranges[0]]
  for (let k = 1; k < ranges.length; k++) {
    const last = merged[merged.length - 1]
    const cur = ranges[k]
    if (cur[0] <= last[1]) last[1] = Math.max(last[1], cur[1])
    else merged.push(cur)
  }
  const parts: ConvertibleModule[] = []
  let cursor = 0
  for (const [s, e] of merged) {
    if (s > cursor) parts.push(text.slice(cursor, s))
    parts.push({ tag: 'em', classNames: 'docs-search-hit', children: text.slice(s, e) })
    cursor = e
  }
  if (cursor < text.length) parts.push(text.slice(cursor))
  return parts
}

/**
 * 搜索结果列表：数据变化时自行全量渲染，外部只需调用 update / move。
 */
export class SearchResultList extends FullRenderingModule {
  private pages: SearchResultPage[] = []
  private query = ''
  private activeIndex = -1

  /**
   * @param onOpen 打开选中结果
   */
  constructor(private readonly onOpen: (path: string) => void) {
    super('docs-search-results')
    this.render()
  }

  /** 更新搜索结果并重新渲染 */
  update(pages: SearchResultPage[], query: string): void {
    this.pages = pages
    this.query = query
    this.activeIndex = pages.length ? 0 : -1
    this.render()
  }

  /** 键盘上下切换选中项 */
  move(step: number): void {
    if (!this.pages.length) return
    this.activeIndex = (this.activeIndex + step + this.pages.length) % this.pages.length
    this.render()
  }

  /** 当前选中结果的路径 */
  getActivePath(): string | undefined {
    return this.pages[this.activeIndex]?.path
  }

  protected buildContent(): void {
    if (!this.pages.length) {
      const i18n = getDocsI18n()
      this.addChild({
        classNames: 'docs-search-empty',
        innerText: this.query
          ? i18n.buildMsg('docs-search-empty')
          : i18n.buildMsg('docs-search-empty-hint'),
      })
      return
    }
    // 高亮词用首个结果的命中 terms，同一查询下各结果 terms 一致
    const terms = this.pages[0].terms.length
      ? this.pages[0].terms
      : this.query.split(/\s+/).filter(Boolean)
    this.pages.forEach((page, i) => {
      this.addChild({
        classNames: ['docs-search-item', i === this.activeIndex && 'active'].filter(Boolean) as string[],
        onClick: () => this.onOpen(page.path),
        children: add => {
          add({
            tag: 'div',
            classNames: 'docs-search-item-title',
            children: add => {
              if (page.icon) {
                add(new FontAwesomeIcon({ iconClass: page.icon as FontAwesomeIconClass }), ' ')
              }
              add(...highlightParts(page.title, terms))
            },
          })
          add({
            tag: 'div',
            classNames: 'docs-search-item-meta',
            children: add => {
              if (page.category) {
                add({ tag: 'span', classNames: 'docs-search-item-cat', innerText: page.category })
              }
              add({
                tag: 'span',
                classNames: 'docs-search-item-snippet',
                children: highlightParts(makeSnippet(page.content, terms), terms),
              })
            },
          })
        },
      })
    })
  }
}
