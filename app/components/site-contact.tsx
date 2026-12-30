import { publicEmailHref, siteConfig } from '../config/site'
import { messages, type Locale } from '../i18n/messages'
import { Flower, Sparkle } from './decorations'
import styles from './site-contact.module.css'
import { TalkTrigger } from './talk-modal'

export function ContactSection({ locale }: { locale: Locale }) {
  const copy = messages[locale]
  return (
    <section className={styles.contact} id="contact">
      <svg className={styles.contactWave} viewBox="0 0 1440 58" preserveAspectRatio="none" aria-hidden="true"><path d="M0 25C65 0 115 54 185 24S300 2 375 27 490 51 560 25 680 4 770 29 900 41 1000 20 1125 0 1220 30 1320 24 1390 14 1440 3 1440 3V58H0Z" /></svg>
      <Sparkle className={`${styles.contactSparkle} ${styles.contactSparkleLeft}`} />
      <Sparkle className={`${styles.contactSparkle} ${styles.contactSparkleTop}`} />
      <Sparkle className={`${styles.contactSparkle} ${styles.contactSparkleBottom}`} />
      <div className={styles.contactInner}>
        <h2>{copy.home.contactStart}<br />{copy.home.contactMiddle} <em>{copy.home.contactEmphasis}</em> <span><Flower dark /></span></h2>
        <div className={styles.contactDetails}>
          <a href={publicEmailHref}>✉ {siteConfig.contact.publicEmail}</a>
          <span>⌖ {copy.location}</span>
        </div>
        <div className={styles.socials}>{siteConfig.socialLinks.map((social) => <a href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} key={social.key}>{social.mark}</a>)}</div>
        <TalkTrigger className={styles.contactFlowerButton} ariaLabel={copy.home.openContact}>
          <Flower dark />
          <span>{copy.home.projectPrompt}<b>{copy.talk} <Flower dark /></b></span>
        </TalkTrigger>
      </div>
      <div className={styles.peekMascot} aria-hidden="true">
        <span className={styles.mascotEye}><i /></span>
        <span className={styles.mascotEye}><i /></span>
      </div>
    </section>
  )
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = messages[locale].home
  return (
    <footer className={styles.footer}>
      <span>✿ &nbsp; © {new Date().getFullYear()} {siteConfig.copyrightName}. {copy.rights}</span>
      <span>{copy.builtWith} &nbsp; ☕</span>
    </footer>
  )
}
