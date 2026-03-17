import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Modal({ title, message, onClose }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40 flex items-center justify-center p-4"
        style={{ backdropFilter: 'blur(6px)', backgroundColor: 'rgba(39,37,31,0.7)' }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.6, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.6, opacity: 0, y: 40 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
          dir="rtl"
        >
          {/* Header */}
          <div className="bg-mcRed px-8 pt-8 pb-6 text-center">
            <div className="text-5xl mb-3">🏆</div>
            <h2 className="text-mcYellow font-black text-2xl leading-tight">
              {title}
            </h2>
            <div className="text-white text-sm mt-1 opacity-80">
              אבחון קליני רשמי ✨
            </div>
          </div>

          {/* Body */}
          <div className="bg-mcCream px-8 py-7 text-center">
            {/* McDonald's-style separator */}
            <div className="flex items-center gap-3 mb-5 justify-center">
              <div className="h-0.5 flex-1 bg-mcYellow" />
              <span className="text-mcYellow text-xl font-black">M</span>
              <div className="h-0.5 flex-1 bg-mcYellow" />
            </div>

            <p className="text-mcDark text-lg font-semibold leading-relaxed">
              {message}
            </p>

            <div className="mt-5 text-2xl">💛❤️💛</div>

            {/* Badge */}
            <div
              className="mt-5 inline-block px-5 py-2 rounded-full text-mcDark font-bold text-sm"
              style={{ background: 'linear-gradient(135deg, #FFC72C, #ffdd6b)' }}
            >
              מאושר ע״י ד״ר שושו 🩺
            </div>
          </div>

          {/* Footer */}
          <div className="bg-mcDark px-8 py-4 flex justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="bg-mcYellow text-mcDark font-black px-10 py-3 rounded-full text-lg shadow-lg"
            >
              סגור ❤️
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
