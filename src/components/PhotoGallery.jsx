import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Replace emoji/caption placeholders with real photos:
// image: '/photos/photo1.jpg'  (put your images in /public/photos/)
const photos = [
  { emoji: '🌅', caption: 'הזריחה הראשונה שלנו', date: 'יולי 2023', bg: '#DA291C' },
  { emoji: '🍕', caption: 'הפיצה המיתולוגית', date: 'אוגוסט 2023', bg: '#27251F' },
  { emoji: '🌊', caption: 'יום בים', date: 'קיץ 2023', bg: '#1a6b8a' },
  { emoji: '🎬', caption: 'סרט ביחד', date: 'סתיו 2023', bg: '#4a1a6b' },
  { emoji: '☕', caption: 'בוקר קפה', date: 'חורף 2023', bg: '#6b3a1a' },
  { emoji: '🎂', caption: 'יום הולדת', date: '2024', bg: '#DA291C' },
  { emoji: '🌸', caption: 'פריחת האביב שלנו', date: 'אביב 2024', bg: '#8a1a4a' },
  { emoji: '🤩', caption: 'הפרצוף שלך כשאני מפתיע', date: 'תמיד', bg: '#1a4a6b' },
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
          <p className="text-gray-400 text-sm mt-1 italic">
            * הוסף תמונות אמיתיות ל־/public/photos/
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
              className="aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-lg relative"
              style={{ background: photo.bg }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2">
                <span className="text-5xl mb-2">{photo.emoji}</span>
                <p className="text-white font-bold text-xs leading-tight">{photo.caption}</p>
                <p className="text-white opacity-60 text-xs mt-1">{photo.date}</p>
              </div>
              {/* Hover overlay */}
              <motion.div
                className="absolute inset-0 rounded-2xl"
                style={{ background: 'rgba(255,199,44,0.15)' }}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />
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
              className="fixed inset-0 z-50 flex items-center justify-center p-6"
              style={{ backdropFilter: 'blur(10px)', background: 'rgba(39,37,31,0.85)' }}
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="w-72 h-72 md:w-96 md:h-96 rounded-3xl flex flex-col items-center justify-center shadow-2xl relative"
                style={{ background: photos[selected].bg }}
                onClick={(e) => e.stopPropagation()}
              >
                <span className="text-8xl mb-4">{photos[selected].emoji}</span>
                <p className="text-white font-black text-2xl text-center px-6">
                  {photos[selected].caption}
                </p>
                <p className="text-mcYellow font-bold text-sm mt-2">
                  {photos[selected].date}
                </p>
                {/* Nav arrows */}
                <button
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-3xl font-black opacity-70 hover:opacity-100"
                  onClick={(e) => { e.stopPropagation(); setSelected((selected - 1 + photos.length) % photos.length) }}
                >
                  ›
                </button>
                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-3xl font-black opacity-70 hover:opacity-100"
                  onClick={(e) => { e.stopPropagation(); setSelected((selected + 1) % photos.length) }}
                >
                  ‹
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
