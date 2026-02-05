'use client'

import { motion } from 'framer-motion'
import Card from '@/components/Card'
import Button from '@/components/Button'

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/Gzbw',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/gzbww/',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.953a6.002 6.002 0 01-10.105 0 6.002 6.002 0 010-10.105 6.002 6.002 0 0110.105 0 6.002 6.002 0 010 10.105zm-5.521-9.053a1.9 1.9 0 100 3.8 1.9 1.9 0 000-3.8z" />
        <circle cx="18.406" cy="5.594" r="1.44" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Telegram',
    url: 'https://t.me/gazabowow',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.328-.373-.115l-6.869 4.332-2.965-.924c-.644-.203-.658-.644.136-.953l11.566-4.458c.538-.197 1.006.128.832.941z" />
      </svg>
    ),
  },
  {
    name: 'Email',
    url: 'mailto:gzbwww@proton.me',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
]

export default function Contact() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            Контакты
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card>
                <div className="flex items-center space-x-4">
                  <div className="text-accent">{link.icon}</div>
                  <span className="text-lg font-medium">{link.name}</span>
                </div>
              </Card>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card>
            <h2 className="text-2xl font-semibold mb-4 text-accent">
              Отправить сообщение / Send a Message
            </h2>
            <p className="text-text-secondary mb-6">
            Не стесняйтесь обращаться ко мне через любую из платформ или воспользуйтесь формой ниже. <br/>
              Feel free to reach out through any of the platforms above, or use the form below.
            </p>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2 text-text-secondary">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-3 rounded-lg bg-background-secondary border border-white/10 text-text-primary placeholder-text-muted focus:outline-none focus:border-accent/50 transition-colors"
                  placeholder="Ваше имя / Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2 text-text-secondary">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 rounded-lg bg-background-secondary border border-white/10 text-text-primary placeholder-text-muted focus:outline-none focus:border-accent/50 transition-colors"
                  placeholder="почта@пример.ru / your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-text-secondary">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg bg-background-secondary border border-white/10 text-text-primary placeholder-text-muted focus:outline-none focus:border-accent/50 transition-colors resize-none"
                  placeholder="Ваше сообщение / Your message ..."
                />
              </div>
              <Button type="submit" variant="primary">
                Send Message
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
