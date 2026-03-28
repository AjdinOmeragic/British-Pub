import styles from './UnionJack.module.css'

/**
 * Reusable pure-CSS Union Jack flag.
 * Props:
 *   width  — CSS width string (default '40px')
 *   height — CSS height string (default '25px')
 *   animate — boolean, wave animation (default false)
 *   bordered — boolean, gold border (default true)
 */
export default function UnionJack({
  width = '40px',
  height = '25px',
  animate = false,
  bordered = true,
}) {
  return (
    <div
      className={[styles.flag, animate ? styles.animated : '', bordered ? styles.bordered : ''].join(' ')}
      style={{ width, height }}
      aria-label="Union Jack flag"
      role="img"
    >
      <div className={styles.bg} />
      <div className={styles.diag} />
      <div className={styles.diagRed} />
      <div className={styles.cross} />
      <div className={styles.crossRed} />
    </div>
  )
}
