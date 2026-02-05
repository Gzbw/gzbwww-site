import Link from 'next/link'
import Button from '@/components/Button'

export default function BlogNotFound() {
  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
      <div className="text-center max-w-2xl mx-auto px-6">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Post Not Found</h1>
        <p className="text-text-secondary text-lg mb-8">
          The blog post you&apos;re looking for doesn&apos;t exist.
        </p>
        <Button href="/blog" variant="primary">
          Back to Blog
        </Button>
      </div>
    </div>
  )
}
