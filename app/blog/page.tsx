'use client'

import { motion } from 'framer-motion'
import BlogList from './BlogList'
import { useState, useEffect } from 'react'

interface Post {
  slug: string
  title: string
  date: string
  description?: string
  readTime?: string
  tags?: string[]
}

export default function Blog() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/blog')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error('Error loading posts:', error)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            Блог
          </h1>
          <p className="text-xl text-text-secondary">
            Мысли, туториалы и инсайты.
          </p>
        </motion.div>

        {loading ? (
          <div className="text-center text-text-muted">Загружаю посты...</div>
        ) : posts.length > 0 ? (
          <BlogList posts={posts} />
        ) : (
          <div className="text-center text-text-muted">Постов не найдено</div>
        )}
      </div>
    </div>
  )
}
