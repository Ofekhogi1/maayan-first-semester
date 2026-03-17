import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoveLetter() {
  const [open, setOpen] = useState(false)

  return (
    <section
      className="py-20 px-4 text-center"
      style={{ background: 'linear-gradient(160deg, #3a1a18 0%, #27251F 100%)' }}
    >
      <div className="max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <div
            className="inline-block px-6 py-2 rounded-full text-mcDark font-bold text-sm mb-4"
            style={{ background: '#FFC72C' }}
          >
            ✉️ מכתב אהבה
          </div>
          <h2 className="text-white font-black text-4xl md:text-5xl mb-2">
            מכתב בשבילך
          </h2>
          <p className="text-mcYellow font-semibold">לחצי לפתוח ❤️</p>
        </motion.div>

        {/* Envelope */}
        <div className="relative flex justify-center">
          <AnimatePresence mode="wait">
            {!open ? (
              <motion.div
                key="envelope"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, y: -30 }}
                transition={{ duration: 0.5 }}
                whileHover={{ scale: 1.05, rotate: 1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setOpen(true)}
                className="cursor-pointer w-80 relative"
              >
                {/* Envelope body */}
                <div
                  className="w-full h-52 rounded-2xl shadow-2xl relative overflow-hidden flex items-end justify-center pb-6"
                  style={{ background: 'linear-gradient(135deg, #DA291C, #b81f14)' }}
                >
                  {/* Envelope flap */}
                  <div
                    className="absolute top-0 left-0 right-0 h-28"
                    style={{
                      background: '#b81f14',
                      clipPath: 'polygon(0 0, 100% 0, 50% 75%)',
                    }}
                  />
                  {/* Envelope bottom fold lines */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-28"
                    style={{
                      background: '#c5261b',
                      clipPath: 'polygon(0 100%, 50% 20%, 100% 100%)',
                    }}
                  />
                  {/* Heart seal */}
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
                    style={{ background: '#FFC72C' }}
                  >
                    <span className="text-2xl">❤️</span>
                  </motion.div>

                  <p className="text-mcYellow font-bold text-sm opacity-80 z-10 relative">
                    לחצי לפתוח
                  </p>
                </div>
                {/* Shadow */}
                <div
                  className="absolute -bottom-2 left-4 right-4 h-4 rounded-full blur-md opacity-40"
                  style={{ background: '#DA291C' }}
                />
              </motion.div>
            ) : (
              <motion.div
                key="letter"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, type: 'spring' }}
                className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl text-right"
              >
                {/* Letter header */}
                <div
                  className="py-5 px-6"
                  style={{ background: 'linear-gradient(135deg, #FFC72C, #ffdd6b)' }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">❤️</span>
                    <div className="text-right">
                      <p className="text-mcDark font-black text-xl">למעין היקרה שלי</p>
                      <p className="text-mcDark opacity-60 text-xs font-medium">27.07.2023 — ועד תמיד</p>
                    </div>
                  </div>
                </div>

                {/* Letter body */}
                <div
                  className="py-7 px-7"
                  style={{
                    background: '#FFF8E7',
                    backgroundImage:
                      'repeating-linear-gradient(transparent, transparent 31px, #e8d5b0 31px, #e8d5b0 32px)',
                    lineHeight: '32px',
                  }}
                >
                  <p className="text-mcDark font-semibold text-base leading-8 whitespace-pre-line">
                    {`מעין שלי,

אני לא בטוח שיש מילים שמספיק טובות לתאר אותך, אבל אני הולך לנסות.

את החכמה, הסקרנית, החמודה הכי הכי של כולן.
את פסיכולוגית מהלב — לא רק מהספרים.

הסמסטר הזה היה קשה, ואת עברת אותו בטירוף.
גאה בך כל כך, יותר ממה שאפשר לבטא.

אוהב אותך עד הירח ובחזרה —
                    ושושו שלך ❤️`}
                  </p>
                </div>

                {/* Close button */}
                <div className="py-4 px-6 bg-mcDark flex justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setOpen(false)}
                    className="text-mcYellow font-bold text-sm"
                  >
                    סגור את המכתב ✕
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
