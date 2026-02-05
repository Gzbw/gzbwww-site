import Link from 'next/link'
import Button from '@/components/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
      <div className="text-center max-w-2xl mx-auto px-6">
        <h1 className="text-6xl sm:text-8xl font-bold mb-4 text-accent">404</h1>
        <h2 className="text-3xl sm:text-4xl font-semibold mb-4">Page Not Found</h2>
        <p className="text-text-secondary text-lg mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button href="/" variant="primary">
          Go Home
        </Button>
      </div>
    </div>
  )
}
