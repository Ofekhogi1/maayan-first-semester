import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function Heart({ id, x, size, delay }) {
  return (
    <motion.div
      key={id}
      initial={{ opacity: 1, y: 0, scale: 0, x }}
      animate={{
        opacity: [1, 1, 0],
        y: [0, -120, -220],
        scale: [0, size, size * 0.8],
        rotate: [0, Math.random() > 0.5 ? 15 : -15, 0],
      }}
      transition={{ duration: 2.2, delay, ease: 'easeOut' }}
      className="fixed z-50 pointer-events-none select-none"
      style={{ bottom: '10%', left: `${x}%` }}
    >
      <span style={{ fontSize: `${size * 28}px` }}>
        {['❤️', '💕', '💖', '💗', '💓'][Math.floor(Math.random() * 5)]}
      </span>
    </motion.div>
  )
}

export default function FloatingHearts({ trigger }) {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    if (!trigger) return
    const newHearts = Array.from({ length: 18 }, (_, i) => ({
      id: `${trigger}-${i}`,
      x: 5 + Math.random() * 90,
      size: 0.8 + Math.random() * 1.2,
      delay: i * 0.08,
    }))
    setHearts(newHearts)
    const timer = setTimeout(() => setHearts([]), 3500)
    return () => clearTimeout(timer)
  }, [trigger])

  return (
    <AnimatePresence>
      {hearts.map((h) => (
        <Heart key={h.id} {...h} />
      ))}
    </AnimatePresence>
  )
}
