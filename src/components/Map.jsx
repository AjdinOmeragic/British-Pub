import { useLang } from '../context/LangContext'
import styles from './Map.module.css'

const MAPS_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d720!2d18.305011!3d43.8314799!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4758ca41ce3fcb37%3A0x61d864dce30c32cb!2sBritish%20Pub!5e0!3m2!1sen!2sba!4v1680000000000!5m2!1sen!2sba'
const STREET_EMBED = 'https://www.google.com/maps/embed?pb=!4v1680000000001!6m8!1m7!1sjxL03TSObDjDEOOkZAHNcg!2m2!1d43.8313846!2d18.3045201!3f63.77!4f-1.75!5f0.7820865974627469'

export default function Map() {
  const { t } = useLang()
  return (
    <div className={styles.stack}>
      <div className={styles.frame}>
        <iframe src={MAPS_EMBED} height="260" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={t.map.maps} allowFullScreen />
        <div className={styles.label}><span className={styles.dot} />{t.map.maps}</div>
      </div>
      <div className={styles.frame}>
        <iframe src={STREET_EMBED} height="260" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={t.map.streetView} allowFullScreen />
        <div className={styles.label}><span className={styles.dot} />{t.map.streetView}</div>
      </div>
    </div>
  )
}
