import Image from 'next/image'
import Link from 'next/link'
import { siteConfig } from '../config/site'
import { skillGroups } from '../config/skills'
import { localeHref, messages, type Locale } from '../i18n/messages'
import { getProjects, projectCategories } from '../projects/project-data'
import { Flower, Sparkle } from './decorations'
import styles from './home-page.module.css'
import { ProjectCard } from './project-card'
import { ContactSection, SiteFooter } from './site-contact'
import { SiteHeader } from './site-header'

const githubUrl = siteConfig.socialLinks.find((social) => social.key === 'github')?.href

function FlowerMark({ dark = false }: { dark?: boolean }) {
  return <Flower className={styles.flowerMark} dark={dark} />
}

function IdeaBadgeText({ locale }: { locale: Locale }) {
  const copy = messages[locale].home
  return (
    <svg className={styles.badgeDisc} viewBox="0 0 200 200" role="img" aria-label={`${copy.badgeTop} ${copy.badgeBottom}`}>
      <defs>
        <path id="idea-top-arc" d="M40 69 Q100 14 160 69" />
        <path id="idea-bottom-arc" d="M40 143 Q100 194 160 143" />
      </defs>
      <circle cx="100" cy="100" r="95" fill="#ffffff" fillOpacity=".96" stroke="#ffffff" strokeWidth="8" />
      <circle cx="100" cy="100" r="87" fill="none" stroke="#f3eef8" strokeWidth="1" />
      <g transform="rotate(-5 100 100)" fill="#111111" fontFamily="Arial, Helvetica, sans-serif" fontSize="18" fontWeight="400">
        <text><textPath href="#idea-top-arc" startOffset="50%" textAnchor="middle">{copy.badgeTop}</textPath></text>
        <text><textPath href="#idea-bottom-arc" startOffset="50%" textAnchor="middle">{copy.badgeBottom}</textPath></text>
      </g>
    </svg>
  )
}

function SkillArrow({ reverse = false }: { reverse?: boolean }) {
  return (
    <svg className={`${styles.skillArrow} ${reverse ? styles.skillArrowReverse : ''}`} viewBox="0 0 62 32" aria-hidden="true">
      <path d="M4 5C18 6 31 11 47 24" />
      <path d="M38 23L48 25L46 15" />
    </svg>
  )
}

