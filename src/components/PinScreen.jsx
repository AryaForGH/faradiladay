import { useState } from 'react'
import { Delete, Heart, LockKeyhole } from 'lucide-react'
import birthdayContent from '../data/birthdayContent.js'

export default function PinScreen({ onUnlock }) {
  const [pin, setPin] = useState('')
  const [wrong, setWrong] = useState(false)
  const [unlocked, setUnlocked] = useState(false)

  const submit = (event) => {
    event?.preventDefault()
    if (pin === birthdayContent.pin) {
      setUnlocked(true)
      window.setTimeout(onUnlock, 650)
      return
    }
    setWrong(true)
    setPin('')
    window.setTimeout(() => setWrong(false), 700)
  }

  const addDigit = (digit) => {
    setWrong(false)
    setPin((current) => current.length < birthdayContent.pin.length ? current + digit : current)
  }

  return (
    <div className={`pin-screen${unlocked ? ' pin-unlocking' : ''}`}>
      <div className="pin-card">
        <div className="pin-lock"><LockKeyhole size={21} /></div>
        <p className="loading-kicker">a little surprise, just for you</p>
        <h1>One tiny secret<br /><em>before we begin</em></h1>
        <p className="pin-description">Enter our special little code</p>
        <div className={`pin-dots${wrong ? ' pin-shake' : ''}`} aria-label={`${pin.length} of ${birthdayContent.pin.length} digits entered`}>
          {Array.from({ length: birthdayContent.pin.length }, (_, index) => (
            <span className={index < pin.length ? 'filled' : ''} key={index}>{index < pin.length ? '♥' : ''}</span>
          ))}
        </div>
        {wrong && <p className="pin-error" role="alert">Oops! Wrong PIN, Try Again ❤️</p>}
        <form onSubmit={submit}>
          <input className="visually-hidden" type="password" value={pin} onChange={(event) => { setPin(event.target.value.slice(0, birthdayContent.pin.length)); setWrong(false) }} inputMode="numeric" autoComplete="one-time-code" aria-label="Enter your PIN" />
          <div className="pin-keypad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => <button type="button" onClick={() => addDigit(String(digit))} key={digit}>{digit}</button>)}
            <button type="button" className="keypad-muted" onClick={() => { setPin(''); setWrong(false) }}>C</button>
            <button type="button" onClick={() => addDigit('0')}>0</button>
            <button type="button" className="keypad-muted" onClick={() => { setPin((current) => current.slice(0, -1)); setWrong(false) }} aria-label="Delete last digit"><Delete size={18} /></button>
          </div>
          <button className="primary-button pin-submit" type="submit"><span>Unlock my surprise</span><Heart size={15} fill="currentColor" /></button>
        </form>
        <p className="pin-footer">a little key to a lot of love</p>
      </div>
    </div>
  )
}
