'use client'

import { motion } from 'framer-motion'
import { BookOpen, Lightbulb, Users } from 'lucide-react'

const programs = [
  {
    icon: BookOpen,
    title: 'Nursery Program',
    age: 'Ages 2-4',
    description: 'Foundation building through play-based learning, developing social skills, language, and early literacy.',
    features: ['Language Development', 'Motor Skills', 'Social-Emotional Learning', 'Early Math Concepts'],
  },
  {
    icon: Lightbulb,
    title: 'Primary Program',
    age: 'Ages 5-11',
    description: 'Rigorous academics combined with creative and physical development, preparing students for secondary education.',
    features: ['English & Mathematics', 'Sciences', 'Humanities', 'Arts & Physical Education'],
  },
  {
    icon: Users,
    title: 'Extended Care',
    age: 'All Ages',
    description: 'Before and after-school programs, homework support, and enrichment activities for working parents.',
    features: ['Homework Club', 'Tutoring', 'Creative Clubs', 'Sports Academy'],
  },
]

export function Programs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">
            Our <span className="text-primary">Programs</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tailored educational experiences for every developmental stage
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => {
            const Icon = program.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-blue-50 to-white border border-primary/10 rounded-xl p-8 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <Icon size={32} className="text-primary" />
                  </div>
                  <span className="text-sm font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
                    {program.age}
                  </span>
                </div>

                <h3 className="text-2xl font-poppins font-bold mb-2 text-foreground">
                  {program.title}
                </h3>

                <p className="text-gray-600 mb-6">
                  {program.description}
                </p>

                <div>
                  <p className="text-sm font-semibold text-primary mb-3">Key Areas:</p>
                  <ul className="space-y-2">
                    {program.features.map((feature, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
