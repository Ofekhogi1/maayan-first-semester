import React from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const psychCourses = [
  { name: 'מבוא למדעי הפסיכולוגיה', grade: 96, credits: 2, emoji: '🧠' },
  { name: 'סטטיסטיקה למדעי הפסיכולוגיה א׳', grade: 93, credits: 4, emoji: '📊' },
  { name: 'פסיכולוגיה פיזיולוגית א׳', grade: 86, credits: 2, emoji: '🔬' },
  { name: 'שעות ניסוי בפסיכולוגיה', grade: null, credits: 0, emoji: '✅', pass: true },
]

const enrichmentCourses = [
  { name: 'הגנום האנושי — שיטות, הבנה והשלכות', grade: 100, credits: 2, emoji: '🧬' },
  { name: 'מדע הבישול', grade: 100, credits: 2, emoji: '👨‍🍳' },
  { name: 'ללמוד איך ללמוד', grade: 100, credits: 2, emoji: '📚' },
  { name: 'פילוסופיה בקולנוע', grade: 88, credits: 2, emoji: '🎬' },
  { name: 'וירוסים — תאים, וירוסים וחיסונים', grade: 96, credits: 2, emoji: '🦠' },
  { name: 'תלמה ולואיז באקדמיה: קרימינולוגיה ומגדר', grade: null, credits: 2, emoji: '⚖️', pending: true },
]

const weightedAvg = (list) => {
  const graded = list.filter(c => c.grade !== null && !c.pass)
  const totalW = graded.reduce((s, c) => s + c.credits, 0)
  if (!totalW) return 0
  return (graded.reduce((s, c) => s + c.grade * c.credits, 0) / totalW).toFixed(2)
}

const psychAvg = weightedAvg(psychCourses)   // 92.00
const enrichAvg = weightedAvg(enrichmentCourses) // 96.80

function gradeStyle(grade) {
  if (grade === 100) return { bg: 'linear-gradient(135deg, #FFC72C, #ffdd6b)', color: '#27251F' }
  if (grade >= 90) return { bg: 'linear-gradient(135deg, #DA291C, #e85a51)', color: '#fff' }
  return { bg: 'linear-gradient(135deg, #27251F, #4a4743)', color: '#FFC72C' }
}

function stars(grade) {
  if (grade === 100) return '⭐⭐⭐⭐⭐'
  if (grade >= 90) return '⭐⭐⭐⭐'
  return '⭐⭐⭐'
}

function GradeRow({ course, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { bg, color } = course.grade ? gradeStyle(course.grade) : { bg: '#e5e7eb', color: '#6b7280' }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, type: 'spring', stiffness: 100 }}
      className="flex items-center gap-4 px-5 py-4 rounded-2xl mb-3 shadow-md"
      style={{
        background: index % 2 === 0 ? '#fff' : '#FFF8E7',
        borderRight: '5px solid #FFC72C',
      }}
    >
      <span className="text-2xl flex-shrink-0">{course.emoji}</span>

      <div className="flex-1 text-right min-w-0">
        <p className="font-bold text-mcDark text-base leading-tight">{course.name}</p>
        {course.credits > 0 && (
          <p className="text-xs text-gray-400 font-medium">{course.credits} ש"ס</p>
        )}
      </div>

      {/* Grade badge */}
      {course.pass ? (
        <div className="w-16 h-14 rounded-2xl flex flex-col items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #16a34a, #22c55e)', color: '#fff' }}>
          <span className="font-black text-lg leading-none">עבר</span>
          <span className="text-xs font-bold opacity-80">✓</span>
        </div>
      ) : course.pending ? (
        <div className="w-16 h-14 rounded-2xl flex flex-col items-center justify-center flex-shrink-0"
          style={{ bg, background: '#e5e7eb', color: '#9ca3af' }}>
          <span className="font-black text-sm leading-none">ממתין</span>
          <span className="text-xs font-bold opacity-80">⏳</span>
        </div>
      ) : (
        <div className="w-16 h-14 rounded-2xl flex flex-col items-center justify-center shadow-inner flex-shrink-0"
          style={{ background: bg, color }}>
          <span className="font-black text-2xl leading-none">{course.grade}</span>
          <span className="text-xs font-bold opacity-80">ציון</span>
        </div>
      )}

      <div className="flex-shrink-0 text-base">
        {course.grade ? stars(course.grade) : ''}
      </div>
    </motion.div>
  )
}

function SectionHeader({ title, avg, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="flex items-center justify-between px-4 py-2 rounded-xl mb-4 mt-6"
      style={{ background: '#27251F' }}
    >
      <span className="text-mcYellow font-black text-sm">ממוצע: {avg}</span>
      <span className="text-white font-bold text-sm">{title}</span>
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

        {/* Psychology courses */}
        <SectionHeader title="🧠 קורסי פסיכולוגיה" avg={psychAvg} delay={0} />
        <div>
          {psychCourses.map((course, i) => (
            <GradeRow key={course.name} course={course} index={i} />
          ))}
        </div>

        {/* Enrichment courses */}
        <SectionHeader title="✨ חטיבת העשרה" avg={enrichAvg} delay={0.1} />
        <div>
          {enrichmentCourses.map((course, i) => (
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
            <p className="text-mcDark font-black text-xl mb-1">ממוצע משוקלל כולל</p>
            <div className="flex justify-center gap-8 mb-3">
              <div className="text-center">
                <p className="text-mcDark font-black text-4xl">{psychAvg}</p>
                <p className="text-mcDark text-xs font-bold opacity-70">פסיכולוגיה</p>
              </div>
              <div className="text-mcDark font-black text-4xl self-center opacity-40">|</div>
              <div className="text-center">
                <p className="text-mcDark font-black text-4xl">{enrichAvg}</p>
                <p className="text-mcDark text-xs font-bold opacity-70">חטיבת העשרה</p>
              </div>
            </div>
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
