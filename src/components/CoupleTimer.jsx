import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const START_DATE = new Date('2023-07-27T00:00:00')

function getElapsed() {
  const now = new Date()
  const diff = now - START_DATE

  const totalSeconds = Math.floor(diff / 1000)
  const totalMinutes = Math.floor(totalSeconds / 60)
  const totalHours = Math.floor(totalMinutes / 60)
  const totalDays = Math.floor(totalHours / 24)

  const years = Math.floor(totalDays / 365)
  const months = Math.floor((totalDays % 365) / 30)
  const days = totalDays % 30
  const hours = totalHours % 24
  const minutes = totalMinutes % 60
  const seconds = totalSeconds % 60

  return { years, months, days, hours, minutes, seconds, totalDays }
}

function Unit({ value, label }) {
  return (
    <motion.div
      className="flex flex-col items-center"
      whileHover={{ scale: 1.05 }}
    >
      <div
        className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center shadow-lg mb-2"
        style={{ background: 'linear-gradient(135deg, #DA291C, #b81f14)' }}
      >
        <span className="text-mcYellow font-black text-2xl md:text-3xl tabular-nums">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-white text-xs font-bold opacity-70 uppercase tracking-wider">
        {label}
      </span>
    </motion.div>
  )
}

export default function CoupleTimer() {
  const [elapsed, setElapsed] = useState(getElapsed())

  useEffect(() => {
    const id = setInterval(() => setElapsed(getElapsed()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      className="py-20 px-4 text-center"
      style={{ background: 'linear-gradient(160deg, #27251F 0%, #3a1a18 100%)' }}
    >
      <div className="max-w-2xl mx-auto">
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
            ⏱️ הטיימר שלנו
          </div>
          <h2 className="text-white font-black text-4xl md:text-5xl mb-2">
            ביחד כבר...
          </h2>
          <p className="text-mcYellow font-semibold text-lg">
            מאז 27.07.2023 ❤️
          </p>
        </motion.div>

        {/* Big days counter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, type: 'spring' }}
          className="mb-10 py-8 px-6 rounded-3xl shadow-2xl"
          style={{ background: 'linear-gradient(135deg, #FFC72C, #ffdd6b)' }}
        >
          <p className="text-mcDark font-black text-7xl md:text-8xl tabular-nums leading-none">
            {elapsed.totalDays}
          </p>
          <p className="text-mcDark font-black text-2xl mt-2">ימים ביחד 🍔❤️</p>
        </motion.div>

        {/* Detailed units */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center gap-3 md:gap-5 flex-wrap"
        >
          <Unit value={elapsed.years} label="שנים" />
          <div className="text-mcYellow font-black text-3xl self-center pb-6">:</div>
          <Unit value={elapsed.months} label="חודשים" />
          <div className="text-mcYellow font-black text-3xl self-center pb-6">:</div>
          <Unit value={elapsed.days} label="ימים" />
          <div className="text-mcYellow font-black text-3xl self-center pb-6">:</div>
          <Unit value={elapsed.hours} label="שעות" />
          <div className="text-mcYellow font-black text-3xl self-center pb-6">:</div>
          <Unit value={elapsed.minutes} label="דקות" />
          <div className="text-mcYellow font-black text-3xl self-center pb-6">:</div>
          <Unit value={elapsed.seconds} label="שניות" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-8 text-white opacity-60 font-medium text-sm"
        >
          וכל שנייה שעוברת — אני רק אוהב אותך יותר 💛
        </motion.p>
      </div>
    </section>
  )
}
