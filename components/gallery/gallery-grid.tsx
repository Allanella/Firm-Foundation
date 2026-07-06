'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Play, X, Image as ImageIcon, Film } from 'lucide-react'

const galleryMedia = [
  { id: 1, type: 'image', src: '/pupils.jpeg', alt: 'Pupils actively learning in class', category: 'Academics' },
  { id: 2, type: 'image', src: '/school.jpeg', alt: 'Beautiful view of the school campus', category: 'Campus' },
  { id: 3, type: 'image', src: '/school2.jpeg', alt: 'Serene school environment', category: 'Campus' },
  { id: 4, type: 'image', src: '/sportswear.jpeg', alt: 'Students proud in their sportswear', category: 'Sports' },
  { id: 5, type: 'image', src: '/upper.jpeg', alt: 'Upper primary student activities', category: 'Academics' },
  { id: 6, type: 'image', src: '/cert.jpeg', alt: 'Award presentation and certification ceremony', category: 'Events' },
  { id: 7, type: 'video', src: '/game1.mp4', alt: 'Sports match and game highlights', category: 'Sports' },
  { id: 8, type: 'video', src: '/game2.mp4', alt: 'Inter-house football game highlights', category: 'Sports' },
  { id: 9, type: 'video', src: '/cake.mp4', alt: 'Celebration and ceremonial cake cutting', category: 'Events' },
  { id: 10, type: 'video', src: '/prefect.mp4', alt: 'Inauguration and swearing-in of school prefects', category: 'Events' },
]

const categories = ['All', 'Academics', 'Campus', 'Sports', 'Events']

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedMedia, setSelectedMedia] = useState<typeof galleryMedia[0] | null>(null)

  const filteredMedia = activeCategory === 'All'
    ? galleryMedia
    : galleryMedia.filter(item => item.category === activeCategory)

  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Modern Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
            Our Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-poppins font-extrabold tracking-tight text-slate-900">
            Life at Firm Foundation
          </h2>
          <p className="text-slate-500 text-lg md:text-xl font-normal leading-relaxed">
            Explore precious moments of learning, sports, celebrations, and key milestones through our photo and video gallery.
          </p>
        </div>

        {/* Clean, Fixed Category Filter Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-16 max-w-2xl mx-auto px-2">
          {categories.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 transform active:scale-95 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200/80 shadow-sm'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Beautiful Dynamic Media Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredMedia.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                onClick={() => setSelectedMedia(item)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer border border-slate-100"
              >
                {item.type === 'image' ? (
                  <>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      unoptimized // Bypasses cache issues if local files are loaded dynamically
                    />
                    {/* Media Type Badge */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-xl text-slate-800 shadow-sm z-10 transition-transform group-hover:scale-110">
                      <ImageIcon className="h-4 w-4 text-blue-600" />
                    </div>
                  </>
                ) : (
                  <>
                    <video
                      src={item.src}
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700 ease-out"
                      muted
                      playsInline
                    />
                    {/* Centered Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="bg-blue-600/90 hover:bg-blue-600 text-white p-4 rounded-full shadow-xl transform scale-100 group-hover:scale-110 transition-all duration-300">
                        <Play className="h-6 w-6 fill-current ml-0.5" />
                      </div>
                    </div>
                    {/* Media Type Badge */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-xl text-slate-800 shadow-sm z-10 transition-transform group-hover:scale-110">
                      <Film className="h-4 w-4 text-blue-600" />
                    </div>
                  </>
                )}

                {/* Elegant Hover Overlay Card */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 w-full">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-md backdrop-blur-md border border-amber-400/20">
                      {item.category}
                    </span>
                    <p className="text-white font-semibold mt-3 text-base leading-snug drop-shadow-sm">
                      {item.alt}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Immersive Lightbox Modal */}
        <AnimatePresence>
          {selectedMedia && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/95 z-50 flex items-center justify-center p-4 md:p-8 backdrop-blur-md"
              onClick={() => setSelectedMedia(null)}
            >
              {/* Close Button */}
              <button
                className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-200 z-50 focus:outline-none"
                onClick={() => setSelectedMedia(null)}
              >
                <X className="h-6 w-6" />
              </button>

              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: 'spring', damping: 25 }}
                className="relative max-w-5xl w-full max-h-[80vh] aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black"
                onClick={(e) => e.stopPropagation()}
              >
                {selectedMedia.type === 'image' ? (
                  <Image
                    src={selectedMedia.src}
                    alt={selectedMedia.alt}
                    fill
                    className="object-contain"
                    priority
                    unoptimized
                  />
                ) : (
                  <video
                    src={selectedMedia.src}
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                  />
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}