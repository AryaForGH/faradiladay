import { useState } from 'react'
import WelcomePage from './pages/WelcomePage.jsx'
import BirthdayPage from './pages/BirthdayPage.jsx'
import BigSurprisePage from './pages/BigSurprisePage.jsx'
import './styles/global.css'

function App() {
  const [page, setPage] = useState('welcome')

  const returnToWelcome = () => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setPage('welcome')
  }

  return (
    <main className="app-shell">
      {page === 'welcome' && <WelcomePage onUnlock={() => setPage('birthday')} />}
      {page === 'birthday' && (
        <BirthdayPage onFinalSurprise={() => setPage('surprise')} />
      )}
      {page === 'surprise' && <BigSurprisePage onReplay={returnToWelcome} />}
    </main>
  )
}

export default App
