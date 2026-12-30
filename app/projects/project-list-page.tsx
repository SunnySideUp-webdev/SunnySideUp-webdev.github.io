import type { Metadata } from 'next'
import Link from 'next/link'
import { Flower, Sparkle } from '../components/decorations'
import { ProjectCard } from '../components/project-card'
import { ContactSection, SiteFooter } from '../components/site-contact'
import { SiteHeader } from '../components/site-header'
import { siteConfig } from '../config/site'
import { localeHref, messages, type Locale } from '../i18n/messages'
import { getProjectsByCategory, type ProjectCategory } from './project-data'
import styles from './project-list-page.module.css'

/*
 * Full list of design or development projects, opened from the "More" buttons on the home page.
 * This is a first, simple version: a title and every card of that category.
 */

const otherCategory = (category: ProjectCategory): ProjectCategory => (category === 'design' ? 'development' : 'design')

/** Shared by the English and Spanish routes so both stay in sync. */
export function projectListMetadata(category: ProjectCategory, locale: Locale): Metadata {
  const copy = messages[locale].work[category]
  const title = `${copy.title} — ${siteConfig.publicName}`
  const path = `/projects/${category}`
  return {
    title,
    description: copy.copy,
    alternates: {
      canonical: localeHref(locale, path),
      languages: { en: localeHref('en', path), es: localeHref('es', path) },
    },
    openGraph: { title, description: copy.copy, url: localeHref(locale, path), siteName: siteConfig.publicName, locale: locale === 'es' ? 'es_GT' : 'en_US', type: 'website' },
  }
}

export function ProjectListPage({ category, locale }: { category: ProjectCategory; locale: Locale }) {
  const work = messages[locale].work
  const copy = work[category]
  const other = otherCategory(category)
  const projects = getProjectsByCategory(category, locale)

  return (
    <div className={styles.pageFrame} lang={locale}>
      <SiteHeader locale={locale} path={`/projects/${category}`} active="projects" showBack />
      <main>
        <section className={styles.listHero}>
          <span className={styles.pill}><Flower /> {copy.label}</span>
          <h1>{copy.title}</h1>
          <p>{copy.copy}</p>
          <Flower className={styles.heroFlower} center />
          <Sparkle className={styles.heroSparkle} />
        </section>

        <section className={styles.listSection} aria-label={copy.title}>
          <div className={styles.listGrid}>
            {projects.map((project) => <ProjectCard key={project.slug} project={project} locale={locale} headingLevel={2} />)}
          </div>
          <Link className={styles.otherLink} href={localeHref(locale, `/projects/${other}`)}>
            {work[other].title} <span aria-hidden="true">→</span>
          </Link>
        </section>

        <ContactSection locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </div>
  )
}
