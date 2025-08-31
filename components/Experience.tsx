'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, MapPin, Building, Award, TrendingUp, Users, Zap, Code, ArrowRight } from 'lucide-react'

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const experiences = [
    {
      company: 'TopBoffin',
      location: 'Lahore, Pakistan',
      position: 'Full Stack Developer',
      period: 'JUL 2024 - PRESENT',
      logo: '🏢',
      achievements: [
        'Delivered enterprise web applications with Vue.js 3 (Composition API) and ASP.NET Core microservices',
        'Reduced development time by designing reusable UI components and advanced input controls',
        'Enhanced data-driven functionality by leading REST API integrations for complex modules',
        'Increased performance and developer efficiency by migrating legacy components to modern architecture',
        'Coordinated with UI/UX teams and stakeholders to ensure on-time feature delivery'
      ],
      technologies: ['Vue.js 3', 'ASP.NET Core', 'Microservices', 'REST APIs', 'Modern Architecture'],
      impact: 'Scalability & Maintainability'
    },
    {
      company: 'Brainstorm Force, US LLC',
      location: 'Remote (US Company)',
      position: 'Senior PHP Developer',
      period: 'MAY 2022 - JUL 2024',
      logo: '🚀',
      achievements: [
        'Expanded platform functionality by integrating 150+ apps, including WordPress plugins',
        'Boosted integration efficiency by 70% through a Laravel + React app builder',
        'Reduced code errors by 30% via structured code reviews and quality tools',
        'Improved project delivery speed by collaborating with managers using Agile workflows in Git and Jira'
      ],
      technologies: ['PHP', 'Laravel', 'React', 'WordPress', 'Git', 'Jira', 'Agile'],
      impact: '70% Efficiency Boost'
    },
    {
      company: 'Horizon Tech. Services (Pvt) Ltd.',
      location: 'Islamabad, Pakistan',
      position: 'Software Developer',
      period: 'DEC 2020 - MAY 2022',
      logo: '⚡',
      achievements: [
        'Increased team efficiency by 40% through onboarding and training 5 developers',
        'Led database design and architecture to deliver projects on time and within scope'
      ],
      technologies: ['PHP', 'Laravel', 'Vue.js', 'MySQL', 'Database Design'],
      impact: '40% Team Efficiency'
    },
    {
      company: 'Programmers Force, Lahore',
      location: 'Lahore, Pakistan',
      position: 'Jr. Software Engineer',
      period: 'FEB 2019 - DEC 2020',
      logo: '💻',
      achievements: [
        'Strengthened Laravel & Vue.js expertise with advanced 3-month training',
        'Contributed to the development of a time tracking software for commercial use',
        'Enhanced problem-solving skills through hands-on project work and team collaboration'
      ],
      technologies: ['Laravel', 'Vue.js', 'PHP', 'MySQL', 'Time Tracking Software'],
      impact: 'Best Full Stack Performer Award'
    },
    {
      company: 'BiniTelecom Pvt. Ltd.',
      location: 'Rawalpindi, Pakistan',
      position: 'Laravel Developer',
      period: 'SEP 2018 - JAN 2019',
      logo: '🌐',
      achievements: [
        'Gained hands-on experience with Node.js and Python',
        'Enhanced LMS capabilities by integrating video/audio call features using Laravel',
        'Collaborated with cross-functional teams to ensure seamless integration of new features'
      ],
      technologies: ['Laravel', 'Node.js', 'Python', 'LMS', 'Video/Audio Integration'],
      impact: 'Enhanced LMS Features'
    },
    {
      company: 'High Rank Technologies (Pvt) Ltd.',
      location: 'Islamabad, Pakistan',
      position: 'Web Development Internship',
      period: 'OCT 2017 - SEP 2018',
      logo: '🎯',
      achievements: [
        'Contributed to responsive web apps in CodeIgniter and Laravel',
        'Improved user engagement and functionality of web applications'
      ],
      technologies: ['CodeIgniter', 'Laravel', 'PHP', 'MySQL', 'Responsive Design'],
      impact: 'Improved User Engagement'
    }
  ]

  return (
    <section id="experience" className="section-padding transition-colors duration-300" style={{ background: 'var(--color-surface)' }}>
      <div className="container-custom">
        {/* Header Section */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center px-6 py-3 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-full text-sm font-medium mb-8 shadow-xl"
          >
            <Building size={20} className="mr-2" />
            Professional Experience
          </motion.div>
          
          <h2 className="section-title">
            Career Journey
          </h2>
          <p className="section-subtitle">
            A progressive path from junior developer to senior full stack engineer, 
            demonstrating continuous growth and increasing responsibility
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600"></div>
          
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.company}
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
              className="relative mb-12 pl-20"
            >
              {/* Timeline Dot */}
              <div className="absolute left-6 top-6 w-4 h-4 bg-slate-900 dark:bg-slate-100 rounded-full border-4 border-white dark:border-slate-800 transform -translate-x-1/2"></div>
              
              {/* Experience Card */}
              <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl">{experience.logo}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">{experience.position}</h3>
                      <div className="flex items-center space-x-4 text-slate-600 dark:text-slate-400">
                        <div className="flex items-center space-x-2">
                          <Building size={16} />
                          <span className="font-medium">{experience.company}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin size={16} />
                          <span>{experience.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center space-x-2 mb-2">
                      <Calendar size={16} className="text-slate-500 dark:text-slate-400" />
                      <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{experience.period}</span>
                    </div>
                    <div className="inline-flex items-center px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm rounded-full font-medium">
                      <TrendingUp size={14} className="mr-1" />
                      {experience.impact}
                    </div>
                  </div>
                </div>

                {/* Achievements */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
                    <Award size={20} className="mr-2 text-slate-600 dark:text-slate-400" />
                    Key Achievements
                  </h4>
                  <ul className="space-y-3">
                    {experience.achievements.map((achievement, achievementIndex) => (
                      <motion.li
                        key={achievementIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.5 + index * 0.1 + achievementIndex * 0.05, duration: 0.6 }}
                        className="flex items-start space-x-3 text-slate-600 dark:text-slate-400"
                      >
                        <div className="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="leading-relaxed">{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
                    <Code size={20} className="mr-2 text-slate-600 dark:text-slate-400" />
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech, techIndex) => (
                      <motion.span
                        key={techIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.6 + index * 0.1 + techIndex * 0.05, duration: 0.6 }}
                        className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm rounded-full font-medium border border-slate-200 dark:border-slate-600"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Impact Summary */}
                <div className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-600">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-slate-600 to-slate-800 dark:from-slate-400 dark:to-slate-600 rounded-xl flex items-center justify-center">
                      <Zap size={20} className="text-white" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-slate-900 dark:text-slate-100">Business Impact</h5>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">{experience.impact}</p>
                    </div>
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
          className="text-center mt-16"
        >
          <motion.a
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="#projects"
            className="btn-primary inline-flex items-center space-x-3 text-lg px-8 py-4"
          >
            <span>View My Projects</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
