/*
 * Every project shown on the site lives here: the home cards and the case-study pages both read
 * from this file. Each piece of text is written in English and Spanish side by side, so TypeScript
 * flags any translation that is missing.
 *
 * The four projects below are sample content. Replace them with real work when it is ready:
 * - `category`: 'design' projects show a palette and type section; 'development' projects show
 *   their stack and a code sample. The home page groups the cards by category.
 * - `tools` (design) or `stack` (development): the first three also appear as chips on the home card.
 * - `links`: add `live`, `repo` and/or `prototype` URLs; while empty the page shows "Coming soon".
 * - `gallery[n].screen`: which mock screen illustrates each item (see project-screens.tsx).
 *   The first screen is also used on the home card, the laptop and the phone; the third one
 *   appears on the tablet.
 */
import type { Locale, Localized } from '../i18n/messages'
import type { ScreenId } from './project-screens'

export type ProjectSlug = 'north-haven' | 'willow' | 'cloud-notes' | 'pixel-bloom'
export type ProjectTheme = 'haven' | 'willow' | 'cloud' | 'pixel'
export type ProjectCategory = 'design' | 'development'
/** Display order of the categories on the home page. */
export const projectCategories: ProjectCategory[] = ['design', 'development']
type FeatureIcon = 'bell' | 'list' | 'bolt' | 'chart'
type ProjectLinks = { live?: string; repo?: string; prototype?: string }
/** `font` picks how the specimen is drawn: the site's sans or serif font, or the system sans. */
type TypeFont = 'sans' | 'serif' | 'system'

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
  gallery: { title: Localized; description: Localized; screen: ScreenId }[]
  mobileCopy: Localized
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
  gallery: { title: string; description: string; screen: ScreenId }[]
  mobileCopy: string
  quote: string
  takeaways: string[]
}

const frontendDeveloper: Localized = { en: 'Frontend Developer', es: 'Desarrolladora frontend' }

