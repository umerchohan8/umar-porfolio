'use client'

import { motion } from 'framer-motion'
import { Sun, Moon, Monitor } from 'lucide-react'
import { useTheme } from './ThemeContext'

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme()

  const themes = [
    { id: 'light', icon: Sun, label: 'Light' },
    { id: 'dark', icon: Moon, label: 'Dark' },
    { id: 'auto', icon: Monitor, label: 'Auto' }
  ]

  const currentTheme = themes.find(t => t.id === theme)
  const nextTheme = themes[(themes.findIndex(t => t.id === theme) + 1) % themes.length]

  const handleToggle = () => {
    setTheme(nextTheme.id as 'light' | 'dark' | 'auto')
  }

  return (
    <motion.button
      onClick={handleToggle}
      className="fixed top-24 right-4 z-40 w-12 h-12 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      title={`Current: ${currentTheme?.label}. Click for ${nextTheme?.label}`}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -180, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {currentTheme?.icon && <currentTheme.icon size={20} />}
      </motion.div>
    </motion.button>
  )
}

export default ThemeToggle
