import { useState } from 'react'
import { menuSections } from '../data/content'
import { useLang } from '../context/LangContext'
import { bottleWall } from '../assets/images'
import styles from './Menu.module.css'

function MenuItem({ name, desc, price, badge }) {
  return (
    <article className={styles.item}>
      <div className={styles.itemInfo}>
        <h3 className={styles.itemName}>{name}</h3>
        <p className={styles.itemDesc}>{desc}</p>
        {badge && <span className={styles.itemBadge}>{badge}</span>}
      </div>
      <div className={styles.itemPrice}>{price}</div>
    </article>
  )
}

export default function Menu() {
  const { t } = useLang()
  const [activeTab, setActiveTab] = useState(menuSections[0].id)
  const activeSection = menuSections.find((s) => s.id === activeTab)

  return (
    <>
      <section className={styles.pageHero}>
        <div className={styles.pageHeroBg} style={{ backgroundImage: `url(${bottleWall})` }} />
        <div className={styles.pageHeroOverlay} />
        <div className={styles.pageHeroContent}>
          <div className="section-eyebrow center" style={{ justifyContent: 'center' }}>{t.menu.eyebrow}</div>
          <h1 className={styles.pageTitle}>{t.menu.title} <em>{t.menu.em}</em></h1>
          <p className={styles.pageSub}>{t.menu.sub}</p>
        </div>
      </section>

      <section className={styles.menuSection}>
        <div className="container">
          <div className={styles.tabs} role="tablist">
            {menuSections.map(({ id, label }) => (
              <button
                key={id} role="tab"
                aria-selected={activeTab === id}
                onClick={() => setActiveTab(id)}
                className={[styles.tab, activeTab === id ? styles.tabActive : ''].join(' ')}
              >{label}</button>
            ))}
          </div>

          <div id={`panel-${activeTab}`} role="tabpanel" className={styles.panel} key={activeTab}>
            <div className={styles.panelHeader}>
              <h2 className={styles.panelTitle}>{activeSection.label}</h2>
              <div className="gold-rule" style={{ margin: '1rem 0 2rem' }} />
            </div>
            <div className={styles.itemsGrid}>
              {activeSection.items.map((item) => <MenuItem key={item.name} {...item} />)}
            </div>
          </div>

          <p className={styles.menuNote}>{t.menu.note}</p>
        </div>
      </section>
    </>
  )
}
