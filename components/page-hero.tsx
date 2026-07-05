'use client'

import { motion } from 'framer-motion'

interface PageHeroProps {
  title: string
  subtitle: string
}

export function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-20 pt-32">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-poppins font-bold mb-6">
            {title.split(' ').map((word, i) => (
              word === 'Firm' || word === 'Foundation' ? (
                <span key={i} className="text-primary">{word} </span>
              ) : (
                <span key={i}>{word} </span>
              )
            ))}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
