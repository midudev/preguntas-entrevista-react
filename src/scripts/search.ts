import type { default as Fuse, FuseResult, FuseResultMatch } from 'fuse.js'
import debounce from 'just-debounce-it'

type IndexItem = { id: string; text: string; level?: number }
type Range = [number, number]

let fuse: Promise<Fuse<IndexItem>> | undefined
let activeIndex = -1
let currentResults: FuseResult<IndexItem>[] = []
let panelMode: 'closed' | 'results' | 'empty' = 'closed'

function announce(message: string) {
  const el = document.getElementById('a11y-status')
  if (!el) return
  el.textContent = ''
  requestAnimationFrame(() => {
    el.textContent = message
  })
}

async function searchIndex(): Promise<IndexItem[]> {
  // The home page and archive already contain the complete, ordered index.
  const rows = document.querySelectorAll<HTMLAnchorElement>(
    '[data-questions-list] a[data-read-title]'
  )
  if (rows.length) {
    return Array.from(rows, row => ({
      id: row.pathname.slice(1),
      text: row.dataset.readTitle!,
    }))
  }
  const response = await fetch('/content/index.json')
  if (!response.ok) throw new Error('Search index unavailable')
  return response.json()
}

async function loadFuse() {
  const [{ default: FuseCtor }, index] = await Promise.all([
    import('fuse.js/basic'),
    searchIndex(),
  ])
  return new FuseCtor(index, {
    keys: ['text'],
    ignoreDiacritics: true,
    ignoreLocation: true,
    includeMatches: true,
    minMatchCharLength: 2,
    threshold: 0.35,
  })
}

function getFuse() {
  return (fuse ??= loadFuse().catch(error => {
    fuse = undefined
    throw error
  }))
}

