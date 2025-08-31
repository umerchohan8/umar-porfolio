'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, Globe, Zap, Users, TrendingUp, Code, Database, ArrowRight } from 'lucide-react'

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const projects = [
    {
      title: 'OttoKit: All-in-One Automation Platform',
      subtitle: 'Formerly SureTriggers - Brainstorm Force, US LLC',
      description: 'A comprehensive automation platform that integrates 150+ third-party applications, significantly expanding platform functionality and user capabilities.',
      image: '/api/placeholder/600/400',
      technologies: ['PHP/Laravel', 'MySQL', 'React', 'Tailwind CSS', 'WordPress'],
      features: [
        'Integrated 150+ third-party apps, increasing functionality by 50%',
        'Built Laravel + React app builder, reducing integration time by 30%',
        'Improved code quality with SonarQube, PHPCS, and PHPStan'
      ],
      impact: '50% Functionality Increase',
      liveUrl: 'https://ottokit.com',
      githubUrl: null,
      category: 'Enterprise Platform'
    },
    {
      title: 'Staff Timer App',
      subtitle: 'Programmers Force, Lahore',
      description: 'A comprehensive time tracking and management solution designed for commercial use, featuring advanced notification systems and back-office management.',
      image: '/api/placeholder/600/400',
      technologies: ['PHP/Laravel', 'MySQL', 'Vue.js'],
      features: [
        'Developed notification and management modules, boosting engagement by 20%',
        'Enhanced back-office efficiency by 15%',
        'Comprehensive time tracking and reporting system'
      ],
      impact: '20% Engagement Boost',
      liveUrl: 'https://stafftimerapp.com',
      githubUrl: null,
      category: 'Business Application'
    },
    {
      title: 'Shufti Pro',
      subtitle: 'Programmers Force, Lahore',
      description: 'Advanced identity verification and KYC platform with optimized performance and enhanced code quality.',
      image: '/api/placeholder/600/400',
      technologies: ['PHP/Laravel', 'MySQL', 'Vue.js'],
      features: [
        'Added features and optimized queries, improving performance by 25%',
        'Improved overall code quality, leading to a 20% reduction in bugs and issues',
        'Enhanced user experience and verification accuracy'
      ],
      impact: '25% Performance Improvement',
      liveUrl: 'https://shuftipro.com',
      githubUrl: null,
      category: 'Security Platform'
    },
    {
      title: 'YeGhar',
      subtitle: 'High Rank Technologies (Pvt) Ltd. Islamabad',
      description: 'Real estate platform with robust backend architecture designed for scalability and performance.',
      image: '/api/placeholder/600/400',
      technologies: ['PHP/CodeIgniter', 'MySQL', 'Bootstrap 3', 'HTML', 'CSS', 'jQuery', 'AJAX'],
      features: [
        'Involved in the development and design of the backend architecture',
        'Significantly improved the platform\'s scalability',
        'Responsive design with modern UI/UX principles'
      ],
      impact: 'Enhanced Scalability',
      liveUrl: null,
      githubUrl: null,
      category: 'Real Estate Platform'
    }
  ]

  const categories = ['All', 'Enterprise Platform', 'Business Application', 'Security Platform', 'Real Estate Platform']

  return (
    <section id="projects" className="section-padding transition-colors duration-300" style={{ background: 'var(--color-background)' }}>
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center px-6 py-3 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-full text-sm font-medium mb-8 shadow-xl"
          >
            <Code size={20} className="mr-2" />
            Portfolio Showcase
          </motion.div>

          <h2 className="section-title">
            Featured Projects
          </h2>
          <p className="section-subtitle">
            Showcasing my best work across various domains, demonstrating technical expertise and business impact
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
              className="group"
            >
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700 overflow-hidden">
                {/* Project Image */}
                <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-200/50 to-slate-300/50 dark:from-slate-600/50 dark:to-slate-500/50"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl opacity-20">🚀</div>
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>

                  {/* Impact Badge */}
                  <div className="absolute top-4 right-4">
                    <div className="flex items-center space-x-2 px-3 py-1 bg-green-500 text-white text-xs font-medium rounded-full">
                      <TrendingUp size={12} />
                      <span>{project.impact}</span>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">{project.subtitle}</p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">{project.description}</p>

                  {/* Features */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3 flex items-center">
                      <Zap size={16} className="mr-2 text-slate-600 dark:text-slate-400" />
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-2 text-sm text-slate-600 dark:text-slate-400">
                          <div className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3 flex items-center">
                      <Code size={16} className="mr-2 text-slate-600 dark:text-slate-400" />
                      Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs rounded-full font-medium border border-slate-200 dark:border-slate-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-3">
                    {project.liveUrl && (
                      <motion.a
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 text-center py-2 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
                      >
                        <Globe size={16} />
                        <span>Live Demo</span>
                      </motion.a>
                    )}
                    
                    {project.githubUrl && (
                      <motion.a
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 text-center py-2 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
                      >
                        <Github size={16} />
                        <span>Source Code</span>
                      </motion.a>
                    )}

                    {!project.liveUrl && !project.githubUrl && (
                      <div className="flex-1 text-center py-2 px-4 text-slate-500 dark:text-slate-400 text-sm">
                        Demo available upon request
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center"
        >
          <motion.a
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="#contact"
            className="btn-primary inline-flex items-center space-x-3 text-lg px-8 py-4"
          >
            <span>Start a Project</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
