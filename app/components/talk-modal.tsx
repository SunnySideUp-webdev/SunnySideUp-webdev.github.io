'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  createContext,
  type FormEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import { formEmailHref, publicEmailHref, siteConfig } from '../config/site'
import { messages, type Locale } from '../i18n/messages'
import { Flower, Sparkle } from './decorations'
import styles from './talk-modal.module.css'

type TalkModalContextValue = {
  openModal: () => void
}

const TalkModalContext = createContext<TalkModalContextValue | null>(null)

function MailIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
}

function LocationIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
}

function EmailAddress({ email }: { email: string }) {
  const [name, domain] = email.split('@')
  return <span>{name}<wbr />@{domain}</span>
}

export function TalkTrigger({ children, className = '', ariaLabel }: { children: ReactNode; className?: string; ariaLabel?: string }) {
  const context = useContext(TalkModalContext)
  if (!context) throw new Error('TalkTrigger must be used inside TalkModalProvider')

  return <button type="button" className={className} aria-label={ariaLabel} onClick={context.openModal}>{children}</button>
}

export function TalkModalProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const locale: Locale = pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en'
  const copy = messages[locale].modal
  const location = messages[locale].location
  const [open, setOpen] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const openModal = useCallback(() => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setOpen(false)
    window.requestAnimationFrame(() => openerRef.current?.focus())
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeModal()
        return
      }

      if (event.key !== 'Tab' || !modalRef.current) return
      const focusable = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]'),
      ).filter((element) => element.offsetParent !== null)

      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [closeModal, open])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '')
    const topic = String(form.get('topic') ?? copy.defaultTopic)
    const message = String(form.get('message') ?? '')
    const email = String(form.get('email') ?? '')
    const subject = encodeURIComponent(copy.subject(topic, name))
    const body = encodeURIComponent(copy.body(message, name, email))
    window.location.href = `${formEmailHref}?subject=${subject}&body=${body}`
  }

  return (
    <TalkModalContext.Provider value={{ openModal }}>
      {children}
      {open && (
        <div className={styles.overlay} onMouseDown={() => closeModal()}>
          <div className={styles.modalShell}>
            <div className={styles.blackFlower} aria-hidden="true"><Flower dark /></div>
            <div className={styles.modal} ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="talk-modal-title" lang={locale} onMouseDown={(event) => event.stopPropagation()}>
              <button className={styles.closeButton} ref={closeButtonRef} type="button" onClick={closeModal} aria-label={copy.close}><span /><span /></button>
              <Sparkle className={`${styles.modalSparkle} ${styles.sparkleTop}`} />
              <Sparkle className={`${styles.modalSparkle} ${styles.sparkleTopSmall}`} />
              <Sparkle className={`${styles.modalSparkle} ${styles.sparkleBottom}`} />

              <section className={styles.introColumn}>
                <span className={styles.helloPill}><Flower /> {copy.greeting}</span>
                <h2 id="talk-modal-title">{copy.titleStart}<br />{copy.titleSecond}<br />{copy.titleThird}<br /><em>{copy.titleEmphasis}</em></h2>
                <p>{copy.intro}</p>

                <aside className={styles.contactCard}>
                  <p>{copy.preferEmail}</p>
                  <a href={publicEmailHref}><MailIcon /><EmailAddress email={siteConfig.contact.publicEmail} /></a>
                  <span className={styles.location}><LocationIcon /><span>{location}</span></span>
                  <div className={styles.socials}>
                    {siteConfig.socialLinks.map((social) => <a href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} key={social.key}>{social.mark}</a>)}
                  </div>
                </aside>
              </section>

              <form className={styles.form} onSubmit={handleSubmit}>
                <label htmlFor="talk-name">{copy.name}</label>
                <input id="talk-name" name="name" type="text" placeholder={copy.namePlaceholder} autoComplete="name" required />

                <label htmlFor="talk-email">{copy.email}</label>
                <input id="talk-email" name="email" type="email" placeholder={copy.emailPlaceholder} autoComplete="email" required />

                <label htmlFor="talk-topic">{copy.topic}</label>
                <select id="talk-topic" name="topic" defaultValue="" required>
                  <option value="" disabled>{copy.selectTopic}</option>
                  {copy.topics.map((topic) => <option key={topic}>{topic}</option>)}
                </select>

                <label htmlFor="talk-message">{copy.message}</label>
                <textarea id="talk-message" name="message" placeholder={copy.messagePlaceholder} required />

                <button className={styles.submitButton} type="submit">{copy.send} <Flower /></button>
                <p className={styles.replyNote}><span>✦</span> {copy.reply}</p>
              </form>
            </div>

            <div className={styles.purpleEdgeFlower} aria-hidden="true"><Image src="/idea-flower.svg" alt="" width={72} height={72} unoptimized /></div>
            <div className={styles.smileFlower} aria-hidden="true"><Flower color="#fff" /><span /></div>
          </div>
        </div>
      )}
    </TalkModalContext.Provider>
  )
}
