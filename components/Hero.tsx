'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Download, Mail, Linkedin, ArrowRight, Code, Database, Zap, Globe, Cpu } from 'lucide-react'

const Hero = () => {
  const scrollToAbout = () => {
    const element = document.querySelector('#about')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Sophisticated Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8fafc_1px,transparent_1px),linear-gradient(to_bottom,#f8fafc_1px,transparent_1px)] bg-[size:6rem_6rem] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] dark:bg-[size:6rem_6rem]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-slate-50/60 via-white/40 to-slate-100/60 dark:from-slate-900/60 dark:via-slate-800/40 dark:to-slate-900/60"></div>
      </div>

      {/* Geometric Background Elements */}
      <div className="absolute inset-0 -z-5">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-32 left-16 w-64 h-64 bg-gradient-to-br from-slate-200/20 to-slate-300/20 dark:from-slate-700/20 dark:to-slate-600/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-48 right-20 w-80 h-80 bg-gradient-to-br from-slate-300/15 to-slate-400/15 dark:from-slate-600/15 dark:to-slate-500/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute bottom-32 left-1/4 w-48 h-48 bg-gradient-to-br from-slate-400/10 to-slate-500/10 dark:from-slate-500/10 dark:to-slate-400/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          {/* Left Column - Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="text-left"
          >
            {/* Professional Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="inline-flex items-center px-6 py-3 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-full text-sm font-medium mb-8 shadow-xl relative z-20"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse"></span>
              Available for new opportunities
            </motion.div>

            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-lg lg:text-xl text-slate-600 dark:text-slate-400 font-medium mb-6"
            >
              Senior Full Stack Developer
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-5xl lg:text-7xl font-bold text-slate-900 dark:text-slate-100 mb-8 leading-tight"
            >
              Muhammad Umar Bilal
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="text-lg lg:text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed"
            >
              Crafting enterprise-grade solutions with 8+ years of expertise in scalable architectures, 
              performance optimization, and team leadership. Specializing in modern web technologies, 
              microservices architecture, and delivering measurable business impact.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-start gap-6 mb-12"
            >
              <motion.a
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="btn-primary text-lg px-10 py-5 flex items-center space-x-3 group"
              >
                <span>Start a Project</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
              </motion.a>
              
              <motion.a
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="/cv.pdf"
                download
                className="btn-secondary text-lg px-10 py-5 flex items-center space-x-3"
              >
                <Download size={20} />
                <span>Download CV</span>
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="flex items-center space-x-6"
            >
              <motion.a
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.linkedin.com/in/muhammad-umar-bilal-49a839144/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 rounded-2xl flex items-center justify-center text-white dark:text-slate-900 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <Linkedin size={24} />
              </motion.a>
              
              <motion.a
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:umerchohan8@gmail.com"
                className="w-14 h-14 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 rounded-2xl flex items-center justify-center text-white dark:text-slate-900 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <Mail size={24} />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column - Visual Elements & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="relative"
          >
            {/* Floating Stats Cards */}
            <div className="relative">
              {/* Main Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="glass-effect rounded-3xl p-8 shadow-2xl mb-8"
              >
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-6 text-center">Key Achievements</h3>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: Code, value: '8+', label: 'Years Experience', color: 'from-slate-600 to-slate-800 dark:from-slate-400 dark:to-slate-600' },
                    { icon: Database, value: '50+', label: 'Projects Delivered', color: 'from-slate-700 to-slate-900 dark:from-slate-500 dark:to-slate-700' },
                    { icon: Globe, value: 'Frontend', label: 'Expert Level', color: 'from-slate-600 to-slate-800 dark:from-slate-400 dark:to-slate-600' },
                    { icon: Cpu, value: 'Backend', label: 'Expert Level', color: 'from-slate-800 to-slate-900 dark:from-slate-600 dark:to-slate-800' }
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.7 + index * 0.1, duration: 0.6 }}
                      className="text-center"
                    >
                      <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                        <stat.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1">{stat.value}</div>
                      <div className="text-slate-600 dark:text-slate-400 font-medium text-sm">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Floating Tech Stack - Repositioned */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 0.8 }}
                className="absolute -top-4 -left-4 bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-100 dark:to-slate-200 text-white dark:text-slate-900 p-6 rounded-2xl shadow-xl"
              >
                <h4 className="text-lg font-semibold mb-3">Tech Stack</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>PHP/Laravel</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span>React/Vue.js</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span>ASP.NET Core</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            onClick={scrollToAbout}
            whileHover={{ y: 5 }}
            className="flex flex-col items-center text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors duration-300"
          >
            <span className="text-sm mb-3 font-medium">Explore My Work</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-6 border-2 border-slate-400 dark:border-slate-500 rounded-full flex items-center justify-center"
            >
              <ChevronDown size={16} />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
