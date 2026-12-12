import fs from 'fs-extra'
import slugify from '@sindresorhus/slugify'
import { marked } from 'marked'
import Prism from 'prismjs'

const LEVELS = {
  EASY: 0,
  MEDIUM: 1,
  HARD: 2,
  ERRORS: -1,
}

const MAP_LEVELS = {
  principiante: LEVELS.EASY,
  intermedio: LEVELS.MEDIUM,
  experto: LEVELS.HARD,
  'errores típicos en react': LEVELS.ERRORS,
}

const addCodeHighlight = async markdown => {
  const codeBlockRegex = /^```(\w+)\n([a-z]*[\s\S]*?)\n```/gm
  for (const match of markdown.matchAll(codeBlockRegex)) {
    let lang = match[1]
    const isPrismLanguageLoaded = Object.keys(Prism.languages)
      .filter(id => typeof Prism.languages[id] === 'object')
      .includes(lang)
    if (!isPrismLanguageLoaded) {
      try {
        // dynamically import the required component for languague
        const component = `prismjs/components/prism-${lang}.js`
        await import(component)
      } catch (error) {
        if (error instanceof Error && error.code === 'ERR_MODULE_NOT_FOUND') {
          lang = 'txt' // fallback to plain text if the language component is not found
        } else {
          throw error
        }
      }
    }
    const code = Prism.highlight(match[2], Prism.languages[lang], lang)
    const block = `<pre><code class="language-${lang}">${code}</code></pre>`
    markdown = markdown.replace(match[0], block)
  }
  return markdown
}

const readme = await fs.readFile('./README.md', 'utf-8')

// GitHub lowercases inline code in fragments (useState → usestate), while
// article slugs use kebab case (use-state). Resolve against the actual titles.
const markdown = readme.slice(readme.indexOf('### '))
const slugs = new Map()
const fragmentKey = text =>
  slugify(text, { decamelize: false }).replaceAll('-', '')
for (const [, title] of markdown.matchAll(/^#### (.+)$/gm)) {
  slugs.set(fragmentKey(title), slugify(title))
}

const cleaned = (await addCodeHighlight(markdown))
  .replaceAll('**[⬆ Volver a índice](#índice)**', '')
  .replace(/\]\(#([^)]+)\)/g, (_, fragment) => {
    const slug = slugs.get(fragmentKey(decodeURIComponent(fragment)))
    if (!slug) throw new Error(`Unknown question link: #${fragment}`)
    return `](/${slug})`
  })

const index = []
const files = []
let level
let current
let body = []

function saveQuestion() {
  if (!current) return
  const { id, text, level } = current
  files.push(
    fs.outputJSON(`./public/content/${id}.json`, {
      id,
      level,
      title: text,
      content: marked.parser(body),
    })
  )
  body = []
}

for (const token of marked.lexer(cleaned)) {
  if (token.type === 'heading' && token.depth === 3) {
    level = MAP_LEVELS[token.text.toLowerCase()]
  } else if (token.type === 'heading' && token.depth === 4) {
    saveQuestion()
    const text = token.text
    current = { id: slugify(text), text, level }
    index.push(current)
  } else if (current) {
    // The question title is already the page h1.
    if (token.type === 'heading') token.depth = Math.max(2, token.depth - 3)
    body.push(token)
  }
}
saveQuestion()

await Promise.all([
  ...files,
  fs.outputFile('./public/content/README.md', cleaned),
  fs.outputJSON('./public/content/counter.json', { total: index.length }),
  fs.outputJSON('./public/content/index.json', index),
])
console.log(`Generated ${index.length} questions`)
