import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Muhammad Umar Bilal - Full Stack Developer Portfolio',
  description: 'Professional Full Stack Developer specializing in modern web technologies, creating scalable and user-friendly applications.',
  keywords: ['Full Stack Developer', 'React', 'Next.js', 'Node.js', 'TypeScript', 'Web Development'],
  authors: [{ name: 'Umar' }],
  creator: 'Umar',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://umar-portfolio.vercel.app',
    title: 'Muhammad Umar Bilal - Full Stack Developer Portfolio',
    description: 'Professional Full Stack Developer specializing in modern web technologies.',
    siteName: 'Umar Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Umar Bilal - Full Stack Developer Portfolio',
    description: 'Professional Full Stack Developer specializing in modern web technologies.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
