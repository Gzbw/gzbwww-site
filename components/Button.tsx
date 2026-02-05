'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import Link from 'next/link'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  type?: 'button' | 'submit' | 'reset'
}

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
}: ButtonProps) {
  const baseClasses = `
    inline-flex items-center justify-center
    px-6 py-3 rounded-lg
    font-medium text-sm
    transition-all duration-300
    ${className}
  `

  const variantClasses = {
    primary: `
      bg-accent text-background
      hover:bg-accent-light hover:shadow-[0_0_50px_rgba(168,85,247,0.4)]
    `,
    secondary: `
      bg-background-secondary border border-white/10 text-text-primary
      hover:border-accent/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.2)]
    `,
    outline: `
      border-2 border-accent text-accent
      hover:bg-accent/10 hover:shadow-[0_0_15px_rgba(168,85,247,0.2)]
    `,
  }

  const buttonContent = (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variantClasses[variant]}`}
      onClick={onClick}
      type={type}
    >
      {children}
    </motion.button>
  )

  if (href) {
    return (
      <Link href={href}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`${baseClasses} ${variantClasses[variant]}`}
        >
          {children}
        </motion.div>
      </Link>
    )
  }

  return buttonContent
}
