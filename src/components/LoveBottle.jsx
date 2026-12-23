import { useState } from 'react'
import { Heart, Sparkles } from 'lucide-react'
import birthdayContent from '../data/birthdayContent.js'

export default function LoveBottle() {
  const [reasonIndex, setReasonIndex] = useState(-1)
  const [shake, setShake] = useState(false)
  const showReason = () => {
    setReasonIndex((current) => (current + 1) % birthdayContent.reasons.length)
    setShake(true)
    window.setTimeout(() => setShake(false), 650)
  }

  return (
    <section className="reasons-section section-wrap" id="reasons">
      <div className="section-heading reveal">
        <span className="section-eyebrow"><span /> A FEW OF A MILLION <span /></span>
        <h2>Alasan Arya <em>Mencintai Fara</em> ❤️</h2>
        <p>There's a little love note in this bottle. Open one whenever you like.</p>
      </div>
      <div className="bottle-experience reveal">
        <button className={`love-bottle${shake ? ' bottle-shake' : ''}`} onClick={showReason} aria-label="Open the love letter bottle">
          <span className="bottle-sparkle sparkle-a"><Sparkles size={16} /></span>
          <span className="bottle-sparkle sparkle-b"><Sparkles size={12} /></span>
          <span className="bottle-cork" />
          <span className="bottle-neck" />
          <span className="bottle-body">
            <span className="bottle-glint" />
            <span className="bottle-paper-roll roll-one" />
            <span className="bottle-paper-roll roll-two" />
            <span className="bottle-paper-roll roll-three" />
            <span className="bottle-heart"><Heart size={18} fill="currentColor" /></span>
          </span>
          <span className="bottle-base" />
        </button>
        <span className="bottle-instruction">tap the bottle to find out</span>
        <div className={`reason-paper${reasonIndex >= 0 ? ' reason-paper-show' : ''}`} aria-live="polite">
          {reasonIndex >= 0 ? <><span className="reason-number">A LITTLE REASON #{reasonIndex + 1}</span><p>{birthdayContent.reasons[reasonIndex]}</p><Heart size={13} fill="currentColor" /></> : <span className="reason-placeholder">one little note, waiting for you ♡</span>}
        </div>
      </div>
    </section>
  )
}
