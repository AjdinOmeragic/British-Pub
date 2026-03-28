import { Link } from 'react-router-dom'
import Map from '../components/Map'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useLang } from '../context/LangContext'
import { barMain, queenBar } from '../assets/images'
import styles from './About.module.css'

export default function About() {
  const { t } = useLang()
  const a = t.about
  const infoRef = useScrollReveal()

  return (
    <>
      <section className={styles.pageHero}>
        <div className={styles.pageHeroBg} style={{ backgroundImage: `url(${queenBar})` }} />
        <div className={styles.pageHeroOverlay} />
        <div className={styles.pageHeroContent}>
          <div className="section-eyebrow center" style={{ justifyContent: 'center' }}>{a.eyebrow}</div>
          <h1 className={styles.pageTitle}>{a.pageTitle1} <em>{a.pageEm}</em></h1>
          <p className={styles.pageSub}>{a.pageSub}</p>
        </div>
      </section>

      <section className={styles.story}>
        <div className="container">
          <div className={styles.storyGrid}>
            <div>
              <div className="section-eyebrow">{a.storyEyebrow}</div>
              <h2 className="section-title">
                {a.storyTitle1} <em>{a.storyEm}</em><br />{a.storyTitle2}
              </h2>
              <p className={styles.body}>{a.body1}</p>
              <blockquote className={styles.quote}>
                <p>"{a.quote}"</p>
                <cite>{a.quoteCite}</cite>
              </blockquote>
              <p className={styles.body}>{a.body2}</p>
              <p className={styles.body}>{a.body3}</p>
            </div>
            <div className={styles.storyPhoto}>
              <img src={barMain} alt="British Pub interior" loading="lazy" />
              <div className={styles.storyPhotoCaption}>{t.captions.barMain}</div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.infoSection} ref={infoRef}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-eyebrow center">{a.offerEyebrow}</div>
            <h2 className="section-title">
              {a.offerTitle1} <em>{a.offerEm}</em> {a.offerTitle2}
            </h2>
          </div>
          <div className={styles.infoGrid}>
            {t.infoCards.map(({ icon, title, body }) => (
              <article className={`${styles.infoCard} reveal`} key={title}>
                <div className={styles.infoIcon}>{icon}</div>
                <div>
                  <h3 className={styles.infoTitle}>{title}</h3>
                  <p className={styles.infoBody}>{body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.culture}>
        <div className="container">
          <div className={styles.cultureGrid}>
            {a.cultureBlocks.map(({ icon, title, text }) => (
              <div className={styles.cultureBlock} key={title}>
                <span className={styles.cultureIcon}>{icon}</span>
                <h3 className={styles.cultureTitle}>{title}</h3>
                <p className={styles.cultureText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.locationSection}>
        <div className="container">
          <div className={styles.locationGrid}>
            <div>
              <div className="section-eyebrow">{a.findEyebrow}</div>
              <h2 className="section-title">{a.findTitle} <em>{a.findEm}</em></h2>
              <p className="section-body">{a.findSub}</p>
              <div className={styles.locDetails}>
                {[
                  { icon: '📍', label: t.contact.labels.address, val: 'Ilidža, Sarajevo, BiH' },
                  { icon: '📞', label: t.contact.labels.phone,   val: '+387 33 123 456', href: 'tel:+38733123456' },
                  { icon: '📧', label: t.contact.labels.email,   val: 'hello@britishpub.ba', href: 'mailto:hello@britishpub.ba' },
                  { icon: '🕐', label: t.contact.labels.monThu,  val: '14:00 – 00:00' },
                  { icon: '🕐', label: t.contact.labels.friSat,  val: '12:00 – 02:00' },
                  { icon: '🕐', label: t.contact.labels.sun,     val: '14:00 – 23:00' },
                ].map(({ icon, label, val, href }) => (
                  <div className={styles.locRow} key={label}>
                    <span className={styles.locIcon}>{icon}</span>
                    <div>
                      <span className={styles.locLabel}>{label}</span>
                      {href
                        ? <a href={href} className={styles.locVal}>{val}</a>
                        : <span className={styles.locVal}>{val}</span>
                      }
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '2rem' }}>
                <Link to="/contact" className="btn btn-gold">{a.bookCta}</Link>
              </div>
            </div>
            <Map />
          </div>
        </div>
      </section>
    </>
  )
}
