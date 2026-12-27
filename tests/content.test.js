import { expect, test } from 'bun:test'
import questions from '../public/content/index.json'
import counter from '../public/content/counter.json'

const ids = new Set(questions.map(q => q.id))

test('el índice contiene cada pregunta del README una sola vez', async () => {
  const readme = await Bun.file('README.md').text()
  const titles = Array.from(readme.matchAll(/^#### (.+)$/gm), m => m[1].trim())
  expect(questions.map(q => q.text.trim())).toEqual(titles)
  expect(ids.size).toBe(titles.length)
  expect(counter.total).toBe(ids.size)
})

for (const { id, text, level } of questions) {
  test(id, async () => {
    const article = await Bun.file(`public/content/${id}.json`).json()
    expect(article).toMatchObject({ id, title: text, level })
    expect(article.content).toContain('<')
    for (const [, target] of article.content.matchAll(/href="\/([^"#?]+)/g)) {
      expect(ids.has(target)).toBe(true)
    }

    const quiz = await Bun.file(`public/quiz/qa/${id}.json`).json()
    expect(quiz.length).toBeGreaterThan(0)
    for (const item of quiz) {
      expect(item.question_id).toBe(id)
      expect(item.question.trim()).toBeTruthy()
      const options = item.alternatives
      expect(options.filter(a => a.is_correct)).toHaveLength(1)
      // El libro necesita una respuesta correcta y tres distractores distintos.
      expect(options.length).toBeGreaterThanOrEqual(4)
      const labels = new Set(options.map(a => a.text.trim()))
      expect(labels.has('')).toBe(false)
      expect(labels.size).toBe(options.length)
    }
  })
}

test('los temas solo incluyen preguntas existentes y sin duplicados', async () => {
  const { topics } = await import('../src/lib/topics')
  for (const group of Object.values(topics)) {
    expect(new Set(group).size).toBe(group.length)
    for (const slug of group) expect(ids.has(slug)).toBe(true)
  }
})
