import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const songs = [
  {
    title: 'לאהוב אותך כל יום',
    artist: 'עדן חסון',
    emoji: '❤️',
    description: 'השיר שמרגש את שנינו כל פעם מחדש',
    color: '#DA291C',
    spotifyId: '0QDGzInNYjTlYI28Xq7slK',
  },
  {
    title: 'צוחקת ובוכה',
    artist: 'עדן חסון',
    emoji: '🚗',
    description: 'כיף לצרוח ביחד באוטו בכל הכוח',
    color: '#b81f14',
    spotifyId: '2fewVF6oOGKux69rHGbPMq',
  },
  {
    title: 'באמת של האמת',
    artist: 'אושר כהן',
    emoji: '✨',
    description: 'השיר החדש שמעין מתה עליו',
    color: '#27251F',
    spotifyId: '3Dx920qUWdBswFizsT1PxR',
  },
  {
    title: 'ממעמקים',
    artist: 'עידן רייכל',
    emoji: '💍',
    description: 'אולי השיר שנרקוד עליו יום אחד בחופה...',
    color: '#4a1a6b',
    spotifyId: '3tsXhj5i9tXNcLPKTY1bfJ',
  },
  {
    title: 'סיבת הסיבות',
    artist: 'ישי ריבו',
    emoji: '🥹',
    description: 'השיר שגורם למעין לבכות מרוב יופי',
    color: '#1a4a6b',
    spotifyId: '6sADtPKtORAMZP3GQhOsHv',
  },
]

export default function Playlist() {
  const [playing, setPlaying] = useState(null)

  return (
    <section className="py-20 px-4" style={{ background: '#FFF8E7' }}>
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
            🎵 הפלייליסט שלנו
          </div>
          <h2 className="text-mcDark font-black text-4xl md:text-5xl mb-2">
            השירים שלנו
          </h2>
          <p className="text-gray-500 font-medium text-base">
            כל שיר מספר חלק מהסיפור שלנו ❤️
          </p>
          <p className="text-gray-500 text-sm mt-2 font-medium">
            5 שירים שמגדירים אותנו 🎧
          </p>
        </motion.div>

        {/* Song list */}
        <div className="space-y-3">
          {songs.map((song, i) => (
            <React.Fragment key={i}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setPlaying(playing === i ? null : i)}
              className="flex items-center gap-4 p-4 rounded-2xl cursor-pointer shadow-md transition-all"
              style={{
                background: playing === i ? song.color : '#fff',
                borderRight: `5px solid ${song.color}`,
              }}
            >
              {/* Track number */}
              <span
                className="text-sm font-black w-6 text-center flex-shrink-0"
                style={{ color: playing === i ? '#FFC72C' : '#aaa' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* Emoji / playing indicator */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-inner"
                style={{ background: playing === i ? 'rgba(255,255,255,0.2)' : '#FFF8E7' }}
              >
                {playing === i ? (
                  <motion.span
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                  >
                    🎵
                  </motion.span>
                ) : (
                  song.emoji
                )}
              </div>

              {/* Info */}
              <div className="flex-1 text-right min-w-0">
                <p
                  className="font-black text-lg truncate"
                  style={{ color: playing === i ? '#FFC72C' : '#27251F' }}
                >
                  {song.title}
                </p>
                <p
                  className="text-sm font-medium truncate"
                  style={{ color: playing === i ? 'rgba(255,255,255,0.7)' : '#999' }}
                >
                  {song.artist}
                </p>
              </div>

              {/* Description */}
              <AnimatePresence>
                {playing === i && (
                  <motion.p
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="text-white text-xs font-medium max-w-24 text-right leading-tight flex-shrink-0"
                  >
                    {song.description}
                  </motion.p>
                )}
              </AnimatePresence>

              {/* Play icon */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow"
                style={{
                  background: playing === i ? '#FFC72C' : song.color,
                  color: playing === i ? '#27251F' : '#FFC72C',
                }}
              >
                <span className="text-lg">{playing === i ? '⏸' : '▶'}</span>
              </div>
            </motion.div>

            {/* Spotify embed */}
            <AnimatePresence>
              {playing === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                  className="overflow-hidden rounded-2xl mt-1 mb-2"
                >
                  <iframe
                    src={`https://open.spotify.com/embed/track/${song.spotifyId}?utm_source=generator&theme=0`}
                    width="100%"
                    height="152"
                    frameBorder="0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    className="rounded-2xl"
                  />
                </motion.div>
              )}
            </AnimatePresence>
            </React.Fragment>
          ))}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <div
            className="inline-block py-3 px-6 rounded-2xl text-mcDark font-bold text-sm"
            style={{ background: 'linear-gradient(135deg, #FFC72C, #ffdd6b)' }}
          >
            🎧 I'm Lovin' It — Our Edition
          </div>
        </motion.div>
      </div>
    </section>
  )
}
