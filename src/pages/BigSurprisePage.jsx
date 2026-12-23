import { Heart, RotateCcw, Sparkles } from 'lucide-react'
import birthdayContent from '../data/birthdayContent.js'
import FloatingElements from '../components/FloatingElements.jsx'
import '../styles/surprise.css'

const photos = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export default function BigSurprisePage({ onReplay }) {
  const mainPhoto = Object.entries(photos).find(([path]) => path.endsWith('/main-photo.jpeg'))?.[1]

  return (
    <section className="surprise-page">
      <FloatingElements subtle />
      <div className="surprise-glow" />
      <div className="surprise-content">
        <div className="final-eyebrow"><Sparkles size={14} /> MY FAVORITE PERSON <Sparkles size={14} /></div>
        <div className={`main-photo-frame${mainPhoto ? '' : ' is-placeholder'}`}>
          {mainPhoto ? (
            <img src={mainPhoto} alt={`A special photo of ${birthdayContent.partnerName}`} />
          ) : (
            <div className="main-photo-placeholder">
              <span className="photo-placeholder-icon"><Heart size={34} /></span>
              <strong>Your favorite photo goes here</strong>
              <span>Add <code>main-photo.jpg</code> to <code>src/assets/photos/</code></span>
            </div>
          )}
          <span className="photo-frame-heart"><Heart size={20} fill="currentColor" /></span>
        </div>
        <div className="final-copy">
          <span className="final-kicker">today, tomorrow & always</span>
          <h1>{birthdayContent.finalTitle} <span>❤️</span></h1>
          <p>{birthdayContent.finalMessage}</p>
          <div className="final-divider"><span /><Heart size={13} fill="currentColor" /><span /></div>
          <button className="replay-button" onClick={onReplay}><RotateCcw size={15} /> Replay Our Story</button>
        </div>
      </div>
      <span className="surprise-signature">{birthdayContent.yourName}</span>
    </section>
  )
}
