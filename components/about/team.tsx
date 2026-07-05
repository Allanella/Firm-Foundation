'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Users, BookOpen, Award, Clock } from 'lucide-react'

const stats = [
  { icon: Users, label: 'Qualified Teachers', value: '40+' },
  { icon: BookOpen, label: 'Average Class Size', value: '20' },
  { icon: Award, label: 'Student-Teacher Ratio', value: '1:10' },
  { icon: Clock, label: 'Years of Experience', value: '15+' },
]

export function Team() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -left-32 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-wide uppercase rounded-full bg-primary/10 text-primary">
            Our People
          </span>
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4 tracking-tight">
            Meet Our <span className="gradient-primary">Leadership</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experienced educators and administrators dedicated to your child&apos;s success
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl bg-gradient-to-br from-primary via-primary to-primary/90 p-10 md:p-14 text-center mb-14 overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-accent/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/5 blur-2xl" />

          <div className="relative">
            <h3 className="text-2xl md:text-3xl font-poppins font-bold mb-4 text-primary-foreground">
              Our Team
            </h3>
            <p className="text-primary-foreground/85 mb-8 max-w-2xl mx-auto leading-relaxed">
              Our dedicated team of 40+ experienced educators, administrators, and support staff work tirelessly to create an environment where every child can reach their full potential. Each team member brings passion, expertise, and commitment to excellence.
            </p>
            <Link href="/staff">
              <Button className="group bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-lg">
                View Full Staff Directory
                <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Key Stats */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors duration-300">
                  <Icon className="h-5 w-5 text-primary" strokeWidth={2} />
                </div>
                <div className="text-3xl font-poppins font-bold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-medium text-sm">
                  {stat.label}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}