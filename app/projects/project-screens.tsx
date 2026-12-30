/*
 * Illustrated mock screens for each project, built with HTML and CSS instead of screenshots.
 * They scale with the frame they sit in (laptop, phone, gallery card, home card), so the same
 * screen can be reused anywhere. When a project has real screenshots, swap a screen for an
 * <Image> in project-page.tsx.
 */
import type { ReactNode } from 'react'
import { Flower, Sparkle } from '../components/decorations'
import type { Locale } from '../i18n/messages'
import styles from './project-screens.module.css'

export type ScreenId =
  | 'havenDashboard' | 'havenInventory' | 'havenTicket' | 'havenReports'
  | 'willowHero' | 'willowLibrary' | 'willowStory' | 'willowJournal'
  | 'cloudToday' | 'cloudNotebooks' | 'cloudEditor' | 'cloudSearch'
  | 'pixelHero' | 'pixelExperiments' | 'pixelDetail' | 'pixelContact'

const screenCopy = {
  en: {
    haven: {
      dashboard: 'Weekly Overview', inventory: 'Work Inventory', ticket: 'Ticket Detail', reports: 'Reports',
      stats: [['Open Tickets', '32'], ['Due Today', '14'], ['Overdue', '7'], ['Completion', '98%']],
      upcoming: 'Upcoming Today', onTrack: 'On track',
      ticketIssue: 'Elevator keypad not responding', inProgress: 'In Progress',
      tabs: ['Activity', 'Notes', 'Parts', 'Files'],
    },
    willow: {
      nav: ['Stories', 'Rituals', 'Journal'],
      kicker: 'A GENTLER RHYTHM', titleStart: 'Discover elevated', titleEnd: 'daily rituals.', cta: 'Explore',
      library: 'Ritual library', filters: ['All', 'Morning', 'Rest'],
      rituals: ['Slow mornings', 'Evening tea', 'Breathwork', 'Gentle stretch', 'Journaling', 'Sound bath'],
      storyKicker: 'STORIES', storyTitle: 'The art of slowing down', storyMeta: '6 min read',
      journal: 'Journal', latest: ['Latest'],
      entries: [['MAR 04', 'Notes on rest'], ['FEB 21', 'Morning light'], ['FEB 09', 'Tea rituals']],
    },
    cloud: {
      greeting: 'Good morning, Sunny', today: "Today's notes",
      notes: ['Portfolio ideas', 'Reading list', 'Weekend plans'],
      notebooks: 'Notebooks', chips: ['All', 'Recent'],
      notebookNames: ['Ideas', 'Study', 'Lists', 'Travel', 'Recipes', 'Reading'], notesLabel: 'notes',
      saved: 'Saved',
      query: 'design', results: '3 results',
      snippets: [['Portfolio ideas', 'Soft palettes and', 'tokens'], ['Reading list', 'Books about', 'systems'], ['Study', 'Notes on', 'critique']],
    },
    pixel: {
      nav: ['Work', 'Lab', 'Contact'],
      subStart: 'CREATIVE DEVELOPMENT', subEnd: '& PLAYFUL INTERFACES',
      experiments: 'Experiments', experimentNames: ['Bloom', 'Orbit', 'Wave', 'Grid', 'Blob', 'Spark'],
      detailKicker: 'EXPERIMENT 03', detailTitle: 'Wave garden',
      contactStart: "Let's make", contactEnd: 'something playful.', name: 'Your name', email: 'Your email', send: 'Say hi',
    },
  },
  es: {
    haven: {
      dashboard: 'Resumen semanal', inventory: 'Inventario de trabajo', ticket: 'Detalle del ticket', reports: 'Reportes',
      stats: [['Tickets abiertos', '32'], ['Para hoy', '14'], ['Atrasados', '7'], ['Completado', '98%']],
      upcoming: 'Próximos de hoy', onTrack: 'En progreso',
      ticketIssue: 'El teclado del elevador no responde', inProgress: 'En progreso',
      tabs: ['Actividad', 'Notas', 'Repuestos', 'Archivos'],
    },
    willow: {
      nav: ['Historias', 'Rituales', 'Diario'],
      kicker: 'UN RITMO MÁS SUAVE', titleStart: 'Descubre rituales', titleEnd: 'para cada día.', cta: 'Explorar',
      library: 'Biblioteca de rituales', filters: ['Todos', 'Mañana', 'Descanso'],
      rituals: ['Mañanas lentas', 'Té de la tarde', 'Respiración', 'Estiramiento suave', 'Escritura libre', 'Baño de sonido'],
      storyKicker: 'HISTORIAS', storyTitle: 'El arte de ir más despacio', storyMeta: '6 min de lectura',
      journal: 'Diario', latest: ['Recientes'],
      entries: [['04 MAR', 'Notas sobre el descanso'], ['21 FEB', 'Luz de la mañana'], ['09 FEB', 'Rituales de té']],
    },
    cloud: {
      greeting: 'Buenos días, Sunny', today: 'Notas de hoy',
      notes: ['Ideas para el portafolio', 'Lista de lectura', 'Planes del fin de semana'],
      notebooks: 'Cuadernos', chips: ['Todos', 'Recientes'],
      notebookNames: ['Ideas', 'Estudio', 'Listas', 'Viajes', 'Recetas', 'Lectura'], notesLabel: 'notas',
      saved: 'Guardado',
      query: 'diseño', results: '3 resultados',
      snippets: [['Ideas para el portafolio', 'Paletas suaves y', 'consistente'], ['Lista de lectura', 'Libros sobre', 'de sistemas'], ['Estudio', 'Apuntes de', 'y crítica']],
    },
    pixel: {
      nav: ['Trabajo', 'Lab', 'Contacto'],
      subStart: 'DESARROLLO CREATIVO', subEnd: 'E INTERFACES DIVERTIDAS',
      experiments: 'Experimentos', experimentNames: ['Flor', 'Órbita', 'Onda', 'Puntos', 'Burbuja', 'Chispa'],
      detailKicker: 'EXPERIMENTO 03', detailTitle: 'Jardín de ondas',
      contactStart: 'Hagamos algo', contactEnd: 'divertido.', name: 'Tu nombre', email: 'Tu correo', send: 'Hola',
    },
  },
} as const

