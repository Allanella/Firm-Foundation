'use client'

import { motion } from 'framer-motion'
import { CheckCircle, FileText, Users, Award } from 'lucide-react'

const steps = [
  {
    icon: FileText,
    step: '01',
    title: 'Submit Application',
    description: 'Complete the application form online with necessary information about your child and family.',
  },
  {
    icon: Users,
    step: '02',
    title: 'Assessment & Interview',
    description: 'Your child will undertake an assessment while parents meet with our admissions team.',
  },
  {
    icon: CheckCircle,
    step: '03',
    title: 'Admission Decision',
    description: 'We review all information and communicate our decision within 5 working days.',
  },
  {
    icon: Award,
    step: '04',
    title: 'Enrollment',
    description: 'Complete enrollment procedures and welcome your child to Firm Foundation family.',
  },
]

export function AdmissionProcess() {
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
            Admission <span className="text-primary">Process</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A simple, transparent four-step process to join our school community
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[calc(100%-60%)%] h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                )}

                <div className="bg-gradient-to-br from-blue-50 to-white border border-primary/10 rounded-xl p-6 hover:shadow-lg transition-all duration-300 relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon size={24} className="text-primary" />
                    </div>
                    <span className="text-2xl font-poppins font-bold text-primary/30">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-poppins font-bold text-foreground mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Timeline Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 bg-accent/5 border border-accent/20 rounded-xl p-8 text-center"
        >
          <h3 className="text-2xl font-poppins font-bold mb-4">Timeline</h3>
          <p className="text-lg text-gray-700">
            <span className="font-semibold">Application Period:</span> January - March (for September intake)
          </p>
          <p className="text-gray-600 mt-2">
            We encourage early applications as spaces are limited. Late applications will be considered based on availability.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
