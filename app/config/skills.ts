import type { Localized } from '../i18n/messages'

/** A skill is either a name that reads the same in every language, or a translated label. */
type Skill = string | Localized

export const skillGroups: { label: Localized; items: Skill[] }[] = [
  {
    label: { en: 'Core', es: 'Fundamentos' },
    items: [
      'HTML5', 'CSS3', 'JavaScript',
      { en: 'Responsive Design', es: 'Diseño responsive' },
      'Flexbox/Grid', 'Git', 'GitHub',
      { en: 'Web Troubleshooting', es: 'Resolución de problemas web' },
      'QA',
    ],
  },
  {
    label: { en: 'Design', es: 'Diseño' },
    items: ['Figma', 'Photoshop', 'Illustrator', 'Canva'],
  },
  {
    label: { en: 'Tools & Platforms', es: 'Herramientas y plataformas' },
    items: ['WordPress', 'Gravity Forms', 'Playwright', 'Vercel', 'Chatwoot', 'Strapi'],
  },
  {
    label: { en: 'Project Experience', es: 'Experiencia en proyectos' },
    items: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'REST APIs', 'Vite'],
  },
]
