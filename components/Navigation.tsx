'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact']
      const currentSection = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      
      if (currentSection) {
        setActiveSection(currentSection)
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', href: '#home', page: '/' },
    { name: 'About', href: '#about', page: '/about' },
    { name: 'Skills', href: '#skills', page: '/skills' },
    { name: 'Experience', href: '#experience', page: '/experience' },
    { name: 'Projects', href: '#projects', page: '/projects' },
    { name: 'Contact', href: '#contact', page: '/contact' },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  const navigateToPage = (page: string | null, href: string) => {
    if (page) {
      window.location.href = page
    } else {
      scrollToSection(href)
    }
    setIsOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-header transition-all duration-500 ${
        scrolled
          ? 'glass-effect shadow-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Removed duplicate name */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="text-2xl lg:text-3xl font-bold gradient-text cursor-pointer"
            onClick={() => window.location.href = '/'}
          >
            Portfolio
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '')
              return (
                <motion.button
                  key={item.name}
                  whileHover={{ y: -2 }}
                  onClick={() => navigateToPage(item.page, item.href)}
                  className={`font-medium transition-all duration-300 relative group ${
                    isActive 
                      ? 'text-slate-900 dark:text-slate-100' 
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {item.name}
                  <span className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 ${
                    isActive 
                      ? 'w-full bg-slate-900 dark:bg-slate-100' 
                      : 'w-0 bg-slate-900 dark:bg-slate-100 group-hover:w-full'
                  }`}></span>
                </motion.button>
              )
            })}
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="/cv.pdf"
              download
              className="btn-primary flex items-center space-x-2"
            >
              <Download size={18} />
              <span>Download CV</span>
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-300"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-slate-200/50 dark:border-slate-700/50 glass-effect"
            >
              <div className="py-6 space-y-3">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.replace('#', '')
                  return (
                    <button
                      key={item.name}
                      onClick={() => navigateToPage(item.page, item.href)}
                      className={`block w-full text-left px-4 py-3 rounded-xl transition-all duration-300 ${
                        isActive
                          ? 'text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-700'
                          : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {item.name}
                    </button>
                  )
                })}
                <a
                  href="/cv.pdf"
                  download
                  className="block w-full text-left px-4 py-3 text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all duration-300 font-medium"
                >
                  Download CV
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

export default Navigation
