import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Flower, Sparkle } from '../components/decorations'
import { ContactSection, SiteFooter } from '../components/site-contact'
import { SiteHeader } from '../components/site-header'
import { siteConfig } from '../config/site'
import { localeHref, messages, type Locale } from '../i18n/messages'
import { getProjectCase, type FeatureIcon as FeatureIconName, type ProjectCase } from './project-data'
import { ProjectImage } from './project-image'
import styles from './project-page.module.css'

/*
 * One case-study page for every project. Both categories share the hero copy, the summary, the key
 * decisions, the process, the quote and the takeaways. Design projects show printed pieces, their
 * brand system and the identity applied; development projects show a laptop, their stack with a
 * code excerpt, a screen gallery and the phone view.
 */

type DesignCase = Extract<ProjectCase, { category: 'design' }>
type DevelopmentCase = Extract<ProjectCase, { category: 'development' }>

/** Shared by the English and Spanish routes so both stay in sync. */
export function projectMetadata(slug: string, locale: Locale): Metadata {
  const project = getProjectCase(slug, locale)
  if (!project) return {}
  const title = `${project.title} — ${siteConfig.publicName}`
  const description = `${project.description.before}${project.description.emphasis}${project.description.after}`
  const path = `/projects/${slug}`
  return {
    title,
    description,
    alternates: {
      canonical: localeHref(locale, path),
      languages: { en: localeHref('en', path), es: localeHref('es', path) },
    },
    openGraph: { title, description, url: localeHref(locale, path), siteName: siteConfig.publicName, locale: locale === 'es' ? 'es_GT' : 'en_US', type: 'article' },
  }
}

function ProjectBackdrop() {
  return (
    <svg className={styles.heroBackdropShape} viewBox="0 0 700 420" preserveAspectRatio="none" aria-hidden="true">
      <path d="M210 76C216 18 284-10 337 20C370 39 389 64 388 91C430 56 486 59 515 101C557 79 611 104 619 150C671 154 698 203 676 247C713 281 694 339 644 358C629 402 568 422 526 394C487 424 429 413 404 374C351 401 293 388 273 348C222 380 162 352 154 303C102 297 65 249 79 198C39 163 57 105 106 84C124 37 184 20 226 47C220 58 214 68 210 76Z" />
    </svg>
  )
}

function WorkBadge({ top, bottom }: { top: string; bottom: string }) {
  return (
    <div className={styles.workBadge} role="img" aria-label={`${top} ${bottom}`}>
      <svg className={styles.workBadgeDisc} viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id="work-badge-top" d="M42 70Q100 16 158 70" />
          <path id="work-badge-bottom" d="M39 141Q100 195 161 141" />
        </defs>
        <circle cx="100" cy="100" r="95" fill="#fff" fillOpacity=".96" stroke="#fff" strokeWidth="8" />
        <circle cx="100" cy="100" r="87" fill="none" stroke="#f3eef8" strokeWidth="1.5" />
        <g fill="#111" fontFamily="Arial, Helvetica, sans-serif" fontSize="18" fontWeight="400">
          <text><textPath href="#work-badge-top" startOffset="50%" textAnchor="middle">{top}</textPath></text>
          <text><textPath href="#work-badge-bottom" startOffset="50%" textAnchor="middle">{bottom}</textPath></text>
        </g>
      </svg>
      <Image className={styles.workBadgeFlower} src="/idea-flower.svg" alt="" width={68} height={68} unoptimized />
    </div>
  )
}

