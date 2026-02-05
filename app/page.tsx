'use client'

import { motion } from 'framer-motion'
import Button from '@/components/Button'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            {' '}
            <span className="text-accent">GZBW8W</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl sm:text-2xl text-text-secondary mb-8 leading-relaxed"
          >
            Единственный путь стать умнее — играть с более сильным противником. <br/>
            Основы Шахмат (1899 г.)

          
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <Button href="/stack" variant="outline">
              О себе
            </Button>
            <Button href="/contact" variant="primary">
              Контакты
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Quick Links Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <Link href="/portfolio">
            <motion.div
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="p-8 rounded-lg border border-white/10 bg-background-secondary/50 backdrop-blur-sm hover:border-accent/30 hover:shadow-[0_0_20px_rgba(168,85,247,0.1)] transition-all duration-300"
            >
              <h3 className="text-2xl font-semibold mb-3 text-accent">Портфолио</h3>
              <p className="text-text-secondary">
                Последние работы/задания/проекты. 
              </p>
            </motion.div>
          </Link>

          <Link href="/blog">
            <motion.div
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="p-8 rounded-lg border border-white/10 bg-background-secondary/50 backdrop-blur-sm hover:border-accent/30 hover:shadow-[0_0_20px_rgba(168,85,247,0.1)] transition-all duration-300"
            >
              <h3 className="text-2xl font-semibold mb-3 text-accent">Блог</h3>
              <p className="text-text-secondary">
                Блог о программировании, тренировках, музыке и прочем другом.
              </p>
            </motion.div>
          </Link>

          <Link href="/setup">
            <motion.div
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="p-8 rounded-lg border border-white/10 bg-background-secondary/50 backdrop-blur-sm hover:border-accent/30 hover:shadow-[0_0_20px_rgba(168,85,247,0.1)] transition-all duration-300"
            >
              <h3 className="text-2xl font-semibold mb-3 text-accent">Сетап</h3>
              <p className="text-text-secondary">
                Рабочая лошадка для тяжелых задач.
              </p>
            </motion.div>
          </Link>

          <Link href="/stack">
            <motion.div
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="p-8 rounded-lg border border-white/10 bg-background-secondary/50 backdrop-blur-sm hover:border-accent/30 hover:shadow-[0_0_20px_rgba(168,85,247,0.1)] transition-all duration-300"
            >
              <h3 className="text-2xl font-semibold mb-3 text-accent">Стек</h3>
              <p className="text-text-secondary">
                Go/PostgreSQL/Docker/Git
              </p>
            </motion.div>
          </Link>
        </motion.div>
      </section>
    </div>
  )
}
