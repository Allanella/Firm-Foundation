'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary via-primary/90 to-primary/80 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-primary-foreground">
            Ready to Give Your Child the Best?
          </h2>

          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Join hundreds of families who trust Firm Foundation with their children&apos;s education and development.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link href="/admissions">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground w-full sm:w-auto font-semibold group"
              >
                Schedule a Tour
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-white/10 w-full sm:w-auto font-semibold"
              >
                Contact Us
              </Button>
            </Link>
          </div>

          {/* Info Text */}
          <p className="text-primary-foreground/70 text-sm pt-4">
            Admissions for next academic year are now open. Limited spots available!
          </p>
        </motion.div>
      </div>
    </section>
  )
}