type Copy = (typeof screenCopy)[Locale]

const reportBars = [36, 52, 27, 68, 44, 81, 61, 76, 48, 85, 65, 72]
const notebookCounts = [12, 8, 5, 9, 4, 7]
const experimentShapes = ['expFlower', 'expOrbit', 'expWave', 'expDots', 'expBlob', 'expSpark'] as const

function themeOf(screen: ScreenId) {
  if (screen.startsWith('haven')) return 'haven'
  if (screen.startsWith('willow')) return 'willow'
  if (screen.startsWith('cloud')) return 'cloud'
  return 'pixel'
}

/** Screens drawn on a light background instead of their theme's dark one. */
const lightScreens: ScreenId[] = ['willowLibrary', 'willowStory']

type ProjectScreenProps = {
  screen: ScreenId
  locale: Locale
  /** Single-column layout for phone frames. */
  mobile?: boolean
  className?: string
}

export function ProjectScreen({ screen, locale, mobile = false, className = '' }: ProjectScreenProps) {
  const theme = themeOf(screen)
  return (
    <div className={`${styles.root} ${className}`} aria-hidden="true">
      <div className={`${styles.screen} ${styles[theme]} ${lightScreens.includes(screen) ? styles.light : ''} ${mobile ? styles.mobile : ''}`}>
        <ScreenContent screen={screen} copy={screenCopy[locale]} />
      </div>
    </div>
  )
}