const projects: ProjectSource[] = [
  {
    slug: 'north-haven',
    title: 'North Haven',
    theme: 'haven',
    category: 'design',
    tools: ['Figma', 'FigJam', 'Next.js', 'Tailwind CSS'],
    palette: [
      { hex: '#181719', name: { en: 'Night', es: 'Noche' } },
      { hex: '#FAF9FA', name: { en: 'Paper', es: 'Papel' } },
      { hex: '#B498DC', name: { en: 'Lavender', es: 'Lavanda' } },
      { hex: '#E9DCF3', name: { en: 'Mist', es: 'Bruma' } },
      { hex: '#7D58A1', name: { en: 'Plum', es: 'Ciruela' } },
    ],
    typography: [
      { family: 'DM Sans', font: 'sans', role: { en: 'Headings & interface', es: 'Títulos e interfaz' } },
      { family: 'Arial', font: 'system', role: { en: 'Data & tables', es: 'Datos y tablas' } },
    ],
    links: {},
    cardDescription: {
      en: 'Work planner that helps maintenance teams prioritize tickets and close the day with clarity.',
      es: 'Planificador de trabajo que ayuda a equipos de mantenimiento a priorizar tickets y cerrar el día con claridad.',
    },
    description: {
      before: { en: 'A work planner designed to bring calm and ', es: 'Un planificador de trabajo diseñado para aportar calma y ' },
      emphasis: { en: 'structure', es: 'estructura' },
      after: { en: ' to ticket-heavy days.', es: ' a jornadas llenas de tickets.' },
    },
    role: [{ en: 'UX/UI Designer', es: 'Diseñadora UX/UI' }, frontendDeveloper],
    timeline: [{ en: '3 weeks', es: '3 semanas' }, { en: 'Concept project', es: 'Proyecto conceptual' }],
    context: {
      en: 'Maintenance teams juggle urgent tickets, planned work, and constant interruptions — often with scattered notes and outdated tools.',
      es: 'Los equipos de mantenimiento coordinan tickets urgentes, trabajo planificado e interrupciones constantes, a menudo con notas dispersas y herramientas desactualizadas.',
    },
    challenge: {
      en: 'Existing systems felt rigid and noisy. It was hard to see what mattered, plan the day, and close the loop without extra steps.',
      es: 'Los sistemas existentes se sentían rígidos y saturados. Era difícil identificar lo importante, planificar el día y cerrar el ciclo sin pasos adicionales.',
    },
    goal: {
      en: 'Design a clean, flexible planner that helps teams prioritize with ease, act fast, and end the day with clarity and confidence.',
      es: 'Diseñar un planificador limpio y flexible que ayude a los equipos a priorizar, actuar con rapidez y terminar el día con claridad y confianza.',
    },
    badge: { top: { en: 'Made for', es: 'Creado para' }, bottom: { en: 'real workflows', es: 'flujos reales' } },
    thinkingCopy: {
      en: 'Design decisions that shape a calmer, more focused day.',
      es: 'Decisiones de diseño que crean una experiencia más serena y enfocada.',
    },
    thinking: [
      { icon: 'bell', title: { en: 'Prioritizing urgency', es: 'Priorizar la urgencia' }, description: { en: "Surface what's urgent without hiding the rest.", es: 'Mostrar lo urgente sin ocultar el resto.' } },
      { icon: 'list', title: { en: 'Today vs Inventory', es: 'Hoy frente al inventario' }, description: { en: "Keep today's plan clear, while maintaining the full backlog.", es: 'Mantener claro el plan de hoy sin perder de vista todo el trabajo pendiente.' } },
      { icon: 'bolt', title: { en: 'Fast entry, low friction', es: 'Registro rápido, poca fricción' }, description: { en: 'Add tickets in seconds. Less typing, more doing.', es: 'Agregar tickets en segundos. Menos escritura, más acción.' } },
      { icon: 'chart', title: { en: 'Reports that close the day', es: 'Reportes para cerrar el día' }, description: { en: 'Reflect, learn, and walk into tomorrow prepared.', es: 'Revisar, aprender y llegar preparado al día siguiente.' } },
    ],
    process: [
      { title: { en: 'Research', es: 'Investigación' }, description: { en: 'Studied how maintenance teams plan, track, and close their daily work.', es: 'Estudié cómo los equipos de mantenimiento planifican, registran y cierran su trabajo diario.' } },
      { title: { en: 'User Flow', es: 'Flujo de usuario' }, description: { en: 'Mapped the path from ticket intake to daily wrap-up.', es: 'Mapeé el recorrido desde la recepción del ticket hasta el cierre diario.' } },
      { title: { en: 'Wireframes', es: 'Wireframes' }, description: { en: 'Low-fidelity layouts to test structure and hierarchy.', es: 'Diseños de baja fidelidad para probar la estructura y la jerarquía.' } },
      { title: { en: 'Iterations', es: 'Iteraciones' }, description: { en: 'Refined the flows to reduce noise and clicks.', es: 'Refiné los flujos para reducir ruido y clics.' } },
    ],
    gallery: [
      { screen: 'havenDashboard', title: { en: 'Dashboard', es: 'Panel principal' }, description: { en: "At-a-glance overview of today's work and weekly progress.", es: 'Vista rápida del trabajo de hoy y del progreso semanal.' } },
      { screen: 'havenInventory', title: { en: 'Work Inventory', es: 'Inventario de trabajo' }, description: { en: 'Filter, search, and sort the full list of open and scheduled tickets.', es: 'Filtrar, buscar y ordenar la lista completa de tickets abiertos y programados.' } },
      { screen: 'havenTicket', title: { en: 'Ticket Detail', es: 'Detalle del ticket' }, description: { en: 'Everything at your fingertips to take action without switching tools.', es: 'Todo lo necesario para actuar sin cambiar de herramienta.' } },
      { screen: 'havenReports', title: { en: 'Reports', es: 'Reportes' }, description: { en: 'Review performance, spot trends, and export with one click.', es: 'Revisar el desempeño, detectar tendencias y exportar con un clic.' } },
    ],
    mobileCopy: { en: 'Designed to stay clear and usable on any screen.', es: 'Diseñado para mantenerse claro y fácil de usar en cualquier pantalla.' },
    quote: {
      en: "Calm interfaces help people think clearly and act confidently. That's the goal. Every day.",
      es: 'Las interfaces serenas ayudan a pensar con claridad y actuar con confianza. Ese es el objetivo, cada día.',
    },
    takeaways: [
      { en: 'Designed for real workflows', es: 'Diseñado para flujos de trabajo reales' },
      { en: 'Balances overview and detail', es: 'Equilibra la visión general y el detalle' },
      { en: 'Built with scalability in mind', es: 'Creado pensando en la escalabilidad' },
      { en: 'Calm is a feature.', es: 'La calma también es una funcionalidad.' },
    ],
  },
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
    timeline: [{ en: '2 weeks', es: '2 semanas' }, { en: 'Personal project', es: 'Proyecto personal' }],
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
    mobileCopy: { en: 'A soft, readable experience that keeps its rhythm on smaller screens.', es: 'Una experiencia suave y legible que conserva su ritmo en pantallas pequeñas.' },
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
    slug: 'cloud-notes',
    title: 'Cloud Notes',
    theme: 'cloud',
    category: 'development',
    stack: [
      { name: 'React', use: { en: 'Component-based UI and editor state.', es: 'Interfaz por componentes y estado del editor.' } },
      { name: 'IndexedDB', use: { en: 'Offline storage for notes and notebooks.', es: 'Almacenamiento sin conexión de notas y cuadernos.' } },
      { name: 'CSS Modules', use: { en: 'Scoped styles without naming conflicts.', es: 'Estilos aislados sin conflictos de nombres.' } },
      { name: 'Vite', use: { en: 'Fast local development and builds.', es: 'Desarrollo local y builds rápidos.' } },
    ],
    code: {
      file: 'useAutosave.ts',
      caption: {
        en: 'Notes save themselves a moment after you stop typing, so nothing is lost offline.',
        es: 'Las notas se guardan solas un momento después de dejar de escribir, así nada se pierde sin conexión.',
      },
      lines: [
        "import { useEffect, useState } from 'react'",
        "import { saveNote, type Note } from './storage'",
        '',
        'export function useAutosave(note: Note) {',
        "  const [status, setStatus] = useState<'saved' | 'saving'>('saved')",
        '',
        '  useEffect(() => {',
        "    setStatus('saving')",
        '    const timer = setTimeout(async () => {',
        '      await saveNote({ ...note, updatedAt: Date.now() })',
        "      setStatus('saved')",
        '    }, 600)',
        '    return () => clearTimeout(timer)',
        '  }, [note])',
        '',
        '  return status',
        '}',
      ],
    },
    links: {},
    cardDescription: {
      en: 'Minimal notes app with a dreamy UI and offline support.',
      es: 'Aplicación minimalista de notas con una interfaz etérea y soporte sin conexión.',
    },
    description: {
      before: { en: 'A virtual notebook that keeps ideas ', es: 'Un cuaderno virtual que mantiene las ideas ' },
      emphasis: { en: 'organized', es: 'organizadas' },
      after: { en: ' without interrupting creative flow.', es: ' sin interrumpir el flujo creativo.' },
    },
    role: [frontendDeveloper, { en: 'Product Designer', es: 'Diseñadora de producto' }],
    timeline: [{ en: '4 weeks', es: '4 semanas' }, { en: 'Personal project', es: 'Proyecto personal' }],
    context: {
      en: 'Quick ideas, study notes, and personal lists tend to end up scattered across apps, tabs, and temporary documents.',
      es: 'Las ideas rápidas, notas de estudio y listas personales suelen terminar dispersas entre aplicaciones, pestañas y documentos temporales.',
    },
    challenge: {
      en: 'The notebook had to feel effortless while supporting structure, offline access, and enough flexibility for different kinds of notes.',
      es: 'El cuaderno debía sentirse sencillo y, al mismo tiempo, ofrecer estructura, acceso sin conexión y flexibilidad para distintos tipos de notas.',
    },
    goal: {
      en: 'Build a focused writing space where capturing, finding, and organizing thoughts feels immediate and dependable.',
      es: 'Crear un espacio de escritura enfocado donde capturar, encontrar y organizar ideas se sienta inmediato y confiable.',
    },
    badge: { top: { en: 'Ideas that', es: 'Ideas siempre' }, bottom: { en: 'stay close', es: 'a la mano' } },
    thinkingCopy: {
      en: 'Decisions that keep writing fast and ideas easy to find.',
      es: 'Decisiones que mantienen la escritura ágil y las ideas fáciles de encontrar.',
    },
    thinking: [
      { icon: 'bolt', title: { en: 'Capture instantly', es: 'Captura al instante' }, description: { en: 'Start writing before the idea disappears.', es: 'Empezar a escribir antes de que la idea desaparezca.' } },
      { icon: 'list', title: { en: 'Simple organization', es: 'Organización sencilla' }, description: { en: 'Use notebooks and tags without extra setup.', es: 'Usar cuadernos y etiquetas sin configuración adicional.' } },
      { icon: 'bell', title: { en: 'Offline by default', es: 'Sin conexión por defecto' }, description: { en: 'Keep every important note available anywhere.', es: 'Mantener cada nota importante disponible en cualquier lugar.' } },
      { icon: 'chart', title: { en: 'Find it quickly', es: 'Encuéntralo rápido' }, description: { en: 'Search across content with clear visual feedback.', es: 'Buscar en todo el contenido con una respuesta visual clara.' } },
    ],
    process: [
      { title: { en: 'Use Cases', es: 'Casos de uso' }, description: { en: 'Mapped the most common capture and retrieval habits.', es: 'Mapeé los hábitos más comunes de captura y recuperación.' } },
      { title: { en: 'Information Model', es: 'Modelo de información' }, description: { en: 'Defined notebooks, notes, tags, and relationships.', es: 'Definí cuadernos, notas, etiquetas y relaciones.' } },
      { title: { en: 'Prototype', es: 'Prototipo' }, description: { en: 'Tested writing, autosave, search, and empty states.', es: 'Probé la escritura, el autoguardado, la búsqueda y los estados vacíos.' } },
      { title: { en: 'QA & Polish', es: 'QA y refinamiento' }, description: { en: 'Improved keyboard use, responsiveness, and recovery.', es: 'Mejoré el uso del teclado, la adaptación responsive y la recuperación.' } },
    ],
    gallery: [
      { screen: 'cloudToday', title: { en: 'Today', es: 'Hoy' }, description: { en: 'A focused starting point for recent and pinned notes.', es: 'Un punto de partida enfocado para notas recientes y fijadas.' } },
      { screen: 'cloudNotebooks', title: { en: 'Notebooks', es: 'Cuadernos' }, description: { en: 'Browse and organize notes with simple filters.', es: 'Explorar y organizar notas con filtros sencillos.' } },
      { screen: 'cloudEditor', title: { en: 'Editor', es: 'Editor' }, description: { en: 'A distraction-light writing experience with autosave.', es: 'Una experiencia de escritura con pocas distracciones y autoguardado.' } },
      { screen: 'cloudSearch', title: { en: 'Search', es: 'Búsqueda' }, description: { en: 'Fast results with useful context and highlighting.', es: 'Resultados rápidos con contexto útil y resaltado.' } },
    ],
    mobileCopy: { en: 'Every core note-taking action remains reachable with one hand.', es: 'Todas las acciones principales permanecen al alcance de una mano.' },
    quote: {
      en: 'Good tools should make ideas feel easier to hold onto, not harder to organize.',
      es: 'Las buenas herramientas deben facilitar conservar las ideas, no dificultar su organización.',
    },
    takeaways: [
      { en: 'Offline can feel seamless', es: 'El modo sin conexión puede sentirse fluido' },
      { en: 'Fast capture matters', es: 'La captura rápida importa' },
      { en: 'Empty states need guidance', es: 'Los estados vacíos necesitan orientación' },
      { en: 'Keyboard flows improve speed', es: 'Los flujos de teclado mejoran la velocidad' },
    ],
  },
  {
    slug: 'pixel-bloom',
    title: 'Pixel Bloom',
    theme: 'pixel',
    category: 'development',
    stack: [
      { name: 'HTML', use: { en: 'Semantic structure that works before any script loads.', es: 'Estructura semántica que funciona antes de cargar cualquier script.' } },
      { name: 'SCSS', use: { en: 'Mixins and tokens for the visual experiments.', es: 'Mixins y variables para los experimentos visuales.' } },
      { name: 'JavaScript', use: { en: 'Scroll-triggered animations and interactions.', es: 'Animaciones e interacciones activadas con el scroll.' } },
      { name: 'Figma', use: { en: 'Layout and motion sketches before coding.', es: 'Bocetos de composición y movimiento antes de programar.' } },
    ],
    code: {
      file: 'bloom.js',
      caption: {
        en: 'Each animation plays once when it scrolls into view, and never for people who prefer reduced motion.',
        es: 'Cada animación se reproduce una vez al entrar en pantalla, y nunca para quien prefiere reducir el movimiento.',
      },
      lines: [
        '// Bloom each element the first time it scrolls into view',
        'const observer = new IntersectionObserver((entries) => {',
        '  for (const entry of entries) {',
        '    if (!entry.isIntersecting) continue',
        "    entry.target.classList.add('is-blooming')",
        '    observer.unobserve(entry.target)',
        '  }',
        '}, { threshold: 0.4 })',
        '',
        "const motionOk = matchMedia('(prefers-reduced-motion: no-preference)').matches",
        '',
        'if (motionOk) {',
        "  document.querySelectorAll('[data-bloom]').forEach((el) => observer.observe(el))",
        '}',
      ],
    },
    links: {},
    cardDescription: {
      en: 'A creative landing page experiment with playful animations.',
      es: 'Experimento de landing page creativa con animaciones divertidas.',
    },
    description: {
      before: { en: 'A playful landing page where code and ', es: 'Una landing page divertida donde el código y la ' },
      emphasis: { en: 'creativity', es: 'creatividad' },
      after: { en: ' grow together.', es: ' crecen juntos.' },
    },
    role: [frontendDeveloper, { en: 'Creative Coder', es: 'Desarrolladora creativa' }],
    timeline: [{ en: '2 weeks', es: '2 semanas' }, { en: 'Design experiment', es: 'Experimento de diseño' }],
    context: {
      en: 'Creative development portfolios can become visually loud, making it difficult to understand the work behind the effects.',
      es: 'Los portafolios de desarrollo creativo pueden volverse visualmente saturados y dificultar la comprensión del trabajo detrás de los efectos.',
    },
    challenge: {
      en: 'The page needed a strong personality and playful interaction without sacrificing clarity, loading speed, or usability.',
      es: 'La página necesitaba una personalidad fuerte e interacciones divertidas sin sacrificar claridad, velocidad de carga ni facilidad de uso.',
    },
    goal: {
      en: 'Explore expressive frontend techniques inside a clear landing-page structure that keeps the message easy to follow.',
      es: 'Explorar técnicas frontend expresivas dentro de una estructura clara que mantenga el mensaje fácil de seguir.',
    },
    badge: { top: { en: 'Code that', es: 'Código que' }, bottom: { en: 'blooms', es: 'florece' } },
    thinkingCopy: {
      en: 'Decisions that let personality shine without losing clarity.',
      es: 'Decisiones que dejan brillar la personalidad sin perder claridad.',
    },
    thinking: [
      { icon: 'bell', title: { en: 'Playful hierarchy', es: 'Jerarquía divertida' }, description: { en: 'Let bold moments support the main message.', es: 'Permitir que los momentos llamativos apoyen el mensaje principal.' } },
      { icon: 'list', title: { en: 'Reusable experiments', es: 'Experimentos reutilizables' }, description: { en: 'Turn visual ideas into flexible components.', es: 'Convertir ideas visuales en componentes flexibles.' } },
      { icon: 'bolt', title: { en: 'Fast by design', es: 'Rápido desde el diseño' }, description: { en: 'Keep effects lightweight and responsive.', es: 'Mantener los efectos ligeros y responsive.' } },
      { icon: 'chart', title: { en: 'A clear finish', es: 'Un cierre claro' }, description: { en: 'Lead visitors toward one confident action.', es: 'Guiar a los visitantes hacia una acción clara.' } },
    ],
    process: [
      { title: { en: 'Visual References', es: 'Referencias visuales' }, description: { en: 'Collected shapes, type, motion, and color directions.', es: 'Recopilé formas, tipografías, movimiento y direcciones de color.' } },
      { title: { en: 'Interaction Map', es: 'Mapa de interacción' }, description: { en: 'Defined moments where movement adds meaning.', es: 'Definí los momentos donde el movimiento aporta significado.' } },
      { title: { en: 'Code Sketches', es: 'Bocetos de código' }, description: { en: 'Tested effects in small isolated prototypes.', es: 'Probé efectos en pequeños prototipos aislados.' } },
      { title: { en: 'Performance Pass', es: 'Revisión de rendimiento' }, description: { en: 'Reduced motion cost and checked every viewport.', es: 'Reduje el costo del movimiento y revisé cada tamaño de pantalla.' } },
    ],
    gallery: [
      { screen: 'pixelHero', title: { en: 'Hero', es: 'Hero' }, description: { en: 'A bold introduction with playful, responsive type.', es: 'Una introducción llamativa con tipografía divertida y responsive.' } },
      { screen: 'pixelExperiments', title: { en: 'Experiments', es: 'Experimentos' }, description: { en: 'A modular gallery of interactive frontend studies.', es: 'Una galería modular de ejercicios frontend interactivos.' } },
      { screen: 'pixelDetail', title: { en: 'Project Detail', es: 'Detalle del proyecto' }, description: { en: 'A focused view that explains each concept clearly.', es: 'Una vista enfocada que explica cada concepto con claridad.' } },
      { screen: 'pixelContact', title: { en: 'Contact', es: 'Contacto' }, description: { en: 'A final interaction that makes the call to action memorable.', es: 'Una interacción final que hace memorable la llamada a la acción.' } },
    ],
    mobileCopy: { en: 'The playful personality adapts without overwhelming a small screen.', es: 'La personalidad divertida se adapta sin saturar las pantallas pequeñas.' },
    quote: {
      en: 'Playfulness works best when the interface underneath it remains simple and dependable.',
      es: 'Lo divertido funciona mejor cuando la interfaz que lo sostiene sigue siendo sencilla y confiable.',
    },
    takeaways: [
      { en: 'Prototype before polishing', es: 'Prototipar antes de pulir' },
      { en: 'Performance shapes design', es: 'El rendimiento da forma al diseño' },
      { en: 'Restraint improves impact', es: 'La moderación mejora el impacto' },
      { en: 'Interaction needs purpose', es: 'La interacción necesita un propósito' },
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
    gallery: project.gallery.map((item) => ({ screen: item.screen, title: t(item.title), description: t(item.description) })),
    mobileCopy: t(project.mobileCopy),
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
