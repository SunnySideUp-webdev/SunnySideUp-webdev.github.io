import type { Metadata } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import type { ReactNode } from 'react'
import { TalkModalProvider } from './components/talk-modal'
import { siteConfig, siteDescription } from './config/site'
import './globals.css'

const sans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
})

const serif = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  style: ['normal', 'italic'],
})

const title = `${siteConfig.publicName} — ${siteConfig.role}`

export const metadata: Metadata = {
  metadataBase: siteConfig.domain ? new URL(siteConfig.domain) : undefined,
  title,
  description: siteDescription,
  alternates: {
    canonical: '/',
    languages: { en: '/', es: '/es' },
  },
  openGraph: { title, description: siteDescription, url: '/', siteName: siteConfig.publicName, locale: 'en_US', type: 'website' },
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang={siteConfig.i18n.defaultLocale} className={`${sans.variable} ${serif.variable}`} data-scroll-behavior="smooth">
      <body><TalkModalProvider>{children}</TalkModalProvider></body>
    </html>
  )
}
