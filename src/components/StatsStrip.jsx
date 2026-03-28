import { useEffect, useRef, useState } from 'react'
import styles from './StatsStrip.module.css'

const STATS = [
  { value: 10000, suffix: '+', label: 'Pints Poured',    prefix: '' },
  { value: 200,   suffix: '+', label: 'Bottled Beers',   prefix: '' },
  { value: 30,    suffix: '+', label: 'Single Malts',    prefix: '' },
  { value: 15,    suffix: '',  label: 'Years in Sarajevo', prefix: '' },
]

function useCountUp(target, duration = 1800, active = false) {
  const [count, setCount] = useState(0)
  const raf = useRef(null)

  useEffect(() => {
    if (!active) return
    const start = performance.now()
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      // ease-out cubic
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(ease * target))
      if (progress < 1) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf.current)
  }, [active, target, duration])

  return active ? count : 0
}

function StatItem({ value, suffix, prefix, label, active }) {
  const count = useCountUp(value, 1600, active)
  return (
    <div className={styles.stat}>
      <div className={styles.statNumber}>
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  )
}

export default function StatsStrip() {
  const [active, setActive] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActive(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={styles.strip} ref={ref} aria-label="Pub statistics">
      <div className={styles.rule} />
      <div className={styles.grid}>
        {STATS.map((s) => (
          <StatItem key={s.label} {...s} active={active} />
        ))}
      </div>
      <div className={styles.rule} />
    </section>
  )
}
