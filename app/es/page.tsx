import type { Metadata } from 'next'
import { HomePage } from '../components/home-page'
import { siteConfig } from '../config/site'

const title = `${siteConfig.publicName} — Desarrolladora web junior`
const description = 'Portafolio bilingüe de Sunny Consuegra, desarrolladora web junior en Ciudad de Guatemala.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/es',
    languages: { en: '/', es: '/es' },
  },
  openGraph: { title, description, url: '/es', siteName: siteConfig.publicName, locale: 'es_GT', type: 'website' },
}

export default function SpanishHome() {
  return <HomePage locale="es" />
}
