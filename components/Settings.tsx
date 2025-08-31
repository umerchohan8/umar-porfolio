'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Settings as SettingsIcon, X, Palette, Sun, Moon, Monitor, Eye, EyeOff, Smartphone } from 'lucide-react'
import { useTheme } from './ThemeContext'

// Theme color palettes
const colorPalettes = [
  {
    name: 'Default',
    colors: {
      primary: '#0f172a', // slate-900
      secondary: '#475569', // slate-600
      accent: '#3b82f6', // blue-500
      primaryHover: '#1e293b', // slate-800
      secondaryHover: '#64748b', // slate-500
      accentHover: '#2563eb' // blue-600
    }
  },
  {
    name: 'Ocean',
    colors: {
      primary: '#0c4a6e', // blue-900
      secondary: '#0369a1', // blue-700
      accent: '#0891b2', // cyan-600
      primaryHover: '#075985', // blue-800
      secondaryHover: '#0284c7', // blue-600
      accentHover: '#0e7490' // cyan-700
    }
  },
  {
    name: 'Forest',
    colors: {
      primary: '#14532d', // green-900
      secondary: '#15803d', // green-700
      accent: '#16a34a', // green-600
      primaryHover: '#166534', // green-800
      secondaryHover: '#16a34a', // green-600
      accentHover: '#15803d' // green-700
    }
  }
]

