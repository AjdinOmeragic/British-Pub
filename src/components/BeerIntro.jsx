import { useState, useEffect } from 'react'
import PintGlass from './PintGlass'
import styles from './BeerIntro.module.css'

/**
 * BeerIntro
 * Plays once per session. A pint glass drops from above,
 * bounces, foam splashes, then fades to reveal the site.
 * Dismissed automatically after 2.8s, or instantly on click.
 */
export default function BeerIntro({ onDone }) {
  const [phase, setPhase] = useState('dropping') // dropping | landed | done

  useEffect(() => {
    // Land after drop animation (0.7s)
    const t1 = setTimeout(() => setPhase('landed'), 700)
    // Auto-dismiss after full animation
    const t2 = setTimeout(() => {
      setPhase('done')
      setTimeout(onDone, 500) // let fade-out finish
    }, 2800)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onDone])

  const skip = () => {
    setPhase('done')
    setTimeout(onDone, 400)
  }

  if (phase === 'done') return null

  return (
    <div
      className={[styles.overlay, phase === 'done' ? styles.fadeOut : ''].join(' ')}
      onClick={skip}
      role="presentation"
      aria-hidden="true"
    >
      {/* Background pattern */}
      <div className={styles.bgPattern} />

      {/* Animated pint glass */}
      <div className={[
        styles.pintWrap,
        phase === 'dropping' ? styles.dropping : '',
        phase === 'landed'   ? styles.landed   : '',
      ].join(' ')}>
        <PintGlass
          beerColor="#1a1a1a"
          foamColor="#e8dcc8"
          label="Sarajevo"
          size={180}
        />

        {/* Foam splash — appears on land */}
        {phase === 'landed' && (
          <div className={styles.splashWrap} aria-hidden="true">
            {[...Array(8)].map((_, i) => (
              <div key={i} className={styles.splashDrop} style={{ '--i': i }} />
            ))}
          </div>
        )}
      </div>

      {/* Text reveal */}
      <div className={[styles.textWrap, phase === 'landed' ? styles.textVisible : ''].join(' ')}>
        <div className={styles.introEyebrow}>Est. 2010 · Sarajevo</div>
        <h1 className={styles.introTitle}>British Pub</h1>
        <p className={styles.introSub}>Welcome</p>
      </div>

      {/* Skip hint */}
      <div className={styles.skipHint}>tap anywhere to enter</div>

      {/* Progress bar */}
      <div className={styles.progressBar}>
        <div className={styles.progressFill} />
      </div>
    </div>
  )
}
