import { useState } from 'react'
import LoadingScreen from '../components/LoadingScreen.jsx'
import PinScreen from '../components/PinScreen.jsx'
import FloatingElements from '../components/FloatingElements.jsx'
import '../styles/welcome.css'

export default function WelcomePage({ onUnlock }) {
  const [loading, setLoading] = useState(true)

  return (
    <section className="welcome-page">
      <FloatingElements />
      {loading ? <LoadingScreen onComplete={() => setLoading(false)} /> : <PinScreen onUnlock={onUnlock} />}
    </section>
  )
}
