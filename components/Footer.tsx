'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="border-t border-white/5 bg-background-secondary/50"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} Gazabowow. All rights reserved.
          </p>
          <p className="text-text-muted text-sm mt-4 md:mt-0">
            Сделано при помощи Next.js & TailwindCSS
          </p>
        </div>
      </div>
    </motion.footer>
  )
}