const Settings = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme, isDark } = useTheme()
  const [selectedColorPalette, setSelectedColorPalette] = useState('Default')
  const [fontSize, setFontSize] = useState('medium')
  const [animations, setAnimations] = useState(true)
  const [compactMode, setCompactMode] = useState(false)

  // Load settings from localStorage on component mount
  useEffect(() => {
    const savedPalette = localStorage.getItem('selectedColorPalette') || 'Default'
    const savedFontSize = localStorage.getItem('fontSize') || 'medium'
    const savedAnimations = localStorage.getItem('animations') !== 'false'
    const savedCompactMode = localStorage.getItem('compactMode') === 'true'

    setSelectedColorPalette(savedPalette)
    setFontSize(savedFontSize)
    setAnimations(savedAnimations)
    setCompactMode(savedCompactMode)

    // Apply saved settings
    applyColorPalette(colorPalettes.find(p => p.name === savedPalette) || colorPalettes[0])
    applyFontSize(savedFontSize)
    applyAnimations(savedAnimations)
    applyCompactMode(savedCompactMode)
  }, [])

  const themes = [
    { id: 'light', name: 'Light', icon: Sun, description: 'Clean and bright interface' },
    { id: 'dark', name: 'Dark', icon: Moon, description: 'Easy on the eyes' },
    { id: 'auto', name: 'Auto', icon: Monitor, description: 'Follows system preference' }
  ]

  const fontSizes = [
    { id: 'small', name: 'Small', size: 'text-sm' },
    { id: 'medium', name: 'Medium', size: 'text-base' },
    { id: 'large', name: 'Large', size: 'text-lg' }
  ]

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'auto') => {
    setTheme(newTheme)
  }

  const handleColorPaletteChange = (palette: string) => {
    const selectedPalette = colorPalettes.find(p => p.name === palette)
    if (selectedPalette) {
      applyColorPalette(selectedPalette)
    }
  }

  const handleFontSizeChange = (size: string) => {
    setFontSize(size)
    localStorage.setItem('fontSize', size)
    applyFontSize(size)
  }

  const handleAnimationToggle = () => {
    const newValue = !animations
    setAnimations(newValue)
    localStorage.setItem('animations', newValue.toString())
    applyAnimations(newValue)
  }

  const handleCompactModeToggle = () => {
    const newValue = !compactMode
    setCompactMode(newValue)
    localStorage.setItem('compactMode', newValue.toString())
    applyCompactMode(newValue)
  }

  const applyColorPalette = (palette: typeof colorPalettes[0]) => {
    const root = document.documentElement
    root.style.setProperty('--color-primary', palette.colors.primary)
    root.style.setProperty('--color-secondary', palette.colors.secondary)
    root.style.setProperty('--color-accent', palette.colors.accent)
    root.style.setProperty('--color-primary-hover', palette.colors.primaryHover)
    root.style.setProperty('--color-secondary-hover', palette.colors.secondaryHover)
    root.style.setProperty('--color-accent-hover', palette.colors.accentHover)
    
    // Save to localStorage
    localStorage.setItem('selectedColorPalette', palette.name)
    setSelectedColorPalette(palette.name)
  }

  const applyFontSize = (size: string) => {
    const root = document.documentElement
    root.style.fontSize = size === 'small' ? '14px' : size === 'large' ? '18px' : '16px'
  }

  const applyAnimations = (enabled: boolean) => {
    const root = document.documentElement
    if (!enabled) {
      root.style.setProperty('--animation-duration', '0s')
      root.style.setProperty('--transition-duration', '0s')
    } else {
      root.style.removeProperty('--animation-duration')
      root.style.removeProperty('--transition-duration')
    }
  }

  const applyCompactMode = (enabled: boolean) => {
    const root = document.documentElement
    if (enabled) {
      root.style.setProperty('--section-padding', '2rem')
      root.style.setProperty('--card-padding', '1rem')
      root.style.setProperty('--spacing-unit', '0.5rem')
    } else {
      root.style.removeProperty('--section-padding')
      root.style.removeProperty('--card-padding')
      root.style.removeProperty('--spacing-unit')
    }
  }

  const resetToDefaults = () => {
    const defaultTheme = 'light'
    const defaultPalette = 'Default'
    const defaultFontSize = 'medium'
    const defaultAnimations = true
    const defaultCompactMode = false

    setTheme(defaultTheme)
    setSelectedColorPalette(defaultPalette)
    setFontSize(defaultFontSize)
    setAnimations(defaultAnimations)
    setCompactMode(defaultCompactMode)

    // Clear localStorage
    localStorage.removeItem('selectedColorPalette')
    localStorage.removeItem('fontSize')
    localStorage.removeItem('animations')
    localStorage.removeItem('compactMode')

    // Apply defaults
    applyColorPalette(colorPalettes.find(p => p.name === defaultPalette) || colorPalettes[0])
    applyFontSize(defaultFontSize)
    applyAnimations(defaultAnimations)
    applyCompactMode(defaultCompactMode)
  }

  return (
    <>
      {/* Floating Settings Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed top-1/2 right-4 transform -translate-y-1/2 z-50 w-14 h-14 bg-slate-900 hover:bg-slate-800 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center group dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-900"
        whileHover={{ scale: 1.1, x: -5 }}
        whileTap={{ scale: 0.95 }}
      >
        <SettingsIcon size={24} className="group-hover:rotate-180 transition-transform duration-500" />
      </motion.button>

      {/* Settings Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50"
              onClick={() => setIsOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-96 max-w-[90vw] bg-white dark:bg-slate-900 shadow-2xl z-50 overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-slate-900 dark:bg-slate-800 text-white p-6 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <SettingsIcon size={24} />
                    <h2 className="text-xl font-bold">Settings</h2>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors duration-200"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-8">
                {/* Theme Selection */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
                    <Palette size={20} className="mr-2 text-slate-600 dark:text-slate-400" />
                    Theme
                  </h3>
                  <div className="space-y-3">
                    {themes.map((themeOption) => (
                      <button
                        key={themeOption.id}
                        onClick={() => handleThemeChange(themeOption.id as 'light' | 'dark' | 'auto')}
                        className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                          theme === themeOption.id
                            ? 'border-slate-900 dark:border-slate-100 bg-slate-50 dark:bg-slate-800'
                            : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            theme === themeOption.id ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                          }`}>
                            <themeOption.icon size={20} />
                          </div>
                          <div>
                            <div className="font-medium text-slate-900 dark:text-slate-100">{themeOption.name}</div>
                            <div className="text-sm text-slate-600 dark:text-slate-400">{themeOption.description}</div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Palette Selection */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
                    <Palette size={20} className="mr-2 text-slate-600 dark:text-slate-400" />
                    Color Palette
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {colorPalettes.map((palette) => (
                      <button
                        key={palette.name}
                        onClick={() => handleColorPaletteChange(palette.name)}
                        className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                          selectedColorPalette === palette.name
                            ? 'border-slate-900 dark:border-slate-100 bg-slate-50 dark:bg-slate-800'
                            : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="font-medium text-slate-900 dark:text-slate-100 text-sm">{palette.name}</div>
                          <div className="flex space-x-2">
                            <div 
                              className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-600" 
                              style={{ backgroundColor: palette.colors.primary }}
                              title="Primary"
                            ></div>
                            <div 
                              className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-600" 
                              style={{ backgroundColor: palette.colors.secondary }}
                              title="Secondary"
                            ></div>
                            <div 
                              className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-600" 
                              style={{ backgroundColor: palette.colors.accent }}
                              title="Accent"
                            ></div>
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">
                            Primary • Secondary • Accent
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Size */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">Font Size</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {fontSizes.map((size) => (
                      <button
                        key={size.id}
                        onClick={() => handleFontSizeChange(size.id)}
                        className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                          fontSize === size.id
                            ? 'border-slate-900 dark:border-slate-100 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                            : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <div className={`${size.size} font-medium`}>
                          {size.name}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Toggle Options */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Preferences</h3>
                  
                  {/* Animations Toggle */}
                  <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <div className="flex items-center space-x-3">
                      {animations ? <Eye size={20} className="text-slate-600 dark:text-slate-400" /> : <EyeOff size={20} className="text-slate-600 dark:text-slate-400" />}
                      <div>
                        <div className="font-medium text-slate-900 dark:text-slate-100">Animations</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">Enable smooth transitions</div>
                      </div>
                    </div>
                    <button
                      onClick={handleAnimationToggle}
                      className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${
                        animations ? 'bg-slate-900 dark:bg-slate-100' : 'bg-slate-300 dark:bg-slate-600'
                      }`}
                    >
                      <motion.div
                        className="w-5 h-5 bg-white dark:bg-slate-900 rounded-full shadow-md"
                        animate={{ x: animations ? 24 : 2 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    </button>
                  </div>

                  {/* Compact Mode Toggle */}
                  <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <Smartphone size={20} className="text-slate-600 dark:text-slate-400" />
                      <div>
                        <div className="font-medium text-slate-900 dark:text-slate-100">Compact Mode</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">Reduce spacing and padding</div>
                      </div>
                    </div>
                    <button
                      onClick={handleCompactModeToggle}
                      className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${
                        compactMode ? 'bg-slate-900 dark:bg-slate-100' : 'bg-slate-300 dark:bg-slate-600'
                      }`}
                    >
                      <motion.div
                        className="w-5 h-5 bg-white dark:bg-slate-900 rounded-full shadow-md"
                        animate={{ x: compactMode ? 24 : 2 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    </button>
                  </div>
                </div>

                {/* Reset Button */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                  <button 
                    onClick={resetToDefaults}
                    className="w-full py-3 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-lg transition-colors duration-200"
                  >
                    Reset to Defaults
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Settings
