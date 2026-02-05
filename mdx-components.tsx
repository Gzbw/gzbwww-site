import type { MDXComponents } from 'mdx/types'
import { ReactNode } from 'react'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children, ...props }: any) => (
      <h1 className="text-4xl font-bold mb-4 mt-8 text-accent" {...props}>{children}</h1>
    ),
    h2: ({ children, ...props }: any) => (
      <h2 className="text-3xl font-bold mb-3 mt-6 text-accent" {...props}>{children}</h2>
    ),
    h3: ({ children, ...props }: any) => (
      <h3 className="text-2xl font-bold mb-2 mt-4 text-accent" {...props}>{children}</h3>
    ),
    p: ({ children, ...props }: any) => (
      <p className="text-text-secondary mb-4 leading-relaxed" {...props}>{children}</p>
    ),
    a: ({ href, children, ...props }: any) => (
      <a
        href={href}
        className="text-accent hover:text-accent-light underline transition-colors"
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),
    code: ({ children, ...props }: any) => (
      <code className="px-2 py-1 rounded bg-background-secondary text-accent text-sm font-mono" {...props}>
        {children}
      </code>
    ),
    pre: ({ children, ...props }: any) => (
      <pre className="p-4 rounded-lg bg-background-secondary border border-white/10 overflow-x-auto mb-4" {...props}>
        {children}
      </pre>
    ),
    ul: ({ children, ...props }: any) => (
      <ul className="list-disc list-inside mb-4 space-y-2 text-text-secondary" {...props}>{children}</ul>
    ),
    ol: ({ children, ...props }: any) => (
      <ol className="list-decimal list-inside mb-4 space-y-2 text-text-secondary" {...props}>{children}</ol>
    ),
    li: ({ children, ...props }: any) => (
      <li className="ml-4" {...props}>{children}</li>
    ),
    blockquote: ({ children, ...props }: any) => (
      <blockquote className="border-l-4 border-accent pl-4 italic text-text-secondary mb-4" {...props}>
        {children}
      </blockquote>
    ),
    ...components,
  }
}
