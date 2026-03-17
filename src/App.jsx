import React, { useState } from 'react'
import Hero from './components/Hero'
import Certificate from './components/Certificate'
import Surprises from './components/Surprises'
import FloatingHearts from './components/FloatingHearts'
import Modal from './components/Modal'
import CoupleTimer from './components/CoupleTimer'
import Playlist from './components/Playlist'
import PhotoGallery from './components/PhotoGallery'
import LoveLetter from './components/LoveLetter'
import DateRoulette from './components/DateRoulette'
import Achievements from './components/Achievements'

export default function App() {
  const [heartsKey, setHeartsKey] = useState(null)
  const [modal, setModal] = useState(null)

  const triggerSurprise = (id, message, title) => {
    setHeartsKey(Date.now())
    setModal({ id, message, title })
  }

  return (
    <div className="min-h-screen font-hebrew" dir="rtl">
      <FloatingHearts trigger={heartsKey} />
      {modal && (
        <Modal
          title={modal.title}
          message={modal.message}
          onClose={() => setModal(null)}
        />
      )}
      <Hero />
      <CoupleTimer />
      <Certificate />
      <Achievements />
      <PhotoGallery />
      <Playlist />
      <LoveLetter />
      <DateRoulette />
      <Surprises onTrigger={triggerSurprise} />
    </div>
  )
}
