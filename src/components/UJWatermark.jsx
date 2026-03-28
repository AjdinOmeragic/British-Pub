import { useEffect, useState } from 'react'
import styles from './UJWatermark.module.css'

export default function UJWatermark() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Fade in once user scrolls past ~80% of first viewport
      setVisible(window.scrollY > window.innerHeight * 0.8)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      className={[styles.watermark, visible ? styles.visible : ''].join(' ')}
      aria-hidden="true"
    >
      {/* Union Jack layers */}
      <div className={styles.bg} />
      <div className={styles.diag} />
      <div className={styles.diagRed} />
      <div className={styles.cross} />
      <div className={styles.crossRed} />
      {/* Blur + dark tint veil over the flag */}
      <div className={styles.veil} />
    </div>
  )
}
