import styles from './BeerCard.module.css'

export default function BeerCard({ emoji, name, style, desc, price, badge }) {
  return (
    <article className={`${styles.card} reveal`}>
      <span className={styles.emoji} aria-hidden="true">{emoji}</span>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.style}>{style}</p>
      <p className={styles.desc}>{desc}</p>
      {badge && <span className={styles.badge}>{badge}</span>}
      <div className={styles.price}>
        {price} <span>/ 0.5L pint</span>
      </div>
    </article>
  )
}
