'use client'

import { motion } from 'framer-motion'
import { Target, Eye, HeartHandshake } from 'lucide-react'

const values = ['Integrity', 'Honesty', 'God-fearing']

export function Mission() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="group rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex justify-center mb-5">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
                <Target className="h-7 w-7 text-white" strokeWidth={2} />
              </div>
            </div>
            <h3 className="text-2xl font-poppins font-bold mb-3">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              Training the whole person through all-round education — nurturing
              academic excellence alongside strong character and life skills.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="group rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex justify-center mb-5">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
                <Eye className="h-7 w-7 text-primary" strokeWidth={2} />
              </div>
            </div>
            <h3 className="text-2xl font-poppins font-bold mb-3">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              A vibrant, unified, creative, action-oriented, and productive society
              that uses its resources effectively to achieve sustainable development.
            </p>
          </motion.div>

          {/* Core Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="group rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex justify-center mb-5">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
                <HeartHandshake className="h-7 w-7 text-white" strokeWidth={2} />
              </div>
            </div>
            <h3 className="text-2xl font-poppins font-bold mb-4">Core Values</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {values.map((value) => (
                <span
                  key={value}
                  className="px-3.5 py-1.5 bg-accent/10 text-accent text-sm font-semibold rounded-full"
                >
                  {value}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* About Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative rounded-3xl bg-gradient-to-br from-primary via-primary to-primary/90 p-10 md:p-14 text-primary-foreground overflow-hidden"
        >
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-white/5 blur-2xl" />
          <div className="pointer-events-none absolute -top-16 -left-16 h-56 w-56 rounded-full bg-accent/10 blur-2xl" />

          <div className="relative">
            <span className="inline-block px-4 py-1.5 mb-5 text-xs font-semibold tracking-wide uppercase rounded-full bg-white/10 text-primary-foreground/90">
              Since 1999
            </span>
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-primary-foreground/90 leading-relaxed max-w-3xl">
              <p>
                Firm Foundation Nursery and Junior School, Lubowa was founded in
                1999 by Margret Adatu, a dedicated tutor, in loving memory of her
                parents — both of whom were teachers. What began as a heartfelt
                tribute has grown, over more than two decades, into an institution
                known for excellence in academics and co-curricular activities.
              </p>
              <p>
                Guided by our founder&apos;s vision, we remain committed to training
                the whole person — nurturing minds, building character, and
                grounding every learner in integrity, honesty, and faith.
              </p>
              <p>
                Today, we continue to build strong foundations for a generation
                of confident, capable, and God-fearing young people ready to
                shape a better tomorrow.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}