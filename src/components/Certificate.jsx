import React from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const courses = [
  { name: 'מבוא לפסיכולוגיה', grade: 98, emoji: '🧠' },
  { name: 'סטטיסטיקה לפסיכולוגים', grade: 95, emoji: '📊' },
  { name: 'פסיכולוגיה פיזיולוגית', grade: 97, emoji: '🔬' },
  { name: 'פסיכולוגיה התפתחותית', grade: 96, emoji: '👶' },
  { name: 'פסיכופתולוגיה', grade: 94, emoji: '📋' },
  { name: 'מדעי המוח', grade: 99, emoji: '⚡' },
  { name: 'שיטות מחקר', grade: 95, emoji: '🔭' },
  { name: 'פסיכולוגיה חברתית', grade: 98, emoji: '👥' },
]

const average = Math.round(courses.reduce((s, c) => s + c.grade, 0) / courses.length)

function GradeRow({ course, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, type: 'spring', stiffness: 100 }}
      className="flex items-center gap-4 px-6 py-4 rounded-2xl mb-3 shadow-md"
      style={{
        background: index % 2 === 0 ? '#fff' : '#FFF8E7',
        borderRight: '5px solid #FFC72C',
      }}
    >
      {/* Emoji */}
      <span className="text-3xl">{course.emoji}</span>

      {/* Course name */}
      <div className="flex-1 text-right">
        <p className="font-bold text-mcDark text-lg leading-tight">{course.name}</p>
        <p className="text-xs text-gray-500 font-medium">Psychology Dept.</p>
      </div>

      {/* Grade badge */}
      <div
        className="w-16 h-16 rounded-2xl flex flex-col items-center justify-center shadow-inner flex-shrink-0"
        style={{
          background:
            course.grade >= 98
              ? 'linear-gradient(135deg, #FFC72C, #ffdd6b)'
              : course.grade >= 96
              ? 'linear-gradient(135deg, #DA291C, #e85a51)'
              : 'linear-gradient(135deg, #27251F, #4a4743)',
          color: course.grade >= 96 && course.grade < 98 ? '#fff' : course.grade < 96 ? '#FFC72C' : '#27251F',
        }}
      >
        <span className="font-black text-xl leading-none">{course.grade}</span>
        <span className="text-xs font-bold opacity-80">נקודות</span>
      </div>

      {/* Stars */}
      <div className="flex-shrink-0 text-mcYellow text-lg tracking-tight">
        ⭐⭐⭐⭐⭐
      </div>
    </motion.div>
  )
}

export default function Certificate() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true })

  return (
    <section id="certificate" className="py-16 px-4" style={{ background: '#f5f0e8' }}>
      <div className="max-w-2xl mx-auto">
        {/* Menu board header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: -30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="rounded-3xl overflow-hidden shadow-2xl mb-8"
        >
          <div className="py-6 px-8 text-center" style={{ background: '#27251F' }}>
            <div className="flex items-center justify-center gap-3 mb-2">
              <span className="text-mcYellow text-4xl font-black">M</span>
              <div>
                <p className="text-mcYellow font-black text-2xl md:text-3xl leading-tight">
                  גיליון ציונים רשמי
                </p>
                <p className="text-white text-sm opacity-70 font-medium">
                  Official Academic Transcript — Semester A
                </p>
              </div>
              <span className="text-mcYellow text-4xl font-black">M</span>
            </div>
          </div>
          <div
            className="py-3 px-8 flex items-center justify-between"
            style={{ background: '#DA291C' }}
          >
            <span className="text-white font-bold text-sm">מעין • פסיכולוגיה</span>
            <span className="text-mcYellow font-black text-sm">2025–2026</span>
          </div>
        </motion.div>

        {/* Course rows */}
        <div>
          {courses.map((course, i) => (
            <GradeRow key={course.name} course={course} index={i} />
          ))}
        </div>

        {/* Average badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4, type: 'spring' }}
          className="mt-8 rounded-3xl overflow-hidden shadow-2xl"
        >
          <div
            className="py-6 px-8 text-center"
            style={{ background: 'linear-gradient(135deg, #FFC72C, #ffdd6b)' }}
          >
            <p className="text-mcDark font-black text-xl mb-1">ממוצע כללי</p>
            <p className="text-mcDark font-black text-6xl mb-2">{average}</p>
            <div className="flex items-center justify-center gap-2 text-mcDark">
              <span className="text-3xl">🏆</span>
              <span className="font-black text-2xl">מצטיינת!</span>
              <span className="text-3xl">🏆</span>
            </div>
          </div>
          <div className="py-3 px-8 text-center" style={{ background: '#27251F' }}>
            <p className="text-mcYellow font-bold text-sm">
              I'm Lovin' It ❤️ — גאה בך מעין!
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
