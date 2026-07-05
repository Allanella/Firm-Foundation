'use client'

import { motion } from 'framer-motion'
import { Check, FileText, ClipboardList, Wallet, ArrowRight } from 'lucide-react'

const feeTiers = [
  {
    name: 'Day School',
    fee: 'UGX 550,000',
    period: 'per term',
    popular: false,
  },
  {
    name: 'Boarding School',
    fee: 'UGX 950,000',
    period: 'per term',
    popular: true,
  },
]

const requirements = [
  'Duly filled admission form',
  "Copy of the child's birth certificate",
  'Two recent passport-size photographs',
  "Previous school's report card / transfer letter (if applicable)",
  "Copy of parent/guardian's national ID",
  'Immunization card (for Nursery applicants)',
]

const procedure = [
  {
    step: '01',
    title: 'Pick & Fill Admission Form',
    text: 'Visit the school office to pick up an admission form or request one via phone/email, then fill it out completely.',
  },
  {
    step: '02',
    title: 'Pay Admission Fee',
    text: 'Submit the completed form along with the non-refundable admission fee of UGX 50,000/=.',
  },
  {
    step: '03',
    title: 'Document Verification',
    text: 'Submit all required documents for verification by the admissions office.',
  },
  {
    step: '04',
    title: 'Assessment / Interview',
    text: 'The child may be invited for a brief, friendly assessment to help us understand their learning level.',
  },
  {
    step: '05',
    title: 'Confirmation & Enrollment',
    text: 'Once approved, pay applicable school fees to confirm your child\'s place for the term.',
  },
]

export function Fees() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
      {/* Decorative accents */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-wide uppercase rounded-full bg-primary/10 text-primary">
            Join Our School
          </span>
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4 tracking-tight">
            Admissions & <span className="gradient-primary">Fees</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know to enroll your child with us
          </p>
        </motion.div>

        {/* Admission Fee Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto mb-14 rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-8 text-center shadow-xl"
        >
          <div className="mx-auto mb-4 h-14 w-14 rounded-full bg-white/15 flex items-center justify-center">
            <Wallet className="h-7 w-7" strokeWidth={2} />
          </div>
          <p className="text-sm uppercase tracking-wide text-primary-foreground/80 mb-2">
            Admission Fee
          </p>
          <p className="text-4xl md:text-5xl font-poppins font-bold mb-1">
            UGX 50,000<span className="text-2xl">/=</span>
          </p>
          <p className="text-sm text-primary-foreground/80">
            One-time, non-refundable, paid at the point of application
          </p>
        </motion.div>

        {/* Fee Structure */}
        <div className="mb-20">
          <h3 className="text-2xl font-poppins font-bold text-center mb-8 text-foreground">
            School Fees Structure
          </h3>
          <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {feeTiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative rounded-2xl p-8 text-center transition-all duration-300 ${
                  tier.popular
                    ? 'bg-gradient-to-br from-primary to-primary/80 text-primary-foreground scale-105 shadow-2xl'
                    : 'bg-white border border-slate-200/80 hover:shadow-lg'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent text-accent-foreground px-4 py-1 rounded-full text-xs font-semibold shadow-md">
                      Most Chosen
                    </span>
                  </div>
                )}
                <h4 className={`text-xl font-poppins font-bold mb-2 ${tier.popular ? '' : 'text-foreground'}`}>
                  {tier.name}
                </h4>
                <p className={`text-4xl font-poppins font-bold mb-1 ${tier.popular ? '' : 'text-primary'}`}>
                  {tier.fee}
                </p>
                <p className={`text-sm ${tier.popular ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                  {tier.period}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Requirements + Procedure */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Requirements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm"
          >
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mb-5 shadow-md">
              <FileText className="h-5 w-5 text-white" strokeWidth={2} />
            </div>
            <h3 className="text-xl font-poppins font-bold text-foreground mb-5">
              Admission Requirements
            </h3>
            <div className="space-y-3">
              {requirements.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 h-5 w-5 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Check className="h-3 w-3 text-accent" strokeWidth={3} />
                  </span>
                  <span className="text-sm text-foreground/90 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Procedure */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm"
          >
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center mb-5 shadow-md">
              <ClipboardList className="h-5 w-5 text-primary" strokeWidth={2} />
            </div>
            <h3 className="text-xl font-poppins font-bold text-foreground mb-5">
              Admission Procedure
            </h3>
            <div className="space-y-5">
              {procedure.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="h-8 w-8 rounded-full bg-primary/10 text-primary font-poppins font-bold text-xs flex items-center justify-center flex-shrink-0">
                      {item.step}
                    </span>
                    {i !== procedure.length - 1 && (
                      <span className="w-px flex-1 bg-slate-200 mt-1" />
                    )}
                  </div>
                  <div className="pb-1">
                    <p className="font-semibold text-sm text-foreground mb-1">{item.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-3.5 font-semibold shadow-lg hover:bg-primary/90 hover:shadow-xl transition-all duration-300"
          >
            Start Your Application
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}