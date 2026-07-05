'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const contactDetails = [
  {
    icon: MapPin,
    label: 'Our Location',
    lines: ['Lubowa, opp. Roofings', 'Off Kamoga Road, Entebbe Road'],
    href: 'https://www.google.com/maps/search/?api=1&query=Lubowa+opp+Roofings+Kamoga+Road+Entebbe+Road',
  },
  {
    icon: Phone,
    label: 'Call Us',
    lines: ['0772 624 307', '0708 273 363'],
    href: 'tel:+256772624307',
  },
  {
    icon: Mail,
    label: 'Email Us',
    lines: ['ffnjsl@gmail.com'],
    href: 'mailto:ffnjsl@gmail.com',
  },
  {
    icon: Clock,
    label: 'Office Hours',
    lines: ['Monday - Friday: 8:00 AM - 5:00 PM', 'Saturday: 9:00 AM - 1:00 PM'],
    href: null,
  },
]

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-wide uppercase rounded-full bg-primary/10 text-primary">
          Get In Touch
        </span>
        <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-4 tracking-tight">
          Contact <span className="gradient-primary">Information</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Have a question or want to visit our campus? Reach out through any of
          the channels below, and our team will get back to you promptly.
        </p>
      </motion.div>

      {/* Contact Cards */}
      <div className="grid sm:grid-cols-2 gap-5">
        {contactDetails.map((item, index) => {
          const Icon = item.icon
          const Wrapper = item.href ? 'a' : 'div'
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Wrapper
                {...(item.href
                  ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="group flex flex-col h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-primary/30 transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mb-4 shadow-md group-hover:scale-105 transition-transform duration-300">
                  <Icon className="h-5 w-5 text-white" strokeWidth={2} />
                </div>
                <h3 className="font-poppins font-bold text-sm uppercase tracking-wide text-primary mb-2">
                  {item.label}
                </h3>
                <div className="flex flex-col gap-0.5">
                  {item.lines.map((line, i) => (
                    <p key={i} className="text-sm text-foreground/90 leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>
              </Wrapper>
            </motion.div>
          )
        })}
      </div>

      {/* Map */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm h-72"
      >
        <iframe
          title="School Location Map"
          src="https://www.google.com/maps?q=Lubowa+opp+Roofings+Kamoga+Road+Entebbe+Road&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale-[15%] contrast-[1.05]"
        />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl" />
      </motion.div>
    </div>
  )
}