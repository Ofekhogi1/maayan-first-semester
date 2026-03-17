import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const achievements = [
  {
    icon: '🎓',
    title: 'הסטודנטית',
    desc: 'השלמת סמסטר א׳ בהצלחה',
    unlocked: true,
    rarity: 'LEGENDARY',
    rarityColor: '#FFC72C',
    detail: 'הישג נדיר: השלמת את הסמסטר הראשון עם ציונים שמעוררים השתאות. 1% מהסטודנטים מגיעים לרמה הזו.',
  },
  {
    icon: '🧠',
    title: 'מוח על',
    desc: 'ממוצע מעל 95',
    unlocked: true,
    rarity: 'EPIC',
    rarityColor: '#9b59b6',
    detail: 'ממוצע ציונים של 97 — הוכחה מדעית שיש לך מוח מדהים.',
  },
  {
    icon: '📊',
    title: 'שורדת סטטיסטיקה',
    desc: 'עברת סטטיסטיקה בשלום',
    unlocked: true,
    rarity: 'RARE',
    rarityColor: '#3498db',
    detail: 'הישג נחשק: 70% מהסטודנטים מפחדים מסטטיסטיקה. את לא.',
  },
  {
    icon: '❤️',
    title: 'הפכת אותי לאיש מאושר',
    desc: 'כל יום מחדש',
    unlocked: true,
    rarity: 'LEGENDARY',
    rarityColor: '#DA291C',
    detail: 'הישג ייחודי שמוענק רק פעם אחת בחיים. מאושר ע״י ד״ר שושו.',
  },
  {
    icon: '🌟',
    title: 'הכי יפה בחדר',
    desc: 'בכל חדר, תמיד',
    unlocked: true,
    rarity: 'EPIC',
    rarityColor: '#9b59b6',
    detail: 'הישג אוטומטי. מופעל בכניסה לכל מקום.',
  },
  {
    icon: '😴',
    title: 'לילות לימוד',
    desc: 'נשארת ערה כדי ללמוד',
    unlocked: true,
    rarity: 'RARE',
    rarityColor: '#3498db',
    detail: 'כל לילה שישבת עם ספרים — נרשם כהישג. יש הרבה כאלה.',
  },
  {
    icon: '🍔',
    title: 'מקדונלד\'ס חצות',
    desc: 'אכלנו מקדונלד\'ס ביחד',
    unlocked: true,
    rarity: 'COMMON',
    rarityColor: '#27ae60',
    detail: 'הישג קולינרי: כל מקדונלד\'ס משותף מחזק את הזוגיות ב-12%.',
  },
  {
    icon: '🔮',
    title: 'פסיכולוגית העתיד',
    desc: 'השנה הזאת היא רק ההתחלה',
    unlocked: false,
    rarity: 'LEGENDARY',
    rarityColor: '#FFC72C',
    detail: 'ייפתח בתום התואר. את בדרך הנכונה.',
  },
]

function AchievementCard({ ach, index }) {
  const [showDetail, setShowDetail] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: ach.unlocked ? 1 : 0.45, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07, type: 'spring' }}
      whileHover={ach.unlocked ? { scale: 1.04, y: -3 } : {}}
      onClick={() => ach.unlocked && setShowDetail(!showDetail)}
      className={`rounded-2xl p-4 shadow-lg relative overflow-hidden transition-all ${ach.unlocked ? 'cursor-pointer' : 'cursor-default'}`}
      style={{
        background: ach.unlocked ? '#27251F' : '#1a1917',
        border: `2px solid ${ach.unlocked ? ach.rarityColor : '#333'}`,
      }}
    >
      {/* Rarity glow */}
      {ach.unlocked && (
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 0%, ${ach.rarityColor}, transparent 70%)` }}
        />
      )}

      <div className="flex items-center gap-3 relative z-10">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow"
          style={{
            background: ach.unlocked
              ? `linear-gradient(135deg, ${ach.rarityColor}33, ${ach.rarityColor}11)`
              : '#2a2a2a',
            border: `1px solid ${ach.unlocked ? ach.rarityColor + '44' : '#333'}`,
          }}
        >
          {ach.unlocked ? ach.icon : '🔒'}
        </div>

        {/* Text */}
        <div className="flex-1 text-right min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span
              className="text-xs font-black px-2 py-0.5 rounded-full flex-shrink-0"
              style={{
                background: ach.unlocked ? ach.rarityColor + '22' : '#333',
                color: ach.unlocked ? ach.rarityColor : '#555',
              }}
            >
              {ach.rarity}
            </span>
            <p className="font-black text-base text-white truncate">{ach.title}</p>
          </div>
          <p className="text-gray-400 text-xs mt-0.5 font-medium">{ach.desc}</p>
        </div>
      </div>

      {/* Detail */}
      <AnimatePresence>
        {showDetail && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div
              className="mt-3 pt-3 text-right relative z-10"
              style={{ borderTop: `1px solid ${ach.rarityColor}33` }}
            >
              <p className="text-gray-300 text-sm leading-relaxed font-medium">{ach.detail}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Achievements() {
  const unlockedCount = achievements.filter((a) => a.unlocked).length

  return (
    <section
      className="py-20 px-4"
      style={{ background: 'linear-gradient(160deg, #27251F 0%, #1a1917 100%)' }}
    >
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
            🏆 הישגים
          </div>
          <h2 className="text-white font-black text-4xl md:text-5xl mb-2">
            הישגי מעין
          </h2>
          <p className="text-gray-400 font-medium">
            {unlockedCount}/{achievements.length} הישגים פוענחו
          </p>
          {/* Progress bar */}
          <div className="mt-3 max-w-xs mx-auto h-2 rounded-full overflow-hidden" style={{ background: '#333' }}>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #DA291C, #FFC72C)' }}
            />
          </div>
        </motion.div>

        {/* Achievement cards */}
        <div className="space-y-3">
          {achievements.map((ach, i) => (
            <AchievementCard key={i} ach={ach} index={i} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center text-gray-600 text-sm mt-8 font-medium"
        >
          לחצי על הישג כדי לפענח אותו ✨
        </motion.p>
      </div>
    </section>
  )
}
