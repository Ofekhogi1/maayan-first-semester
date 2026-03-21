import React from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  const scrollToCert = () => {
    document.getElementById('certificate')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden text-center px-4"
      style={{
        background: 'linear-gradient(160deg, #DA291C 0%, #b81f14 40%, #27251F 100%)',
      }}
    >
      {/* Decorative golden arches background */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div
          className="absolute opacity-10"
          style={{
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            border: '60px solid #FFC72C',
            top: '-150px',
            right: '-150px',
          }}
        />
        <div
          className="absolute opacity-10"
          style={{
            width: '350px',
            height: '350px',
            borderRadius: '50%',
            border: '50px solid #FFC72C',
            bottom: '-100px',
            left: '-100px',
          }}
        />
        <div
          className="absolute opacity-5"
          style={{
            width: '700px',
            height: '700px',
            borderRadius: '50%',
            border: '80px solid #FFC72C',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      {/* McD-style top badge */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-6 px-6 py-2 rounded-full font-bold text-mcDark text-sm tracking-widest uppercase"
        style={{ background: '#FFC72C' }}
      >
        🍔 Ma'ayan's University &nbsp;|&nbsp; סמסטר א׳ 🍟
      </motion.div>

      {/* Main title */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2, type: 'spring', stiffness: 120 }}
        className="text-6xl md:text-8xl font-black text-white leading-tight mb-4"
        style={{ textShadow: '3px 3px 20px rgba(0,0,0,0.4)' }}
      >
        הפסיכולוגית
        <br />
        <span style={{ color: '#FFC72C', textShadow: '3px 3px 20px rgba(255,199,44,0.5)' }}>
          שלי ❤️
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="text-white text-xl md:text-2xl font-semibold opacity-90 mb-2"
      >
        תעודת הצטיינות — סמסטר א׳
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.65 }}
        className="text-mcYellow text-lg font-medium mb-10"
      >
        מוענקת בגאווה ובאהבה עצומה 💛
      </motion.p>

      {/* Photo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4, type: 'spring' }}
        className="mb-10 relative"
      >
        <div
          className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden shadow-2xl border-4"
          style={{ borderColor: '#FFC72C' }}
        >
          <img
            src="/photos/WhatsApp Image 2026-03-21 at 22.40.40.jpeg"
            alt="מעין"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className="absolute -bottom-2 -left-2 w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-lg border-2 border-white"
          style={{ background: '#DA291C' }}
        >
          ⭐
        </div>
      </motion.div>

      {/* CTA Button */}
      <motion.button
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.85 }}
        whileHover={{ scale: 1.07, boxShadow: '0 0 30px rgba(255,199,44,0.6)' }}
        whileTap={{ scale: 0.95 }}
        onClick={scrollToCert}
        className="font-black text-xl px-12 py-5 rounded-full shadow-2xl tracking-wide"
        style={{
          background: 'linear-gradient(135deg, #FFC72C, #ffdd6b)',
          color: '#27251F',
        }}
      >
        צפי בציונים שלי 🏆
      </motion.button>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 text-mcYellow text-3xl opacity-70"
      >
        ↓
      </motion.div>
    </section>
  )
}
