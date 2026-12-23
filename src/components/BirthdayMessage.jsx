import { Heart, Mail, Sparkles } from 'lucide-react'
import birthdayContent from '../data/birthdayContent.js'

export default function BirthdayMessage() {
  return (
    <section className="letter-section section-wrap" id="letter">
      <div className="section-heading reveal">
        <span className="section-eyebrow"><span /> WORDS FROM MY HEART <span /></span>
        <h2>To My Favorite<br /><em>Person ❤️</em></h2>
      </div>
      <article className="letter-card reveal">
        <div className="letter-top"><span className="letter-stamp"><Heart size={19} fill="currentColor" /></span><span className="letter-date">A LITTLE NOTE FOR YOU</span><Sparkles size={15} /></div>
        <div className="letter-content">
          <Mail className="letter-watermark" size={78} strokeWidth={0.8} />
          {birthdayContent.loveLetter.map((paragraph, index) => (
            <p className={index === 0 ? 'letter-salutation' : ''} key={paragraph}>{paragraph}</p>
          ))}
          <p className="letter-signature">All my love,<br /><em>{birthdayContent.yourName}</em> <Heart size={15} fill="currentColor" /></p>
        </div>
        <div className="letter-bottom"><span>sealed with love</span><span>♡ &nbsp; ♡ &nbsp; ♡</span></div>
      </article>
    </section>
  )
}
