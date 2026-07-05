'use client'

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white py-24 pt-36">
      {/* Decorative accents */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #1e3a8a08 1px, transparent 1px), linear-gradient(to bottom, #1e3a8a08 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-xs font-semibold tracking-wide uppercase rounded-full bg-primary/10 text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Est. 1999 · Lubowa
          </span>

          <h1 className="text-5xl md:text-6xl font-poppins font-bold mb-6 tracking-tight">
            About <span className="gradient-primary">Firm Foundation</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Firm Foundation Nursery and Junior School, Lubowa — a nurturing community
            dedicated to raising well-rounded learners with strong character and a
            love for lifelong learning.
          </p>
        </motion.div>
      </div>
    </section>
  )
}