function ScreenContent({ screen, copy }: { screen: ScreenId; copy: Copy }) {
  switch (screen) {
    case 'havenDashboard': return <HavenShell title={copy.haven.dashboard} active={0}>
      <div className={styles.statRow}>{copy.haven.stats.map(([label, value]) => <span key={label}><small>{label}</small><b>{value}</b></span>)}</div>
      <div className={styles.dashboardGrid}>
        <div className={styles.ticketList}><b>{copy.haven.upcoming}</b><i /><i /><i /></div>
        <div className={styles.progressRing}><b>72%</b><small>{copy.haven.onTrack}</small></div>
      </div>
    </HavenShell>
    case 'havenInventory': return <HavenShell title={copy.haven.inventory} active={1}>
      <div className={styles.filterRow}><i /><i /><i /></div>
      <div className={styles.tableMock}><i /><i /><i /><i /><i /><i /><i /><i /></div>
    </HavenShell>
    case 'havenTicket': return <HavenShell title={copy.haven.ticket} active={2}>
      <div className={styles.ticketHeading}><b>{copy.haven.ticketIssue}</b><span>{copy.haven.inProgress}</span></div>
      <div className={styles.detailGrid}><i /><i /><i /><i /></div>
      <div className={styles.tabRow}>{copy.haven.tabs.map((tab, index) => index === 0 ? <b key={tab}>{tab}</b> : <span key={tab}>{tab}</span>)}</div>
      <div className={styles.activityLine} />
    </HavenShell>
    case 'havenReports': return <HavenShell title={copy.haven.reports} active={3}>
      <div className={styles.reportPanel}><span>{reportBars.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</span></div>
      <div className={styles.miniStats}><i /><i /><i /></div>
    </HavenShell>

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

    case 'cloudToday': return <CloudShell active={0}>
      <small className={styles.cloudMuted}>{copy.cloud.greeting}</small>
      <strong className={styles.cloudTitle}>{copy.cloud.today}</strong>
      <div className={styles.noteGrid}>{copy.cloud.notes.map((note) => <div key={note} className={styles.noteCard}><b>{note}</b><i /><i /><i /></div>)}</div>
      <span className={styles.cloudFab}><span>+</span></span>
    </CloudShell>
    case 'cloudNotebooks': return <CloudShell active={1}>
      <div className={styles.cloudHeading}><strong className={styles.cloudTitle}>{copy.cloud.notebooks}</strong><Chips items={copy.cloud.chips} /></div>
      <div className={styles.notebookGrid}>{copy.cloud.notebookNames.map((name, index) => <div key={name} className={styles.notebook}><i /><b>{name}</b><small>{notebookCounts[index]} {copy.cloud.notesLabel}</small></div>)}</div>
    </CloudShell>
    case 'cloudEditor': return <CloudShell active={2}>
      <div className={styles.editorLayout}>
        <div className={styles.noteList}>{copy.cloud.notes.map((note, index) => <span key={note} className={index === 0 ? styles.noteListActive : undefined}><b>{note}</b><i /></span>)}</div>
        <div className={styles.editor}>
          <div className={styles.editorTop}><strong>{copy.cloud.notes[0]}</strong><span>{copy.cloud.saved}</span></div>
          <i /><i /><i /><i className={styles.editorHighlight} /><i /><i />
        </div>
      </div>
    </CloudShell>
    case 'cloudSearch': return <CloudShell active={3}>
      <div className={styles.searchBar}><span className={styles.searchIcon} /><b>{copy.cloud.query}</b><i className={styles.caret} /></div>
      <small className={`${styles.cloudMuted} ${styles.searchCount}`}>{copy.cloud.results}</small>
      <div className={styles.resultList}>{copy.cloud.snippets.map(([title, before, after]) => <div key={title}><b>{title}</b><small>{before} <mark>{copy.cloud.query}</mark> {after}</small></div>)}</div>
    </CloudShell>

    case 'pixelHero': return <>
      <SiteNav brand="PIXEL / BLOOM" links={copy.pixel.nav} />
      <div className={styles.pixelHero}>
        <Flower className={styles.pixelFlower} color="#fff" />
        <div><strong className={styles.pixelTitle}>Pixel<br />Bloom.</strong><small className={styles.pixelSub}>{copy.pixel.subStart}<br />{copy.pixel.subEnd}</small></div>
        <Sparkle className={`${styles.pixelSpark} ${styles.pixelSparkA}`} />
        <Sparkle className={`${styles.pixelSpark} ${styles.pixelSparkB}`} />
      </div>
    </>
    case 'pixelExperiments': return <>
      <SiteNav brand="PIXEL / BLOOM" links={copy.pixel.nav} />
      <div className={styles.pixelSection}>
        <strong className={styles.pixelHeading}>{copy.pixel.experiments}</strong>
        <div className={styles.experimentGrid}>
          {experimentShapes.map((shape, index) => (
            <div key={shape}>
              {shape === 'expFlower' ? <Flower className={styles.expFlower} /> : shape === 'expSpark' ? <Sparkle className={styles.expSpark} /> : <span className={styles[shape]} />}
              <b>{copy.pixel.experimentNames[index]}</b>
            </div>
          ))}
        </div>
      </div>
    </>
    case 'pixelDetail': return <>
      <SiteNav brand="PIXEL / BLOOM" links={copy.pixel.nav} />
      <div className={styles.pixelDetail}>
        <div className={styles.pixelVisual}><span className={styles.expWave} /><Flower color="#fff" /></div>
        <div className={styles.pixelDetailCopy}>
          <small>{copy.pixel.detailKicker}</small>
          <strong>{copy.pixel.detailTitle}</strong>
          <i /><i /><i />
          <Chips items={['SCSS', 'SVG', 'JS']} />
        </div>
      </div>
    </>
    case 'pixelContact': return <>
      <SiteNav brand="PIXEL / BLOOM" links={copy.pixel.nav} />
      <div className={styles.pixelContact}>
        <strong>{copy.pixel.contactStart} <em>{copy.pixel.contactEnd}</em></strong>
        <div className={styles.pixelForm}><span>{copy.pixel.name}</span><span>{copy.pixel.email}</span></div>
        <span className={styles.pixelSend}><Flower /><b>{copy.pixel.send}</b></span>
      </div>
    </>
  }
}

function HavenShell({ title, active, children }: { title: string; active: number; children: ReactNode }) {
  return <>
    <aside className={styles.havenSide}>
      <span className={styles.havenBrand}><Flower /><b>NH</b></span>
      {[0, 1, 2, 3, 4].map((item) => <i key={item} className={item === active ? styles.sideActive : undefined} />)}
    </aside>
    <div className={styles.havenMain}>
      <div className={styles.screenTop}><b>{title}</b><i /></div>
      {children}
    </div>
  </>
}

function CloudShell({ active, children }: { active: number; children: ReactNode }) {
  return <>
    <aside className={styles.cloudSide}>
      <Flower className={styles.cloudLogo} color="#fff" />
      {[0, 1, 2, 3].map((item) => <i key={item} className={item === active ? styles.sideActive : undefined} />)}
    </aside>
    <div className={styles.cloudMain}>{children}</div>
  </>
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
