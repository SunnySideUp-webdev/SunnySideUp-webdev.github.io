import Link from 'next/link'
import { localeHref, messages, type Locale } from '../i18n/messages'
import type { ProjectCase } from '../projects/project-data'
import { ProjectImage } from '../projects/project-image'
import styles from './project-card.module.css'

type ProjectCardProps = {
  project: ProjectCase
  locale: Locale
  /** Heading level of the title, so it fits the page outline (h3 under a section title, h2 under the page title). */
  headingLevel?: 2 | 3
}

/** Preview card linking to a case study: used on the home page and on the design / development lists. */
export function ProjectCard({ project, locale, headingLevel = 3 }: ProjectCardProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  // The arrow stays on the line of the last word, so a long title never leaves it alone below.
  const words = project.title.split(' ')
  const lastWord = words.pop()
  return (
    <Link className={styles.projectCard} href={localeHref(locale, `/projects/${project.slug}`)} aria-label={messages[locale].home.viewCaseStudy.replace('{title}', project.title)}>
      {project.category === 'design'
        ? <div className={`${styles.projectPreview} ${styles.printPreview}`}><ProjectImage src={project.cover} /></div>
        : (
          <div className={`${styles.projectPreview} ${styles[project.theme] ?? ''}`}>
            <div className={styles.projectMock}>
              <div className={styles.browserBar}><i /><i /><i /></div>
              <ProjectImage className={styles.mockScreen} src={project.cover} />
            </div>
          </div>
        )}
      <div className={styles.projectBody}>
        <Heading>{words.length > 0 && `${words.join(' ')} `}<span className={styles.titleEnd}>{lastWord}<span className={styles.titleArrow} aria-hidden="true">↗</span></span></Heading>
        <p>{project.cardDescription}</p>
        <div className={styles.stackList}>{project.tools.slice(0, 3).map((tool) => <span key={tool}>{tool}</span>)}</div>
      </div>
    </Link>
  )
}
