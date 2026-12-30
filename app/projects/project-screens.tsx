/*
 * What fills a project frame (laptop, phone, tablet, gallery card, home card): either a real
 * screenshot from public/, or an illustrated mock screen built with HTML and CSS. Mocks scale
 * with their frame, so the same screen can be reused anywhere. Only Willow still uses mocks.
 */
import Image from 'next/image'
import type { Locale } from '../i18n/messages'
import styles from './project-screens.module.css'

export type ScreenId = 'willowHero' | 'willowLibrary' | 'willowStory' | 'willowJournal'

/** A screenshot path in public/, e.g. `/projects/fleurie/today.jpg`, or an illustrated mock. */
export type Visual = { image: string } | { screen: ScreenId }

type ProjectVisualProps = {
  visual: Visual
  locale: Locale
  /** Phone layout for mocks (screenshots are already taken at phone size). */
  mobile?: boolean
  className?: string
  /** Screenshots next to a caption can keep the default empty alt text. */
  alt?: string
}

export function ProjectVisual({ visual, locale, mobile = false, className = '', alt = '' }: ProjectVisualProps) {
  if ('image' in visual) {
    return (
      <div className={`${styles.shot} ${className}`}>
        <Image src={visual.image} alt={alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
      </div>
    )
  }
  return <ProjectScreen screen={visual.screen} locale={locale} mobile={mobile} className={className} />
}

const screenCopy = {
  en: {
    willow: {
      nav: ['Stories', 'Rituals', 'Journal'],
      kicker: 'A GENTLER RHYTHM', titleStart: 'Discover elevated', titleEnd: 'daily rituals.', cta: 'Explore',
      library: 'Ritual library', filters: ['All', 'Morning', 'Rest'],
      rituals: ['Slow mornings', 'Evening tea', 'Breathwork', 'Gentle stretch', 'Journaling', 'Sound bath'],
      storyKicker: 'STORIES', storyTitle: 'The art of slowing down', storyMeta: '6 min read',
      journal: 'Journal', latest: ['Latest'],
      entries: [['MAR 04', 'Notes on rest'], ['FEB 21', 'Morning light'], ['FEB 09', 'Tea rituals']],
    },
  },
  es: {
    willow: {
      nav: ['Historias', 'Rituales', 'Diario'],
      kicker: 'UN RITMO MÁS SUAVE', titleStart: 'Descubre rituales', titleEnd: 'para cada día.', cta: 'Explorar',
      library: 'Biblioteca de rituales', filters: ['Todos', 'Mañana', 'Descanso'],
      rituals: ['Mañanas lentas', 'Té de la tarde', 'Respiración', 'Estiramiento suave', 'Escritura libre', 'Baño de sonido'],
      storyKicker: 'HISTORIAS', storyTitle: 'El arte de ir más despacio', storyMeta: '6 min de lectura',
      journal: 'Diario', latest: ['Recientes'],
      entries: [['04 MAR', 'Notas sobre el descanso'], ['21 FEB', 'Luz de la mañana'], ['09 FEB', 'Rituales de té']],
    },
  },
} as const

type Copy = (typeof screenCopy)[Locale]

/** Screens drawn on a light background instead of their theme's dark one. */
const lightScreens: ScreenId[] = ['willowLibrary', 'willowStory']

type ProjectScreenProps = {
  screen: ScreenId
  locale: Locale
  /** Single-column layout for phone frames. */
  mobile?: boolean
  className?: string
}

function ProjectScreen({ screen, locale, mobile = false, className = '' }: ProjectScreenProps) {
  return (
    <div className={`${styles.root} ${className}`} aria-hidden="true">
      <div className={`${styles.screen} ${styles.willow} ${lightScreens.includes(screen) ? styles.light : ''} ${mobile ? styles.mobile : ''}`}>
        <ScreenContent screen={screen} copy={screenCopy[locale]} />
      </div>
    </div>
  )
}

function ScreenContent({ screen, copy }: { screen: ScreenId; copy: Copy }) {
  switch (screen) {
    case 'willowHero': return <>
      <SiteNav brand="WILLOW" links={copy.willow.nav} />
      <div className={styles.willowHero}>
        <div className={styles.willowCopy}>
          <small>{copy.willow.kicker}</small>
          <strong>{copy.willow.titleStart}<br /><em>{copy.willow.titleEnd}</em></strong>
          <span className={styles.sitePill}>{copy.willow.cta}</span>
        </div>
        <div className={styles.willowOrb}><i /></div>
      </div>
    </>
    case 'willowLibrary': return <>
      <SiteNav brand="WILLOW" links={copy.willow.nav} />
      <div className={styles.willowSection}>
        <div className={styles.willowHeading}><strong>{copy.willow.library}</strong><Chips items={copy.willow.filters} /></div>
        <div className={styles.ritualGrid}>{copy.willow.rituals.map((ritual) => <div key={ritual}><i /><b>{ritual}</b></div>)}</div>
      </div>
    </>
    case 'willowStory': return <>
      <SiteNav brand="WILLOW" links={copy.willow.nav} />
      <div className={styles.storyLayout}>
        <div className={styles.storyImage}><i /></div>
        <div className={styles.storyCopy}>
          <small>{copy.willow.storyKicker}</small>
          <strong>{copy.willow.storyTitle}</strong>
          <span className={styles.storyMeta}>{copy.willow.storyMeta}</span>
          <i /><i /><i /><i /><i />
        </div>
      </div>
    </>
    case 'willowJournal': return <>
      <SiteNav brand="WILLOW" links={copy.willow.nav} />
      <div className={styles.willowSection}>
        <div className={styles.willowHeading}><strong>{copy.willow.journal}</strong><Chips items={copy.willow.latest} /></div>
        <div className={styles.journalGrid}>{copy.willow.entries.map(([date, title]) => <div key={title}><i /><small>{date}</small><b>{title}</b></div>)}</div>
      </div>
    </>
  }
}

function SiteNav({ brand, links }: { brand: string; links: readonly string[] }) {
  return (
    <div className={styles.siteNav}>
      <b>{brand}</b>
      <span>{links.map((link) => <span key={link}>{link}</span>)}</span>
      <i className={styles.menuIcon} />
    </div>
  )
}

function Chips({ items }: { items: readonly string[] }) {
  return <span className={styles.chips}>{items.map((item) => <span key={item}>{item}</span>)}</span>
}
