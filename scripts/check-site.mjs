// Run with Bun after building Astro. Check the HTML that crawlers receive.
import assert from 'node:assert/strict'
import { absoluteUrl, SITE_URL } from '../src/constants'
import questions from '../public/content/index.json'

const routes = ['/', '/questions', ...questions.map(q => '/' + q.id)]
const sitemap = await Bun.file('dist/sitemap-0.xml').text()
const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), m => m[1])
assert.deepEqual(urls.sort(), routes.map(r => new URL(r, SITE_URL).href).sort())

const titles = new Set()
const descriptions = new Set()
const targets = new Map()
const links = []

for (const route of routes) {
  const file =
    route === '/' ? 'dist/index.html' : 'dist' + route + '/index.html'
  const html = await Bun.file(file).text()
  const ids = new Set()
  targets.set(route, ids)
  const canonical = absoluteUrl(route)
  const read = pattern => {
    const matches = [...html.matchAll(pattern)]
    assert.equal(matches.length, 1, route + ' ' + pattern)
    return matches[0][1]
  }
  const title = read(/<title>(.+?)<\/title>/g)
  const description = read(/<meta name="description" content="([^"]+)"/g)
  assert(!titles.has(title), 'Título repetido en ' + route)
  assert(!descriptions.has(description), 'Descripción repetida en ' + route)
  titles.add(title)
  descriptions.add(description)
  read(/<h1\b/g)
  assert.equal(read(/<link rel="canonical" href="([^"]+)"/g), canonical)
  assert.equal(read(/<meta property="og:url" content="([^"]+)"/g), canonical)
  assert(!read(/<meta name="robots" content="([^"]+)"/g).includes('noindex'))
  const schema = Array.from(
    html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    m => JSON.parse(m[1])
  )
  assert(
    schema.some(item => item.url === canonical),
    route
  )
  const article = route !== '/' && route !== '/questions'
  if (article) {
    assert(
      schema.some(item => item['@type'].includes('Article')),
      route
    )
    read(/<div data-quiz="([^"]+)"/g)
  } else {
    assert.equal(
      [...html.matchAll(/data-read-title="/g)].length,
      questions.length
    )
  }
  await new HTMLRewriter()
    .on('[id]', {
      element(el) {
        ids.add(el.getAttribute('id'))
      },
    })
    .on('a[href]', {
      element(el) {
        const url = new URL(el.getAttribute('href'), canonical)
        if (url.origin === SITE_URL) links.push({ route, url })
      },
    })
    .transform(new Response(html))
    .text()
}

for (const { route, url } of links) {
  const dest = targets.get(url.pathname)
  assert(dest, route + ' → ' + url.href)
  if (url.hash) {
    assert(
      dest.has(decodeURIComponent(url.hash.slice(1))),
      route + ' → ' + url.href
    )
  }
}
assert((await Bun.file('dist/404.html').text()).includes('noindex'))
console.log(
  `${routes.length} páginas indexables y ${links.length} enlaces internos comprobados.`
)
