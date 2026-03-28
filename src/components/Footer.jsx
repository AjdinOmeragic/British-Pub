import { Link } from 'react-router-dom'
import UnionJack from './UnionJack'
import { useLang } from '../context/LangContext'
import styles from './Footer.module.css'

export default function Footer() {
  const { t } = useLang()
  const f = t.footer

  const navLinks = [
    { to: '/',        label: t.nav.home    },
    { to: '/about',   label: t.nav.about   },
    { to: '/menu',    label: t.nav.menu    },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/contact', label: t.nav.contact },
  ]

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <div className={styles.brand}>
              <UnionJack width="30px" height="19px" animate bordered />
              <div>
                <div className={styles.brandName}>British Pub</div>
                <div className={styles.brandSub}>Sarajevo</div>
              </div>
            </div>
            <p className={styles.tagline}>{f.tagline}</p>
          </div>

          <div>
            <h3 className={styles.colTitle}>{f.nav}</h3>
            <ul className={styles.linkList}>
              {navLinks.map(({ to, label }) => (
                <li key={to}><Link to={to} className={styles.footerLink}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>{f.visit}</h3>
            <ul className={styles.visitList}>
              <li className={styles.visitAddress}>{f.address}</li>
              <li><a href="tel:+38733123456" className={styles.footerLink}>+387 33 123 456</a></li>
              <li><a href="mailto:hello@britishpub.ba" className={styles.footerLink}>hello@britishpub.ba</a></li>
              {f.hours.map((h) => <li key={h} className={styles.hours}>{h}</li>)}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© {new Date().getFullYear()} {f.copy}</p>
          <div className={styles.madeWith}>
            {f.madeWith}&nbsp;<UnionJack width="20px" height="13px" />
          </div>
        </div>
      </div>
    </footer>
  )
}
