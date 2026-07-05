'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Phone, Mail, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const menuItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Academics', href: '/academics' },
    { label: 'Admissions', href: '/admissions' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Staff', href: '/staff' },
    { label: 'News', href: '/news' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <>
      {/* Top Bar */}
      <div className="hidden sm:block bg-primary text-primary-foreground py-3 border-b border-accent/20">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <a href="tel:+2348012345678" className="flex items-center gap-2 hover:opacity-80 transition">
              <Phone size={16} />
              <span>+234 801 234 5678</span>
            </a>
            <a href="mailto:info@firmfoundation.edu" className="flex items-center gap-2 hover:opacity-80 transition">
              <Mail size={16} />
              <span>info@firmfoundation.edu</span>
            </a>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} />
            <span>Mon - Fri: 8:00 AM - 4:00 PM</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-poppins font-bold text-lg">
              FF
            </div>
            <div>
              <div className="font-poppins font-bold text-primary text-sm sm:text-base">
                Firm Foundation
              </div>
              <div className="text-xs text-gray-600">School</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex gap-8">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-foreground font-medium hover:text-primary transition-colors relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center gap-4">
            <Button className="hidden sm:inline-flex bg-primary hover:bg-primary/90 text-primary-foreground">
              Apply Now
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white/98 backdrop-blur-md">
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-3">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-foreground font-medium hover:text-primary hover:bg-slate-50 px-3 py-2 rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Button className="w-full mt-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                Apply Now
              </Button>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
