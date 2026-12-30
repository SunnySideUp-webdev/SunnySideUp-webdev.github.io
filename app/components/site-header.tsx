import Link from 'next/link'
import { siteConfig } from '../config/site'
import { localeHref, localeHome, messages, otherLocale, type Locale } from '../i18n/messages'
import { Flower } from './decorations'
import styles from './site-header.module.css'
import { TalkTrigger } from './talk-modal'

type Section = 'home' | 'projects' | 'about' | 'skills' | 'contact'

const sections: Section[] = ['home', 'projects', 'about', 'skills', 'contact']

type SiteHeaderProps = {
  locale: Locale
  /** Path of the current page without the language prefix, e.g. `/` or `/projects/fleurie`. */
  path: string
  active: Section
  /** Shows the round back arrow next to the logo (used on inner pages). */
  showBack?: boolean
}

export function SiteHeader({ locale, path, active, showBack = false }: SiteHeaderProps) {
  const copy = messages[locale]
  const onHome = path === '/'
  const home = localeHome(locale)
  const target = otherLocale(locale)
  const sectionHref = (section: Section) => {
    if (section === 'home') return onHome ? '#home' : home
    return onHome ? `#${section}` : `${home}#${section}`
  }

  return (
    <header className={`${styles.header} ${showBack ? styles.withBack : ''}`}>
      <div className={styles.headerStart}>
        {showBack && (
          <Link className={styles.backHome} href={home} aria-label={copy.project.backHome} title={copy.project.backHome}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          </Link>
        )}
        <Link className={styles.brand} href={sectionHref('home')} aria-label={`${siteConfig.publicName} ${copy.nav.home}`}>
          <span className={styles.brandFlower}><Flower /><b>SC</b></span>
          <strong>{siteConfig.publicName}</strong>
        </Link>
      </div>
      <nav className={styles.nav} aria-label={copy.nav.label}>
        {sections.map((section) => (
          <Link key={section} className={section === active ? styles.activeNav : undefined} href={sectionHref(section)} aria-current={section === active ? 'true' : undefined}>
            {copy.nav[section]}
          </Link>
        ))}
      </nav>
      <div className={styles.headerActions}>
        <Link className={styles.languageSwitch} href={localeHref(target, path)} aria-label={copy.switchLocale} hrefLang={target}>{target.toUpperCase()}</Link>
        <TalkTrigger className={styles.talkButton}>{copy.talk} <Flower /></TalkTrigger>
      </div>
    </header>
  )
}
