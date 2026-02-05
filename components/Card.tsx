'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  href?: string
  onClick?: () => void
}

export default function Card({ children, className = '', href, onClick }: CardProps) {
  const content = (
    <motion.div
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className={`
        relative p-6 rounded-lg border border-white/10 
        bg-background-secondary/50 backdrop-blur-sm
        hover:border-accent/30 hover:shadow-[0_0_20px_rgba(168,85,247,0.1)]
        transition-all duration-300
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </motion.div>
  )

  if (href) {
    return (
      <a href={href} className="block">
        {content}
      </a>
    )
  }

  return content
}
