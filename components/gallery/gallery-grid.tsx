'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const galleryItems = [
  {
    id: 1,
    title: 'Classroom Learning',
    src: '/gallery-1.png',
    category: 'Academics',
  },
  {
    id: 2,
    title: 'Sports Activities',
    src: '/gallery-2.png',
    category: 'Sports',
  },
  {
    id: 3,
    title: 'Science Lab',
    src: '/gallery-3.png',
    category: 'Academics',
  },
  {
    id: 4,
    title: 'Art & Creativity',
    src: '/gallery-4.png',
    category: 'Arts',
  },
  {
    id: 5,
    title: 'School Assembly',
    src: '/gallery-5.png',
    category: 'Events',
  },
  {
    id: 6,
    title: 'Library & Reading',
    src: '/gallery-6.png',
    category: 'Facilities',
  },
]

const categories = ['All', 'Academics', 'Sports', 'Arts', 'Events', 'Facilities']

export function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const filteredItems =
    selectedCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory)

  const currentIndex = selectedImage !== null ? filteredItems.findIndex((item) => item.id === galleryItems[selectedImage].id) : -1

  const handleNext = () => {
    if (selectedImage !== null && selectedImage < galleryItems.length - 1) {
      setSelectedImage(selectedImage + 1)
    }
  }

  const handlePrev = () => {
    if (selectedImage !== null && selectedImage > 0) {
      setSelectedImage(selectedImage - 1)
    }
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-3 justify-center mb-16"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category)
                setSelectedImage(null)
              }}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-gray-100 text-foreground hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelectedImage(item.id - 1)}
              className="relative cursor-pointer overflow-hidden rounded-xl group aspect-square"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end">
                <div className="w-full p-4 bg-gradient-to-t from-black/60 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-gray-300">{item.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 transition"
              >
                <X size={32} />
              </button>

              {/* Image */}
              <div className="relative aspect-video">
                <Image
                  src={galleryItems[selectedImage].src}
                  alt={galleryItems[selectedImage].title}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>

              {/* Info */}
              <div className="mt-4 text-white text-center">
                <h3 className="text-2xl font-poppins font-bold mb-2">
                  {galleryItems[selectedImage].title}
                </h3>
                <p className="text-gray-400">
                  {galleryItems[selectedImage].category}
                </p>
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={handlePrev}
                disabled={selectedImage === 0}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 text-white hover:text-gray-300 transition disabled:opacity-50"
              >
                <ChevronLeft size={40} />
              </button>

              <button
                onClick={handleNext}
                disabled={selectedImage === galleryItems.length - 1}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 text-white hover:text-gray-300 transition disabled:opacity-50"
              >
                <ChevronRight size={40} />
              </button>

              {/* Counter */}
              <div className="mt-4 text-center text-gray-400 text-sm">
                {selectedImage + 1} / {galleryItems.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
