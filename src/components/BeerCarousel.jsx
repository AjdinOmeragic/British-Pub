import { useState, useCallback, useRef } from 'react'
import PintGlass from './PintGlass'
import { useLang } from '../context/LangContext'
import styles from './BeerCarousel.module.css'

const BEERS = [
  {
    id: 1,
    name: 'Guinness',
    full: 'Guinness Draught',
    origin: 'Dublin, Ireland',
    style: 'Dry Stout',
    abv: '4.2%',
    desc: 'Velvety nitrogen-poured stout. Rich roasted barley, silky cream head, utterly unmistakable.',
    beerColor: '#1a0e00',
    foamColor: '#e8dcc8',
    accentColor: '#c9a84c',
    badge: 'House Special',
  },
  {
    id: 2,
    name: 'London Pride',
    full: "Fuller's London Pride",
    origin: 'Chiswick, London',
    style: 'Best Bitter',
    abv: '4.7%',
    desc: 'The pride of Fuller\'s brewery. Malty richness, floral Goldings hops, satisfying dry finish.',
    beerColor: '#b84c00',
    foamColor: '#f0dfc0',
    accentColor: '#d4631a',
    badge: 'English Classic',
  },
  {
    id: 3,
    name: 'Stella',
    full: 'Stella Artois',
    origin: 'Leuven, Belgium',
    style: 'Premium Lager',
    abv: '5.0%',
    desc: 'Crisp, golden, clean. Subtle noble hop bitterness with a delicate malt sweetness.',
    beerColor: '#d4920a',
    foamColor: '#fff8e8',
    accentColor: '#e8a820',
    badge: 'Most Popular',
  },
  {
    id: 4,
    name: 'Old Speckled Hen',
    full: 'Old Speckled Hen',
    origin: 'Bury St Edmunds',
    style: 'Premium Ale',
    abv: '5.2%',
    desc: 'Deep amber with caramel sweetness, toasted biscuit malt and a long, nutty finish.',
    beerColor: '#8c3a00',
    foamColor: '#eedfc0',
    accentColor: '#c45a20',
    badge: 'Pub Favourite',
  },
  {
    id: 5,
    name: 'Boddingtons',
    full: 'Boddingtons Draught',
    origin: 'Manchester, England',
    style: 'Cream Ale',
    abv: '3.8%',
    desc: 'The Cream of Manchester. Pale gold, widget-poured with an incredibly velvety foam head.',
    beerColor: '#e8c44a',
    foamColor: '#fffcf0',
    accentColor: '#d4a820',
    badge: 'Nitro Widget',
  },
  {
    id: 6,
    name: 'Hobgoblin',
    full: 'Hobgoblin Gold',
    origin: 'Witney, Oxfordshire',
    style: 'Golden Ale',
    abv: '4.5%',
    desc: 'Bright gold with zesty citrus hops, light biscuit body and a refreshingly fruity finish.',
    beerColor: '#e8a020',
    foamColor: '#fff4e0',
    accentColor: '#d4880c',
    badge: 'New Addition',
  },
]

export default function BeerCarousel() {
  const { t } = useLang()
  const [active, setActive]   = useState(0)
  const [dir, setDir]         = useState(1)   // 1 = right, -1 = left
  const [animating, setAnim]  = useState(false)
  const touchStart             = useRef(null)

  const go = useCallback((nextIdx) => {
    if (animating) return
    setDir(nextIdx > active || (active === BEERS.length - 1 && nextIdx === 0) ? 1 : -1)
    setAnim(true)
    setTimeout(() => {
      setActive(nextIdx)
      setAnim(false)
    }, 320)
  }, [active, animating])

  const prev = () => go(active === 0 ? BEERS.length - 1 : active - 1)
  const next = () => go(active === BEERS.length - 1 ? 0 : active + 1)

  // Touch swipe
  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX }
  const onTouchEnd   = (e) => {
    if (touchStart.current === null) return
    const dx = e.changedTouches[0].clientX - touchStart.current
    if (Math.abs(dx) > 50) dx < 0 ? next() : prev()
    touchStart.current = null
  }

  // Keyboard
  const onKey = (e) => {
    if (e.key === 'ArrowLeft')  prev()
    if (e.key === 'ArrowRight') next()
  }

  const beer = BEERS[active]

  return (
    <section
      className={styles.carousel}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={onKey}
      tabIndex={0}
      aria-label="Beer carousel — use arrow keys to navigate"
      role="region"
    >
      {/* ── Background accent that shifts colour per beer ── */}
      <div
        className={styles.colorAccent}
        style={{ background: `radial-gradient(ellipse at 50% 100%, ${beer.accentColor}18 0%, transparent 65%)` }}
      />

      <div className={styles.inner}>
        {/* ── Prev button ── */}
        <button
          className={styles.navBtn}
          onClick={prev}
          aria-label="Previous beer"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* ── Main content ── */}
        <div className={styles.content}>
          {/* Glass + info side by side */}
          <div className={styles.glassCol}>
            <div
              className={[styles.glassWrap, animating ? styles.slideOut : styles.slideIn].join(' ')}
              style={{ '--slide-dir': dir }}
            >
              <PintGlass
                beerColor={beer.beerColor}
                foamColor={beer.foamColor}
                label={beer.name}
                size={160}
              />
              {/* Glow halo behind glass */}
              <div
                className={styles.glassGlow}
                style={{ background: `radial-gradient(circle, ${beer.accentColor}35 0%, transparent 70%)` }}
              />
            </div>
          </div>

          {/* Info column */}
          <div className={[styles.infoCol, animating ? styles.infoOut : styles.infoIn].join(' ')}>
            {beer.badge && (
              <span className={styles.badge}>{beer.badge}</span>
            )}

            <h2 className={styles.beerName}>{beer.full}</h2>

            <div className={styles.metaRow}>
              <span className={styles.metaItem}>
                <span className={styles.metaLabel}>Origin</span>
                {beer.origin}
              </span>
              <span className={styles.metaDot}>·</span>
              <span className={styles.metaItem}>
                <span className={styles.metaLabel}>Style</span>
                {beer.style}
              </span>
              <span className={styles.metaDot}>·</span>
              <span className={styles.metaItem}>
                <span className={styles.metaLabel}>ABV</span>
                {beer.abv}
              </span>
            </div>

            <p className={styles.desc}>{beer.desc}</p>

            <div className={styles.price}>4.00 – 4.50 KM</div>
          </div>
        </div>

        {/* ── Next button ── */}
        <button
          className={styles.navBtn}
          onClick={next}
          aria-label="Next beer"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* ── Dot indicators ── */}
      <div className={styles.dots} role="tablist" aria-label="Beer selection">
        {BEERS.map((b, i) => (
          <button
            key={b.id}
            className={[styles.dot, i === active ? styles.dotActive : ''].join(' ')}
            onClick={() => go(i)}
            role="tab"
            aria-selected={i === active}
            aria-label={b.full}
            style={i === active ? { '--accent': beer.accentColor } : {}}
          />
        ))}
      </div>
    </section>
  )
}
