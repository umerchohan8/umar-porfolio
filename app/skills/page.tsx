'use client'

import { motion } from 'framer-motion'
import Skills from '@/components/Skills'
import Navigation from '@/components/Navigation'
import Settings from '@/components/Settings'

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <Navigation />
      <Skills />
      <Settings />
    </main>
  )
}
