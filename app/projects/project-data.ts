/*
 * Every project shown on the site lives here: the home cards and the case-study pages both read
 * from this file. Each piece of text is written in English and Spanish side by side, so TypeScript
 * flags any translation that is missing.
 *
 * - `category`: 'design' projects show a palette and type section; 'development' projects show
 *   their stack and a code sample. The home page groups the cards by category and shows the
 *   first two of each; the "More" button opens the full list.
 * - `tools` (design) or `stack` (development): the first three also appear as chips on the home card.
 * - `links`: add `live`, `repo` and/or `prototype` URLs; while empty the page shows "Coming soon".
 * - `gallery`: three or four screens. Each one is either a real screenshot (`image`, a file in
 *   public/) or an illustrated mock (`screen`, see project-screens.tsx). The first one is also
 *   used on the home card and the laptop; the third one appears on the tablet.
 * - `mobile`: optional. The phone shows `mobile.image`, or the first mock in its phone layout.
 *   Leave it out for desktop-only projects and the "On the go" section only shows the quote.
 *
 * Willow is still sample content; the development projects are real.
 */
import type { Locale, Localized } from '../i18n/messages'
import type { ScreenId, Visual } from './project-screens'

export type ProjectSlug = 'willow' | 'fleurie' | 'north-haven' | 'novatech' | 'dev-log'
/** Colors of the home card preview (see project-card.module.css). */
export type ProjectTheme = 'willow' | 'fleurie' | 'haven' | 'novatech' | 'devlog'
export type ProjectCategory = 'design' | 'development'
/** Display order of the categories on the home page. */
export const projectCategories: ProjectCategory[] = ['design', 'development']
type FeatureIcon = 'bell' | 'list' | 'bolt' | 'chart'
type ProjectLinks = { live?: string; repo?: string; prototype?: string }
/** `font` picks how the specimen is drawn: the site's sans or serif font, or the system sans. */
type TypeFont = 'sans' | 'serif' | 'system'
type GalleryItem = ({ screen: ScreenId } | { image: string }) & { title: Localized; description: Localized }

type DesignDetails = {
  category: 'design'
  tools: string[]
  palette: { hex: string; name: Localized }[]
  typography: { family: string; font: TypeFont; role: Localized }[]
}

type DevelopmentDetails = {
  category: 'development'
  stack: { name: string; use: Localized }[]
  code: { file: string; lines: string[]; caption: Localized }
}

type ProjectSource = (DesignDetails | DevelopmentDetails) & {
  slug: ProjectSlug
  title: string
  theme: ProjectTheme
  links: ProjectLinks
  cardDescription: Localized
  description: { before: Localized; emphasis: Localized; after: Localized }
  role: Localized[]
  timeline: Localized[]
  context: Localized
  challenge: Localized
  goal: Localized
  badge: { top: Localized; bottom: Localized }
  thinkingCopy: Localized
  thinking: { title: Localized; description: Localized; icon: FeatureIcon }[]
  process: { title: Localized; description: Localized }[]
  gallery: GalleryItem[]
  mobile?: { copy: Localized; image?: string }
  quote: Localized
  takeaways: Localized[]
}

/** A project with every text already resolved to one language. */
export type ProjectCase = (
  | {
    category: 'design'
    palette: { hex: string; name: string }[]
    typography: { family: string; font: TypeFont; role: string }[]
  }
  | {
    category: 'development'
    stack: { name: string; use: string }[]
    code: { file: string; lines: string[]; caption: string }
  }
) & {
  slug: ProjectSlug
  title: string
  theme: ProjectTheme
  /** Tool names for the home chips and the hero; for development projects, the stack names. */
  tools: string[]
  links: ProjectLinks
  cardDescription: string
  description: { before: string; emphasis: string; after: string }
  role: string[]
  timeline: string[]
  context: string
  challenge: string
  goal: string
  badge: { top: string; bottom: string }
  thinkingCopy: string
  thinking: { title: string; description: string; icon: FeatureIcon }[]
  process: { title: string; description: string }[]
  gallery: (Visual & { title: string; description: string })[]
  mobile?: { copy: string; visual: Visual }
  quote: string
  takeaways: string[]
}

const frontendDeveloper: Localized = { en: 'Frontend Developer', es: 'Desarrolladora frontend' }
const personalProject: Localized = { en: 'Personal project', es: 'Proyecto personal' }
const githubRepo = (name: string) => `https://github.com/SunnySideUp-webdev/${name}`

