import { Link } from 'react-router-dom'
import BeerCarousel from '../components/BeerCarousel'
import StatsStrip from '../components/StatsStrip'
import BeerCard from '../components/BeerCard'
import { featuredBeers } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useParallax } from '../hooks/useParallax'
import { useLang } from '../context/LangContext'
import { barMain, outdoor, beerGlass, queenBar } from '../assets/images'
import styles from './Home.module.css'

export default function Home() {
  const { t } = useLang()
  const parallaxRef  = useParallax(0.35)
  const beersRef     = useScrollReveal()
  const atmRef       = useScrollReveal()
  const showcaseRef  = useScrollReveal()

  return (
    <>
      {/* ════════════════════════════════════════
          HERO  —  parallax background
      ════════════════════════════════════════ */}
      <section className={`${styles.hero} parallax-section`}>
        <div
          ref={parallaxRef}
          className={`${styles.heroBg} parallax-bg`}
          style={{ backgroundImage: `url(${barMain})` }}
        />
        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <span className={styles.dot} />
            {t.hero.badge}
            <span className={styles.dot} />
          </div>

          <h1 className={styles.heroTitle}>
            {t.hero.title1}<br />
            {t.hero.title2} <em>{t.hero.titleEm}</em>
          </h1>

          <p className={styles.heroSub}>{t.hero.sub}</p>

          <div className={styles.heroBtns}>
            <Link to="/contact" className="btn btn-gold">{t.hero.cta1}</Link>
            <Link to="/menu"    className="btn btn-outline">{t.hero.cta2}</Link>
          </div>
        </div>

        <div className={styles.heroScroll} aria-hidden="true">
          <span>{t.hero.scroll}</span>
          <div className={styles.heroScrollLine} />
        </div>
      </section>

      {/* ════════════════════════════════════════
          STATS STRIP  —  animated count-up
      ════════════════════════════════════════ */}
      <div style={{ background: 'var(--brown-dark)', position: 'relative', zIndex: 1 }}>
        <StatsStrip />
      </div>

      {/* ════════════════════════════════════════
          BEER CAROUSEL  —  the showpiece
      ════════════════════════════════════════ */}
      <section className={styles.carouselSection}>
        <div className="container">
          <div className={styles.centerHead}>
            <div className="section-eyebrow center">{t.sections.onTap}</div>
            <h2 className="section-title">
              {t.sections.beersTitle} <em>{t.sections.beersEm}</em> {t.sections.beersAnd}
            </h2>
            <p className="section-body center" style={{ marginBottom: 0 }}>{t.sections.beersSub}</p>
          </div>
        </div>
        <BeerCarousel />
        <div className={styles.centerCta} style={{ paddingBottom: '2rem' }}>
          <Link to="/menu" className="btn btn-outline">{t.sections.seeMenu}</Link>
        </div>
      </section>

      {/* ════════════════════════════════════════
          FEATURED BEER CARDS
      ════════════════════════════════════════ */}
      <section className={styles.beers} ref={beersRef}>
        <div className="container">
          <div className={styles.beersGrid}>
            {featuredBeers.map((beer) => (
              <BeerCard key={beer.id} {...beer} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          ATMOSPHERE
      ════════════════════════════════════════ */}
      <section className={styles.atmosphere} ref={atmRef}>
        <div className="container">
          <div className={styles.atmGrid}>
            <div>
              <div className="section-eyebrow">{t.sections.atmEyebrow}</div>
              <h2 className="section-title">
                {t.sections.atmTitle} <em>{t.sections.atmEm}</em><br />{t.sections.atmTitle2}
              </h2>

              <div className={styles.atmPillars}>
                {t.pillars.map(({ title, text }, i) => (
                  <div className={`${styles.atmPillar} reveal`} key={i}>
                    <span className={styles.atmNum}>{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className={styles.atmPillarTitle}>{title}</h3>
                      <p className={styles.atmPillarText}>{text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.atmFeats}>
                {t.features.map(({ icon, label }) => (
                  <div className={`${styles.atmFeat} reveal`} key={label}>
                    <span className={styles.atmFeatIcon}>{icon}</span>
                    <span className={styles.atmFeatName}>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`${styles.atmPhotoWrap} reveal`}>
              <img src={barMain} alt="Main bar with Union Jack ceiling" loading="lazy" />
              <div className={styles.atmCaption}>{t.captions.barMain}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          MINI GALLERY
      ════════════════════════════════════════ */}
      <section className={styles.showcase} ref={showcaseRef}>
        <div className="container">
          <div className={styles.centerHead} style={{ paddingBottom: '2.5rem' }}>
            <div className="section-eyebrow center">{t.sections.galleryEyebrow}</div>
            <h2 className="section-title">
              {t.sections.galleryTitle} <em>{t.sections.galleryEm}</em>
            </h2>
          </div>
        </div>

        <div className={styles.showcaseGrid}>
          {[
            { src: queenBar,  alt: "Queen portrait", cap: t.captions.queenBar,  cls: styles.tall },
            { src: outdoor,   alt: "Terrace",        cap: t.captions.outdoor,   cls: '' },
            { src: beerGlass, alt: "Pint glass",     cap: t.captions.beerGlass, cls: '' },
          ].map(({ src, alt, cap, cls }) => (
            <div className={`${styles.scCell} ${cls} reveal`} key={cap}>
              <div className={styles.scGoldBar} />
              <img src={src} alt={alt} loading="lazy" />
              <div className={styles.scOverlay}><span>{cap}</span></div>
            </div>
          ))}
        </div>

        <div className={styles.centerCta} style={{ paddingTop: '2.5rem' }}>
          <Link to="/gallery" className="btn btn-outline">{t.sections.galleryLink}</Link>
        </div>
      </section>

      {/* ════════════════════════════════════════
          BOOK A TABLE CTA BANNER
      ════════════════════════════════════════ */}
      <section className={styles.bookBanner}>
        <div className={styles.bookBannerBg} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div className="section-eyebrow center">{t.sections.bookEyebrow}</div>
          <h2 className="section-title" style={{ maxWidth: 700, margin: '0 auto 1.2rem' }}>
            {t.sections.bookTitle} <em>{t.sections.bookEm}</em>
          </h2>
          <p className="section-body center" style={{ marginBottom: '3rem' }}>{t.sections.bookSub}</p>
          <div className={styles.bookBtns}>
            <Link to="/contact" className="btn btn-gold" style={{ fontSize: '1.08rem', padding: '1.1rem 3rem' }}>
              {t.sections.bookCta}
            </Link>
            <a href="tel:+38733123456" className="btn btn-outline" style={{ fontSize: '1.08rem' }}>
              📞 {t.sections.callUs}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
