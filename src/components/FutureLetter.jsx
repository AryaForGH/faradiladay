import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Heart, Mail, Sparkles, X } from 'lucide-react'
import birthdayContent from '../data/birthdayContent.js'
import '../styles/futureLetter.css'

export default function FutureLetter() {
  const [isOpening, setIsOpening] = useState(false)
  const [letterVisible, setLetterVisible] = useState(false)
  const [readAgainKey, setReadAgainKey] = useState(0)
  const letter = birthdayContent.futureLetter

  useEffect(() => {
    if (!isOpening || letterVisible) return undefined
    const timer = window.setTimeout(() => setLetterVisible(true), 760)
    return () => window.clearTimeout(timer)
  }, [isOpening, letterVisible])

  useEffect(() => {
    if (!letterVisible) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setLetterVisible(false)
        setIsOpening(false)
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('modal-open')
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('modal-open')
    }
  }, [letterVisible])

  const closeLetter = () => {
    setLetterVisible(false)
    setIsOpening(false)
  }

  return (
    <section className="future-letter-section section-wrap reveal" id="future-letter">
      <div className="section-heading">
        <span className="section-eyebrow"><span /> A NOTE THROUGH TIME <span /></span>
        <h2>{letter.title}</h2>
        <p>{letter.subtitle}</p>
      </div>
      <div className={`future-envelope${isOpening ? ' future-envelope-opening' : ''}${letterVisible ? ' future-envelope-opened' : ''}`}>
        <span className="envelope-flower envelope-flower-left">✿</span>
        <span className="envelope-flower envelope-flower-right">✿</span>
        <div className="envelope-letter-preview"><Mail size={25} /><span>for the days still to come</span></div>
        <div className="envelope-back" />
        <div className="envelope-front" />
        <div className="envelope-flap" />
        {!isOpening && <span className="envelope-wax-seal"><Heart size={20} fill="currentColor" /></span>}
        <p className="envelope-title">{letter.envelopeLabel}</p>
      </div>
      {!isOpening && <button className="primary-button future-open-button" onClick={() => setIsOpening(true)}>OPEN MY LETTER <Heart size={15} fill="currentColor" /></button>}
      {isOpening && !letterVisible && <p className="envelope-opening-note"><Sparkles size={14} /> unfolding a little promise for later</p>}
      <div className="future-floating-hearts" aria-hidden="true">
        <span>♡</span><span>♥</span><span>♡</span><span>♥</span><span>♡</span>
      </div>

      {letterVisible && createPortal(
        <div className="future-letter-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeLetter() }}>
          <article className="future-letter-paper" role="dialog" aria-modal="true" aria-labelledby="future-paper-title">
            <button className="future-close-button" onClick={closeLetter}><X size={17} /> Close Letter</button>
            <span className="future-paper-flower">✿</span>
            <span className="future-paper-kicker">FOR US, SOMEWHERE AHEAD</span>
            <h3 id="future-paper-title">{letter.title}</h3>
            <div className="future-letter-copy" key={readAgainKey}>
              {letter.paragraphs.map((paragraph, index) => (
                <p className={index === 0 ? 'future-letter-salutation' : ''} style={{ '--paragraph-delay': `${index * 170}ms` }} key={`${readAgainKey}-${index}`}>{paragraph}</p>
              ))}
            </div>
            <span className="future-letter-heart"><Heart size={15} fill="currentColor" /> always, us</span>
            <button className="future-read-again" onClick={() => setReadAgainKey((key) => key + 1)}>Read Again <Heart size={13} /></button>
          </article>
        </div>,
        document.body,
      )}
    </section>
  )
}