const projects: ProjectSource[] = [
  {
    slug: 'willow',
    title: 'Willow',
    theme: 'willow',
    category: 'design',
    tools: ['Figma', 'Next.js', 'GSAP', 'Sanity'],
    palette: [
      { hex: '#171515', name: { en: 'Espresso', es: 'Espresso' } },
      { hex: '#F3EEE8', name: { en: 'Linen', es: 'Lino' } },
      { hex: '#8A7F73', name: { en: 'Clay', es: 'Arcilla' } },
      { hex: '#DCCAB6', name: { en: 'Sand', es: 'Arena' } },
      { hex: '#E7D8C6', name: { en: 'Moon', es: 'Luna' } },
    ],
    typography: [
      { family: 'Playfair Display', font: 'serif', role: { en: 'Headlines', es: 'Titulares' } },
      { family: 'DM Sans', font: 'sans', role: { en: 'Body & navigation', es: 'Texto y navegación' } },
    ],
    links: {},
    cardDescription: {
      en: 'Wellness brand site focused on calm UX, soft interactions & storytelling.',
      es: 'Sitio para una marca de bienestar enfocado en una experiencia serena, interacciones suaves y narrativa.',
    },
    description: {
      before: { en: 'A wellness landing page shaped around ', es: 'Una landing page de bienestar construida alrededor de la ' },
      emphasis: { en: 'calm', es: 'calma' },
      after: { en: ', trust, and thoughtful storytelling.', es: ', la confianza y una narrativa intencional.' },
    },
    role: [{ en: 'UI Designer', es: 'Diseñadora UI' }, frontendDeveloper],
    timeline: [{ en: '2 weeks', es: '2 semanas' }, personalProject],
    context: {
      en: 'Wellness brands often rely on crowded pages and generic promises that make it difficult for visitors to connect with their story.',
      es: 'Las marcas de bienestar suelen recurrir a páginas saturadas y promesas genéricas que dificultan la conexión de los visitantes con su historia.',
    },
    challenge: {
      en: 'The experience needed to feel editorial and expressive while remaining fast, accessible, and simple to explore.',
      es: 'La experiencia debía sentirse editorial y expresiva, sin dejar de ser rápida, accesible y fácil de explorar.',
    },
    goal: {
      en: 'Create a warm landing page that guides visitors naturally from the brand story to its rituals and resources.',
      es: 'Crear una landing page cálida que guíe de forma natural desde la historia de la marca hasta sus rituales y recursos.',
    },
    badge: { top: { en: 'Calm by', es: 'Serenidad' }, bottom: { en: 'design', es: 'por diseño' } },
    thinkingCopy: {
      en: 'Choices that keep the experience warm, clear, and unhurried.',
      es: 'Decisiones que mantienen la experiencia cálida, clara y sin prisa.',
    },
    thinking: [
      { icon: 'bell', title: { en: 'A calm first impression', es: 'Una primera impresión serena' }, description: { en: 'Set the tone with generous space and focused copy.', es: 'Definir el tono con espacio generoso y textos enfocados.' } },
      { icon: 'list', title: { en: 'Story-led sections', es: 'Secciones guiadas por la historia' }, description: { en: 'Build a natural rhythm from message to offering.', es: 'Crear un ritmo natural desde el mensaje hasta la propuesta.' } },
      { icon: 'bolt', title: { en: 'Gentle movement', es: 'Movimiento sutil' }, description: { en: 'Use animation to guide, never distract.', es: 'Usar la animación para guiar, nunca para distraer.' } },
      { icon: 'chart', title: { en: 'Content that can grow', es: 'Contenido que puede crecer' }, description: { en: 'Keep editorial updates flexible and consistent.', es: 'Mantener las actualizaciones editoriales flexibles y consistentes.' } },
    ],
    process: [
      { title: { en: 'Brand Research', es: 'Investigación de marca' }, description: { en: 'Defined the visual mood, audience, and narrative.', es: 'Definí la atmósfera visual, la audiencia y la narrativa.' } },
      { title: { en: 'Content Flow', es: 'Flujo de contenido' }, description: { en: 'Mapped the story from first impression to action.', es: 'Mapeé la historia desde la primera impresión hasta la acción.' } },
      { title: { en: 'Visual System', es: 'Sistema visual' }, description: { en: 'Built a reusable editorial layout and type scale.', es: 'Construí una composición editorial y una escala tipográfica reutilizables.' } },
      { title: { en: 'Motion Pass', es: 'Revisión de movimiento' }, description: { en: 'Added restrained transitions and tested performance.', es: 'Agregué transiciones sutiles y comprobé el rendimiento.' } },
    ],
    gallery: [
      { screen: 'willowHero', title: { en: 'Landing Hero', es: 'Hero de la landing' }, description: { en: 'A quiet introduction with a clear visual hierarchy.', es: 'Una introducción serena con una jerarquía visual clara.' } },
      { screen: 'willowLibrary', title: { en: 'Ritual Library', es: 'Biblioteca de rituales' }, description: { en: 'A flexible collection for discovering daily practices.', es: 'Una colección flexible para descubrir prácticas diarias.' } },
      { screen: 'willowStory', title: { en: 'Story Detail', es: 'Detalle de historia' }, description: { en: 'An editorial view that keeps long-form content inviting.', es: 'Una vista editorial que mantiene atractivo el contenido extenso.' } },
      { screen: 'willowJournal', title: { en: 'Journal', es: 'Diario' }, description: { en: 'A calm content grid designed for continued exploration.', es: 'Una cuadrícula de contenido serena diseñada para seguir explorando.' } },
    ],
    mobile: { copy: { en: 'A soft, readable experience that keeps its rhythm on smaller screens.', es: 'Una experiencia suave y legible que conserva su ritmo en pantallas pequeñas.' } },
    quote: {
      en: 'A calm interface can still feel expressive when every detail has a reason to be there.',
      es: 'Una interfaz serena puede sentirse expresiva cuando cada detalle tiene una razón de ser.',
    },
    takeaways: [
      { en: 'Story before decoration', es: 'La historia antes que la decoración' },
      { en: 'Motion with intention', es: 'Movimiento con intención' },
      { en: 'Flexible content system', es: 'Sistema de contenido flexible' },
      { en: 'Accessibility stays visible', es: 'La accesibilidad permanece visible' },
    ],
  },
  {
    slug: 'fleurie',
    title: 'Fleurie Personal Planner',
    theme: 'fleurie',
    category: 'development',
    stack: [
      { name: 'Next.js', use: { en: 'App Router pages for each area, exported as a static site.', es: 'Páginas con App Router para cada área, exportadas como sitio estático.' } },
      { name: 'React', use: { en: 'One context provider per area, shared with the Today view.', es: 'Un proveedor de contexto por área, compartido con la vista de Hoy.' } },
      { name: 'TypeScript', use: { en: 'Strict types for the data of every area.', es: 'Tipos estrictos para los datos de cada área.' } },
      { name: 'localStorage', use: { en: 'Keeps every record in the browser, with no account or server.', es: 'Guarda cada registro en el navegador, sin cuenta ni servidor.' } },
      { name: 'PWA', use: { en: 'Installable app that keeps opened pages available offline.', es: 'App instalable que mantiene disponibles sin conexión las páginas ya abiertas.' } },
    ],
    code: {
      file: 'use-planner-data.ts',
      caption: {
        en: 'Saved data is read before anything is written, so the starter content never erases what was already saved.',
        es: 'Primero se leen los datos guardados y solo después se escribe, así el contenido inicial nunca borra lo que ya estaba guardado.',
      },
      lines: [
        "const [data, setData] = useState<PlannerData>(initialData);",
        "const [ready, setReady] = useState(false);",
        "",
        "useEffect(() => {",
        "  try {",
        "    const saved = window.localStorage.getItem(STORAGE_KEY);",
        "    if (saved) {",
        "      const parsed = JSON.parse(saved) as Partial<PlannerData>;",
        "      // … merge it with the starter data",
        "    }",
        "  } catch {",
        "    // Keep the starter data when local storage is unavailable or invalid.",
        "  }",
        "  setReady(true);",
        "}, []);",
        "",
        "useEffect(() => {",
        "  if (!ready) return;",
        "  setLocalStorageItem(STORAGE_KEY, JSON.stringify(data));",
        "}, [data, ready]);",
      ],
    },
    links: { live: 'https://sunnysideup-webdev.github.io/fleurie-personal-planner/', repo: githubRepo('fleurie-personal-planner') },
    cardDescription: {
      en: 'Personal planner for tasks, habits, outfits, money and journaling, with offline support.',
      es: 'Planner personal para tareas, hábitos, outfits, finanzas y diario, con soporte sin conexión.',
    },
    description: {
      before: { en: 'A personal planner that brings planning, wellbeing and style into one ', es: 'Un planner personal que reúne planificación, bienestar y estilo en un espacio ' },
      emphasis: { en: 'calm', es: 'sereno' },
      after: { en: ', vintage-floral space.', es: ' de estilo vintage floral.' },
    },
    role: [{ en: 'UI Designer', es: 'Diseñadora UI' }, frontendDeveloper],
    timeline: [{ en: '2026', es: '2026' }, personalProject],
    context: {
      en: 'Daily plans, habits, outfits, expenses and journal entries usually end up spread across several different apps.',
      es: 'Los planes del día, los hábitos, los outfits, los gastos y el diario suelen terminar repartidos entre varias apps distintas.',
    },
    challenge: {
      en: 'Bring seven areas together without the interface feeling crowded, and keep the data private without accounts or a server.',
      es: 'Reunir siete áreas sin que la interfaz se sienta saturada, y mantener los datos privados sin cuentas ni servidor.',
    },
    goal: {
      en: 'A calm workspace where the whole day can be planned from one place, installable as an app and usable offline.',
      es: 'Un espacio sereno donde planificar todo el día desde un solo lugar, instalable como app y usable sin conexión.',
    },
    badge: { top: { en: 'same girl', es: 'misma chica' }, bottom: { en: 'brighter days', es: 'días bonitos' } },
    thinkingCopy: {
      en: 'Decisions that keep a full planner feeling light.',
      es: 'Decisiones para que un planner completo se sienta ligero.',
    },
    thinking: [
      { icon: 'list', title: { en: 'One place for the day', es: 'Un solo lugar para el día' }, description: { en: 'Planning, wellbeing, style, money and journaling together.', es: 'Planificación, bienestar, estilo, finanzas y diario juntos.' } },
      { icon: 'chart', title: { en: 'Today as the hub', es: 'Hoy como centro' }, description: { en: 'A daily view that pulls what matters from every area.', es: 'Una vista diaria que trae lo importante de cada área.' } },
      { icon: 'bell', title: { en: 'Private by default', es: 'Privado por defecto' }, description: { en: 'Everything stays in the browser, with no account.', es: 'Todo se queda en el navegador, sin crear una cuenta.' } },
      { icon: 'bolt', title: { en: 'Ready offline', es: 'Lista sin conexión' }, description: { en: 'Installable, with opened pages cached for later.', es: 'Instalable, con las páginas abiertas guardadas para después.' } },
    ],
    process: [
      { title: { en: 'Visual references', es: 'Referencias visuales' }, description: { en: 'Collected vintage-floral references to set the mood.', es: 'Reuní referencias vintage florales para definir el ambiente.' } },
      { title: { en: 'Wireframes', es: 'Wireframes' }, description: { en: 'Sketched several versions of the Today dashboard.', es: 'Bocetos de varias versiones del panel de Hoy.' } },
      { title: { en: 'Area by area', es: 'Área por área' }, description: { en: 'Built each area with its own data and provider.', es: 'Construí cada área con sus propios datos y proveedor.' } },
      { title: { en: 'Install & offline', es: 'Instalable y offline' }, description: { en: 'Added the manifest, icons and service worker.', es: 'Agregué el manifest, los íconos y el service worker.' } },
    ],
    gallery: [
      { image: '/projects/fleurie/today.jpg', title: { en: 'Today', es: 'Hoy' }, description: { en: 'Mood, focus, schedule, habits, outfit and workout in one daily view.', es: 'Ánimo, enfoque, agenda, hábitos, outfit y ejercicio en una sola vista.' } },
      { image: '/projects/fleurie/planner.jpg', title: { en: 'Planner', es: 'Planner' }, description: { en: 'A weekly calendar with upcoming items and habits on the side.', es: 'Un calendario semanal con pendientes y hábitos al costado.' } },
      { image: '/projects/fleurie/studio.jpg', title: { en: 'Studio', es: 'Studio' }, description: { en: 'A digital closet and a free-form canvas to build outfits.', es: 'Un clóset digital y un lienzo libre para armar outfits.' } },
      { image: '/projects/fleurie/money.jpg', title: { en: 'Money', es: 'Finanzas' }, description: { en: 'Income, expenses, budgets and savings goals at a glance.', es: 'Ingresos, gastos, presupuestos y metas de ahorro de un vistazo.' } },
    ],
    mobile: {
      image: '/projects/fleurie/today-mobile.jpg',
      copy: { en: 'Today adapts to the phone, and Fleurie can be installed as an app.', es: 'Hoy se adapta al teléfono, y Fleurie se puede instalar como app.' },
    },
    quote: { en: 'A more organized & happier me.', es: 'Una versión de mí más organizada y feliz.' },
    takeaways: [
      { en: 'Read saved data before writing', es: 'Leer lo guardado antes de escribir' },
      { en: 'Store layouts, not screenshots', es: 'Guardar composiciones, no capturas' },
      { en: 'Local data needs clear limits', es: 'Los datos locales necesitan límites claros' },
      { en: 'One hub, many features', es: 'Un centro, muchas funciones' },
    ],
  },
  {
    slug: 'north-haven',
    title: 'North Haven',
    theme: 'haven',
    category: 'development',
    stack: [
      { name: 'Next.js', use: { en: 'App Router, server actions and protected routes.', es: 'App Router, server actions y rutas protegidas.' } },
      { name: 'Supabase', use: { en: 'Authentication, Postgres and row-level security for private workspaces.', es: 'Autenticación, Postgres y seguridad por filas para espacios privados.' } },
      { name: 'TypeScript', use: { en: 'Strict types shared across every feature.', es: 'Tipos estrictos compartidos entre todas las funciones.' } },
      { name: 'Tailwind CSS', use: { en: 'Utility styles for the calm visual system.', es: 'Estilos utilitarios para el sistema visual sereno.' } },
      { name: 'React PDF', use: { en: 'Designed PDF exports for daily, weekly and monthly reports.', es: 'Exportación en PDF diseñada para reportes diarios, semanales y mensuales.' } },
      { name: 'Vitest & Playwright', use: { en: 'Unit tests and full browser tests in CI.', es: 'Pruebas unitarias y pruebas completas en el navegador en CI.' } },
    ],
    code: {
      file: 'foundation.sql',
      caption: {
        en: 'Row-level security in Postgres: each person can only see and change their own workspace.',
        es: 'Seguridad por filas en Postgres: cada persona solo puede ver y modificar su propio espacio de trabajo.',
      },
      lines: [
        "alter table public.profiles enable row level security;",
        "alter table public.workspaces enable row level security;",
        "-- …",
        "",
        "create policy \"profiles_select_own\"",
        "  on public.profiles for select",
        "  to authenticated",
        "  using (id = (select auth.uid()));",
        "",
        "-- …",
        "",
        "create policy \"workspaces_select_member\"",
        "  on public.workspaces for select",
        "  to authenticated",
        "  using (public.is_workspace_member(id));",
        "",
        "create policy \"workspaces_update_owner\"",
        "  on public.workspaces for update",
        "  to authenticated",
        "  using (public.is_workspace_owner(id))",
        "  with check (public.is_workspace_owner(id));",
      ],
    },
    links: { repo: githubRepo('north-haven') },
    cardDescription: {
      en: 'Calm workday planner with daily plans, an end-of-day review and reports.',
      es: 'Planner de jornada laboral con plan diario, cierre del día y reportes.',
    },
    description: {
      before: { en: 'A desktop workday planner that separates the full inventory from ', es: 'Un planner de jornada laboral que separa el inventario completo del plan de ' },
      emphasis: { en: "today's", es: 'hoy' },
      after: { en: ' plan.', es: '.' },
    },
    role: [{ en: 'Product Designer', es: 'Diseñadora de producto' }, { en: 'Full-stack Developer', es: 'Desarrolladora full-stack' }],
    timeline: [{ en: 'Jul – Sep 2026', es: 'Jul – sep 2026' }, { en: 'Personal project · in progress', es: 'Proyecto personal · en curso' }],
    context: {
      en: 'Managing a large, long-lived ticket inventory across several systems means every workday starts with decisions.',
      es: 'Manejar un inventario grande de tickets en varios sistemas hace que cada jornada empiece tomando decisiones.',
    },
    challenge: {
      en: 'Separate the full inventory from the few items that deserve attention today, without losing resolved work that still needs follow-up.',
      es: 'Separar el inventario completo de lo poco que merece atención hoy, sin perder el trabajo resuelto que aún necesita seguimiento.',
    },
    goal: {
      en: 'Open North Haven and know what to do next in under ten seconds, then close each day with a plan for tomorrow.',
      es: 'Abrir North Haven y saber qué hacer en menos de diez segundos, y cerrar cada día con el plan del siguiente.',
    },
    badge: { top: { en: 'Calm over', es: 'Calma antes' }, bottom: { en: 'urgency', es: 'que urgencia' } },
    thinkingCopy: {
      en: 'Product principles that keep the workday calm.',
      es: 'Principios de producto que mantienen la jornada en calma.',
    },
    thinking: [
      { icon: 'list', title: { en: 'Today before inventory', es: 'Hoy antes que el inventario' }, description: { en: "The full list never competes with today's plan.", es: 'La lista completa nunca compite con el plan de hoy.' } },
      { icon: 'chart', title: { en: 'Deliberate planning', es: 'Planificación deliberada' }, description: { en: 'Work never rolls over silently; every item is chosen.', es: 'Nada pasa solo al día siguiente; cada tarea se elige.' } },
      { icon: 'bell', title: { en: 'Calm over urgency', es: 'Calma antes que urgencia' }, description: { en: 'Muted color, with red only for real errors.', es: 'Colores suaves y rojo solo para errores reales.' } },
      { icon: 'bolt', title: { en: 'Help without judgment', es: 'Ayuda sin juicios' }, description: { en: 'Capacity hints describe the day, never grade it.', es: 'Las alertas de carga describen el día, nunca lo califican.' } },
    ],
    process: [
      { title: { en: 'Product foundation', es: 'Base del producto' }, description: { en: 'Defined principles, goals and non-goals before designing.', es: 'Definí principios, objetivos y lo que no haría antes de diseñar.' } },
      { title: { en: 'Wireframes', es: 'Wireframes' }, description: { en: 'Low-fidelity screens for the core daily flow.', es: 'Pantallas de baja fidelidad para el flujo diario principal.' } },
      { title: { en: 'Visual system', es: 'Sistema visual' }, description: { en: 'High-fidelity screens in lavender and blush, approved before code.', es: 'Pantallas de alta fidelidad en lavanda y rosa, aprobadas antes de programar.' } },
      { title: { en: 'Phased build', es: 'Construcción por fases' }, description: { en: 'Inventory, planning, calendar and reports, each one tested.', es: 'Inventario, planificación, calendario y reportes, cada uno probado.' } },
    ],
    gallery: [
      { image: '/projects/north-haven/today.png', title: { en: 'Today', es: 'Hoy' }, description: { en: "The day's work plan, tasks and meetings, with progress at a glance.", es: 'El plan de trabajo, las tareas y las reuniones del día, con el progreso a la vista.' } },
      { image: '/projects/north-haven/plan.png', title: { en: 'Plan a day', es: 'Planificar el día' }, description: { en: 'Pick the next day’s work from the full inventory.', es: 'Elegir el trabajo del día siguiente desde el inventario completo.' } },
      { image: '/projects/north-haven/end-of-day.png', title: { en: 'End of Day', es: 'Cierre del día' }, description: { en: 'A guided ritual to log new tickets, review follow-ups and prepare tomorrow.', es: 'Un cierre guiado para registrar tickets, revisar pendientes y preparar el día siguiente.' } },
      { image: '/projects/north-haven/insights.png', title: { en: 'Insights', es: 'Insights' }, description: { en: 'Monthly patterns built from actual work, with report exports.', es: 'Patrones del mes basados en el trabajo real, con exportación de reportes.' } },
    ],
    quote: {
      en: 'Open North Haven and know what to do next in less than ten seconds.',
      es: 'Abrir North Haven y saber qué hacer en menos de diez segundos.',
    },
    takeaways: [
      { en: 'Decide before designing', es: 'Decidir antes de diseñar' },
      { en: 'Security from the first table', es: 'Seguridad desde la primera tabla' },
      { en: 'Calm needs restraint', es: 'La calma necesita contención' },
      { en: 'Test the whole path', es: 'Probar el recorrido completo' },
    ],
  },
  {
    slug: 'novatech',
    title: 'NovaTech Solutions',
    theme: 'novatech',
    category: 'development',
    stack: [
      { name: 'HTML', use: { en: 'Two pages: the company site and the EcoWash client case.', es: 'Dos páginas: el sitio de la empresa y el caso del cliente EcoWash.' } },
      { name: 'CSS', use: { en: 'Dark visual system, cards and section layouts.', es: 'Sistema visual oscuro, tarjetas y composición por secciones.' } },
      { name: 'JavaScript', use: { en: 'Step-by-step diagnostic form, case tabs and scroll reveals.', es: 'Formulario de diagnóstico por pasos, pestañas del caso y animaciones al hacer scroll.' } },
      { name: 'Vercel', use: { en: 'Hosting for the live site.', es: 'Hosting del sitio publicado.' } },
    ],
    code: {
      file: 'app.js',
      caption: {
        en: 'The diagnostic matches the main need to a recommendation and a suggested plan, without leaving the page.',
        es: 'El diagnóstico relaciona la necesidad principal con una recomendación y un plan sugerido, sin salir de la página.',
      },
      lines: [
        "diagnosticForm?.addEventListener('submit', (event) => {",
        "  event.preventDefault();",
        "  if (!validateCurrentStep()) return;",
        "  const data = new FormData(diagnosticForm);",
        "  const recommendation = recommendations[data.get('need')] || recommendations.unknown;",
        "  const selectedPlan = data.get('selectedPlan');",
        "  document.querySelector('[data-result-title]').textContent = recommendation.title;",
        "  document.querySelector('[data-result-copy]').textContent = recommendation.copy;",
        "  document.querySelector('[data-result-plan]').textContent = selectedPlan || recommendation.plan;",
        "  steps.forEach((step) => step.classList.remove('active'));",
        "  result.classList.add('active');",
        "  if (progress) progress.style.width = '100%';",
        "  result.focus();",
        "});",
      ],
    },
    links: { live: 'https://novatech-solutions-microeconomia.vercel.app', repo: githubRepo('novatech-solutions-microeconomia') },
    cardDescription: {
      en: 'Company site for a microeconomics final project, with an interactive diagnostic.',
      es: 'Sitio corporativo para un proyecto final de microeconomía, con diagnóstico interactivo.',
    },
    description: {
      before: { en: 'A company site that turns a microeconomics project into a ', es: 'Un sitio corporativo que convierte un proyecto de microeconomía en una propuesta ' },
      emphasis: { en: 'realistic', es: 'realista' },
      after: { en: ' business proposal.', es: '.' },
    },
    role: [{ en: 'Web Developer', es: 'Desarrolladora web' }],
    timeline: [{ en: '2026', es: '2026' }, { en: 'Academic team project', es: 'Proyecto académico en equipo' }],
    context: {
      en: 'Final applied project for the Microeconomics course at Universidad Mariano Gálvez de Guatemala.',
      es: 'Proyecto final aplicado del curso de Microeconomía en la Universidad Mariano Gálvez de Guatemala.',
    },
    challenge: {
      en: 'Present a business proposal, its technical analysis and its economic model in a way anyone could explore.',
      es: 'Presentar una propuesta de negocio, su análisis técnico y su modelo económico de forma que cualquiera pudiera explorarlos.',
    },
    goal: {
      en: 'A site for NovaTech Solutions with services, plans, an interactive diagnostic and an applied client case.',
      es: 'Un sitio para NovaTech Solutions con servicios, planes, un diagnóstico interactivo y un caso aplicado.',
    },
    badge: { top: { en: 'Economics', es: 'Economía' }, bottom: { en: 'meets code', es: 'hecha código' } },
    thinkingCopy: {
      en: 'Choices that make an academic proposal feel real.',
      es: 'Decisiones para que una propuesta académica se sienta real.',
    },
    thinking: [
      { icon: 'list', title: { en: 'Built for small businesses', es: 'Pensado para negocios pequeños' }, description: { en: 'Six services sized for micro and small businesses.', es: 'Seis servicios a la medida de micro y pequeños negocios.' } },
      { icon: 'chart', title: { en: 'Diagnose first', es: 'Primero, diagnosticar' }, description: { en: 'A short form suggests where each business should start.', es: 'Un formulario breve sugiere por dónde empezar.' } },
      { icon: 'bolt', title: { en: 'Clear prices', es: 'Precios claros' }, description: { en: 'Three plans with reference prices in quetzales.', es: 'Tres planes con precios de referencia en quetzales.' } },
      { icon: 'bell', title: { en: 'Honest about scope', es: 'Honestidad sobre el alcance' }, description: { en: 'Notes make clear that prices and scenarios are academic.', es: 'Notas que aclaran que los precios y escenarios son académicos.' } },
    ],
    process: [
      { title: { en: 'Research', es: 'Investigación' }, description: { en: 'Exploratory research, technical analysis and economic scenarios.', es: 'Investigación exploratoria, análisis técnico y escenarios económicos.' } },
      { title: { en: 'Content structure', es: 'Estructura del contenido' }, description: { en: 'Company, services, plans and process in one page.', es: 'Empresa, servicios, planes y proceso en una sola página.' } },
      { title: { en: 'Interactive diagnostic', es: 'Diagnóstico interactivo' }, description: { en: 'A step-by-step form that recommends a plan.', es: 'Un formulario por pasos que recomienda un plan.' } },
      { title: { en: 'Applied case', es: 'Caso aplicado' }, description: { en: 'A client panel for EcoWash to show the service in action.', es: 'Un panel de cliente para EcoWash que muestra el servicio en acción.' } },
    ],
    gallery: [
      { image: '/projects/novatech/project.jpg', title: { en: 'Final project', es: 'Proyecto final' }, description: { en: 'The academic introduction: course, university and the proposal in brief.', es: 'La presentación académica: curso, universidad y la propuesta en breve.' } },
      { image: '/projects/novatech/company.jpg', title: { en: 'Company site', es: 'Sitio de la empresa' }, description: { en: "NovaTech's promise for small businesses, with a call to request a diagnostic.", es: 'La propuesta de NovaTech para negocios pequeños, con la opción de pedir un diagnóstico.' } },
      { image: '/projects/novatech/plans.jpg', title: { en: 'Plans', es: 'Planes' }, description: { en: 'Three proposed plans with reference prices.', es: 'Tres planes propuestos con precios de referencia.' } },
      { image: '/projects/novatech/ecowash.jpg', title: { en: 'EcoWash case', es: 'Caso EcoWash' }, description: { en: 'A demo client panel with progress, findings and next steps.', es: 'Un panel de cliente de muestra con avance, hallazgos y próximos pasos.' } },
    ],
    mobile: {
      image: '/projects/novatech/home-mobile.jpg',
      copy: { en: 'The site adapts to the phone, with a compact menu and full-width buttons.', es: 'El sitio se adapta al teléfono, con un menú compacto y botones a todo el ancho.' },
    },
    quote: { en: 'Your business moves forward. So does your technology.', es: 'Tu negocio avanza. Tu tecnología también.' },
    takeaways: [
      { en: 'Interfaces make analysis tangible', es: 'Una interfaz vuelve tangible el análisis' },
      { en: 'Recommend, don’t overwhelm', es: 'Recomendar sin abrumar' },
      { en: 'Plain HTML, CSS and JS go far', es: 'HTML, CSS y JS bastan para mucho' },
      { en: 'Be honest about scope', es: 'Ser honesta con el alcance' },
    ],
  },
  {
    slug: 'dev-log',
    title: "Sunny's Dev Log",
    theme: 'devlog',
    category: 'development',
    stack: [
      { name: 'HTML', use: { en: 'Folder tabs, the notes board and the snippet notebook.', es: 'Las pestañas tipo carpeta, el tablero de notas y la libreta de snippets.' } },
      { name: 'CSS', use: { en: 'Scrapbook styling and a layout that adapts to small screens.', es: 'Estilo de scrapbook y un diseño que se adapta a pantallas pequeñas.' } },
      { name: 'JavaScript', use: { en: 'Renders notes and snippets from data files, with search, categories and pagination.', es: 'Muestra notas y snippets desde archivos de datos, con búsqueda, categorías y paginación.' } },
      { name: 'GitHub Pages', use: { en: 'Free hosting straight from the repository.', es: 'Hosting gratuito directo desde el repositorio.' } },
    ],
    code: {
      file: 'script.js',
      caption: {
        en: 'Notes are filtered by folder and by the search text before they are drawn on the page.',
        es: 'Las notas se filtran por carpeta y por el texto de búsqueda antes de mostrarse en la página.',
      },
      lines: [
        "function renderNotes(category = \"all\") {",
        "  currentCategory = category;",
        "",
        "  const categoryNotes =",
        "    category === \"all\"",
        "      ? notes",
        "      : notes.filter((note) => note.category === category);",
        "",
        "  const filteredNotes = categoryNotes.filter((note) => {",
        "    const searchText = currentSearch.toLowerCase();",
        "",
        "    const noteContent = `",
        "      ${note.title}",
        "      ${note.problem}",
        "      ${note.fix}",
        "      ${note.lesson}",
        "      ${note.categoryLabel}",
        "      ${note.tags.join(\" \")}",
        "    `.toLowerCase();",
        "",
        "    return noteContent.includes(searchText);",
        "  });",
        "",
        "  // …",
      ],
    },
    links: { live: 'https://sunnysideup-webdev.github.io/sunny-dev-log/', repo: githubRepo('sunny-dev-log') },
    cardDescription: {
      en: 'Debugging journal with notes, reusable snippets, search and pagination.',
      es: 'Diario de debugging con notas, snippets reutilizables, búsqueda y paginación.',
    },
    description: {
      before: { en: 'A personal journal that turns bugs and fixes into ', es: 'Un diario personal que convierte bugs y soluciones en ' },
      emphasis: { en: 'lessons', es: 'lecciones' },
      after: { en: ' I can reuse.', es: ' que puedo reutilizar.' },
    },
    role: [frontendDeveloper],
    timeline: [{ en: 'June 2026', es: 'Junio 2026' }, personalProject],
    context: {
      en: 'Fixes and lessons kept ending up scattered across chats, notes and memory.',
      es: 'Las soluciones y lecciones terminaban dispersas entre chats, notas y memoria.',
    },
    challenge: {
      en: 'Make a static page feel like a small app, with categories, search and pagination.',
      es: 'Lograr que una página estática se sintiera como una pequeña app, con categorías, búsqueda y paginación.',
    },
    goal: {
      en: 'Turn everyday coding mistakes into useful documentation to come back to.',
      es: 'Convertir los errores de programación del día a día en documentación útil para consultar después.',
    },
    badge: { top: { en: 'Bugs into', es: 'Bugs que' }, bottom: { en: 'lessons', es: 'enseñan' } },
    thinkingCopy: {
      en: 'Decisions that make a static page feel like an app.',
      es: 'Decisiones para que una página estática se sienta como una app.',
    },
    thinking: [
      { icon: 'list', title: { en: 'Problem, fix, lesson', es: 'Problema, solución, lección' }, description: { en: 'Every note keeps the same three parts.', es: 'Cada nota conserva las mismas tres partes.' } },
      { icon: 'bolt', title: { en: 'Find it fast', es: 'Encontrarlo rápido' }, description: { en: 'Search plus folder tabs by category.', es: 'Búsqueda y pestañas tipo carpeta por categoría.' } },
      { icon: 'chart', title: { en: 'Data apart from markup', es: 'Datos separados del HTML' }, description: { en: 'Notes and snippets live in their own files.', es: 'Las notas y los snippets viven en sus propios archivos.' } },
      { icon: 'bell', title: { en: 'Friendly empty states', es: 'Estados vacíos amables' }, description: { en: 'A clear message when a search finds nothing.', es: 'Un mensaje claro cuando la búsqueda no encuentra nada.' } },
    ],
    process: [
      { title: { en: 'Real notes', es: 'Notas reales' }, description: { en: 'Gathered actual bugs, fixes and lessons from my work.', es: 'Reuní bugs, soluciones y lecciones reales de mi trabajo.' } },
      { title: { en: 'Data first', es: 'Primero los datos' }, description: { en: 'Kept notes and snippets in separate JavaScript files.', es: 'Separé las notas y los snippets en archivos JavaScript.' } },
      { title: { en: 'Dynamic rendering', es: 'Renderizado dinámico' }, description: { en: 'Cards, filters and pagination drawn with JavaScript.', es: 'Tarjetas, filtros y paginación generados con JavaScript.' } },
      { title: { en: 'Responsive & deploy', es: 'Responsive y publicación' }, description: { en: 'Adjusted for small screens and published on GitHub Pages.', es: 'Ajusté para pantallas pequeñas y publiqué en GitHub Pages.' } },
    ],
    gallery: [
      { image: '/projects/dev-log/home.jpg', title: { en: 'Notes folder', es: 'Carpeta de notas' }, description: { en: 'Folder tabs by category and a search bar for every note.', es: 'Pestañas por categoría y una barra para buscar entre las notas.' } },
      { image: '/projects/dev-log/notes.jpg', title: { en: 'Debug notes', es: 'Notas de debugging' }, description: { en: 'Each case records the problem, the fix and the lesson.', es: 'Cada caso registra el problema, la solución y la lección.' } },
      { image: '/projects/dev-log/snippets.jpg', title: { en: 'Snippet notebook', es: 'Libreta de snippets' }, description: { en: 'Reusable code pieces with search and pagination.', es: 'Fragmentos de código reutilizables con búsqueda y paginación.' } },
    ],
    mobile: {
      image: '/projects/dev-log/home-mobile.jpg',
      copy: { en: 'The journal keeps its personality on small screens.', es: 'El diario conserva su personalidad en pantallas pequeñas.' },
    },
    quote: {
      en: 'JavaScript can make a static page feel like a small app.',
      es: 'JavaScript puede hacer que una página estática se sienta como una pequeña app.',
    },
    takeaways: [
      { en: 'Separate data from HTML', es: 'Separar los datos del HTML' },
      { en: 'Render content dynamically', es: 'Renderizar contenido dinámico' },
      { en: 'Filter by category and search', es: 'Filtrar por categoría y búsqueda' },
      { en: 'Pagination logic', es: 'Lógica de paginación' },
    ],
  },
]

