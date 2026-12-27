import index from '../../public/content/index.json'
import { topics } from './topics'
import { decodeEntities } from './markdown'

export type PostIndexItem = {
  id: string
  text: string
  level: number
}

export type PostData = {
  content: string
  level: number
  title: string
  related: PostIndexItem[]
  prev: PostIndexItem | null
  next: PostIndexItem | null
}

const posts = import.meta.glob<Pick<PostData, 'title' | 'content' | 'level'>>(
  '../../public/content/*.json',
  {
    eager: true,
    import: 'default',
  }
)

export function readIndex(): PostIndexItem[] {
  return index
}

// Follow each topic from the current question. Interleave topics for articles
// that cover several subjects and leave adjacent links to the footer.
function relatedQuestions(id: string, position: number) {
  const groups = Object.values(topics).filter(group => group.includes(id))
  const selected = new Set<string>()
  for (let offset = 1; groups.some(g => g.length > offset); offset++) {
    for (const group of groups) {
      if (group.length <= offset) continue
      const slug = group[(group.indexOf(id) + offset) % group.length]
      if (
        slug !== index[position - 1]?.id &&
        slug !== index[position + 1]?.id
      ) {
        selected.add(slug)
      }
    }
  }
  return [...selected].slice(0, 3).map(slug => byId.get(slug)!)
}

const byId = new Map(index.map(q => [q.id, q]))

export function listPosts() {
  return index.map(({ id }, i) => {
    const post = posts[`../../public/content/${id}.json`]
    if (!post?.content) throw new Error(`Missing article: ${id}`)
    return {
      params: { post: id },
      props: {
        ...post,
        related: relatedQuestions(id, i),
        prev: index[i - 1] ?? null,
        next: index[i + 1] ?? null,
      },
    }
  })
}

// Extract prose before Prism's line numbers and language labels are added.
export function toMetaDescription(content: string) {
  const text = decodeEntities(
    content
      .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>|<h[1-6]>[\s\S]*?<\/h[1-6]>/gi, ' ')
      .replace(/<br\s*\/?>|<\/(?:p|li|div)>/gi, ' ')
      .replace(/<[^>]*>/g, '')
  )
    .replace(/\s+/g, ' ')
    .trim()

  if (text.length <= 155) return text
  const excerpt = text.slice(0, 154)
  const end = excerpt.lastIndexOf('. ')
  if (end >= 95) return excerpt.slice(0, end + 1)
  return excerpt.replace(/\s+\S*$/, '').replace(/[,;:]$/, '') + '…'
}
