'use client'

import { motion } from 'framer-motion'
import Card from '@/components/Card'
import Link from 'next/link'

interface Post {
  slug: string
  title: string
  date: string
  description?: string
  readTime?: string
  tags?: string[]
}

interface BlogListProps {
  posts: Post[]
}

export default function BlogList({ posts }: BlogListProps) {
  const today = new Date()
  const sevenDaysAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)

  const isNewPost = (dateString: string) => {
    const postDate = new Date(dateString)
    return postDate > sevenDaysAgo
  }

  return (
    <div className="space-y-6">
      {posts.map((post, index) => {
        const isNew = isNewPost(post.date)
        return (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Link href={`/blog/${post.slug}`}>
              <Card className={isNew ? 'border border-accent/50 bg-accent/5' : ''}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-text-muted">
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                    {isNew && (
                      <span className="px-2 py-1 text-xs font-semibold text-accent bg-accent/10 rounded">
                        NEW
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-text-muted">{post.readTime || '5 min read'}</span>
                </div>
                <h2 className="text-2xl font-semibold mb-3 text-accent hover:text-accent-light transition-colors">
                  {post.title}
                </h2>
                <p className="text-text-secondary leading-relaxed">
                  {post.description || 'No description provided'}
                </p>
                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-1 rounded bg-text-muted/10 text-text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </Card>
            </Link>
          </motion.div>
        )
      })}
    </div>
  )
}
