'use client'

import { motion } from 'framer-motion'

const subjects = [
  {
    name: 'English',
    description: 'Developing early literacy, storytelling, reading, writing, and speaking skills to build confident communicators.',
  },
  {
    name: 'Mathematics',
    description: 'Building strong foundational numeracy, logical thinking, and playful problem-solving through practical activities.',
  },
  {
    name: 'Sciences',
    description: 'Exploring the natural world, plants, animals, and everyday phenomena through fun, hands-on experiments and discovery.',
  },
  {
    name: 'Social Studies',
    description: 'Learning about our local community, environments, and cultures to foster citizenship, sharing, and global awareness.',
  },
  {
    name: 'Arts & Design',
    description: 'Nurturing self-expression and creativity through joyful exploration of visual arts, music, drama, and crafts.',
  },
  {
    name: 'Physical Education',
    description: 'Promoting physical health, coordination, and motor skills through active play, sportsmanship, and teamwork.',
  },
  {
    name: 'Information Technology',
    description: 'Introduction to basic digital literacy, computer use, and foundational problem-solving logic in a safe environment.',
  },
  {
    name: 'Life Skills',
    description: 'Fostering emotional intelligence, kindness, sharing, personal hygiene, and leadership in day-to-day interactions.',
  },
]

export function Curriculum() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">
            Comprehensive <span className="text-primary">Curriculum</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Aligned with international standards while addressing local context and needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjects.map((subject, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (index % 4) * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl border border-gray-200 hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg mb-4 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                <span className="text-xl font-poppins font-bold text-primary">
                  {index + 1}
                </span>
              </div>
              <h3 className="text-lg font-poppins font-bold text-foreground mb-3">
                {subject.name}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {subject.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Methodology */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-8 md:p-12 text-primary-foreground"
        >
          <h3 className="text-3xl font-poppins font-bold mb-6">Teaching Methodology</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-3">Student-Centered Learning</h4>
              <p className="text-primary-foreground/90">
                Active engagement where students are participants in their own learning journey rather than passive recipients.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-3">Project-Based Learning</h4>
              <p className="text-primary-foreground/90">
                Real-world projects that encourage collaboration, critical thinking, and practical application of knowledge.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-3">Differentiated Instruction</h4>
              <p className="text-primary-foreground/90">
                Tailored teaching approaches to meet individual learning needs and pace of every student.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}