import React from 'react'
import { motion } from 'framer-motion'

const buttons = [
  {
    id: 'shosha',
    label: 'שושה',
    emoji: '🌸',
    color: '#DA291C',
    title: 'אבחון: תסמונת שושה',
    message:
      'אבחון קליני: תסמונת החמידות המושלמת — שלב 4 (חמור). התסמינים כוללים: חמידות בלתי נסבלת, חיוך שיש רק לשושה שלי, ויכולת להפוך כל יום לטוב יותר. טיפול מומלץ: חיבוקים בלי סוף, כמה שיותר(אחרת היא תבכה).',
  },
  {
    id: 'chaim',
    label: 'חיים שלי',
    emoji: '💛',
    color: '#FFC72C',
    textColor: '#27251F',
    title: 'אבחון: חיים שלי',
    message:
      'אבחון קליני מאושר: את החיים של שושו שלך. תסמינים: נוכחותך גורמת לאושר מיידי, צחוק בלתי נשלט, ותחושה שהכל בסדר בעולם. אין תרופה ואין בכלל צורך(כאילו אני בכללי לא לוקח כדורים). 💛',
  },
  {
    id: 'metzayenet',
    label: 'מצטיינת שלי',
    emoji: '⭐',
    color: '#27251F',
    title: 'אבחון: מצטיינת',
    message:
      'פרופיל אקדמי רשמי: הסטודנטית המבריקה, המאמצת, והמוצלחת ביותר בעולם כולו. ממוצע ציונים: מושלם. ממוצע חמידות: אינסופי. מאושר ומאומת ע״י ד״ר שושו, PhD in Being Your Boyfriend. 🎓',
  },
  {
    id: 'maayan',
    label: 'מעין',
    emoji: '🧠',
    color: '#DA291C',
    title: 'אבחון: מעין',
    message:
      'ממצאי מחקר: מעין היא התופעה הפסיכולוגית המעניינת, המורכבת, והנפלאה ביותר שנחקרה אי פעם. מסקנה מדעית: העולם טוב יותר בגללה. נסיינו ממליץ: עוד הרבה שנים של מחקר משותף. ❤️🧠',
  },
]

export default function Surprises({ onTrigger }) {
  return (
    <section
      className="py-20 px-4 text-center"
      style={{ background: 'linear-gradient(180deg, #f5f0e8 0%, #27251F 100%)' }}
    >
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div
            className="inline-block px-6 py-2 rounded-full text-mcDark font-bold text-sm mb-4"
            style={{ background: '#FFC72C' }}
          >
            🎁 הפתעה מיוחדת
          </div>
          <h2 className="text-white font-black text-4xl md:text-5xl mb-3">
            לחצי על השם שלך
          </h2>
          <p className="text-mcYellow font-semibold text-lg">❤️ כל כפתור מסתיר הפתעה ❤️</p>
        </motion.div>

        {/* Buttons grid */}
        <div className="grid grid-cols-2 gap-5">
          {buttons.map((btn, i) => (
            <motion.button
              key={btn.id}
              initial={{ opacity: 0, scale: 0.7, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12, type: 'spring', stiffness: 130 }}
              whileHover={{
                scale: 1.08,
                boxShadow: `0 0 30px ${btn.color}80`,
                y: -4,
              }}
              whileTap={{ scale: 0.93 }}
              onClick={() => onTrigger(btn.id, btn.message, btn.title)}
              className="flex flex-col items-center justify-center gap-2 py-8 px-4 rounded-3xl shadow-xl font-black text-2xl md:text-3xl transition-all"
              style={{
                background: btn.color,
                color: btn.textColor || '#FFC72C',
                border: `3px solid ${btn.textColor === '#27251F' ? '#27251F' : 'rgba(255,255,255,0.2)'}`,
              }}
            >
              <span className="text-4xl">{btn.emoji}</span>
              <span>{btn.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Footer love note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 py-8 px-6 rounded-3xl"
          style={{ background: 'rgba(255,199,44,0.08)', border: '1px solid rgba(255,199,44,0.2)' }}
        >
          <p className="text-mcYellow font-bold text-xl mb-2">
            ❤️ מעין היקרה שלי ❤️
          </p>
          <p className="text-white font-medium text-base leading-relaxed opacity-90">
            גאה בך כל כך על הסמסטר הראשון הזה.
            <br />
            את עובדת כל כך קשה, את כל כך חכמה ומדהימה —
            <br />
            ואני אוהב אותך עד הירח ובחזרה. 💛
          </p>
          <div className="mt-4 text-2xl">🍟❤️🍔</div>
        </motion.div>
      </div>
    </section>
  )
}
