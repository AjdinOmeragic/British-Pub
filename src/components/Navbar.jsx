import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import UnionJack from './UnionJack'
import PubCrest from './PubCrest'
import { useLang } from '../context/LangContext'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { lang, setLang, t } = useLang()
  const [scrolled,   setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { to: '/',        label: t.nav.home    },
    { to: '/about',   label: t.nav.about   },
    { to: '/menu',    label: t.nav.menu    },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/contact', label: t.nav.contact },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 1024) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <nav
        className={[styles.navbar, scrolled ? styles.scrolled : ''].join(' ')}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <Link to="/" className={styles.brand} aria-label="British Pub home">
          <div className={styles.crestWrap}>
            <PubCrest size={52} />
          </div>
          <div className={styles.brandText}>
            <div className={styles.brandName}>British Pub</div>
            <div className={styles.brandRule} />
            <div className={styles.brandSub}>Sarajevo · Est. 2010</div>
          </div>
        </Link>

        {/* Desktop nav links */}
        <ul className={styles.links} role="list">
          {navItems.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  [styles.link, isActive ? styles.active : ''].join(' ')
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right: lang + CTA */}
        <div className={styles.rightControls}>
          <div className={styles.langSwitch} role="group" aria-label="Language selector">
            <button
              className={[styles.langBtn, lang === 'en' ? styles.langActive : ''].join(' ')}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              title="English"
            >EN</button>
            <span className={styles.langDivider}>|</span>
            <button
              className={[styles.langBtn, lang === 'bs' ? styles.langActive : ''].join(' ')}
              onClick={() => setLang('bs')}
              aria-pressed={lang === 'bs'}
              title="Bosanski"
            >BS</button>
          </div>
          <Link to="/contact" className={styles.ctaLink}>{t.nav.book}</Link>
        </div>

        <button
          className={styles.hamburger}
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={[styles.mobileOverlay, mobileOpen ? styles.open : ''].join(' ')}
        role="dialog" aria-label="Navigation menu" aria-modal="true"
      >
        <button className={styles.mobileClose} onClick={() => setMobileOpen(false)} aria-label="Close">✕</button>
        <div className={styles.mobileCrest}><PubCrest size={80} /></div>

        <div className={styles.mobileLang}>
          <button
            className={[styles.mobileLangBtn, lang === 'en' ? styles.mobileLangActive : ''].join(' ')}
            onClick={() => setLang('en')}
          >🇬🇧 English</button>
          <button
            className={[styles.mobileLangBtn, lang === 'bs' ? styles.mobileLangActive : ''].join(' ')}
            onClick={() => setLang('bs')}
          >🇧🇦 Bosanski</button>
        </div>

        <ul className={styles.mobileLinks} role="list">
          {navItems.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to} end={to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  [styles.mobileLink, isActive ? styles.mobileLinkActive : ''].join(' ')
                }
              >{label}</NavLink>
            </li>
          ))}
          <li>
            <Link to="/contact" onClick={() => setMobileOpen(false)}
              className={[styles.mobileLink, styles.mobileCta].join(' ')}
            >{t.nav.book}</Link>
          </li>
        </ul>
      </div>
    </>
  )
}
