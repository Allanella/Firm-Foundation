'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export function AdmissionForm() {
  const [formData, setFormData] = useState({
    childName: '',
    dateOfBirth: '',
    class: '',
    parentName: '',
    email: '',
    phone: '',
    address: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // In a real application, you would send this to a server
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({
      childName: '',
      dateOfBirth: '',
      class: '',
      parentName: '',
      email: '',
      phone: '',
      address: '',
      message: '',
    })
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">
            Apply <span className="text-primary">Now</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Submit your application and join the Firm Foundation community
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="bg-gradient-to-br from-blue-50 to-white border border-primary/10 rounded-2xl p-8 md:p-12"
        >
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center"
            >
              Thank you for your application! We will review it and contact you shortly.
            </motion.div>
          )}

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Child's Name */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Child&apos;s Full Name *
              </label>
              <input
                type="text"
                name="childName"
                value={formData.childName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                placeholder="Enter child's name"
              />
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Date of Birth *
              </label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
              />
            </div>

            {/* Class */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Applying For *
              </label>
              <select
                name="class"
                value={formData.class}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
              >
                <option value="">Select a class</option>
                <option value="Nursery 1">Nursery 1 (Age 2-3)</option>
                <option value="Nursery 2">Nursery 2 (Age 3-4)</option>
                <option value="Primary 1">Primary 1 (Age 5)</option>
                <option value="Primary 2">Primary 2 (Age 6)</option>
                <option value="Primary 3">Primary 3 (Age 7)</option>
                <option value="Primary 4">Primary 4 (Age 8)</option>
                <option value="Primary 5">Primary 5 (Age 9)</option>
                <option value="Primary 6">Primary 6 (Age 10-11)</option>
              </select>
            </div>

            {/* Parent Name */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Parent/Guardian Name *
              </label>
              <input
                type="text"
                name="parentName"
                value={formData.parentName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                placeholder="Enter parent's name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                placeholder="your.email@example.com"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                placeholder="+234 801 234 5678"
              />
            </div>
          </div>

          {/* Address */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-foreground mb-2">
              Residential Address
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
              placeholder="Street address, area, state"
            />
          </div>

          {/* Message */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-foreground mb-2">
              Additional Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white resize-none"
              placeholder="Any additional information about your child or questions..."
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg"
          >
            Submit Application
          </Button>

          <p className="text-sm text-gray-600 text-center mt-4">
            We will contact you within 2-3 business days to schedule an assessment.
          </p>
        </motion.form>
      </div>
    </section>
  )
}
