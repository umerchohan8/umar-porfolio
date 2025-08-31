'use client'

import { motion } from 'framer-motion'
import Experience from '@/components/Experience'
import Navigation from '@/components/Navigation'
import Settings from '@/components/Settings'

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <Navigation />
      <Experience />
      <Settings />
    </main>
  )
}
