'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Code2, 
  Database, 
  Cloud, 
  Globe, 
  Cpu, 
  Shield, 
  GitBranch, 
  Monitor,
  Zap,
  Layers,
  Users,
  CheckCircle,
  Star,
  TrendingUp,
  ArrowRight,
  Circle,
  Hexagon,
  Target,
  Rocket,
  Lightbulb,
  Award
} from 'lucide-react'

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Globe,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/30',
      borderColor: 'border-blue-200 dark:border-blue-800',
      skills: [
        { name: 'React.js', level: 88, years: '6+', status: 'Advanced' },
        { name: 'Vue.js', level: 85, years: '5+', status: 'Advanced' },
        { name: 'Tailwind CSS', level: 90, years: '4+', status: 'Expert' },
        { name: 'Bootstrap', level: 88, years: '7+', status: 'Expert' },
        { name: 'HTML5 & CSS3', level: 95, years: '8+', status: 'Expert' },
        { name: 'JavaScript (ES6+)', level: 92, years: '8+', status: 'Expert' }
      ]
    },
    {
      title: 'Backend Development',
      icon: Cpu,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50 dark:bg-purple-950/30',
      borderColor: 'border-purple-200 dark:border-purple-800',
      skills: [
        { name: 'PHP', level: 95, years: '8+', status: 'Expert' },
        { name: 'Laravel', level: 92, years: '7+', status: 'Expert' },
        { name: 'CodeIgniter', level: 88, years: '6+', status: 'Advanced' },
        { name: 'ASP.NET Core', level: 85, years: '4+', status: 'Advanced' },
        { name: 'Node.js', level: 80, years: '3+', status: 'Intermediate' },
        { name: 'Python', level: 75, years: '2+', status: 'Intermediate' }
      ]
    },
    {
      title: 'Database & ORM',
      icon: Database,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50 dark:bg-green-950/30',
      borderColor: 'border-green-200 dark:border-green-800',
      skills: [
        { name: 'MySQL', level: 92, years: '8+', status: 'Expert' },
        { name: 'PostgreSQL', level: 88, years: '5+', status: 'Advanced' },
        { name: 'SQL Server', level: 85, years: '4+', status: 'Advanced' },
        { name: 'Eloquent ORM', level: 90, years: '7+', status: 'Expert' },
        { name: 'Entity Framework', level: 85, years: '4+', status: 'Advanced' },
        { name: 'Database Design', level: 88, years: '7+', status: 'Expert' }
      ]
    },
    {
      title: 'Cloud & DevOps',
      icon: Cloud,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50 dark:bg-orange-950/30',
      borderColor: 'border-orange-200 dark:border-orange-800',
      skills: [
        { name: 'AWS Services', level: 85, years: '4+', status: 'Advanced' },
        { name: 'Google Cloud', level: 80, years: '3+', status: 'Intermediate' },
        { name: 'Git & GitHub', level: 90, years: '7+', status: 'Expert' },
        { name: 'Docker', level: 75, years: '3+', status: 'Intermediate' },
        { name: 'CI/CD Pipelines', level: 80, years: '4+', status: 'Advanced' },
        { name: 'Server Management', level: 85, years: '5+', status: 'Advanced' }
      ]
    }
  ]

  const proficiencyLevels = [
    { level: 'Expert', description: 'Deep expertise, can mentor others', color: 'from-green-500 to-emerald-500', icon: Star },
    { level: 'Advanced', description: 'Strong skills, independent work', color: 'from-blue-500 to-cyan-500', icon: CheckCircle },
    { level: 'Intermediate', description: 'Good foundation, learning advanced', color: 'from-yellow-500 to-orange-500', icon: Circle },
    { level: 'Beginner', description: 'Basic understanding, growing fast', color: 'from-red-500 to-pink-500', icon: Hexagon }
  ]

  return (
    <section id="skills" className="section-padding transition-colors duration-300" style={{ background: 'var(--color-background)' }}>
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
            <Code2 size={20} className="mr-2" />
            Technical Expertise
          </motion.div>
          
          <h2 className="section-title">
            Skills & Technologies
          </h2>
          <p className="section-subtitle">
            A comprehensive toolkit of modern technologies and frameworks, 
            continuously evolving to deliver cutting-edge solutions
          </p>
        </motion.div>

        {/* Skill Categories Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
              className={`${category.bgColor} ${category.borderColor} border-2 rounded-3xl p-8 transition-all duration-300 hover:shadow-xl`}
            >
              {/* Category Header */}
              <div className="flex items-center space-x-4 mb-8">
                <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{category.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">Core competencies & frameworks</p>
                </div>
              </div>

              {/* Skills List */}
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 + skillIndex * 0.05, duration: 0.6 }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <h4 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors duration-200">
                          {skill.name}
                        </h4>
                        <span className="text-sm text-slate-500 dark:text-slate-400">({skill.years})</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                          skill.status === 'Expert' ? 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300' :
                          skill.status === 'Advanced' ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300' :
                          skill.status === 'Intermediate' ? 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-300' :
                          'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300'
                        }`}>
                          {skill.status}
                        </span>
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ delay: 0.8 + index * 0.1 + skillIndex * 0.05, duration: 1, ease: "easeOut" }}
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                      />
                    </div>
                    
                    <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-1">
                      <span>Beginner</span>
                      <span>{skill.level}%</span>
                      <span>Expert</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Proficiency Levels */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-8 text-center">Proficiency Levels</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {proficiencyLevels.map((level, index) => (
              <motion.div
                key={level.level}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.6 }}
                className="text-center group"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${level.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <level.icon className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">{level.level}</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{level.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-center"
        >
          <motion.a
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="#experience"
            className="btn-primary inline-flex items-center space-x-3 text-lg px-8 py-4"
          >
            <span>View My Experience</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
