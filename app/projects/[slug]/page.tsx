'use client'

import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Globe, Zap, Users, TrendingUp, Code, Database, ArrowLeft, Calendar, MapPin, Building, Star, CheckCircle, ArrowUpRight } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Settings from '@/components/Settings'
import Link from 'next/link'

const ProjectDetailsPage = () => {
  const params = useParams()
  const slug = params.slug as string

  // Project data - in a real app, this would come from an API or database
  const projects = [
    {
      slug: 'ottokit-all-in-one-automation-platform',
      title: 'OttoKit: All-in-One Automation Platform',
      subtitle: 'Formerly SureTriggers - Brainstorm Force, US LLC',
      description: 'A comprehensive automation platform that integrates 150+ third-party applications, significantly expanding platform functionality and user capabilities.',
      longDescription: 'OttoKit represents a paradigm shift in automation technology, providing businesses with unprecedented control over their digital workflows. The platform seamlessly connects disparate systems, enabling complex automation scenarios that were previously impossible or extremely time-consuming to implement.',
      image: '/api/placeholder/800/500',
      technologies: ['PHP/Laravel', 'MySQL', 'React', 'Tailwind CSS', 'WordPress', 'REST APIs', 'Webhooks', 'OAuth 2.0'],
      features: [
        'Integrated 150+ third-party apps, increasing functionality by 50%',
        'Built Laravel + React app builder, reducing integration time by 30%',
        'Improved code quality with SonarQube, PHPCS, and PHPStan',
        'Advanced workflow automation with conditional logic',
        'Real-time monitoring and analytics dashboard',
        'Multi-tenant architecture for scalability'
      ],
      impact: '50% Functionality Increase',
      liveUrl: 'https://ottokit.com',
      githubUrl: null,
      category: 'Enterprise Platform',
      duration: '18 months',
      teamSize: '8 developers',
      challenges: [
        'Complex third-party API integrations',
        'Performance optimization for large datasets',
        'Ensuring data security across integrations',
        'Maintaining backward compatibility'
      ],
      solutions: [
        'Implemented robust error handling and retry mechanisms',
        'Used Redis caching and database optimization',
        'Implemented comprehensive security audits and encryption',
        'Created migration tools for seamless updates'
      ],
      results: [
        '50% increase in platform functionality',
        '30% reduction in integration development time',
        '99.9% uptime achieved',
        '500+ enterprise customers onboarded'
      ]
    },
    {
      slug: 'staff-timer-app',
      title: 'Staff Timer App',
      subtitle: 'Programmers Force, Lahore',
      description: 'A comprehensive time tracking and management solution designed for commercial use, featuring advanced notification systems and back-office management.',
      longDescription: 'Staff Timer App revolutionizes how businesses manage employee time and productivity. The application provides real-time tracking, automated reporting, and intelligent insights that help organizations optimize their workforce management.',
      image: '/api/placeholder/800/500',
      technologies: ['PHP/Laravel', 'MySQL', 'Vue.js', 'Pusher', 'Redis', 'Cron Jobs'],
      features: [
        'Developed notification and management modules, boosting engagement by 20%',
        'Enhanced back-office efficiency by 15%',
        'Comprehensive time tracking and reporting system',
        'Real-time notifications and alerts',
        'Advanced reporting and analytics',
        'Mobile-responsive design'
      ],
      impact: '20% Engagement Boost',
      liveUrl: 'https://stafftimerapp.com',
      githubUrl: null,
      category: 'Business Application',
      duration: '12 months',
      teamSize: '5 developers',
      challenges: [
        'Real-time synchronization across devices',
        'Handling large amounts of time data',
        'Ensuring accurate time calculations',
        'Mobile app performance optimization'
      ],
      solutions: [
        'Implemented WebSocket connections using Pusher',
        'Used database indexing and query optimization',
        'Created precise time calculation algorithms',
        'Implemented lazy loading and caching strategies'
      ],
      results: [
        '20% increase in employee engagement',
        '15% improvement in back-office efficiency',
        'Real-time tracking across 1000+ devices',
        '99.5% accuracy in time calculations'
      ]
    },
    {
      slug: 'shufti-pro',
      title: 'Shufti Pro',
      subtitle: 'Programmers Force, Lahore',
      description: 'Advanced identity verification and KYC platform with optimized performance and enhanced code quality.',
      longDescription: 'Shufti Pro is a cutting-edge identity verification platform that helps businesses comply with KYC regulations while providing a seamless user experience. The platform uses advanced AI algorithms to verify identities quickly and accurately.',
      image: '/api/placeholder/800/500',
      technologies: ['PHP/Laravel', 'MySQL', 'Vue.js', 'AI/ML APIs', 'AWS Services', 'Docker'],
      features: [
        'Added features and optimized queries, improving performance by 25%',
        'Improved overall code quality, leading to a 20% reduction in bugs and issues',
        'Enhanced user experience and verification accuracy',
        'AI-powered document verification',
        'Real-time identity validation',
        'Comprehensive audit trails'
      ],
      impact: '25% Performance Improvement',
      liveUrl: 'https://shuftipro.com',
      githubUrl: null,
      category: 'Security Platform',
      duration: '15 months',
      teamSize: '6 developers',
      challenges: [
        'Integrating multiple AI verification services',
        'Ensuring data privacy and security',
        'Optimizing verification speed',
        'Handling high-volume verification requests'
      ],
      solutions: [
        'Implemented service abstraction layer for AI providers',
        'Used end-to-end encryption and secure data handling',
        'Implemented caching and parallel processing',
        'Created load balancing and auto-scaling solutions'
      ],
      results: [
        '25% improvement in verification performance',
        '20% reduction in verification errors',
        '99.8% accuracy in identity verification',
        'Support for 50+ document types'
      ]
    },
    {
      slug: 'yegar',
      title: 'YeGhar',
      subtitle: 'High Rank Technologies (Pvt) Ltd. Islamabad',
      description: 'Real estate platform with robust backend architecture designed for scalability and performance.',
      longDescription: 'YeGhar is a comprehensive real estate platform that connects buyers, sellers, and agents in a seamless digital marketplace. The platform features advanced search capabilities, property management tools, and integrated communication systems.',
      image: '/api/placeholder/800/500',
      technologies: ['PHP/CodeIgniter', 'MySQL', 'Bootstrap 3', 'HTML', 'CSS', 'jQuery', 'AJAX', 'Google Maps API'],
      features: [
        'Involved in the development and design of the backend architecture',
        'Significantly improved the platform\'s scalability',
        'Responsive design with modern UI/UX principles',
        'Advanced property search and filtering',
        'Interactive maps and location services',
        'Integrated messaging system'
      ],
      impact: 'Enhanced Scalability',
      liveUrl: null,
      githubUrl: null,
      category: 'Real Estate Platform',
      duration: '10 months',
      teamSize: '4 developers',
      challenges: [
        'Handling large property databases',
        'Implementing complex search algorithms',
        'Ensuring responsive design across devices',
        'Integrating third-party mapping services'
      ],
      solutions: [
        'Implemented database optimization and caching',
        'Created efficient search indexing and algorithms',
        'Used responsive design frameworks and testing',
        'Built robust API integrations with mapping services'
      ],
      results: [
        '50% improvement in search performance',
        'Enhanced user experience across all devices',
        'Support for 10,000+ property listings',
        '99% uptime achieved'
      ]
    }
  ]

  const project = projects.find(p => p.slug === slug)

  if (!project) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <Navigation />
        <div className="container-custom pt-32">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Project Not Found</h1>
            <p className="text-slate-600 mb-8">The project you're looking for doesn't exist.</p>
            <Link href="/projects" className="btn-primary">
              <ArrowLeft size={20} className="mr-2" />
              Back to Projects
            </Link>
          </div>
        </div>
        <Settings />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16">
        <div className="container-custom">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Link href="/projects" className="inline-flex items-center text-slate-600 hover:text-slate-900 transition-colors duration-200">
              <ArrowLeft size={20} className="mr-2" />
              Back to Projects
            </Link>
          </motion.div>

          {/* Project Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center space-x-3 mb-4">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-slate-100 text-slate-800">
                {project.category}
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-500">{project.subtitle}</span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              {project.title}
            </h1>
            
            <p className="text-xl text-slate-600 max-w-4xl leading-relaxed">
              {project.longDescription}
            </p>
          </motion.div>

          {/* Project Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid md:grid-cols-4 gap-6 mb-12"
          >
            <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-100">
              <div className="flex items-center space-x-3">
                <Calendar size={24} className="text-slate-600" />
                <div>
                  <div className="text-2xl font-bold text-slate-900">{project.duration}</div>
                  <div className="text-slate-600">Duration</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-100">
              <div className="flex items-center space-x-3">
                <Users size={24} className="text-slate-600" />
                <div>
                  <div className="text-2xl font-bold text-slate-900">{project.teamSize}</div>
                  <div className="text-slate-600">Team Size</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-100">
              <div className="flex items-center space-x-3">
                <Zap size={24} className="text-slate-600" />
                <div>
                  <div className="text-2xl font-bold text-slate-900">{project.impact}</div>
                  <div className="text-slate-600">Impact</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-100">
              <div className="flex items-center space-x-3">
                <Star size={24} className="text-slate-600" />
                <div>
                  <div className="text-2xl font-bold text-slate-900">4.9/5</div>
                  <div className="text-slate-600">Rating</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-16"
          >
            {project.liveUrl && (
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Globe size={20} className="mr-2" />
                Live Demo
                <ArrowUpRight size={20} className="ml-2" />
              </motion.a>
            )}
            
            {project.githubUrl && (
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Github size={20} className="mr-2" />
                View Code
                <ArrowUpRight size={20} className="ml-2" />
              </motion.a>
            )}
          </motion.div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              {/* Key Features */}
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center">
                  <TrendingUp size={28} className="mr-3 text-slate-600" />
                  Key Features
                </h2>
                <div className="space-y-4">
                  {project.features.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center">
                  <Code size={28} className="mr-3 text-slate-600" />
                  Technologies Used
                </h2>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
            >
              {/* Challenges & Solutions */}
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Challenges & Solutions</h2>
                <div className="space-y-6">
                  {project.challenges.map((challenge, index) => (
                    <div key={index} className="bg-slate-50 rounded-xl p-6">
                      <h3 className="font-semibold text-slate-900 mb-2">Challenge {index + 1}</h3>
                      <p className="text-slate-600 mb-3">{challenge}</p>
                      <h4 className="font-medium text-slate-800 mb-2">Solution:</h4>
                      <p className="text-slate-700">{project.solutions[index]}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Results */}
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Results & Achievements</h2>
                <div className="space-y-4">
                  {project.results.map((result, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-slate-700 leading-relaxed">{result}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">Ready to Start Your Project?</h2>
            <p className="text-slate-200 text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss how I can help you build something amazing. Whether it's a new application, 
              website redesign, or system optimization, I'm here to turn your vision into reality.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary bg-white text-slate-900 hover:bg-gray-100">
                Get In Touch
              </Link>
              <Link href="/projects" className="border-2 border-white text-white hover:bg-white hover:text-slate-900 font-medium py-3 px-8 rounded-lg transition-all duration-200">
                View All Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default ProjectDetailsPage
