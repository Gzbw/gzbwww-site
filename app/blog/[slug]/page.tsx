import { notFound } from 'next/navigation'
import { getPostBySlug } from '@/lib/blog'

export default function BlogPost({ params }: { params: { slug: string } }) {
  let post
  try {
    post = getPostBySlug(params.slug)
  } catch (error) {
    notFound()
  }

  return (
    <article className="min-h-screen pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{post.title}</h1>
          <p className="text-text-muted">
            {new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>

        <div className="prose prose-invert max-w-none">
          <div className="text-text-secondary leading-relaxed space-y-4 prose prose-invert">
            <div dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
          </div>
        </div>
      </div>
    </article>
  )
}
