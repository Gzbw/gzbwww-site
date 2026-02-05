'use client'

import { motion } from 'framer-motion'
import Card from '@/components/Card'

const setupCategories = [
  {
    title: 'ПК',
    items: [
      { name: 'CPU', value: 'AMD Ryzen 5 9600X' },
      { name: 'GPU', value: 'NVIDIA RTX 5070' },
      { name: 'RAM', value: '32GB DDR5 6000MHz' },
      { name: 'Storage', value: '2TB NVMe SSD + 2TB HDD' },
      { name: 'Monitor', value: '27" 2K Samsung OLED' },
      { name: 'Keyboard 1', value: 'Mchose MIX 87' },
      { name: 'Keyboard 2', value: 'Mchose Ace 68' },
      { name: 'Mouse 1', value: 'Mchose L7 Ultra' },
      { name: 'Mouse 2', value: 'WLMouse Beast X Max ' },
      { name: 'Headphones', value: 'Sony WH-1000XM4' },
      { name: 'Mic', value: 'Rode PodMic' },
      { name: 'Mousepad', value: 'Artisan Zero' },
    ],
  },
  {
    title: 'Софт',
    items: [
      { name: 'OS', value: 'Windows 11' },
      { name: 'Editor', value: 'VS Code / Cursor' },
      { name: 'Terminal', value: 'Windows Terminal' },
      { name: 'Browser', value: 'Zen Browser' },
      { name: 'Design', value: 'Figma' },
      { name: 'Version Control', value: 'Git' },
    ],
  },
  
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
            Мой ПК Сетап
          </h1>
          <motion.p
  className="text-xl text-text-secondary"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Инструменты и оборудование, которые я использую для разработки.<br />
  Разгоном занимался{' '}
  <motion.a
    href="https://t.me/Yoxi1"
    target="_blank"
    rel="noopener noreferrer"
     className="text-red-500 hover:text-red-400 hover:font-bold transition-colors"
    whileHover={{ scale: 1.1 }}
  >
    Yoxi1
  </motion.a>, я ему очень благодарен за помощь.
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
