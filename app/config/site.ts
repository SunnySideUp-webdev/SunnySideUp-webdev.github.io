export const siteConfig = {
  publicName: 'Sunny Consuegra',
  legalName: 'Sharon Yasmin Consuegra Borrayo',
  copyrightName: 'Sharon Consuegra',
  role: 'Jr. Web Developer',
  shortDescription: null,
  location: {
    city: 'Guatemala City',
    country: 'Guatemala',
    label: 'Guatemala City, Guatemala',
  },
  contact: {
    publicEmail: 'sharoncons1098@gmail.com',
    formRecipient: 'sharoncons1098@gmail.com',
  },
  socialLinks: [
    {
      key: 'github',
      label: 'GitHub',
      href: 'https://github.com/SunnySideUp-webdev',
      mark: 'GH',
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/sharon-consuegra-178ab0378/',
      mark: 'in',
    },
  ],
  resumePath: '/sunny-consuegra-resume.pdf',
  availability: {
    freelance: true,
    employment: true,
  },
  i18n: {
    defaultLocale: 'en',
    supportedLocales: ['en', 'es'],
  },
  /** Full site URL (GitHub Pages for now). Used for canonical and share links. Change it if you buy a domain. */
  domain: 'https://sunnysideup-webdev.github.io' as string | null,
} as const

export const siteDescription =
  siteConfig.shortDescription ??
  'Junior web developer based in Guatemala crafting responsive and thoughtful web experiences.'

export const publicEmailHref = `mailto:${siteConfig.contact.publicEmail}`

export const formEmailHref = `mailto:${siteConfig.contact.formRecipient}`
