import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useLang } from '../context/LangContext'
import { queenBar, barMain, outdoor, beerGlass, bottleWall } from '../assets/images'
import styles from './Gallery.module.css'

export default function Gallery() {
  const { t } = useLang()
  const [lightbox, setLightbox] = useState(null)
  const gridRef = useScrollReveal()

  const photos = [
    { id: 1, src: barMain,    alt: 'Main bar with Union Jack ceiling', caption: t.captions.barMain,    span: 'wide' },
    { id: 2, src: queenBar,   alt: 'Queen portrait and bottle shelves', caption: t.captions.queenBar,   span: 'tall' },
    { id: 3, src: outdoor,    alt: 'Outdoor terrace with guests',       caption: t.captions.outdoor,    span: '' },
    { id: 4, src: beerGlass,  alt: 'Cold pint with Union Jack',         caption: t.captions.beerGlass,  span: '' },
    { id: 5, src: bottleWall, alt: 'Wall of 200+ beer bottles',         caption: t.captions.bottleWall, span: 'wide' },
  ]

  const openLightbox  = (p) => { setLightbox(p); document.body.style.overflow = 'hidden' }
  const closeLightbox = ()  => { setLightbox(null); document.body.style.overflow = '' }
  const navigate = (dir) => {
    const idx = photos.findIndex((p) => p.id === lightbox.id)
    setLightbox(photos[(idx + dir + photos.length) % photos.length])
  }

  return (
    <>
      <section className={styles.pageHero}>
        <div className={styles.pageHeroBg} style={{ backgroundImage: `url(${outdoor})` }} />
        <div className={styles.pageHeroOverlay} />
        <div className={styles.pageHeroContent}>
          <div className="section-eyebrow center" style={{ justifyContent: 'center' }}>{t.gallery.eyebrow}</div>
          <h1 className={styles.pageTitle}>{t.gallery.title} <em>{t.gallery.em}</em></h1>
          <p className={styles.pageSub}>{t.gallery.sub}</p>
        </div>
      </section>

      <section className={styles.gallerySection} ref={gridRef}>
        <div className={styles.grid}>
          {photos.map((photo) => (
            <div
              key={photo.id}
              className={[styles.cell, photo.span === 'wide' ? styles.wide : '', photo.span === 'tall' ? styles.tall : '', 'reveal'].join(' ')}
              onClick={() => openLightbox(photo)}
              role="button" tabIndex={0}
              aria-label={`View: ${photo.caption}`}
              onKeyDown={(e) => e.key === 'Enter' && openLightbox(photo)}
            >
              <div className={styles.goldBar} />
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <div className={styles.overlay}>
                <span className={styles.overlayCaption}>{photo.caption}</span>
                <span className={styles.overlayZoom}>⊕</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {lightbox && (
        <div className={styles.lightbox} onClick={closeLightbox} role="dialog" aria-modal="true">
          <button className={styles.lbClose} onClick={closeLightbox} aria-label="Close">✕</button>
          <button className={`${styles.lbNav} ${styles.lbPrev}`} onClick={(e) => { e.stopPropagation(); navigate(-1) }}>‹</button>
          <div className={styles.lbContent} onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.alt} />
            <p className={styles.lbCaption}>{lightbox.caption}</p>
          </div>
          <button className={`${styles.lbNav} ${styles.lbNext}`} onClick={(e) => { e.stopPropagation(); navigate(1) }}>›</button>
        </div>
      )}
    </>
  )
}
