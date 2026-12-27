import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { transform } from 'lightningcss'

const STYLE = /<style([^>]*)>([\s\S]*?)<\/style>/g

/**
 * Tailwind writes one stylesheet for the whole site, and inlining it repeats
 * every rule on every page. Keep only the rules each page can use, including
 * the classes its scripts add later.
 */
export function pruneCss() {
  return {
    name: 'prune-css',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir)
        const scripts = await readScripts(path.join(root, '_astro'))
        const files = (await fs.readdir(root, { recursive: true })).filter(f =>
          f.endsWith('.html')
        )
        const cache = new Map()
        let before = 0
        let after = 0

        await Promise.all(
          files.map(async file => {
            const html = await fs.readFile(path.join(root, file), 'utf-8')
            const pruned = prunePage(html, scripts, cache)
            before += html.length
            after += pruned.length
            await fs.writeFile(path.join(root, file), pruned)
          })
        )
        const kb = size => `${(size / files.length / 1024).toFixed(1)} KB`
        logger.info(`HTML medio por página: ${kb(before)} → ${kb(after)}`)
      },
    },
  }
}

export function prunePage(html, scripts = new Map(), cache = new Map()) {
  const used = findUsedNames(html, scripts)
  return html.replace(
    STYLE,
    (_, attributes, css) =>
      `<style${attributes}>${prune(css, used, cache)}</style>`
  )
}

async function readScripts(dir) {
  const files = (await fs.readdir(dir)).filter(file => file.endsWith('.js'))
  return new Map(
    await Promise.all(
      files.map(async file => [
        file,
        await fs.readFile(path.join(dir, file), 'utf-8'),
      ])
    )
  )
}

function findUsedNames(html, scripts) {
  const markup = html.replace(STYLE, '')
  const names = new Set()
  for (const [, , value] of markup.matchAll(/\s(class|id)="([^"]*)"/g)) {
    for (const name of decode(value).split(/\s+/)) names.add(name)
  }

  // Follow the page's scripts and the chunks they import.
  let code = Array.from(
    markup.matchAll(/<script(?![^>]*json)[^>]*>([\s\S]*?)<\/script>/g),
    match => match[0]
  ).join('\n')
  const pending = new Map(scripts)
  for (let found = true; found;) {
    found = false
    for (const [file, content] of pending) {
      if (!code.includes(file)) continue
      code += content
      pending.delete(file)
      found = true
    }
  }
  for (const name of code.split(/[\s"'`<>=\\]+/)) names.add(name)

  // Inline styles and scripts can also set or read custom properties.
  const properties = new Set((markup + code).match(/--[\w-]+/g))
  return { names, properties }
}

function prune(css, { names, properties }, cache) {
  const unused = selectorNames(css).filter(name => !names.has(name))
  const key = [css, ...unused, ...properties].join(' ')
  if (cache.has(key)) return cache.get(key)

  let output = minify(css, unused)
  // Removing a rule can leave the variables and keyframes it used behind.
  for (let size = 0; size !== output.length;) {
    size = output.length
    unused.push(...unusedReferences(output, properties))
    output = minify(css, unused)
  }
  cache.set(key, output)
  return output
}

function minify(css, unusedSymbols) {
  const { code } = transform({
    filename: 'page.css',
    code: Buffer.from(css),
    minify: true,
    unusedSymbols,
  })
  return code.toString()
}

function selectorNames(css) {
  const matches = css.matchAll(/[.#]((?:\\[0-9a-f]{1,6} ?|\\.|[\w-])+)/gi)
  const names = new Set(Array.from(matches, match => unescape(match[1])))
  // Lightning CSS also drops declarations with an unused name. An unused
  // #content must not remove `content: ''` from the rest of the page.
  for (const [, property] of css.matchAll(/[{;\s]([a-z-]+)\s*:/g)) {
    names.delete(property)
  }
  return [...names]
}

function unusedReferences(css, properties) {
  const declared = new Set(css.match(/--[\w-]+(?=\s*[:{])/g))
  const read = new Set(
    Array.from(css.matchAll(/var\(\s*(--[\w-]+)/g), match => match[1])
  )
  const keyframes = Array.from(
    css.matchAll(/@keyframes ([\w-]+)/g),
    match => match[1]
  )
  const rules = css.replace(/@keyframes [\w-]+/g, '')
  return [
    ...[...declared].filter(name => !read.has(name) && !properties.has(name)),
    ...keyframes.filter(name => !rules.includes(name)),
  ]
}

function unescape(name) {
  return name.replace(/\\(?:([0-9a-f]{1,6}) ?|(.))/gi, (_, hex, character) =>
    hex ? String.fromCodePoint(parseInt(hex, 16)) : character
  )
}

function decode(value) {
  return value
    .replace(/&#38;|&amp;/g, '&')
    .replace(/&#34;|&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}
