import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ideas = [
  { emoji: '🍕', idea: 'נטפליקס + פיצה בבית', vibe: 'נינוח וחמוד' },
  { emoji: '🌊', idea: 'טיול לים בשקיעה', vibe: 'רומנטי' },
  { emoji: '☕', idea: 'בית קפה חדש שמצאנו', vibe: 'מגניב' },
  { emoji: '🎳', idea: 'בולינג וצחוקים', vibe: 'כיפי ותחרותי' },
  { emoji: '🍣', idea: 'מסעדת סושי יפנית', vibe: 'מפנק' },
  { emoji: '🎡', idea: 'לונה פארק', vibe: 'ילדותי ומשוגע' },
  { emoji: '🍦', idea: 'גלידריה וטיול ברגל', vibe: 'פשוט ומושלם' },
  { emoji: '🎬', idea: 'קולנוע + ארוחת ערב', vibe: 'קלאסי' },
  { emoji: '🏖️', idea: 'יום ספא ביחד', vibe: 'מפנק ורגוע' },
  { emoji: '🍔', idea: 'מקדונלד\'ס חצות 🍟', vibe: 'אייקוני' },
  { emoji: '🎨', idea: 'סדנת ציור ביחד', vibe: 'יצירתי' },
  { emoji: '🌳', idea: 'פיקניק בפארק', vibe: 'שלו ויפה' },
]

export default function DateRoulette() {
  const [result, setResult] = useState(null)
  const [spinning, setSpinning] = useState(false)
  const [spinCount, setSpinCount] = useState(0)

  const spin = () => {
    if (spinning) return
    setSpinning(true)
    setResult(null)

    let ticks = 0
    const totalTicks = 12 + Math.floor(Math.random() * 8)
    const interval = setInterval(() => {
      setResult(ideas[Math.floor(Math.random() * ideas.length)])
      ticks++
      if (ticks >= totalTicks) {
        clearInterval(interval)
        const final = ideas[Math.floor(Math.random() * ideas.length)]
        setResult(final)
        setSpinning(false)
        setSpinCount((c) => c + 1)
      }
    }, 80)
  }

  return (
    <section className="py-20 px-4 text-center" style={{ background: '#FFF8E7' }}>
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
            🎰 מכונת הדייט
          </div>
          <h2 className="text-mcDark font-black text-4xl md:text-5xl mb-2">
            מה נעשה היום?
          </h2>
          <p className="text-gray-500 font-medium">
            לחצי על הכפתור — הגורל יחליט! 🎲
          </p>
        </motion.div>

        {/* Slot machine display */}
        <div
          className="relative mx-auto w-64 h-40 rounded-3xl overflow-hidden mb-8 shadow-2xl"
          style={{ background: '#27251F', border: '4px solid #FFC72C' }}
        >
          {/* Screen */}
          <div className="absolute inset-2 rounded-2xl flex items-center justify-center"
            style={{ background: '#1a1917' }}>
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key={`${result.idea}-${spinCount}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center px-4"
                >
                  <motion.div
                    animate={spinning ? { rotate: 360 } : {}}
                    transition={{ duration: 0.1, repeat: spinning ? Infinity : 0 }}
                    className="text-5xl mb-2"
                  >
                    {result.emoji}
                  </motion.div>
                  <p className="text-white font-black text-base leading-tight">
                    {result.idea}
                  </p>
                  <p
                    className="text-xs font-bold mt-1"
                    style={{ color: '#FFC72C' }}
                  >
                    ✨ {result.vibe}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center"
                >
                  <span className="text-5xl">🎰</span>
                  <p className="text-gray-500 text-sm mt-2 font-medium">
                    מוכנים לדייט?
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* McD logo top corner */}
          <div className="absolute top-2 right-3 text-mcYellow font-black text-sm opacity-40">M</div>
        </div>

        {/* Spin button */}
        <motion.button
          whileHover={{ scale: 1.07, boxShadow: '0 0 30px rgba(218,41,28,0.5)' }}
          whileTap={{ scale: 0.93 }}
          animate={spinning ? { scale: [1, 1.03, 1] } : {}}
          transition={spinning ? { repeat: Infinity, duration: 0.3 } : {}}
          onClick={spin}
          disabled={spinning}
          className="font-black text-xl px-12 py-5 rounded-full shadow-2xl disabled:opacity-70"
          style={{
            background: spinning
              ? 'linear-gradient(135deg, #FFC72C, #ffdd6b)'
              : 'linear-gradient(135deg, #DA291C, #b81f14)',
            color: spinning ? '#27251F' : '#FFC72C',
          }}
        >
          {spinning ? '⏳ מחפש...' : '🎰 סובבי!'}
        </motion.button>

        {/* Result confirm */}
        <AnimatePresence>
          {result && !spinning && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 py-4 px-6 rounded-2xl"
              style={{ background: 'linear-gradient(135deg, #FFC72C22, #FFC72C11)', border: '1px solid #FFC72C44' }}
            >
              <p className="text-mcDark font-bold text-base">
                🍟 הגורל מכריע: <span className="text-mcRed">{result.idea}</span>
              </p>
              <p className="text-gray-500 text-sm mt-1">מסכימים? לכו! 🚗</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
