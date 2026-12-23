import { useEffect, useState } from 'react'
import { Heart, Sparkles } from 'lucide-react'
import birthdayContent from '../data/birthdayContent.js'
import '../styles/virtualHug.css'

export default function VirtualHug() {
  const [hugging, setHugging] = useState(false)
  const [huggedBefore, setHuggedBefore] = useState(false)
  const [hugKey, setHugKey] = useState(0)
  const content = birthdayContent.virtualHug

  useEffect(() => {
    if (!hugging) return undefined
    const timer = window.setTimeout(() => setHugging(false), 2400)
    return () => window.clearTimeout(timer)
  }, [hugging, hugKey])

  const sendHug = () => {
    setHuggedBefore(true)
    setHugging(true)
    setHugKey((key) => key + 1)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && typeof window.navigator.vibrate === 'function') {
      window.navigator.vibrate(70)
    }
  }

  return (
    <section className="virtual-hug-section section-wrap reveal" id="virtual-hug">
      <div className="section-heading">
        <span className="section-eyebrow"><span /> A LITTLE CLOSER, EVEN FROM HERE <span /></span>
        <h2>{content.title}</h2>
        <p>{content.subtitle}</p>
      </div>
      <div className={`virtual-hug-stage${hugging ? ' hug-in-progress' : ''}`}>
        <span className="hug-glow" />
        <div className="hug-art">
          <svg className={`hug-illustration${hugging ? ' characters-hugging' : ''}`} viewBox="0 0 360 270" role="img" aria-label="Two pastel characters sharing a hug">
            <ellipse cx="180" cy="237" rx="112" ry="13" fill="#d9b8b2" opacity=".23" />
            <g className="hug-person hug-person-left">
              <ellipse cx="105" cy="194" rx="44" ry="57" fill="#e99cb0" />
              <ellipse cx="105" cy="217" rx="45" ry="27" fill="#f3bdc5" opacity=".9" />
              <path className="hug-arm hug-arm-outer" d="M75 163 C47 165 44 187 58 200" fill="none" stroke="#dc849d" strokeWidth="15" strokeLinecap="round" />
              <path className="hug-arm hug-arm-inner" d="M135 162 C159 164 170 183 158 198" fill="none" stroke="#dc849d" strokeWidth="15" strokeLinecap="round" />
              <circle cx="105" cy="93" r="44" fill="#f4d0b5" />
              <path d="M62 91 C59 57 84 41 110 46 C137 48 151 70 147 99 C134 84 123 71 112 67 C98 81 82 88 62 91Z" fill="#76534d" />
              <path d="M69 68 C78 47 101 40 122 51 C104 54 93 66 83 78Z" fill="#8a6259" />
              <ellipse cx="91" cy="99" rx="3" ry="4" fill="#59464e" />
              <ellipse cx="119" cy="99" rx="3" ry="4" fill="#59464e" />
              <path d="M98 114 Q105 120 113 114" fill="none" stroke="#b66d76" strokeWidth="2.5" strokeLinecap="round" />
              <ellipse cx="82" cy="108" rx="7" ry="4" fill="#e99bad" opacity=".65" />
              <ellipse cx="128" cy="108" rx="7" ry="4" fill="#e99bad" opacity=".65" />
              <circle cx="94" cy="169" r="3" fill="#fff3ee" opacity=".85" />
              <circle cx="115" cy="169" r="3" fill="#fff3ee" opacity=".85" />
            </g>
            <g className="hug-person hug-person-right">
              <ellipse cx="255" cy="194" rx="44" ry="57" fill="#c9957d" />
              <ellipse cx="255" cy="217" rx="45" ry="27" fill="#dcb49b" opacity=".9" />
              <path className="hug-arm hug-arm-outer" d="M225 162 C201 164 190 183 202 198" fill="none" stroke="#bc816f" strokeWidth="15" strokeLinecap="round" />
              <path className="hug-arm hug-arm-inner" d="M285 163 C313 165 316 187 302 200" fill="none" stroke="#bc816f" strokeWidth="15" strokeLinecap="round" />
              <circle cx="255" cy="93" r="44" fill="#f2d2b6" />
              <path d="M211 93 C208 62 229 44 258 45 C285 45 301 63 299 94 C284 77 275 67 262 66 C249 80 232 88 211 93Z" fill="#614d49" />
              <path d="M227 60 C239 45 264 41 284 56 L273 68 C260 58 244 60 234 75Z" fill="#79605a" />
              <ellipse cx="241" cy="99" rx="3" ry="4" fill="#59464e" />
              <ellipse cx="269" cy="99" rx="3" ry="4" fill="#59464e" />
              <path d="M248 114 Q255 120 263 114" fill="none" stroke="#b66d76" strokeWidth="2.5" strokeLinecap="round" />
              <ellipse cx="232" cy="108" rx="7" ry="4" fill="#e99bad" opacity=".65" />
              <ellipse cx="278" cy="108" rx="7" ry="4" fill="#e99bad" opacity=".65" />
              <circle cx="244" cy="169" r="3" fill="#fff3ee" opacity=".85" />
              <circle cx="265" cy="169" r="3" fill="#fff3ee" opacity=".85" />
            </g>
            <path d="M165 76 C160 66 145 71 151 83 L165 98 L179 83 C185 71 170 66 165 76Z" fill="#e889a5" opacity=".84" />
          </svg>
          {hugging && <div className="hug-hearts" aria-hidden="true"><span>♥</span><span>♡</span><span>♥</span><span>♡</span><span>♥</span><span>♡</span><span>♥</span></div>}
        </div>
      </div>
      <div className="hug-copy" aria-live="polite">
        {huggedBefore ? <><h3>{content.afterHug}</h3><p>{content.message}</p></> : <p className="hug-ready-note"><Sparkles size={14} /> a little hug, sent with all my heart</p>}
      </div>
      <button className="primary-button hug-action-button" onClick={sendHug}>
        {huggedBefore ? 'Hug Again' : content.buttonLabel} <Heart size={16} fill="currentColor" />
      </button>
    </section>
  )
}
