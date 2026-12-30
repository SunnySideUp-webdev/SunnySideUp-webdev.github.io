import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Flower, Sparkle } from '../components/decorations'
import { ContactSection, SiteFooter } from '../components/site-contact'
import { SiteHeader } from '../components/site-header'
import { siteConfig } from '../config/site'
import { localeHref, messages, type Locale } from '../i18n/messages'
import { getProjectCase, type ProjectCase } from './project-data'
import styles from './project-page.module.css'
import { ProjectVisual } from './project-screens'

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

function FeatureIcon({ icon }: { icon: ProjectCase['thinking'][number]['icon'] }) {
  if (icon === 'bell') return <svg viewBox="0 0 36 36" aria-hidden="true"><path d="M11 24h14l-2-3v-6a5 5 0 0 0-10 0v6l-2 3Zm5 3h4" /><path d="M18 7v2" /></svg>
  if (icon === 'list') return <svg viewBox="0 0 36 36" aria-hidden="true"><path d="M12 11h13M12 18h13M12 25h13" /><circle cx="8" cy="11" r="1" /><circle cx="8" cy="18" r="1" /><circle cx="8" cy="25" r="1" /></svg>
  if (icon === 'bolt') return <svg viewBox="0 0 36 36" aria-hidden="true"><path d="m20 5-9 15h7l-2 11 10-16h-7l1-10Z" /></svg>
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

function ProjectLinks({ project, locale }: { project: ProjectCase; locale: Locale }) {
  const copy = messages[locale].project
  const { live, repo, prototype } = project.links
  if (!live && !repo && !prototype) return <small className={styles.linksSoon}>{copy.linksSoon}</small>
  return <>
    {prototype && <a href={prototype} target="_blank" rel="noreferrer">{copy.prototype} ↗</a>}
    {live && <a href={live} target="_blank" rel="noreferrer">{copy.liveSite} ↗</a>}
    {repo && <a href={repo} target="_blank" rel="noreferrer">{copy.githubRepo} ↗</a>}
  </>
}

const specimenFont = { sans: styles.fontSans, serif: styles.fontSerif, system: styles.fontSystem }

/** Design projects: the palette and the type pairing. */
function VisualSystem({ project, locale }: { project: Extract<ProjectCase, { category: 'design' }>; locale: Locale }) {
  const copy = messages[locale].project
  return (
    <section className={styles.visualSection}>
      <div className={styles.sectionIntro}><h2>{copy.visualTitle}</h2><span /><p>{copy.visualCopy}</p></div>
      <div className={styles.visualGrid}>
        <div>
          <h3>{copy.palette}</h3>
          <ul className={styles.palette}>
            {project.palette.map((color) => <li key={color.hex}><span style={{ background: color.hex }} /><b>{color.name}</b><small>{color.hex}</small></li>)}
          </ul>
        </div>
        <div>
          <h3>{copy.typography}</h3>
          <ul className={styles.typeList}>
            {project.typography.map((type) => <li key={type.family}><span className={specimenFont[type.font]} aria-hidden="true">Aa</span><div><b>{type.family}</b><small>{type.role}</small></div></li>)}
          </ul>
        </div>
      </div>
      <Sparkle className={styles.visualSparkle} />
    </section>
  )
}

/** Development projects: what each tool was for, plus a short code sample. */
function BuildDetails({ project, locale }: { project: Extract<ProjectCase, { category: 'development' }>; locale: Locale }) {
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

export function ProjectPage({ slug, locale }: { slug: string; locale: Locale }) {
  const project = getProjectCase(slug, locale)
  if (!project) notFound()
  const copy = messages[locale].project
  const heroVisual = project.gallery[0]
  const tabletVisual = project.gallery[2] ?? heroVisual
  const summary: [SummaryType, string, string][] = [
    ['context', copy.context, project.context],
    ['challenge', copy.challenge, project.challenge],
    ['goal', copy.goal, project.goal],
  ]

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
              <div><b><span>⌘</span> {project.category === 'design' ? copy.tools : copy.stack}</b><small>{project.tools.slice(0, 2).join(', ')}</small><small>{project.tools.slice(2).join(', ')}</small></div>
              <div><b><span>⌁</span> {copy.links}</b><ProjectLinks project={project} locale={locale} /></div>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <ProjectBackdrop />
            <svg className={styles.heroLoop} viewBox="0 0 220 340" aria-hidden="true"><path d="M12 45C55 0 140 7 170 43C201 81 171 111 174 137C177 165 210 183 207 225C204 273 169 313 104 326" /></svg>
            <Sparkle className={`${styles.heroSparkle} ${styles.heroSparkleOne}`} /><Sparkle className={`${styles.heroSparkle} ${styles.heroSparkleTwo}`} />
            <div className={styles.laptop}><div className={styles.laptopFrame}><ProjectVisual visual={heroVisual} locale={locale} alt={`${project.title}: ${heroVisual.title}`} /></div><div className={styles.laptopBase} /></div>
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
          <div className={styles.sectionIntro}><h2>{copy.thinkingTitle}</h2><span /><p>{project.thinkingCopy}</p><Sparkle /></div>
          <Sparkle className={styles.thinkingTinySparkle} />
          <div className={styles.thinkingGrid}>{project.thinking.map((item) => <article key={item.title}><span className={styles.featureIcon}><FeatureIcon icon={item.icon} /></span><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div>
        </section>

        <section className={styles.processSection}>
          <div className={styles.sectionIntro}><h2>{copy.processTitle}</h2><span /><p>{copy.processCopy}</p></div>
          <div className={styles.processFlow}>{project.process.map((step, index) => <article key={step.title} className={index === 0 || index === 3 ? styles.noteCard : ''}><small>0{index + 1}</small><h3>{step.title}</h3><p>{step.description}</p>{index < project.process.length - 1 && <b className={styles.flowArrow} aria-hidden="true">→</b>}</article>)}</div>
          <Flower className={`${styles.edgeFlower} ${styles.processLilacFlower}`} center />
        </section>

        {project.category === 'design'
          ? <VisualSystem project={project} locale={locale} />
          : <BuildDetails project={project} locale={locale} />}

        <section className={styles.actionSection}>
          <div className={styles.wideHeading}><h2>{project.title} {copy.inAction}</h2><p>{copy.screens}</p></div>
          <div className={styles.galleryGrid} style={{ '--gallery-cols': project.gallery.length } as CSSProperties}>{project.gallery.map((item) => <article key={item.title}><div className={styles.galleryPreview}><ProjectVisual visual={item} locale={locale} /></div><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
          <Flower className={`${styles.edgeFlower} ${styles.actionBlackFlower}`} dark center />
        </section>

        <section className={`${styles.mobileSection} ${project.mobile ? '' : styles.quoteOnly}`}>
          {project.mobile && <>
            <div className={styles.sectionIntro}><h2>{copy.onTheGo}</h2><span /><p>{project.mobile.copy}</p></div>
            <div className={styles.phone}><ProjectVisual visual={project.mobile.visual} locale={locale} mobile /></div>
            <div className={styles.tablet}><ProjectVisual visual={tabletVisual} locale={locale} /></div>
          </>}
          <blockquote><span className={styles.quoteMark} aria-hidden="true"><Flower dark />”</span>{project.quote}<cite>— {copy.me}</cite><Sparkle /><span className={styles.quoteTape} aria-hidden="true" /></blockquote>
        </section>

        <section className={styles.takeaways}>
          <div className={styles.sectionIntro}><h2>{copy.takeaways}</h2><span /></div>
          <div>{project.takeaways.map((item) => <p key={item}><span aria-hidden="true">✓</span>{item}</p>)}</div>
          <Flower className={styles.takeawayFlower} center />
        </section>

        <ContactSection locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </div>
  )
}