/** A single path is drawn filled (see .featureIcon in the CSS); anything else is drawn as lines. */
function FeatureIcon({ icon }: { icon: FeatureIconName }) {
  if (icon === 'bell') return <svg viewBox="0 0 36 36" aria-hidden="true"><path d="M11 24h14l-2-3v-6a5 5 0 0 0-10 0v6l-2 3Zm5 3h4" /><path d="M18 7v2" /></svg>
  if (icon === 'list') return <svg viewBox="0 0 36 36" aria-hidden="true"><path d="M12 11h13M12 18h13M12 25h13" /><circle cx="8" cy="11" r="1" /><circle cx="8" cy="18" r="1" /><circle cx="8" cy="25" r="1" /></svg>
  if (icon === 'bolt') return <svg viewBox="0 0 36 36" aria-hidden="true"><path d="m20 5-9 15h7l-2 11 10-16h-7l1-10Z" /></svg>
  if (icon === 'type') return <svg viewBox="0 0 36 36" aria-hidden="true"><path d="m7 27 8-19 8 19M10 20h10" /><path d="M24 27v-9m0 4.5a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0" /></svg>
  if (icon === 'sparkle') return <svg viewBox="0 0 36 36" aria-hidden="true"><path d="M18 5c1 9 4 12 13 13-9 1-12 4-13 13-1-9-4-12-13-13 9-1 12-4 13-13Z" /></svg>
  if (icon === 'shapes') return <svg viewBox="0 0 36 36" aria-hidden="true"><path d="M9 10c4-4 10-2 12 2s6 3 7 8-5 9-10 7-6-5-10-6-3-8 1-11Z" /><circle cx="26" cy="9" r="3" /></svg>
  if (icon === 'seal') return <svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="12" /><path d="M13 23V13l5 6 5-6v10" /></svg>
  return <svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="11" /><path d="M18 7v11h11" /></svg>
}

type SummaryType = 'context' | 'challenge' | 'goal'

function SummaryIcon({ type }: { type: SummaryType }) {
  if (type === 'context') return <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 54h48M13 54V27h14v27M27 54V14h20v40M34 21h6M34 29h6M34 37h6M18 34h4M18 42h4M47 35h6v19" /></svg>
  if (type === 'challenge') return <svg viewBox="0 0 64 64" aria-hidden="true">
    <ellipse cx="32" cy="32" rx="25" ry="13" />
    <ellipse cx="32" cy="32" rx="25" ry="13" transform="rotate(45 32 32)" />
    <ellipse cx="32" cy="32" rx="25" ry="13" transform="rotate(90 32 32)" />
    <ellipse cx="32" cy="32" rx="25" ry="13" transform="rotate(135 32 32)" />
    <path d="M14 20C23 10 40 9 49 20C58 31 51 47 39 53C27 59 13 51 9 39C6 29 13 23 22 20C34 16 47 23 50 34C53 44 44 52 34 53" />
    <circle cx="32" cy="32" r="7" />
  </svg>
  return <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="31" cy="32" r="22" /><circle cx="31" cy="32" r="13" /><circle cx="31" cy="32" r="4" /><path d="m35 28 18-18M43 10h10v10" /></svg>
}

function ProjectLinks({ links, locale }: { links: DevelopmentCase['links']; locale: Locale }) {
  const copy = messages[locale].project
  const { live, repo, prototype } = links
  if (!live && !repo && !prototype) return <small className={styles.linksSoon}>{copy.linksSoon}</small>
  return <>
    {prototype && <a href={prototype} target="_blank" rel="noreferrer">{copy.prototype} ↗</a>}
    {live && <a href={live} target="_blank" rel="noreferrer">{copy.liveSite} ↗</a>}
    {repo && <a href={repo} target="_blank" rel="noreferrer">{copy.githubRepo} ↗</a>}
  </>
}

/** Design hero: two printed pieces laid over each other, in place of the laptop. */
function PrintStack({ project, locale }: { project: DesignCase; locale: Locale }) {
  const { front, back } = project.prints
  return (
    <div className={styles.prints}>
      <Image className={`${styles.print} ${styles.printBack}`} src={back.src} width={back.width} height={back.height} alt="" sizes="320px" />
      <Image className={`${styles.print} ${styles.printFront}`} src={front.src} width={front.width} height={front.height} alt={`${project.title} — ${messages[locale].project.mainLogo}`} sizes="300px" priority />
    </div>
  )
}

