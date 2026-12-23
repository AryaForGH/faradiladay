import { useState } from 'react'
import { Gift, Heart, Sparkles } from 'lucide-react'

export default function GiftBox() {
  const [opened, setOpened] = useState(false)

  return (
    <div className={`gift-experience${opened ? ' gift-opened' : ''}`}>
      <p className="gift-overline">A LITTLE GIFT FOR SOMEONE SPECIAL</p>
      <button className="gift-button" onClick={() => setOpened(true)} disabled={opened} aria-label="Open your birthday gift">
        <span className="gift-spark gift-spark-a"><Sparkles size={20} /></span>
        <span className="gift-spark gift-spark-b"><Sparkles size={14} /></span>
        <span className="gift-lid"><span className="gift-bow" /><span className="gift-ribbon gift-ribbon-horizontal" /></span>
        <span className="gift-box"><span className="gift-ribbon gift-ribbon-vertical" /><span className="gift-heart"><Heart size={20} fill="currentColor" /></span></span>
        <span className="gift-button-label">{opened ? 'Opened with love' : 'Tap to open your gift'} <Gift size={14} /></span>
      </button>
      <div className={`gift-reveal${opened ? ' gift-reveal-visible' : ''}`} aria-live="polite">
        <span className="gift-confetti">✦ &nbsp; ♡ &nbsp; ✦</span>
        <h1>HAPPY BIRTHDAY,<br /><em>MY LOVE!</em> <span>❤️</span></h1>
        <p>{opened ? 'Today is all about you. Let the little surprises begin.' : 'I made this little corner of the world just for you.'}</p>
      </div>
    </div>
  )
}
