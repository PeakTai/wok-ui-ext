import MiniSearch from 'minisearch'
import { createDomModule } from 'wok-ui'
import { showModal, TextInput } from '@lib'
import { getDocsI18n } from '@docs/i18n'
import { SearchResultList, type SearchResultPage } from './search-result-list'

/**
 * 文档站全文搜索弹窗。
 *
 * 索引在构建期生成（vite-plugin-md/search-index.ts），以 JSON 形式与页面一同发布，
 * 运行时按语言懒加载并重建 minisearch 索引，输入即搜。
 *
 * 中文分词：基于构建期生成的词典做正向最大匹配，词表外中文不产生 token；
 * 搜索开启 prefix，短词可命中以它开头的长词（如"日期"命中"日期选择器"）。
 */

interface SearchIndexPage {
  path: string
  title: string
  category?: string
  icon?: string
  description?: string
  content: string
  codes?: string
}

interface SearchIndexFile {
  version: 1
  dictionary: string[]
  maxTokenLen: number
  pages: SearchIndexPage[]
}

interface SearchEngine {
  index: SearchIndexFile
  ms: MiniSearch
}

let engineCache: { lang: string; engine: Promise<SearchEngine> } | undefined

/**
 * 懒加载指定语言的搜索索引（带缓存）。
 * 使用相对路径，兼容部署到子路径（如 GitHub Pages /wok-ui-ext/）。
 */
async function getEngine(lang: string): Promise<SearchEngine> {
  if (engineCache && engineCache.lang === lang) return engineCache.engine
  const promise = loadEngine()
  engineCache = { lang, engine: promise }
  return promise
}

async function loadEngine(): Promise<SearchEngine> {
  const res = await fetch('./search-index.json')
  if (!res.ok) throw new Error(`search index not found: ${res.status}`)
  const index = (await res.json()) as SearchIndexFile
  const tokenize = makeTokenizer(new Set(index.dictionary), index.maxTokenLen)
  const ms = new MiniSearch({
    fields: ['title', 'category', 'description', 'content', 'codes'],
    idField: 'path',
    tokenize,
    processTerm: t => t.toLowerCase(),
    searchOptions: {
      boost: { title: 3, category: 2, description: 2, content: 1, codes: 1.5 },
      prefix: true,
    },
  })
  ms.addAll(index.pages)
  return { index, ms }
}

/**
 * 创建中文词典最大匹配的 tokenize 函数：
 * 英文/数字/连字符按正则切分；中文部分按词典贪心匹配最长词，未命中字符跳过。
 */
function makeTokenizer(dict: Set<string>, maxLen: number): (text: string) => string[] {
  return (text: string) => {
    const tokens: string[] = []
    const eng = text.match(/[a-zA-Z0-9_-]+/g)
    if (eng) tokens.push(...eng)
    for (const seg of text.split(/[^\u4e00-\u9fff]+/)) {
      if (!seg) continue
      let i = 0
      while (i < seg.length) {
        let hit = false
        const lim = Math.min(maxLen, seg.length - i)
        for (let len = lim; len >= 2; len--) {
          const word = seg.slice(i, i + len)
          if (dict.has(word)) {
            tokens.push(word)
            i += len
            hit = true
            break
          }
        }
        if (!hit) i++
      }
    }
    return tokens
  }
}

/** 打开搜索弹窗 */
export async function openSearchModal(lang: string): Promise<void> {
  const i18n = getDocsI18n()
  let engine: SearchEngine
  try {
    engine = await getEngine(lang)
  } catch {
    // 索引加载失败（dev 未启动插件等）时静默关闭，避免空白弹窗
    return
  }

  let resultList: SearchResultList

  const go = (path: string) => {
    location.href = path
  }

  const search = (query: string) => {
    const q = query.trim()
    if (!q) {
      resultList.update([], '')
      return
    }
    const pages: SearchResultPage[] = []
    for (const hit of engine.ms.search(q).slice(0, 20)) {
      const page = engine.index.pages.find(p => p.path === hit.id)
      if (page) pages.push({ ...page, terms: hit.terms })
    }
    resultList.update(pages, q)
  }

  showModal({
    title: i18n.buildMsg('docs-search-modal-title'),
    width: 620,
    body: createDomModule({
      classNames: 'docs-search-panel',
      events: {
        keydown: (e: Event) => {
          const ke = e as KeyboardEvent
          if (ke.isComposing) return
          if (ke.key === 'ArrowDown') {
            ke.preventDefault()
            resultList.move(1)
          } else if (ke.key === 'ArrowUp') {
            ke.preventDefault()
            resultList.move(-1)
          } else if (ke.key === 'Enter') {
            const path = resultList.getActivePath()
            if (path) go(path)
          }
        },
      },
      children: add => {
        add(
          new TextInput({
            placeholder: i18n.buildMsg('docs-search-modal-placeholder'),
            autofocus: true,
            onChange: value => search(value),
          }),
        )
        resultList = new SearchResultList(go)
        add(resultList)
        add({
          tag: 'div',
          classNames: 'docs-search-hint',
          innerText: i18n.buildMsg('docs-search-hint'),
        })
      },
    }),
  })
}

/** 注册全局快捷键 Cmd/Ctrl+K 打开搜索 */
export function registerSearchShortcut(getLang: () => string): void {
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault()
      void openSearchModal(getLang())
    }
  })
}
