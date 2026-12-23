import { useEffect } from 'react'
import { Heart, Sparkles } from 'lucide-react'

export default function LoadingScreen({ onComplete }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 2500)
    return () => window.clearTimeout(timer)
  }, [onComplete])

  return (
    <div className="loading-screen">
      <div className="loading-orbit"><Heart size={29} fill="currentColor" /><Sparkles className="loading-sparkle" size={16} /></div>
      <p className="loading-kicker">something lovely is on its way</p>
      <h1>Loading For The<br /><em>Surprise...</em></h1>
      <div className="loading-track"><span /></div>
      <p className="loading-note">Putting a little love into every detail</p>
      <span className="loading-bottom-heart">♡ &nbsp; with love, just for you &nbsp; ♡</span>
    </div>
  )
}
