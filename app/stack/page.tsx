'use client'

import { motion } from 'framer-motion'
import Card from '@/components/Card'

const setupCategories = [
  {
    title: 'Backend',
    items: [
      { name: 'Go', value: 'Jun' },
      { name: 'Python', value: 'Jun'},
      { name: 'PostgreSQL', value: 'Learning'},
      { name: 'Docker', value: 'Learining'},
      { name: 'Git', value: 'Learning'},
    ],
  },
  {
    title: 'Frontend',
    items: [
        { name: 'Next.JS', value: 'Frontend/SSR (learning)'},
        { name: 'TS', value:'Learning'},
        { name: 'TailwindCSS', value:'Learning'},
    ]
  }
  
]

export default function Setup() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            Мой Стэк
          </h1>
          <motion.p
  className="text-xl text-text-secondary"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  {' '}
  <motion.a
    href="https://go.dev/learn/"
    target="_blank"
    rel="noopener noreferrer"
     className="text-purple-500 hover:text-purple-400 hover:font-bold transition-colors"
    whileHover={{ scale: 1.1 }}
  >
    Go 
 - это современный, компилируемый, статически типизированный язык программирования с открытым исходным кодом, разработанный в Google.
  </motion.a>
</motion.p>

        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {setupCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <Card>
                <h2 className="text-2xl font-semibold mb-6 text-accent">
                  {category.title}
                </h2>
                <div className="space-y-4">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-3 border-b border-white/5 last:border-0"
                    >
                      <span className="text-text-secondary text-sm font-medium mb-1 sm:mb-0">
                        {item.name}
                      </span>
                      <span className="text-text-primary">{item.value}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
