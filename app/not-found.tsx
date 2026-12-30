import Link from 'next/link'
import { Flower } from './components/decorations'
import { messages } from './i18n/messages'
import styles from './not-found.module.css'

export default function NotFound() {
  const en = messages.en.notFound
  const es = messages.es.notFound
  return (
    <main className={styles.page}>
      <Flower className={styles.flower} center />
      <p className={styles.code}>404</p>
      <h1>{en.title}</h1>
      <p>{en.copy}</p>
      <p className={styles.alt} lang="es">{es.title} {es.copy}</p>
      <div className={styles.actions}>
        <Link href="/">{en.back}</Link>
        <Link href="/es" hrefLang="es" lang="es">{es.back}</Link>
      </div>
    </main>
  )
}
