'use client'

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

const milestones = [
  {
    year: '1999',
    title: 'Firm Foundation Founded',
    description: 'Founded by Margret Adatu in Lubowa, in loving memory of her parents who were both teachers, with a mission to provide quality, values-driven education.',
  },
  {
    year: '2005',
    title: 'Growing Community',
    description: 'Steady growth in enrollment as the school built a reputation for nurturing well-rounded, disciplined learners.',
  },
  {
    year: '2012',
    title: 'Expansion Phase',
    description: 'Expanded facilities and academic programs to accommodate a growing number of Nursery and Primary learners.',
  },
  {
    year: '2017',
    title: 'Academic Excellence',
    description: 'Recognized for consistent excellence in academics and co-curricular activities within the local community.',
  },
  {
    year: '2021',
    title: 'Resilience & Innovation',
    description: 'Adapted teaching methods to keep learners engaged and supported through unprecedented challenges.',
  },
  {
    year: 'Today',
    title: 'A Thriving School Community',
    description: 'Continuing to build strong foundations for confident, capable, and God-fearing young people, guided by our founder\'s enduring vision.',
  },
]

export function Timeline() {
  return (
    <section className="relative py-24 bg-gray-50 overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 text-xs font-semibold tracking-wide uppercase rounded-full bg-primary/10 text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            25+ Years Strong
          </span>
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4 tracking-tight">
            Our <span className="gradient-primary">Journey</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From a heartfelt tribute to a thriving community of learners
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary via-primary/60 to-accent" />

          {/* Timeline items */}
          <div className="space-y-10">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                viewport={{ once: true }}
                className={`flex gap-6 md:gap-8 items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Content */}
                <div className="w-full md:w-5/12">
                  <div className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                    <div className="inline-block text-primary font-poppins font-bold text-lg mb-2 px-3 py-1 rounded-full bg-primary/5">
                      {milestone.year}
                    </div>
                    <h3 className="text-xl font-poppins font-bold text-foreground mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Center node */}
                <div className="w-2/12 flex justify-center">
                  <div className="relative">
                    <div className="w-4 h-4 bg-primary rounded-full border-4 border-white shadow-lg" />
                    <div className="absolute inset-0 w-4 h-4 bg-primary/40 rounded-full animate-ping" />
                  </div>
                </div>

                {/* Empty space */}
                <div className="hidden md:block w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}