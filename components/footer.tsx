'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-primary to-primary/80 border-b border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-poppins font-bold mb-2">Stay Updated</h3>
              <p className="text-primary-foreground/80">Get the latest news and updates from Firm Foundation</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 md:w-64 px-4 py-2 rounded-lg text-foreground bg-white/95 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <Button
                type="submit"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded flex items-center justify-center text-primary font-bold">
                FF
              </div>
              <h4 className="text-lg font-poppins font-bold">Firm Foundation</h4>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Providing quality education with nurturing care in a safe, inspiring environment for over two decades.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="hover:text-accent transition font-semibold">f</a>
              <a href="#" className="hover:text-accent transition font-semibold">in</a>
              <a href="#" className="hover:text-accent transition font-semibold">tw</a>
              <a href="#" className="hover:text-accent transition font-semibold">ig</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-poppins font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-accent transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-accent transition">About Us</Link></li>
              <li><Link href="/academics" className="hover:text-accent transition">Academics</Link></li>
              <li><Link href="/admissions" className="hover:text-accent transition">Admissions</Link></li>
              <li><Link href="/gallery" className="hover:text-accent transition">Gallery</Link></li>
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h4 className="text-lg font-poppins font-bold mb-4">Academics</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/academics" className="hover:text-accent transition">Curriculum</Link></li>
              <li><Link href="/academics" className="hover:text-accent transition">Nursery Program</Link></li>
              <li><Link href="/academics" className="hover:text-accent transition">Primary Program</Link></li>
              <li><Link href="/academics" className="hover:text-accent transition">Co-curricular</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-poppins font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <Phone size={18} className="flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <a href="tel:+256772624307" className="hover:text-accent transition">0772 624 307</a>
                  <a href="tel:+256708273363" className="hover:text-accent transition">0708 273 363</a>
                </div>
              </li>
              <li className="flex gap-2">
                <Mail size={18} className="flex-shrink-0 mt-0.5" />
                <a href="mailto:ffnjsl@gmail.com" className="hover:text-accent transition">ffnjsl@gmail.com</a>
              </li>
              <li className="flex gap-2">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                <span>Lubowa, opp. Roofings, off Kamoga Road, Entebbe Road</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* Copyright & Developer Credit */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-3 text-primary-foreground/70 text-sm">
          <p>&copy; 2024 Firm Foundation Nursery and Junior School. All rights reserved.</p>
          <p>
            Developed by{' '}
            <a
              href="tel:+256700966715"
              className="text-primary-foreground/90 font-medium hover:text-accent transition"
            >
              Baliddawa Allan
            </a>{' '}
            &middot;{' '}
            <a href="tel:+256700966715" className="hover:text-accent transition">
              0700 966 715
            </a>{' '}
            /{' '}
            <a href="tel:+256785639406" className="hover:text-accent transition">
              0785 639 406
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}