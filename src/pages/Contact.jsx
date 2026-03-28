import Map from '../components/Map'
import ContactForm from '../components/ContactForm'
import { openingHours } from '../data/content'
import { useLang } from '../context/LangContext'
import { beerGlass } from '../assets/images'
import styles from './Contact.module.css'

export default function Contact() {
  const { t } = useLang()
  const c = t.contact
  const lbl = c.labels

  const contactDetails = [
    { icon: '📍', label: lbl.address, val: 'Ilidža, Sarajevo, Bosnia & Herzegovina' },
    { icon: '📞', label: lbl.phone,   val: '+387 33 123 456', href: 'tel:+38733123456' },
    { icon: '📧', label: lbl.email,   val: 'hello@britishpub.ba', href: 'mailto:hello@britishpub.ba' },
    { icon: '🌐', label: lbl.social,  val: '@BritishPubSarajevo' },
  ]

  // Build opening hours rows from translation keys
  const hoursRows = [
    { day: lbl.monThu, time: '14:00 – 00:00' },
    { day: lbl.friSat, time: '12:00 – 02:00' },
    { day: lbl.sun,    time: '14:00 – 23:00' },
  ]

  return (
    <>
      <section className={styles.pageHero}>
        <div className={styles.pageHeroBg} style={{ backgroundImage: `url(${beerGlass})` }} />
        <div className={styles.pageHeroOverlay} />
        <div className={styles.pageHeroContent}>
          <div className="section-eyebrow center" style={{ justifyContent: 'center' }}>{c.eyebrow}</div>
          <h1 className={styles.pageTitle}><em>{c.title}</em> {c.em}</h1>
          <p className={styles.pageSub}>{c.sub}</p>
        </div>
      </section>

      <section className={styles.contactSection}>
        <div className="container">
          <div className={styles.contactGrid}>
            <div>
              <div className="section-eyebrow">{c.hoursEyebrow}</div>
              <h2 className="section-title">
                {c.hoursTitle1}<br />{c.hoursAnd} <em>{c.hoursEm}</em>
              </h2>

              <div className={styles.hoursGrid}>
                {hoursRows.map(({ day, time }) => (
                  <div className={styles.hoursRow} key={day}>
                    <span className={styles.hoursDay}>{day}</span>
                    <span className={styles.hoursDots} />
                    <span className={styles.hoursTime}>{time}</span>
                  </div>
                ))}
              </div>

              <div className={styles.contactDetails}>
                {contactDetails.map(({ icon, label, val, href }) => (
                  <div className={styles.contactRow} key={label}>
                    <span className={styles.contactIcon}>{icon}</span>
                    <div>
                      <span className={styles.contactLabel}>{label}</span>
                      {href
                        ? <a href={href} className={styles.contactVal}>{val}</a>
                        : <span className={styles.contactVal}>{val}</span>
                      }
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      <section className={styles.mapSection}>
        <div className="container">
          <div className={styles.mapGrid}>
            <div>
              <div className="section-eyebrow">{c.findEyebrow}</div>
              <h2 className="section-title">{c.findTitle} <em>{c.findEm}</em></h2>
              <p className="section-body">{c.findSub}</p>
            </div>
            <Map />
          </div>
        </div>
      </section>
    </>
  )
}