// Start downloading as soon as the visitor shows intent to search, so the
// first results do not have to wait for the network.
function preloadFuse() {
  getFuse().catch(() => {
    // The next search retries and reports the error.
  })
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function mergeRanges(ranges: Range[]): Range[] {
  if (!ranges.length) return []
  const sorted = [...ranges].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const merged: Range[] = [[sorted[0][0], sorted[0][1]]]
  for (let i = 1; i < sorted.length; i++) {
    const current = sorted[i]
    const last = merged[merged.length - 1]
    if (current[0] <= last[1] + 1) {
      last[1] = Math.max(last[1], current[1])
    } else {
      merged.push([current[0], current[1]])
    }
  }
  return merged
}

function getMatchRanges(matches?: readonly FuseResultMatch[]): Range[] {
  if (!matches?.length) return []
  const ranges: Range[] = []
  for (const match of matches) {
    for (const [start, end] of match.indices) {
      ranges.push([start, end])
    }
  }
  return mergeRanges(ranges)
}

function buildHighlightMask(length: number, ranges: Range[]): boolean[] {
  const mask = new Array(length).fill(false)
  for (const [start, end] of ranges) {
    for (let i = start; i <= end && i < length; i++) {
      if (i >= 0) mask[i] = true
    }
  }
  return mask
}

function highlightSlice(
  value: string,
  absoluteStart: number,
  mask: boolean[]
): string {
  let html = ''
  let open = false
  for (let i = 0; i < value.length; i++) {
    const on = mask[absoluteStart + i] === true
    if (on && !open) {
      html += '<mark class="search-mark">'
      open = true
    } else if (!on && open) {
      html += '</mark>'
      open = false
    }
    html += escapeHtml(value[i])
  }
  if (open) html += '</mark>'
  return html
}

function highlightTitle(
  text: string,
  matches?: readonly FuseResultMatch[]
): string {
  const mask = buildHighlightMask(text.length, getMatchRanges(matches))
  const codeRe = /`([^`]+)`/g
  let html = ''
  let cursor = 0
  let m: RegExpExecArray | null

  while ((m = codeRe.exec(text))) {
    if (m.index > cursor) {
      html += highlightSlice(text.slice(cursor, m.index), cursor, mask)
    }
    const contentStart = m.index + 1
    html += `<code>${highlightSlice(m[1], contentStart, mask)}</code>`
    cursor = m.index + m[0].length
  }

  if (cursor < text.length) {
    html += highlightSlice(text.slice(cursor), cursor, mask)
  }

  return html
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])_([^_]+)_([\s).,;:?!]|$)/g, '$1<em>$2</em>$3')
}

const elements = {
  form: document.querySelector<HTMLElement>('[data-search-form]'),
  input: document.querySelector<HTMLInputElement>('[data-search-input]'),
  list: document.querySelector<HTMLElement>('[data-search-results]'),
  footer: document.querySelector<HTMLElement>('[data-search-footer]'),
  count: document.querySelector<HTMLElement>('[data-search-count]'),
  clear: document.querySelector<HTMLButtonElement>('[data-search-clear]'),
}

function setClearVisible(visible: boolean) {
  const { clear } = elements
  if (!clear) return
  clear.dataset.visible = visible ? 'true' : 'false'
  clear.tabIndex = visible ? 0 : -1
}

function setOpen(open: boolean) {
  const { form, input } = elements
  form?.setAttribute('data-open', open ? 'true' : 'false')
  input?.setAttribute('aria-expanded', open ? 'true' : 'false')
}

let searchVersion = 0

function closePanel() {
  searchVersion++
  runSearch.cancel()
  const { list, footer, input } = elements
  if (!list) return
  currentResults = []
  activeIndex = -1
  panelMode = 'closed'
  list.innerHTML = ''
  footer?.setAttribute('hidden', '')
  input?.removeAttribute('aria-activedescendant')
  setOpen(false)
}

function renderEmpty(query: string) {
  const { list, footer, count, input } = elements
  if (!list || !input) return

  currentResults = []
  activeIndex = -1
  panelMode = 'empty'
  input.removeAttribute('aria-activedescendant')
  setOpen(true)

  const q = escapeHtml(query.trim())
  list.innerHTML = `
    <li class="search-empty" role="presentation">
      <span class="search-empty-title">Sin resultados para “${q}”</span>
      <span class="search-empty-hint">Prueba con un hook, concepto o palabra clave (p. ej. useState, props, SSR).</span>
    </li>
  `
  if (footer && count) {
    count.textContent = '0 resultados'
    footer.removeAttribute('hidden')
  }
  announce('No se encontraron preguntas')
}

function renderResults(results: FuseResult<IndexItem>[], query: string) {
  const { list, footer, count, input } = elements
  if (!list || !input) return

  if (results.length === 0) {
    if (query.trim().length >= 2) {
      renderEmpty(query)
    } else {
      closePanel()
    }
    return
  }

  currentResults = results
  panelMode = 'results'
  setOpen(true)

  list.innerHTML = results
    .map((result, i) => {
      const { item, matches } = result
      const html = highlightTitle(item.text, matches)
      const n = String(i + 1).padStart(2, '0')
      return `
        <li
          class="search-option"
          role="option"
          id="search-option-${i}"
          data-index="${i}"
          aria-selected="false"
        >
          <a
            href="/${item.id}"
            class="search-option-link"
            data-search-link
            tabindex="-1"
          >
            <span class="search-option-index" aria-hidden="true">${n}</span>
            <span class="search-option-text">${html}</span>
            <span class="search-option-hint" aria-hidden="true">
              <kbd class="search-kbd">↵</kbd>
            </span>
          </a>
        </li>
      `
    })
    .join('')

  setActive(0)

  if (footer && count) {
    count.textContent =
      results.length === 1 ? '1 resultado' : `${results.length} resultados`
    footer.removeAttribute('hidden')
  }

  announce(
    results.length === 1
      ? '1 resultado encontrado'
      : `${results.length} resultados encontrados`
  )
}

function setActive(index: number) {
  const { list, input } = elements
  if (!list || panelMode !== 'results') return
  const options = list.querySelectorAll<HTMLElement>('[role="option"]')
  options.forEach((opt, i) => {
    opt.setAttribute('aria-selected', i === index ? 'true' : 'false')
  })
  activeIndex = index
  if (index >= 0) {
    input?.setAttribute('aria-activedescendant', `search-option-${index}`)
    options[index]?.scrollIntoView({ block: 'nearest' })
  } else {
    input?.removeAttribute('aria-activedescendant')
  }
}

function goTo(id: string) {
  window.location.assign(`/${id}`)
}

const runSearch = debounce(async (value: string) => {
  const version = ++searchVersion
  const query = value.trim()
  setClearVisible(value.length > 0)
  if (query.length < 2) {
    closePanel()
    return
  }
  try {
    const f = await getFuse()
    if (version === searchVersion && elements.input?.value === value) {
      renderResults(f.search(query, { limit: 6 }), query)
    }
  } catch {
    announce('No se pudo cargar el buscador. Vuelve a intentarlo.')
  }
}, 80)

function initSearch() {
  const { form, input, list, clear } = elements
  if (!form || !input || !list) return
  if (form.dataset.bound === '1') return
  form.dataset.bound = '1'

  const params = new URLSearchParams(window.location.search)
  const q = params.get('q')
  if (q) {
    input.value = q
    setClearVisible(q.length > 0)
    runSearch(q)
  } else if (input.value && document.activeElement === input) {
    // The visitor started typing before this module was ready.
    runSearch(input.value)
  }

  // Home: focus the search field without blocking the skip link.
  // Only steal focus if nothing interactive is focused yet.
  if (
    input.hasAttribute('data-autofocus') &&
    !q &&
    !location.hash &&
    matchMedia('(pointer: fine)').matches
  ) {
    requestAnimationFrame(() => {
      const active = document.activeElement
      const free =
        !active ||
        active === document.body ||
        active === document.documentElement
      if (free) {
        input.focus({ preventScroll: true })
      }
    })
  }

  input.addEventListener('pointerdown', preloadFuse, { once: true })
  input.addEventListener('input', e => {
    preloadFuse()
    runSearch((e.target as HTMLInputElement).value)
  })

  clear?.addEventListener('click', () => {
    input.value = ''
    setClearVisible(false)
    closePanel()
    input.focus()
    announce('Búsqueda limpiada')
  })

  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (panelMode !== 'closed') {
        e.preventDefault()
        closePanel()
      } else if (input.value) {
        e.preventDefault()
        input.value = ''
        setClearVisible(false)
        closePanel()
      } else {
        input.blur()
      }
      return
    }

    if (panelMode !== 'results' || !currentResults.length) {
      if (e.key === 'Enter' && currentResults.length === 1) {
        e.preventDefault()
        goTo(currentResults[0].item.id)
      }
      return
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive(Math.min(activeIndex + 1, currentResults.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive(activeIndex <= 0 ? 0 : activeIndex - 1)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (activeIndex >= 0) {
        goTo(currentResults[activeIndex].item.id)
      } else if (currentResults.length > 0) {
        goTo(currentResults[0].item.id)
      }
    } else if (e.key === 'Home' && activeIndex >= 0) {
      e.preventDefault()
      setActive(0)
    } else if (e.key === 'End' && activeIndex >= 0) {
      e.preventDefault()
      setActive(currentResults.length - 1)
    }
  })

  list.addEventListener('mouseover', e => {
    if (panelMode !== 'results') return
    const li = (e.target as HTMLElement).closest<HTMLElement>('[data-index]')
    if (li && Number(li.dataset.index) !== activeIndex) {
      setActive(Number(li.dataset.index))
    }
  })

  document.addEventListener('click', e => {
    const target = e.target as Node
    if (!form.contains(target)) closePanel()
  })
}

function isTypingTarget(el: EventTarget | null) {
  const node = el as HTMLElement | null
  if (!node) return false
  const tag = node.tagName
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    node.isContentEditable
  )
}

function onShortcut(e: KeyboardEvent) {
  const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'
  const isSlash = e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey

  if (!isCmdK && !isSlash) return
  // `/` is a legit character while typing; ⌘K should always reach the search
  if (isSlash && isTypingTarget(document.activeElement)) return

  const { input } = elements
  if (!input) return

  e.preventDefault()
  input.focus({ preventScroll: true })
  input.select()
  preloadFuse()
}

initSearch()
document.addEventListener('keydown', onShortcut)
