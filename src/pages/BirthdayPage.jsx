import { useEffect, useState } from 'react'
import { Heart, Sparkles, Flower2, Music2, Camera, ArrowDown, X } from 'lucide-react'
import birthdayContent from '../data/birthdayContent.js'
import GiftBox from '../components/GiftBox.jsx'
import FlowerBouquet from '../components/FlowerBouquet.jsx'
import BirthdayMessage from '../components/BirthdayMessage.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'
import MusicPlayer from '../components/MusicPlayer.jsx'
import LoveBottle from '../components/LoveBottle.jsx'
import VirtualHug from '../components/VirtualHug.jsx'
import ScratchCard from '../components/ScratchCard.jsx'
import FutureLetter from '../components/FutureLetter.jsx'
import FinalSurprise from '../components/FinalSurprise.jsx'
import FloatingElements from '../components/FloatingElements.jsx'
import '../styles/birthday.css'

export default function BirthdayPage({ onFinalSurprise }) {
  const [secretOpen, setSecretOpen] = useState(false)
  const [heartBurst, setHeartBurst] = useState(0)
  const [daysTogether] = useState(() => {
    if (!birthdayContent.relationshipStartDate) return null
    const start = new Date(`${birthdayContent.relationshipStartDate}T00:00:00`)
    if (Number.isNaN(start.getTime()) || start > new Date()) return null
    return Math.floor((Date.now() - start.getTime()) / 86400000)
  })

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const celebrateHeart = () => {
    setHeartBurst((count) => count + 1)
    window.setTimeout(() => setHeartBurst(0), 1200)
  }

  return (
    <div className="birthday-page">
      <FloatingElements subtle />
      <nav className="story-nav" aria-label="Story navigation">
        <a className="brand-mark" href="#top" aria-label="Back to beginning"><Heart size={16} fill="currentColor" /></a>
        <div className="story-nav-links">
          <a href="#flowers"><Flower2 size={15} /> <span>Flowers</span></a>
          <a href="#memories"><Camera size={15} /> <span>Memories</span></a>
          <a href="#playlist"><Music2 size={15} /> <span>Playlist</span></a>
        </div>
        <button className="nav-heart" onClick={celebrateHeart} aria-label="Send a heart"><Heart size={17} fill="currentColor" />{heartBurst > 0 && <span className="heart-pop">♥</span>}</button>
      </nav>

      <section className="gift-section" id="top">
        <div className="section-eyebrow"><span /> A DAY JUST FOR YOU <span /></div>
        <GiftBox />
        <a className="scroll-cue" href="#flowers">A little more, just below <ArrowDown size={15} /></a>
      </section>

      <FlowerBouquet />
      <BirthdayMessage />
      <PhotoGallery />
      <MusicPlayer />
      <LoveBottle />
      <VirtualHug />
      <ScratchCard />
      <FutureLetter />

      {daysTogether !== null && (
        <section className="love-counter reveal">
          <span className="counter-heart"><Heart size={19} fill="currentColor" /></span>
          <p>Every day with you is my favorite</p>
          <strong>{daysTogether.toLocaleString()} <span>days together</span></strong>
        </section>
      )}

      <section className="secret-section reveal">
        <Sparkles size={18} />
        <p>There's something I haven't told you...</p>
        <button className="text-button" onClick={() => setSecretOpen(true)}>Click for a Secret Message <Heart size={14} fill="currentColor" /></button>
      </section>

      <section className="interactive-heart-section">
        <button className="interactive-heart" onClick={celebrateHeart} aria-label="Tap to send love">
          <Heart size={27} fill="currentColor" />
          {heartBurst > 0 && <span className="heart-pop">♥</span>}
        </button>
        <span>Tap the heart to send a little love</span>
      </section>

      <FinalSurprise onOpen={onFinalSurprise} />
      <footer className="birthday-footer"><Heart size={12} fill="currentColor" /> made with all my love, for {birthdayContent.partnerName}</footer>

      {secretOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSecretOpen(false) }}>
          <section className="message-modal secret-modal" role="dialog" aria-modal="true" aria-labelledby="secret-title">
            <button className="modal-close" onClick={() => setSecretOpen(false)} aria-label="Close message"><X size={19} /></button>
            <span className="modal-flower">♡</span>
            <p className="section-eyebrow">JUST BETWEEN US</p>
            <h2 id="secret-title">A little secret...</h2>
            <p>{birthdayContent.secretMessage}</p>
            <span className="secret-signoff">Always yours <Heart size={14} fill="currentColor" /></span>
          </section>
        </div>
      )}
    </div>
  )
}
