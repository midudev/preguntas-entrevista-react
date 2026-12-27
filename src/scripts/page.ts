// Everything a page needs to show the visitor's saved state. Astro inlines
// this file, so it runs without waiting for another request. Keep it free of
// dynamic imports: they would turn it into an external file again.
import { getRead, onReadChange, saveRead } from '../lib/read'

const root = document.documentElement

function announce(message: string) {
  const status = document.getElementById('a11y-status')
  if (!status) return
  status.textContent = ''
  requestAnimationFrame(() => {
    status.textContent = message
  })
}

// ─── Theme ───

const themeToggle = document.querySelector<HTMLElement>('[data-theme-toggle]')

function syncThemeButton() {
  const dark = root.classList.contains('dark')
  themeToggle?.setAttribute('aria-pressed', String(dark))
  themeToggle?.setAttribute(
    'aria-label',
    dark ? 'Activar tema claro' : 'Activar tema oscuro'
  )
}

themeToggle?.addEventListener('click', () => {
  const dark = !root.classList.contains('dark')
  const theme = dark ? 'dark' : 'light'
  root.classList.toggle('dark', dark)
  root.dataset.theme = theme
  root.style.colorScheme = theme
  root.style.setProperty('--page-bg', dark ? '#0f0f12' : '#ffffff')
  root.style.setProperty('--page-fg', dark ? '#ededed' : '#171717')
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // The theme still changes for this visit.
  }
  syncThemeButton()
  announce(dark ? 'Tema oscuro activado' : 'Tema claro activado')
})

// ─── Reading progress ───

const counter = document.querySelector('[data-read-count]')
const rows = document.querySelectorAll<HTMLElement>('[data-read-title]')
const readButton = document.querySelector<HTMLElement>('[data-read-button]')

function paintRead() {
  const read = getRead()
  if (counter) counter.textContent = String(read.size)

  for (const row of rows) {
    const status = read.has(row.dataset.readTitle!)
      ? 'read-label'
      : 'unread-label'
    if (row.getAttribute('aria-describedby') !== status) {
      row.setAttribute('aria-describedby', status)
    }
  }

  if (!readButton) return
  const isRead = read.has(readButton.dataset.title!)
  readButton.querySelector('[data-read-label]')!.textContent = isRead
    ? 'Leído'
    : 'Marcar leído'
  // Icon visibility is driven by aria-pressed + data-read-ready in CSS
  readButton.setAttribute('aria-pressed', String(isRead))
  readButton.dataset.readReady = 'true'
  readButton.setAttribute(
    'aria-label',
    isRead ? 'Leído, marcar como no leído' : 'Marcar leído'
  )
  for (const name of [
    'border-blue-500/40',
    'bg-blue-50',
    'text-blue-700',
    'dark:bg-blue-500/15',
    'dark:text-blue-300',
  ]) {
    readButton.classList.toggle(name, isRead)
  }
}

function markAsRead() {
  const title = readButton?.dataset.title
  const read = getRead()
  if (title && readButton.dataset.autoMark === 'true' && !read.has(title)) {
    saveRead(read.add(title))
  }
  paintRead()
}

readButton?.addEventListener('click', () => {
  const title = readButton.dataset.title!
  const read = getRead()
  if (!read.delete(title)) read.add(title)
  saveRead(read)
})
onReadChange(paintRead)

// A prerendered page has not been visited yet. Wait until it is shown before
// marking the question as read, and pick up a theme changed in the meantime.
const page = document as Document & { prerendering?: boolean }
if (page.prerendering) {
  paintRead()
  document.addEventListener(
    'prerenderingchange',
    () => {
      markAsRead()
      let theme: string | null = null
      try {
        theme = localStorage.getItem('theme')
      } catch {
        // Keep the theme resolved while prerendering.
      }
      if (theme && theme !== root.dataset.theme) themeToggle?.click()
    },
    { once: true }
  )
} else {
  markAsRead()
}
syncThemeButton()

// ─── Topbar ───

const badge = document.querySelector<HTMLElement>('[data-search-shortcut]')
if (badge) {
  const isApple = /mac|iphone|ipad|ipod/i.test(
    navigator.platform || navigator.userAgent
  )
  badge.querySelector('[data-search-shortcut-mod]')!.textContent = isApple
    ? '⌘'
    : 'Ctrl'
  badge.dataset.ready = 'true'
}

// Publish the sticky topbar's height so other sticky elements can offset
// themselves under it. The home page has no topbar, so CSS falls back to 0px.
const topbar = document.querySelector('.site-topbar')
if (topbar) {
  new ResizeObserver(([entry]) => {
    root.style.setProperty(
      '--topbar-h',
      `${Math.ceil(entry.borderBoxSize[0].blockSize)}px`
    )
  }).observe(topbar)
}

// ─── Navigation ───

// Chromium prerenders links with the speculation rules in BaseLayout. Other
// browsers download the next page when the visitor rests on its link. Safari
// claims to support speculation rules, but it does not prerender.
if (!('prerendering' in document)) {
  const seen = new Set([location.pathname])
  const canPrefetch = document
    .createElement('link')
    .relList?.supports?.('prefetch')
  const { connection } = navigator as { connection?: { saveData?: boolean } }
  let timer: ReturnType<typeof setTimeout>

  const prefetch = (path: string) => {
    seen.add(path)
    if (canPrefetch) {
      const hint = document.createElement('link')
      hint.rel = 'prefetch'
      hint.href = path
      document.head.append(hint)
    } else {
      // Safari has no prefetch hint. This fills its HTTP cache.
      fetch(path, { priority: 'low' }).catch(() => {})
    }
  }

  const onIntent = (event: Event) => {
    clearTimeout(timer)
    const link = (event.target as Element).closest?.<HTMLAnchorElement>(
      'a[href]'
    )
    if (
      !link ||
      link.origin !== location.origin ||
      seen.has(link.pathname) ||
      connection?.saveData
    ) {
      return
    }
    const delay = event.type === 'pointerover' ? 80 : 0
    timer = setTimeout(prefetch, delay, link.pathname)
  }
  for (const type of ['pointerover', 'touchstart', 'focusin']) {
    document.addEventListener(type, onIntent, { passive: true })
  }
}
