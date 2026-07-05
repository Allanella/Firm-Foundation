'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Sparkles, Star } from 'lucide-react'

const stats = [
  { value: '15+', label: 'Years of Excellence' },
  { value: '500+', label: 'Happy Students' },
  { value: '98%', label: 'Parent Satisfaction' },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-blue-50 to-white">
      {/* Decorative background layer */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Soft grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #1e3a8a08 1px, transparent 1px), linear-gradient(to bottom, #1e3a8a08 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute top-10 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/4 w-40 h-40 bg-accent/10 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-24 grid md:grid-cols-2 gap-16 items-center min-h-screen">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-7"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-primary/10 shadow-sm px-4 py-2 rounded-full"
          >
            <Sparkles className="h-4 w-4 text-accent" strokeWidth={2} />
            <span className="text-primary text-sm font-semibold">
              Welcome to Excellence in Education
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-poppins font-bold leading-[1.1] tracking-tight">
            Build a{' '}
            <span className="relative inline-block">
              <span className="gradient-primary">Firm Foundation</span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                height="10"
                viewBox="0 0 200 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,6 Q50,0 100,5 T200,4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className="text-accent/60"
                />
              </svg>
            </span>{' '}
            for Your Child&apos;s Future
          </h1>

          <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
            We nurture young minds with quality education, creative thinking, and character development in a safe, inspiring environment.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link href="/admissions">
              <Button
                size="lg"
                className="group bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
              >
                Apply Now
                <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </Link>
            <Link href="/about">
              <Button
                size="lg"
                variant="outline"
                className="border-primary/30 text-primary hover:bg-primary/5 hover:border-primary/50 w-full sm:w-auto backdrop-blur-sm"
              >
                Learn More
              </Button>
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-200/70">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              >
                <div className="text-3xl font-poppins font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-96 md:h-full min-h-[500px]"
        >
          {/* Layered background shapes behind the image */}
          <div className="absolute -inset-3 bg-gradient-to-br from-primary/15 via-accent/10 to-transparent rounded-[2rem] rotate-2" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl" />

          <div className="relative h-full w-full rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5">
            <Image
              src="/hero-image.png"
              alt="Students learning together"
              fill
              className="object-cover"
              priority
            />
            {/* Subtle gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
          </div>

          {/* Floating testimonial card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-5 right-5 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl max-w-xs border border-slate-100"
          >
            <div className="flex gap-0.5 mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-sm font-semibold text-foreground mb-1.5 leading-snug">
              &quot;The best decision we made for our child!&quot;
            </p>
            <p className="text-xs text-muted-foreground">— Parent, Class of 2024</p>
          </motion.div>

          {/* Floating accent badge */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute -top-4 -left-4 bg-gradient-to-br from-accent to-accent/80 rounded-2xl p-3.5 shadow-xl hidden sm:block"
          >
            <Sparkles className="h-6 w-6 text-accent-foreground" strokeWidth={2} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}