import { expect, test } from 'bun:test'
import { renderJsx } from '../src/lib/code-blocks'
import { examples } from '../src/lib/examples'

const toText = html =>
  html
    .match(/<code[^>]*>([\s\S]*)<\/code>/)[1]
    .replace(/<[^>]+>/g, '')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&')

test('resalta los ejemplos completos sin cambiar su código', () => {
  for (const { code } of Object.values(examples)) {
    const html = renderJsx(code)
    expect(html).toContain('class="token keyword"')
    expect(html).toContain('<span class="code-block-lang">JSX</span>')
    expect(toText(html)).toBe(code)
  }
})
