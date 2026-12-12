import index from '../../public/content/index.json'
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
  prev: PostIndexItem | null
  next: PostIndexItem | null
}

const posts = import.meta.glob<PostData>('../../public/content/*.json', {
  eager: true,
  import: 'default',
})

export function readIndex(): PostIndexItem[] {
  return index
}

export function listPosts() {
  return index.map(({ id }, i) => {
    const post = posts[`../../public/content/${id}.json`]
    if (!post?.content) throw new Error(`Missing article: ${id}`)
    return {
      params: { post: id },
      props: {
        ...post,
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

  if (text.length <= 160) return text
  const excerpt = text.slice(0, 159)
  const end = excerpt.lastIndexOf('. ')
  if (end >= 95) return excerpt.slice(0, end + 1)
  return excerpt.replace(/\s+\S*$/, '').replace(/[,;:]$/, '') + '…'
}
