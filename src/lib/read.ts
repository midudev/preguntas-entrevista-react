// Merge titles saved before the Markdown emphasis style was normalized.
export function getRead(): Set<string> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem('read') || '[]')
    if (Array.isArray(saved)) {
      return new Set(
        saved
          .filter(title => typeof title === 'string')
          .map(title => title.replace(/\*([^*]+)\*/g, '_$1_'))
      )
    }
  } catch {
    // Storage can be disabled or contain an invalid value.
  }
  return new Set()
}

export function onReadChange(update: () => void) {
  window.addEventListener('storage', event => {
    if (event.key === 'read' || event.key === null) update()
  })
  window.addEventListener('read-change', update)
  window.addEventListener('pageshow', event => {
    if (event.persisted) update()
  })
}

export function saveRead(read: Set<string>) {
  try {
    localStorage.setItem('read', JSON.stringify([...read]))
    window.dispatchEvent(new Event('read-change'))
  } catch {
    // Keep the article usable even without persistent storage.
  }
}
