import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import styles from './StickyBookCTA.module.css'

export default function StickyBookCTA() {
  const { t } = useLang()
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      if (!dismissed) setVisible(window.scrollY > 400)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [dismissed])

  if (dismissed) return null

  return (
    <div className={[styles.wrap, visible ? styles.visible : ''].join(' ')} role="complementary">
      <Link to="/contact" className={styles.pill} aria-label={t.nav.book}>
        <span className={styles.icon}>🍺</span>
        <span>{t.nav.book}</span>
      </Link>
      <button
        className={styles.close}
        onClick={() => setDismissed(true)}
        aria-label="Dismiss booking button"
      >
        ✕
      </button>
    </div>
  )
}
