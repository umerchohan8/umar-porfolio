'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code, Database, Cloud, Zap, Users, Award, TrendingUp, Target, Globe, Rocket, Shield, Lightbulb, ArrowRight } from 'lucide-react'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const expertiseAreas = [
    {
      icon: Code,
      title: 'Full Stack Development',
      description: 'End-to-end application development with modern frameworks and architectures',
      technologies: ['Laravel', 'React', 'Vue.js', 'ASP.NET Core'],
      color: 'from-slate-600 to-slate-800 dark:from-slate-400 dark:to-slate-600'
    },
    {
      icon: Database,
      title: 'Database Architecture',
      description: 'Designing scalable database systems and optimizing performance',
      technologies: ['MySQL', 'PostgreSQL', 'SQL Server', 'DynamoDB'],
      color: 'from-slate-700 to-slate-900 dark:from-slate-500 dark:to-slate-700'
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      description: 'Deploying and managing applications in cloud environments',
      technologies: ['AWS', 'Google Cloud', 'Docker', 'CI/CD'],
      color: 'from-slate-800 to-slate-900 dark:from-slate-600 dark:to-slate-800'
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Improving application speed and user experience',
      technologies: ['Code Optimization', 'Caching', 'Load Balancing', 'Monitoring'],
      color: 'from-slate-600 to-slate-800 dark:from-slate-400 dark:to-slate-600'
    }
  ]

  const careerMilestones = [
    {
      year: '2024',
      title: 'Senior Full Stack Developer',
      company: 'TopBoffin',
      achievement: 'Leading enterprise applications with Vue.js 3 and ASP.NET Core microservices'
    },
    {
      year: '2022',
      title: 'Senior PHP Developer',
      company: 'Brainstorm Force, US LLC',
      achievement: 'Expanded platform functionality by integrating 150+ third-party applications'
    },
    {
      year: '2020',
      title: 'Software Developer',
      company: 'Horizon Tech Services',
      achievement: 'Increased team efficiency by 40% through mentoring and training'
    },
    {
      year: '2018',
      title: 'Laravel Developer',
      company: 'BiniTelecom',
      achievement: 'Enhanced LMS capabilities with video/audio integration features'
    }
  ]

  return (
    <section id="about" className="section-padding transition-colors duration-300" style={{ background: 'var(--color-surface)' }}>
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
            <Users size={20} className="mr-2" />
            Professional Journey
          </motion.div>
          
          <h2 className="section-title">
            My Story & Expertise
          </h2>
          <p className="section-subtitle">
            From junior developer to senior full stack engineer - a journey of continuous learning, 
            technical growth, and delivering exceptional business value
          </p>
        </motion.div>

        {/* Expertise Areas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {expertiseAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
              className="text-center group"
            >
              <div className={`w-20 h-20 bg-gradient-to-br ${area.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                <area.icon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4">{area.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">{area.description}</p>
              <div className="flex flex-wrap justify-center gap-2">
                {area.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm rounded-full font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Career Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600"></div>
          
          {careerMilestones.map((milestone, index) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 + index * 0.2, duration: 0.8 }}
              className={`relative mb-12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}
            >
              {/* Timeline Dot */}
              <div className={`absolute top-6 w-4 h-4 bg-slate-900 dark:bg-slate-100 rounded-full border-4 border-white dark:border-slate-800 ${
                index % 2 === 0 ? 'left-1/2 transform -translate-x-1/2' : 'left-1/2 transform -translate-x-1/2'
              }`}></div>
              
              {/* Content */}
              <div className={`${index % 2 === 0 ? 'mr-8' : 'ml-8'}`}>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">{milestone.year}</span>
                    <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-slate-800 dark:from-slate-400 dark:to-slate-600 rounded-xl flex items-center justify-center">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">{milestone.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 font-medium mb-3">{milestone.company}</p>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{milestone.achievement}</p>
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
            href="#skills"
            className="btn-primary inline-flex items-center space-x-3 text-lg px-8 py-4"
          >
            <span>View My Skills</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default About
