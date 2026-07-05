'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const faqs = [
  {
    question: 'What is the minimum age for admission to Nursery?',
    answer: 'Children must be at least 2 years old to enroll in Nursery 1. We assess each child individually to ensure they are ready for the school environment.',
  },
  {
    question: 'What is the school intake capacity?',
    answer: 'We maintain small class sizes with a maximum of 25 students per class to ensure personalized attention. Spaces are limited and allocated on a first-come, first-served basis.',
  },
  {
    question: 'Do you offer any scholarships?',
    answer: 'Yes, we offer merit-based scholarships for exceptional students. Parents can inquire about scholarship opportunities during the admission process.',
  },
  {
    question: 'What is the school calendar?',
    answer: 'Our academic year runs from September to June, with three terms. We follow the Nigerian school calendar with holiday breaks in December and March.',
  },
  {
    question: 'Are there facilities for special needs children?',
    answer: 'We work with children with mild to moderate learning differences. Please contact our admissions office to discuss your child&apos;s specific needs.',
  },
  {
    question: 'What is the school&apos;s security and safety policy?',
    answer: 'We have 24/7 security, CCTV surveillance, trained first aid staff, and strict visitor protocols. Safety and security of our students are our top priority.',
  },
  {
    question: 'Do you provide transportation?',
    answer: 'We don&apos;t provide official school buses, but we can assist with coordinating transportation with other parents in your area.',
  },
  {
    question: 'What is the withdrawal/transfer policy?',
    answer: 'We require one term notice for withdrawal. Fees for the term in which notice is given are non-refundable. All pending fees must be cleared before transfer documents are issued.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about admissions and school policies
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              viewport={{ once: true }}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-blue-50 transition-colors text-left"
              >
                <span className="font-semibold text-foreground">
                  {faq.question}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-primary flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-gray-200 px-6 py-4 bg-blue-50/30"
                >
                  <p className="text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10 rounded-xl p-8 text-center"
        >
          <h3 className="text-2xl font-poppins font-bold text-foreground mb-4">
            Can&apos;t Find Your Answer?
          </h3>
          <p className="text-gray-600 mb-6">
            Contact our admissions office directly for more specific inquiries
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:admissions@firmfoundation.edu"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition"
            >
              Email Us
            </a>
            <a
              href="tel:+2348012345678"
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition"
            >
              Call Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