function localize(project: ProjectSource, locale: Locale): ProjectCase {
  const t = (text: Localized) => text[locale]
  const details = project.category === 'design'
    ? {
      category: project.category,
      tools: project.tools,
      palette: project.palette.map((color) => ({ hex: color.hex, name: t(color.name) })),
      typography: project.typography.map((type) => ({ family: type.family, font: type.font, role: t(type.role) })),
    }
    : {
      category: project.category,
      tools: project.stack.map((tool) => tool.name),
      stack: project.stack.map((tool) => ({ name: tool.name, use: t(tool.use) })),
      code: { file: project.code.file, lines: project.code.lines, caption: t(project.code.caption) },
    }
  const gallery = project.gallery.map((item) => {
    const text = { title: t(item.title), description: t(item.description) }
    return 'image' in item ? { image: item.image, ...text } : { screen: item.screen, ...text }
  })
  const first = project.gallery[0]
  const firstVisual: Visual = 'image' in first ? { image: first.image } : { screen: first.screen }

  return {
    ...details,
    slug: project.slug,
    title: project.title,
    theme: project.theme,
    links: project.links,
    cardDescription: t(project.cardDescription),
    description: { before: t(project.description.before), emphasis: t(project.description.emphasis), after: t(project.description.after) },
    role: project.role.map(t),
    timeline: project.timeline.map(t),
    context: t(project.context),
    challenge: t(project.challenge),
    goal: t(project.goal),
    badge: { top: t(project.badge.top), bottom: t(project.badge.bottom) },
    thinkingCopy: t(project.thinkingCopy),
    thinking: project.thinking.map((item) => ({ icon: item.icon, title: t(item.title), description: t(item.description) })),
    process: project.process.map((item) => ({ title: t(item.title), description: t(item.description) })),
    gallery,
    mobile: project.mobile && {
      copy: t(project.mobile.copy),
      visual: project.mobile.image ? { image: project.mobile.image } : firstVisual,
    },
    quote: t(project.quote),
    takeaways: project.takeaways.map(t),
  }
}

export const projectSlugs = projects.map((project) => project.slug)

export function getProjects(locale: Locale) {
  return projects.map((project) => localize(project, locale))
}

export function getProjectsByCategory(category: ProjectCategory, locale: Locale) {
  return getProjects(locale).filter((project) => project.category === category)
}

export function getProjectCase(slug: string, locale: Locale = 'en') {
  const project = projects.find((item) => item.slug === slug)
  return project ? localize(project, locale) : undefined
}
