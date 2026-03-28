import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import UJWatermark from './components/UJWatermark'
import StickyBookCTA from './components/StickyBookCTA'
import BeerIntro from './components/BeerIntro'
import Home from './pages/Home'
import About from './pages/About'
import Menu from './pages/Menu'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'

// Check if user has already seen the intro this session
const hasSeenIntro = () => {
  try { return sessionStorage.getItem('bp-intro-seen') === '1' } catch { return false }
}
const markIntroSeen = () => {
  try { sessionStorage.setItem('bp-intro-seen', '1') } catch {}
}

export default function App() {
  const { pathname } = useLocation()
  const [showIntro, setShowIntro] = useState(
    // Only show on first session visit to homepage
    pathname === '/' && !hasSeenIntro()
  )

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  const handleIntroDone = useCallback(() => {
    markIntroSeen()
    setShowIntro(false)
  }, [])

  return (
    <>
      {/* Beer intro splash — first visit only */}
      {showIntro && <BeerIntro onDone={handleIntroDone} />}

      <UJWatermark />
      <Navbar />

      <main>
        <Routes>
          <Route path="/"        element={<Home />} />
          <Route path="/about"   element={<About />} />
          <Route path="/menu"    element={<Menu />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />

      {/* Floating book CTA — appears after scroll */}
      <StickyBookCTA />
    </>
  )
}