/** Development hero: the first screenshot in a laptop. */
function Laptop({ project }: { project: DevelopmentCase }) {
  const screen = project.gallery[0]
  return (
    <div className={styles.laptop}>
      <div className={styles.laptopFrame}><ProjectImage src={screen.image} alt={`${project.title}: ${screen.title}`} /></div>
      <div className={styles.laptopBase} />
    </div>
  )
}

/** Design projects: logos, palette and type, taken from the brand board. */
function BrandSystem({ project, locale }: { project: DesignCase; locale: Locale }) {
  const copy = messages[locale].project
  const { main, alternates } = project.logos
  return (
    <section className={styles.visualSection}>
      <div className={styles.sectionIntro}><h2>{copy.visualTitle}</h2><span /><p>{copy.visualCopy}</p></div>
      <div className={styles.brandGrid}>
        <div className={styles.logoCard}>
          <figure>
            <Image src={main.src} width={main.width} height={main.height} alt={`${project.title} — ${copy.mainLogo}`} sizes="330px" />
            <figcaption>{copy.mainLogo}</figcaption>
          </figure>
          <figure>
            <Image src={alternates.src} width={alternates.width} height={alternates.height} alt={`${project.title} — ${copy.altLogos}`} sizes="680px" />
            <figcaption>{copy.altLogos}</figcaption>
          </figure>
        </div>
        <div>
          <h3>{copy.palette}</h3>
          <ul className={styles.swatches}>
            {project.palette.map((hex) => <li key={hex}><span style={{ background: hex }} /><small>{hex}</small></li>)}
          </ul>
        </div>
        <div>
          <h3>{copy.typography}</h3>
          <ul className={styles.specimens}>
            {project.typography.map((type) => (
              <li key={type.family}>
                <Image src={type.specimen.src} width={type.specimen.width} height={type.specimen.height} alt="" sizes="380px" />
                <b>{type.family}</b><small>{type.role}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Sparkle className={styles.visualSparkle} />
    </section>
  )
}

/** Design projects: the identity applied, two pieces per row at the same height and their own proportions. */
function BrandPieces({ project, locale, last }: { project: DesignCase; locale: Locale; last: boolean }) {
  const copy = messages[locale].project
  const rows: DesignCase['pieces'][] = []
  for (let index = 0; index < project.pieces.length; index += 2) rows.push(project.pieces.slice(index, index + 2))
  return (
    <section className={`${styles.actionSection} ${last ? styles.lastSection : ''}`}>
      <div className={styles.wideHeading}><h2>{copy.piecesTitle}</h2><p>{copy.piecesCopy}</p></div>
      <div className={styles.pieceRows}>
        {rows.map((row) => (
          <div key={row[0].title} className={styles.pieceRow}>
            {row.map(({ picture, title, description }) => (
              <figure key={title} style={{ '--ratio': picture.width / picture.height } as CSSProperties}>
                <Image src={picture.src} width={picture.width} height={picture.height} alt="" sizes="(max-width: 760px) 100vw, 50vw" />
                <figcaption><b>{title}</b>{description}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
      <Flower className={`${styles.edgeFlower} ${styles.actionBlackFlower}`} dark center />
    </section>
  )
}

/** Development projects: what each tool was for, plus a short code sample. */
function BuildDetails({ project, locale }: { project: DevelopmentCase; locale: Locale }) {
  const copy = messages[locale].project
  return (
    <section className={styles.buildSection}>
      <div className={styles.sectionIntro}><h2>{copy.buildTitle}</h2><span /><p>{copy.buildCopy}</p></div>
      <div className={styles.buildGrid}>
        <ul className={styles.stackList}>
          {project.stack.map((tool) => <li key={tool.name}><b>{tool.name}</b><small>{tool.use}</small></li>)}
        </ul>
        <figure className={styles.codeCard}>
          <div className={styles.codeBar} aria-hidden="true"><i /><i /><i /><span>{project.code.file}</span></div>
          <pre><code>{project.code.lines.map((line, index) => <span key={index} className={/^(\/\/|--)/.test(line.trim()) ? styles.codeComment : undefined}>{line || ' '}</span>)}</code></pre>
          <figcaption>{project.code.caption}</figcaption>
        </figure>
      </div>
      <Sparkle className={styles.visualSparkle} />
    </section>
  )
}

/** Development projects: the screenshot gallery. */
function ScreenGallery({ project, locale, last }: { project: DevelopmentCase; locale: Locale; last: boolean }) {
  const copy = messages[locale].project
  return (
    <section className={`${styles.actionSection} ${last ? styles.lastSection : ''}`}>
      <div className={styles.wideHeading}><h2>{project.title} {copy.inAction}</h2><p>{copy.screens}</p></div>
      <div className={styles.galleryGrid} style={{ '--gallery-cols': project.gallery.length } as CSSProperties}>
        {project.gallery.map((item) => <article key={item.title}><div className={styles.galleryPreview}><ProjectImage src={item.image} /></div><h3>{item.title}</h3><p>{item.description}</p></article>)}
      </div>
      <Flower className={`${styles.edgeFlower} ${styles.actionBlackFlower}`} dark center />
    </section>
  )
}

/** The phone and tablet (development projects with a phone screenshot), then the quote. */
function DevicesAndQuote({ project, locale }: { project: ProjectCase; locale: Locale }) {
  const copy = messages[locale].project
  const mobile = project.category === 'development' ? project.mobile : undefined
  if (!mobile && !project.quote) return null
  const tablet = project.category === 'development' ? (project.gallery[2] ?? project.gallery[0]).image : ''
  return (
    <section className={`${styles.mobileSection} ${mobile ? '' : styles.quoteOnly}`}>
      {mobile && <>
        <div className={styles.sectionIntro}><h2>{copy.onTheGo}</h2><span /><p>{mobile.copy}</p></div>
        <div className={styles.phone}><ProjectImage src={mobile.image} /></div>
        <div className={styles.tablet}><ProjectImage src={tablet} /></div>
      </>}
      {project.quote && <blockquote><span className={styles.quoteMark} aria-hidden="true"><Flower dark />”</span>{project.quote}<cite>— {copy.me}</cite><Sparkle /><span className={styles.quoteTape} aria-hidden="true" /></blockquote>}
    </section>
  )
}

export function ProjectPage({ slug, locale }: { slug: string; locale: Locale }) {
  const project = getProjectCase(slug, locale)
  if (!project) notFound()
  const copy = messages[locale].project
  const summary: [SummaryType, string, string][] = [
    ['context', copy.context, project.context],
    ['challenge', copy.challenge, project.challenge],
    ['goal', copy.goal, project.goal],
  ]
  const toolLines = [project.tools.slice(0, 2), project.tools.slice(2)].filter((group) => group.length > 0)
  // Without phone, quote or takeaways, the gallery is the last section before the contact wave.
  const galleryIsLast = !project.quote && !project.takeaways?.length && !(project.category === 'development' && project.mobile)

  return (
    <div className={styles.pageFrame} lang={locale}>
      <SiteHeader locale={locale} path={`/projects/${slug}`} active="projects" showBack />
      <main>
        <section className={styles.caseHero}>
          <div className={styles.heroCopy}>
            <span className={styles.casePill}><Flower /> {copy.caseStudy[project.category]}</span>
            <h1>{project.title} <span aria-hidden="true">↗</span></h1>
            <p>{project.description.before}<em>{project.description.emphasis}</em>{project.description.after}</p>
            <div className={styles.projectMeta}>
              <div><b><span>◉</span> {copy.role}</b>{project.role.map((item) => <small key={item}>{item}</small>)}</div>
              <div><b><span>◷</span> {copy.timeline}</b>{project.timeline.map((item) => <small key={item}>{item}</small>)}</div>
              <div><b><span>⌘</span> {project.category === 'design' ? copy.tools : copy.stack}</b>{toolLines.map((group) => <small key={group[0]}>{group.join(', ')}</small>)}</div>
              {project.category === 'design'
                ? <div><b><span>✦</span> {copy.deliverables}</b>{project.deliverables.map((item) => <small key={item}>{item}</small>)}</div>
                : <div><b><span>⌁</span> {copy.links}</b><ProjectLinks links={project.links} locale={locale} /></div>}
            </div>
          </div>
          <div className={styles.heroVisual}>
            <ProjectBackdrop />
            <svg className={styles.heroLoop} viewBox="0 0 220 340" aria-hidden="true"><path d="M12 45C55 0 140 7 170 43C201 81 171 111 174 137C177 165 210 183 207 225C204 273 169 313 104 326" /></svg>
            <Sparkle className={`${styles.heroSparkle} ${styles.heroSparkleOne}`} /><Sparkle className={`${styles.heroSparkle} ${styles.heroSparkleTwo}`} />
            {project.category === 'design' ? <PrintStack project={project} locale={locale} /> : <Laptop project={project} />}
            <div className={styles.smileFlower} aria-hidden="true"><Flower /><span /></div>
            <WorkBadge top={project.badge.top} bottom={project.badge.bottom} />
          </div>
        </section>

        <section className={styles.summaryGrid} aria-label={copy.overview}>
          {summary.map(([type, title, body]) => (
            <article key={type}><SummaryIcon type={type} /><div><h2>{title}</h2><p>{body}</p></div></article>
          ))}
          <Flower className={`${styles.edgeFlower} ${styles.summaryLilacFlower}`} center />
          <Flower className={`${styles.edgeFlower} ${styles.summaryBlackFlower}`} dark center />
        </section>

        <section className={styles.thinkingSection}>
          <div className={styles.sectionIntro}><h2>{copy.thinkingTitle[project.category]}</h2><span /><p>{project.thinkingCopy}</p><Sparkle /></div>
          <Sparkle className={styles.thinkingTinySparkle} />
          <div className={styles.thinkingGrid}>{project.thinking.map((item) => <article key={item.title}><span className={styles.featureIcon}><FeatureIcon icon={item.icon} /></span><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div>
        </section>

        {project.process && (
          <section className={styles.processSection}>
            <div className={styles.sectionIntro}><h2>{copy.processTitle}</h2><span /><p>{copy.processCopy}</p></div>
            <div className={styles.processFlow}>{project.process.map((step, index, steps) => <article key={step.title} className={index === 0 || index === 3 ? styles.noteCard : ''}><small>0{index + 1}</small><h3>{step.title}</h3><p>{step.description}</p>{index < steps.length - 1 && <b className={styles.flowArrow} aria-hidden="true">→</b>}</article>)}</div>
            <Flower className={`${styles.edgeFlower} ${styles.processLilacFlower}`} center />
          </section>
        )}

        {project.category === 'design'
          ? <><BrandSystem project={project} locale={locale} /><BrandPieces project={project} locale={locale} last={galleryIsLast} /></>
          : <><BuildDetails project={project} locale={locale} /><ScreenGallery project={project} locale={locale} last={galleryIsLast} /></>}

        <DevicesAndQuote project={project} locale={locale} />

        {project.takeaways && project.takeaways.length > 0 && (
          <section className={styles.takeaways}>
            <div className={styles.sectionIntro}><h2>{copy.takeaways}</h2><span /></div>
            <div>{project.takeaways.map((item) => <p key={item}><span aria-hidden="true">✓</span>{item}</p>)}</div>
            <Flower className={styles.takeawayFlower} center />
          </section>
        )}

        <ContactSection locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </div>
  )
}
