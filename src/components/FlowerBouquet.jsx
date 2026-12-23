import { useState } from 'react'
import { Heart, X } from 'lucide-react'
import birthdayContent from '../data/birthdayContent.js'
import FlowerCard from './FlowerCard.jsx'

export default function FlowerBouquet() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="flowers-section section-wrap" id="flowers">
      <div className="section-heading reveal">
        <span className="section-eyebrow"><span /> JUST FOR YOU <span /></span>
        <h2>A little bouquet,<br /><em>with a lot of love</em></h2>
        <p>Pick a flower. Each one has a little something to tell you.</p>
      </div>
      <div className="bouquet-stage reveal">
        <div className="flower-bouquet">
          {birthdayContent.flowers.map((flower, index) => (
            <FlowerCard flower={flower} index={index} onClick={() => setSelected(flower)} key={flower.name} />
          ))}
        </div>
        <div className="bouquet-wrap"><span>for you, always</span><Heart size={14} fill="currentColor" /></div>
      </div>
      <p className="flower-hint"><Heart size={12} /> a little message in every bloom</p>
      {selected && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null) }}>
          <section className="message-modal flower-modal" role="dialog" aria-modal="true" aria-labelledby="flower-modal-title">
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close flower message"><X size={19} /></button>
            <span className={`modal-flower modal-${selected.name.toLowerCase().replace(' ', '-')}`}>✿</span>
            <p className="section-eyebrow">A NOTE FROM THE GARDEN</p>
            <h2 id="flower-modal-title">My {selected.name}</h2>
            <p>{selected.message}</p>
            <Heart className="modal-heart" size={17} fill="currentColor" />
          </section>
        </div>
      )}
    </section>
  )
}
