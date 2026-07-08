'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Mrs. Byamukama',
    role: 'Parent of Joshua & Jane',
    content: 'Firm Foundation has been transformative for our children. The teachers are dedicated, and we see remarkable progress in both academics and character.',
    rating: 5,
  },
  {
    name: 'Mr. Mukasa',
    role: 'Parent of Namukasa',
    content: 'What impressed us most is the holistic approach. Our daughter has become confident, curious, and compassionate. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Dr. & Mrs. Eric',
    role: 'Parents of Allan & Grace',
    content: 'The safety measures and modern facilities give us peace of mind. The curriculum is comprehensive and well-structured.',
    rating: 5,
  },
  {
    name: 'Mrs. Samuel',
    role: 'Parent of Michael',
    content: 'My son dreads missing school now! The engaging teaching methods and supportive environment make learning fun for him.',
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-white">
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
            What Parents Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear from families who have experienced the Firm Foundation difference
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl border border-primary/10 hover:border-primary/30 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 leading-relaxed mb-6">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Author */}
              <div>
                <p className="font-poppins font-bold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-sm text-gray-600">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
