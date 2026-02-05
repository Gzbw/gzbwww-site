import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkHtml from 'remark-html'

const postsDirectory = path.join(process.cwd(), 'content/blog')

export interface Post {
  slug: string
  title: string
  date: string
  description?: string
  content: string
  contentHtml: string
  readTime?: string
  tags?: string[]
}

// Получить все посты
export function getAllPosts(): Post[] {
  const files = fs.readdirSync(postsDirectory)
  const posts = files
    .filter((file) => file.endsWith('.mdx') || file.endsWith('.md'))
    .map((file) => {
      const slug = file.replace(/\.(mdx|md)$/, '')
      return getPostBySlug(slug)
    })
    .sort((a, b) => {
      const dateA = new Date(a.date)
      const dateB = new Date(b.date)
      return dateB.getTime() - dateA.getTime()
    })

  return posts
}

// Получить пост по slug
export function getPostBySlug(slug: string): Post {
  const filePath = path.join(postsDirectory, `${slug}.mdx`)
  const backupPath = path.join(postsDirectory, `${slug}.md`)

  let fullPath = filePath
  if (!fs.existsSync(filePath) && fs.existsSync(backupPath)) {
    fullPath = backupPath
  }

  if (!fs.existsSync(fullPath)) {
    throw new Error(`Post not found: ${slug}`)
  }

  const file = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(file)

  // Синхронная компиляция markdown в HTML
  let contentHtml = ''
  try {
    // Используем промис-based API, но вызываем синхронно через процесс
    const processor = remark().use(remarkHtml)
    const html = processor.processSync(content)
    contentHtml = String(html)
  } catch (error) {
    console.error(`Error processing markdown for ${slug}:`, error)
    contentHtml = content
  }

  return {
    slug,
    title: data.title || '',
    date: typeof data.date === 'string' ? data.date : new Date(data.date).toISOString().split('T')[0],
    description: data.description,
    content,
    contentHtml,
    readTime: data.readTime,
    tags: Array.isArray(data.tags) ? data.tags : [],
  }
}
