'use client'

import { motion } from 'framer-motion'
import { BookOpen, Users, Award, Leaf, Heart, Zap } from 'lucide-react'

const features = [
  {
    icon: BookOpen,
    title: 'Rigorous Academics',
    description: 'Comprehensive curriculum aligned with international standards, fostering critical thinking and creativity.',
  },
  {
    icon: Users,
    title: 'Small Class Sizes',
    description: 'Personalized attention with average class size of 20 students for optimal learning outcomes.',
  },
  {
    icon: Award,
    title: 'Expert Teachers',
    description: 'Highly qualified educators with passion for teaching and commitment to student success.',
  },
  {
    icon: Leaf,
    title: 'Safe Environment',
    description: 'Modern facilities with security measures ensuring a safe space for learning and growth.',
  },
  {
    icon: Heart,
    title: 'Character Development',
    description: 'Focus on moral values, leadership skills, and emotional intelligence alongside academics.',
  },
  {
    icon: Zap,
    title: 'Modern Technology',
    description: 'Smart classrooms with interactive learning tools preparing students for the digital age.',
  },
]

export function Features() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">
            Why Choose <span className="text-primary">Firm Foundation?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We provide a holistic educational experience that develops the whole child
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary/20 group"
              >
                <div className="mb-4 inline-flex p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Icon size={28} className="text-primary" />
                </div>
                <h3 className="text-xl font-poppins font-bold mb-3 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
