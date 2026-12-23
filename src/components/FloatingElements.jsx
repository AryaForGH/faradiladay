import { Heart } from 'lucide-react'

export default function FloatingElements({ subtle = false }) {
  const hearts = subtle ? ['♡', '♥', '♡', '♥', '♡', '♥'] : ['♡', '♥', '♡', '♥', '♡', '♥', '♡']
  return (
    <div className={`floating-elements${subtle ? ' floating-subtle' : ''}`} aria-hidden="true">
      {hearts.map((heart, index) => <span className={`floating-heart float-${index + 1}`} key={`${heart}-${index}`}>{heart}</span>)}
      <Heart className="floating-sparkle sparkle-one" size={12} />
      <Heart className="floating-sparkle sparkle-two" size={9} />
    </div>
  )
}
