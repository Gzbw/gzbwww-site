import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import RainBackground from '@/components/RainBackground'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'gzbww',
  description: 'Personal portfolio website showcasing projects, blog posts, and more.',
  keywords: ['portfolio', 'developer', 'designer', 'blog'],
  authors: [{ name: 'Alimzhan "gazabowow" Kassymzhanov' }],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Gzbww',
    description: 'Personal portfolio website',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <RainBackground />
        <div className="relative z-10">
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
