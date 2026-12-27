import { expect, test } from 'bun:test'
import { prunePage } from '../scripts/pruneCss.mjs'

const page = (css, body) => `<style>${css}</style><body>${body}</body>`

test('quita las reglas, variables y animaciones que la página no usa', () => {
  const html = prunePage(
    page(
      ':root{--a:1px;--b:2px}.x{top:var(--a)}.y{top:var(--b);animation:spin 1s}@keyframes spin{to{rotate:1turn}}',
      '<p class="x"></p>'
    )
  )
  expect(html).toContain('.x{top:var(--a)}')
  expect(html).not.toMatch(/\.y|--b|spin/)
})

test('conserva las clases que añaden los scripts de la página', () => {
  const css = '.dark\\:on{top:0}.hover\\:off{top:1px}.lazy{top:2px}'
  const html = prunePage(
    page(css, '<script type="module" src="/_astro/app.js"></script>'),
    new Map([
      ['app.js', 'import("./chunk.js");el.classList.add("dark:on")'],
      ['chunk.js', 'el.innerHTML=`<i class="lazy"></i>`'],
      ['other.js', 'el.className="hover:off"'],
    ])
  )
  expect(html).toContain('.dark\\:on')
  expect(html).toContain('.lazy')
  expect(html).not.toContain('off')
})

test('un id sin usar no borra la propiedad CSS del mismo nombre', () => {
  const css = '#content{top:0}.row:before{content:"";top:1px}'
  const html = prunePage(page(css, '<a class="row"></a>'))
  expect(html).toContain('.row:before{content:"";top:1px}')
})
