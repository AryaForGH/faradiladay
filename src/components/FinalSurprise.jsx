import { Heart, Sparkles } from 'lucide-react'

export default function FinalSurprise({ onOpen }) {
  return (
    <section className="final-cta-section reveal">
      <div className="final-cta-glow" />
      <span className="section-eyebrow"><span /> ONE LAST LITTLE THING <span /></span>
      <Sparkles className="final-cta-sparkle" size={18} />
      <h2>One Last Surprise<br /><em>Awaits You...</em></h2>
      <p>There's one more thing I'd love for you to see.</p>
      <button className="primary-button final-open-button" onClick={onOpen}><span>OPEN THE BIG SURPRISE</span><Heart size={17} fill="currentColor" /></button>
      <span className="final-cta-caption">made with all my heart, just for you</span>
    </section>
  )
}
