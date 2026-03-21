import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const photos = [
  {
    src: '/photos/WhatsApp Image 2026-03-21 at 22.41.17.jpeg',
    caption: 'I\'m Lovin\' It 🍔',
    sub: 'הבורגרית האהובה שלי',
  },
  {
    src: '/photos/WhatsApp Image 2026-03-21 at 22.34.33.jpeg',
    caption: 'כשהפיצה מגיעה לשולחן 🍕',
    sub: 'הפרצוף הכי יפה שראיתי',
  },
  {
    src: '/photos/WhatsApp Image 2026-03-21 at 22.34.47.jpeg',
    caption: 'ים + שמש + את = ❤️',
    sub: 'הקיץ הכי טוב שלנו',
  },
  {
    src: '/photos/WhatsApp Image 2026-03-21 at 22.34.12.jpeg',
    caption: 'שקיעה ונשיקה 🌅',
    sub: 'הקומבינציה המושלמת',
  },
  {
    src: '/photos/WhatsApp Image 2026-03-21 at 22.39.11.jpeg',
    caption: 'תמיד עם נשיקה זמינה 😘',
    sub: 'כי אני לא יכול בלי',
  },
  {
    src: '/photos/WhatsApp Image 2026-03-21 at 22.40.05.jpeg',
    caption: 'מסתובבים בעולם ביחד 🌍',
    sub: 'כי כל מקום יפה איתך',
  },
  {
    src: '/photos/WhatsApp Image 2026-03-21 at 22.40.24.jpeg',
    caption: 'כשמתלבשים יפה 🖤',
    sub: 'הכי יפה בחדר — תמיד',
  },
  {
    src: '/photos/WhatsApp Image 2026-03-21 at 22.40.40.jpeg',
    caption: 'הפסיכולוגית בעבודה ☕📚',
    sub: 'המצטיינת שלי',
  },
]

export default function PhotoGallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="py-20 px-4" style={{ background: '#f5f0e8' }}>
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <div
            className="inline-block px-6 py-2 rounded-full text-mcDark font-bold text-sm mb-4"
            style={{ background: '#FFC72C' }}
          >
            📸 הגלריה שלנו
          </div>
          <h2 className="text-mcDark font-black text-4xl md:text-5xl mb-2">
            הרגעים שלנו
          </h2>
          <p className="text-gray-500 font-medium">
            כל תמונה שווה אלף מילים ❤️
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07, type: 'spring' }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelected(i)}
              className="aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-lg relative bg-gray-900"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover"
              />
              {/* Caption overlay on hover */}
              <motion.div
                className="absolute inset-0 flex flex-col items-end justify-end p-3 text-right"
                style={{ background: 'linear-gradient(to top, rgba(39,37,31,0.85) 0%, transparent 60%)' }}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <p className="text-white font-bold text-xs leading-tight">{photo.caption}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selected !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              style={{ backdropFilter: 'blur(12px)', background: 'rgba(39,37,31,0.9)' }}
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="relative max-w-sm w-full rounded-3xl overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={photos[selected].src}
                  alt={photos[selected].caption}
                  className="w-full object-cover max-h-[70vh]"
                />
                <div className="absolute bottom-0 inset-x-0 p-4 text-right"
                  style={{ background: 'linear-gradient(to top, rgba(39,37,31,0.95), transparent)' }}>
                  <p className="text-white font-black text-lg leading-tight">{photos[selected].caption}</p>
                  <p className="text-mcYellow font-medium text-sm mt-1">{photos[selected].sub}</p>
                </div>
                {/* Nav arrows */}
                <button
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white text-xl font-black shadow-lg"
                  style={{ background: 'rgba(218,41,28,0.85)' }}
                  onClick={(e) => { e.stopPropagation(); setSelected((selected - 1 + photos.length) % photos.length) }}
                >
                  ›
                </button>
                <button
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white text-xl font-black shadow-lg"
                  style={{ background: 'rgba(218,41,28,0.85)' }}
                  onClick={(e) => { e.stopPropagation(); setSelected((selected + 1) % photos.length) }}
                >
                  ‹
                </button>
                <button
                  className="absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-black shadow-lg"
                  style={{ background: 'rgba(39,37,31,0.7)' }}
                  onClick={() => setSelected(null)}
                >
                  ✕
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