export function HomePage({ locale }: { locale: Locale }) {
  const copy = messages[locale]
  const projects = getProjects(locale)
  // The home page shows the first two projects of each category; "More" opens the full list.
  const projectGroups = projectCategories
    .map((category) => ({ category, projects: projects.filter((project) => project.category === category).slice(0, 2) }))
    .filter((group) => group.projects.length > 0)

  return (
    <div className={styles.pageFrame} lang={locale}>
      <SiteHeader locale={locale} path="/" active="home" />

      <main>
        <section className={styles.hero} id="home">
          <div className={styles.heroCopy}>
            <div className={styles.rolePill}>{copy.home.role} <Sparkle /></div>
            <h1>{copy.home.heroStart}<br /><em>{copy.home.heroEmphasis}</em> {copy.home.heroEnd}<span>.</span></h1>
            <p>{copy.home.intro}</p>
            <div className={styles.heroButtons}>
              <a className={styles.primaryButton} href="#projects">{copy.home.viewProjects} <FlowerMark /></a>
              <a className={styles.secondaryButton} href={siteConfig.resumePath} target="_blank" rel="noreferrer">{copy.home.downloadResume} <span aria-hidden="true">↓</span></a>
            </div>
            <div className={styles.availability}>
              <span>{copy.home.availability}</span>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <svg className={styles.dottedLoop} viewBox="0 0 280 480" aria-hidden="true">
              <path d="M10 65C50 10 150 10 190 50C235 92 213 150 190 175C170 198 195 220 218 245C265 300 265 380 218 425C188 454 126 470 75 450" />
            </svg>
            <div className={styles.heroFlowerPhoto}><Image src="/sunny-hero-new.png" alt={copy.home.heroImageAlt} fill priority sizes="(max-width: 760px) 94vw, 52vw" /></div>
            <Sparkle className={`${styles.heroSparkle} ${styles.sparkleOne}`} />
            <Sparkle className={`${styles.heroSparkle} ${styles.sparkleTwo}`} />
            <Sparkle className={`${styles.heroSparkle} ${styles.sparkleThree}`} />
            <Sparkle className={`${styles.heroSparkle} ${styles.sparkleFour}`} />
            <div className={styles.roundBadge}>
              <IdeaBadgeText locale={locale} />
              <Image className={styles.badgeFlower} src="/idea-flower.svg" alt="" width={60} height={60} unoptimized />
            </div>
          </div>
          <div className={`${styles.cornerFlower} ${styles.leftFlower}`}><FlowerMark /></div>
        </section>

        <section className={styles.projects} id="projects" aria-label={copy.nav.projects}>
          <div className={styles.projectGroups}>
            {projectGroups.map((group, index) => (
              <div className={styles.projectGroup} key={group.category}>
                <div className={styles.sectionBar}>
                  <h2 className={styles.sectionPill}><FlowerMark /> {copy.work[group.category].label}</h2>
                  {githubUrl && index === projectGroups.length - 1 && <a href={githubUrl} target="_blank" rel="noreferrer">{copy.home.moreOnGithub} <span aria-hidden="true">↗</span></a>}
                </div>
                <div className={styles.projectGrid}>
                  {group.projects.map((project) => <ProjectCard key={project.slug} project={project} locale={locale} />)}
                </div>
                <Link className={`${styles.primaryButton} ${styles.moreButton}`} href={localeHref(locale, `/projects/${group.category}`)} aria-label={copy.work[group.category].moreLabel}>
                  {copy.work.more} <FlowerMark />
                </Link>
              </div>
            ))}
          </div>
          <div className={`${styles.cornerFlower} ${styles.rightFlower}`}><FlowerMark dark /></div>
          <div className={styles.smileFlower} aria-hidden="true"><FlowerMark /><span /></div>
        </section>

        <section className={styles.about} id="about">
          <div className={styles.aboutImage}><Image src="/about-workspace.png" alt={copy.home.aboutImageAlt} fill loading="eager" sizes="(max-width: 760px) 90vw, 34vw" /></div>
          <div className={styles.aboutCopy}>
            <span className={styles.sectionPill}><FlowerMark dark /> {copy.home.aboutLabel}</span>
            <h2>{copy.home.aboutTitleStart}<br />{copy.home.aboutTitleEnd} <em>{copy.home.aboutTitleEmphasis}</em></h2>
            <p>{copy.home.aboutCopy}</p>
            <div className={styles.skillsBlock} id="skills">
              <div className={styles.skillsHeading}>
                <SkillArrow />
                <h3>{copy.home.technicalSkills}</h3>
                <SkillArrow reverse />
              </div>
              <div className={styles.skillGroups}>
                {skillGroups.map((group) => (
                  <div className={styles.skillGroup} key={group.label.en}>
                    <h4>{group.label[locale]}</h4>
                    <ul>
                      {group.items.map((skill) => {
                        const name = typeof skill === 'string' ? skill : skill[locale]
                        return <li key={name}>{name}</li>
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Sparkle className={styles.aboutSparkle} />
          <figure className={styles.quoteCard}>
            <span className={styles.quoteFlower} aria-hidden="true"><FlowerMark dark /><b>”</b></span>
            <blockquote>{copy.home.quote}</blockquote>
            <figcaption>— Steve Jobs</figcaption>
            <Sparkle className={styles.quoteSparkle} />
            <span className={styles.quoteTape} aria-hidden="true" />
          </figure>
        </section>

        <ContactSection locale={locale} />
      </main>

      <SiteFooter locale={locale} />
    </div>
  )
}
