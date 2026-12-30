/*
 * Every project shown on the site lives here: the home cards and the case-study pages both read
 * from this file. Each piece of text is written in English and Spanish side by side, so TypeScript
 * flags any translation that is missing. The home page groups the cards by category and shows the
 * first two of each; the "More" button opens the full list.
 *
 * Design projects ('design') are shown as printed work:
 * - `card`: the home card picture. `prints`: two pieces laid over each other in the hero.
 * - A brand identity fills the brand system section with `logos`, `palette` and `typography`
 *   (optional), then shows `pieces`, the identity applied, two per row, or three with
 *   `piecesPerRow: 3` for small pictures.
 * - Work that spans several areas (editing, ads, print…) gives `sections` instead: the page
 *   opens with an index of the areas and shows each one with its pictures, row by row.
 * Every picture is given with its size in pixels (see `Picture`), so it is never cropped.
 *
 * Development projects ('development') are shown as screens:
 * - `stack` and `code`: what each tool was for, plus a short excerpt from the repo.
 * - `gallery`: three or four screenshots. The first one is also the home card picture and fills
 *   the laptop; the third one appears on the tablet.
 * - `mobile`: optional phone screenshot. Leave it out for desktop-only projects.
 *
 * `thinking` (the key decisions), `process`, `quote` and `takeaways` are optional: leave them out until there is something true
 * to say, and the page skips those sections.
 */
import type { Locale, Localized } from '../i18n/messages'

export type ProjectSlug = 'tokki-studio' | 'matte-studio' | 'alan-benchoam' | 'fleurie' | 'north-haven' | 'novatech' | 'dev-log'
/** Colors of the home card preview (see project-card.module.css). */
export type ProjectTheme = 'tokki' | 'matte' | 'benchoam' | 'fleurie' | 'haven' | 'novatech' | 'devlog'
export type ProjectCategory = 'design' | 'development'
/** Display order of the categories on the home page. */
export const projectCategories: ProjectCategory[] = ['design', 'development']
export type FeatureIcon =
  | 'bell' | 'list' | 'bolt' | 'chart' | 'type' | 'sparkle' | 'shapes' | 'seal'
  | 'camera' | 'layers' | 'eye' | 'pen' | 'megaphone' | 'book'
type ProjectLinks = { live?: string; repo?: string; prototype?: string }
/** A picture in public/ and its size in pixels. */
export type Picture = { src: string; width: number; height: number }
type Captioned<T> = T & { title: Localized; description: Localized }

type BrandIdentity = {
  /** Drawn side by side; `width` is the drawn width in CSS pixels. */
  logos: { picture: Picture; label: Localized; width: number }[]
  palette: string[]
  typography?: { family: string; role: Localized; specimen: Picture }[]
  piecesPerRow?: 2 | 3
  pieces: Captioned<{ picture: Picture }>[]
}

/** One area of work; `id` is its anchor in the page. */
type WorkSection = {
  id: string
  icon: FeatureIcon
  title: Localized
  description: Localized
  /** Pictures in a row share one height, at most `rowHeight` CSS pixels (540 by default). */
  rowHeight?: number
  rows: { picture: Picture; caption: Localized }[][]
}

type DesignDetails = {
  category: 'design'
  tools: string[]
  deliverables: Localized[]
  card: string
  prints: { front: Picture; back: Picture }
} & (BrandIdentity | { sections: WorkSection[] })

type DevelopmentDetails = {
  category: 'development'
  stack: { name: string; use: Localized }[]
  code: { file: string; lines: string[]; caption: Localized }
  links: ProjectLinks
  gallery: Captioned<{ image: string }>[]
  mobile?: { copy: Localized; image: string }
}

type ProjectSource = (DesignDetails | DevelopmentDetails) & {
  slug: ProjectSlug
  title: string
  theme: ProjectTheme
  cardDescription: Localized
  description: { before: Localized; emphasis: Localized; after: Localized }
  role: Localized[]
  timeline: Localized[]
  context: Localized
  challenge: Localized
  goal: Localized
  badge: { top: Localized; bottom: Localized }
  thinkingCopy?: Localized
  thinking?: { title: Localized; description: Localized; icon: FeatureIcon }[]
  process?: { title: Localized; description: Localized }[]
  quote?: Localized
  takeaways?: Localized[]
}

type Caption = { title: string; description: string }

/** A project with every text already resolved to one language. */
export type ProjectCase = (
  | {
    category: 'design'
    deliverables: string[]
    prints: { front: Picture; back: Picture }
    /** Set for a brand identity. */
    brand?: {
      logos: { picture: Picture; label: string; width: number }[]
      palette: string[]
      typography?: { family: string; role: string; specimen: Picture }[]
      piecesPerRow: 2 | 3
      pieces: ({ picture: Picture } & Caption)[]
    }
    /** Set instead of `brand` for work that spans several areas. */
    sections?: ({ id: string; icon: FeatureIcon; rowHeight: number; rows: { picture: Picture; caption: string }[][] } & Caption)[]
  }
  | {
    category: 'development'
    stack: { name: string; use: string }[]
    code: { file: string; lines: string[]; caption: string }
    links: ProjectLinks
    gallery: ({ image: string } & Caption)[]
    mobile?: { copy: string; image: string }
  }
) & {
  slug: ProjectSlug
  title: string
  theme: ProjectTheme
  /** Tool names for the home chips and the hero; for development projects, the stack names. */
  tools: string[]
  /** The home card picture. */
  cover: string
  cardDescription: string
  description: { before: string; emphasis: string; after: string }
  role: string[]
  timeline: string[]
  context: string
  challenge: string
  goal: string
  badge: { top: string; bottom: string }
  thinkingCopy?: string
  thinking?: { title: string; description: string; icon: FeatureIcon }[]
  process?: Caption[]
  quote?: string
  takeaways?: string[]
}

const frontendDeveloper: Localized = { en: 'Frontend Developer', es: 'Desarrolladora frontend' }
const personalProject: Localized = { en: 'Personal project', es: 'Proyecto personal' }
const githubRepo = (name: string) => `https://github.com/SunnySideUp-webdev/${name}`
const picture = (slug: ProjectSlug) => (file: string, width: number, height: number): Picture => ({ src: `/projects/${slug}/${file}`, width, height })
const tokki = picture('tokki-studio')
const matte = picture('matte-studio')
const benchoam = picture('alan-benchoam')

const projects: ProjectSource[] = [
  {
    slug: 'tokki-studio',
    title: 'Tokki Studio',
    theme: 'tokki',
    category: 'design',
    tools: ['Illustrator', 'Photoshop'],
    deliverables: [
      { en: 'Symbol & logo', es: 'Símbolo y logo' },
      { en: 'Brand colors', es: 'Colores de marca' },
      { en: 'Merch & stationery', es: 'Merch y papelería' },
    ],
    card: tokki('stationery.jpg', 681, 309).src,
    prints: { front: tokki('mark.jpg', 1024, 1024), back: tokki('card.jpg', 336, 360) },
    // The lockups are cut from the mockups, so they are drawn small.
    logos: [
      { picture: tokki('mark.jpg', 1024, 1024), label: { en: 'Symbol', es: 'Símbolo' }, width: 230 },
      { picture: tokki('lockup-positive.jpg', 190, 212), label: { en: 'Positive', es: 'Positivo' }, width: 190 },
      { picture: tokki('lockup-negative.jpg', 160, 196), label: { en: 'Negative', es: 'Negativo' }, width: 170 },
    ],
    // Approximate: sampled from flat areas of the mockups (the logo file for the black).
    palette: ['#000000', '#FFFFFF', '#D0BAE8', '#9E74B9', '#E3CBD2'],
    typography: [
      { family: 'Poppins Bold', role: { en: 'The TOKKI STUDIO wordmark', es: 'El nombre TOKKI STUDIO' }, specimen: tokki('type-poppins.jpg', 444, 204) },
    ],
    cardDescription: {
      en: 'My personal brand: a bunny symbol in black, white and lilac, applied to merch and stationery.',
      es: 'Mi marca personal: un conejo en negro, blanco y lila, aplicado a merch y papelería.',
    },
    description: {
      before: { en: 'My personal brand: a ', es: 'Mi marca personal: un ' },
      emphasis: { en: 'bunny', es: 'conejo' },
      after: { en: ' that signs my work as a designer and developer.', es: ' que firma mi trabajo como diseñadora y desarrolladora.' },
    },
    role: [{ en: 'Brand Designer', es: 'Diseñadora de marca' }],
    timeline: [{ en: '2026', es: '2026' }, { en: 'Personal brand', es: 'Marca personal' }],
    context: {
      en: 'Tokki Studio is the name I use to present and sign my work as a designer and developer. Tokki (토끼) means "rabbit" in Korean.',
      es: 'Tokki Studio es el nombre con el que presento y firmo mi trabajo como diseñadora y desarrolladora. Tokki (토끼) significa "conejo" en coreano.',
    },
    challenge: {
      en: 'Create a symbol simple enough to stay recognizable at any size, from a pin to a T-shirt.',
      es: 'Crear un símbolo lo bastante simple para reconocerse en cualquier tamaño, desde un pin hasta una camiseta.',
    },
    goal: {
      en: 'A bunny symbol and a name that work in positive and negative, with a short palette of black, white and lilac.',
      es: 'Un símbolo y un nombre que funcionen en positivo y en negativo, con una paleta corta de negro, blanco y lila.',
    },
    badge: { top: { en: 'tokki', es: 'tokki' }, bottom: { en: 'studio', es: 'studio' } },
    thinkingCopy: {
      en: 'The choices that make the bunny recognizable.',
      es: 'Las decisiones que hacen reconocible al conejo.',
    },
    thinking: [
      { icon: 'shapes', title: { en: 'A simple silhouette', es: 'Una silueta simple' }, description: { en: 'Long ears and a round face, drawn as one solid shape.', es: 'Orejas largas y una cara redonda, en una sola forma sólida.' } },
      { icon: 'sparkle', title: { en: 'Features in negative space', es: 'Rasgos en negativo' }, description: { en: 'The eyes and the nose are cut out of the black.', es: 'Los ojos y la nariz se recortan del negro.' } },
      { icon: 'seal', title: { en: 'Positive and negative', es: 'Positivo y negativo' }, description: { en: 'It works in black on light colors and in white on black.', es: 'Funciona en negro sobre colores claros y en blanco sobre negro.' } },
      { icon: 'type', title: { en: 'A bold name', es: 'Un nombre con peso' }, description: { en: 'TOKKI STUDIO is set in Poppins Bold capitals under the symbol.', es: 'TOKKI STUDIO va en mayúsculas de Poppins Bold, bajo el símbolo.' } },
    ],
    piecesPerRow: 3,
    pieces: [
      { picture: tokki('card.jpg', 336, 360), title: { en: 'Business card', es: 'Tarjeta de presentación' }, description: { en: 'Black, with the symbol and the name in white.', es: 'Negra, con el símbolo y el nombre en blanco.' } },
      { picture: tokki('tshirt.jpg', 339, 528), title: { en: 'T-shirt', es: 'Camiseta' }, description: { en: 'The logo in white on black.', es: 'El logo en blanco sobre negro.' } },
      { picture: tokki('pins.jpg', 335, 384), title: { en: 'Pins', es: 'Pines' }, description: { en: 'Black and lilac pins with the name.', es: 'Pines en negro y lila con el nombre.' } },
      { picture: tokki('notebook.jpg', 336, 401), title: { en: 'Notebook', es: 'Cuaderno' }, description: { en: 'A white cover with the full logo.', es: 'Una portada blanca con el logo completo.' } },
      { picture: tokki('mug.jpg', 335, 312), title: { en: 'Mug', es: 'Taza' }, description: { en: 'The negative version, white on black.', es: 'La versión en negativo, blanco sobre negro.' } },
      { picture: tokki('tote.jpg', 336, 444), title: { en: 'Tote bag', es: 'Bolsa de tela' }, description: { en: 'The black logo on light pink.', es: 'El logo negro sobre rosa claro.' } },
      { picture: tokki('phone.jpg', 339, 402), title: { en: 'Phone wallpaper', es: 'Fondo de pantalla' }, description: { en: 'The logo on the brand lilac.', es: 'El logo sobre el lila de la marca.' } },
      { picture: tokki('letterhead.jpg', 335, 415), title: { en: 'Letterhead', es: 'Hoja membretada' }, description: { en: 'A small logo in the header.', es: 'El logo pequeño en el encabezado.' } },
      { picture: tokki('cup.jpg', 335, 379), title: { en: 'Coffee cup', es: 'Vaso de café' }, description: { en: 'Lilac stripes and the black logo.', es: 'Franjas lilas y el logo en negro.' } },
    ],
  },
  {
    slug: 'matte-studio',
    title: 'Matte Studio',
    theme: 'matte',
    category: 'design',
    tools: ['Illustrator', 'Photoshop'],
    deliverables: [
      { en: 'Logo & variations', es: 'Logo y variantes' },
      { en: 'Palette & typography', es: 'Paleta y tipografía' },
      { en: 'Stationery & packaging', es: 'Papelería y empaque' },
    ],
    card: matte('cover.jpg', 1236, 1600).src,
    prints: { front: matte('cover.jpg', 1236, 1600), back: matte('monogram.jpg', 1600, 1600) },
    logos: [
      { picture: matte('logo-main.jpg', 330, 150), label: { en: 'Main logo', es: 'Logo principal' }, width: 300 },
      { picture: matte('logos-alt.jpg', 676, 152), label: { en: 'Alternate logos', es: 'Logos alternativos' }, width: 560 },
    ],
    // Sampled from the brand board, in its order.
    palette: [
      '#5A516F', '#E59D85', '#C3D6D5', '#D9DAE4', '#BDB1C0', '#E89C26', '#EDDDD3', '#E1ABC5',
      '#E6B7A7', '#D0E1D1', '#CDBFD7', '#E5AD3E', '#B1BF6C', '#CAB4C1', '#E39064',
    ],
    typography: [
      { family: 'Gishella Morely', role: { en: 'Logotype and titles', es: 'Logotipo y títulos' }, specimen: matte('type-gishella.jpg', 340, 104) },
      { family: 'Louis George Café Light', role: { en: 'Tagline, contact details and supporting text', es: 'Lema, datos de contacto y textos de apoyo' }, specimen: matte('type-louis.jpg', 380, 106) },
    ],
    cardDescription: {
      en: 'Brand identity concept for a nail & beauty studio: logo, palette and stationery.',
      es: 'Concepto de identidad para un estudio de uñas y belleza: logo, paleta y papelería.',
    },
    description: {
      before: { en: 'A brand identity for a nail & beauty studio that feels ', es: 'Una identidad para un estudio de uñas y belleza que se siente ' },
      emphasis: { en: 'elegant', es: 'elegante' },
      after: { en: ' and playful at once.', es: ' y juguetona a la vez.' },
    },
    role: [{ en: 'Brand Designer', es: 'Diseñadora de marca' }],
    timeline: [{ en: '2023', es: '2023' }, { en: 'Personal concept', es: 'Concepto personal' }],
    context: {
      en: 'Matte Studio is a fictional nail & beauty studio I created as a personal project, to design a complete identity.',
      es: 'Matte Studio es un estudio de uñas y belleza ficticio que creé como proyecto personal, para diseñar una identidad completa.',
    },
    challenge: {
      en: 'Make a small beauty studio look polished and memorable, with a system that works from a business card to an appointment book.',
      es: 'Lograr que un estudio de belleza pequeño se vea cuidado y memorable, con un sistema que funcione desde una tarjeta hasta una agenda de citas.',
    },
    goal: {
      en: 'A flexible identity: a main logo with variations, a shared palette and type pairing, and pieces ready to print.',
      es: 'Una identidad flexible: un logo principal con variantes, una paleta y un par tipográfico compartidos, y piezas listas para imprimir.',
    },
    badge: { top: { en: 'nails &', es: 'nails &' }, bottom: { en: 'beauty', es: 'beauty' } },
    thinkingCopy: {
      en: 'The choices that give the brand its personality.',
      es: 'Las decisiones que le dan personalidad a la marca.',
    },
    thinking: [
      { icon: 'type', title: { en: 'A serif with presence', es: 'Una serif con presencia' }, description: { en: 'High-contrast letters make the name feel elegant.', es: 'Letras de alto contraste que hacen que el nombre se sienta elegante.' } },
      { icon: 'sparkle', title: { en: 'Sparkles as a signature', es: 'Destellos como firma' }, description: { en: 'Two small stars add shine to the logo and the monogram.', es: 'Dos pequeños destellos dan brillo al logo y al monograma.' } },
      { icon: 'shapes', title: { en: 'Organic shapes', es: 'Formas orgánicas' }, description: { en: 'A pattern of soft shapes in the palette colors ties every piece together.', es: 'Un patrón de formas suaves con los colores de la paleta une todas las piezas.' } },
      { icon: 'seal', title: { en: 'A logo for every size', es: 'Un logo para cada tamaño' }, description: { en: "The M monogram and a round seal work where the full name doesn't fit.", es: 'El monograma M y un sello circular funcionan donde el nombre completo no cabe.' } },
    ],
    pieces: [
      { picture: matte('business-cards.jpg', 1600, 1202), title: { en: 'Business cards', es: 'Tarjetas de presentación' }, description: { en: 'The logo on one side; contact details and the round seal on the other.', es: 'El logo de un lado; los datos de contacto y el sello circular del otro.' } },
      { picture: matte('bag.jpg', 1600, 1600), title: { en: 'Bag & tag', es: 'Bolsa y etiqueta' }, description: { en: 'A lilac bag with the logo and a hang tag with the seal.', es: 'Una bolsa lila con el logo y una etiqueta colgante con el sello.' } },
      { picture: matte('monogram.jpg', 1600, 1600), title: { en: 'Monogram', es: 'Monograma' }, description: { en: 'The M with its sparkles over the brand pattern.', es: 'La M con sus destellos sobre el patrón de la marca.' } },
      { picture: matte('agenda.jpg', 1600, 1200), title: { en: 'Appointment book', es: 'Agenda de citas' }, description: { en: 'Daily pages with columns for time, client and technician.', es: 'Páginas diarias con columnas para hora, cliente y técnica.' } },
    ],
  },
  {
    slug: 'alan-benchoam',
    title: 'Alan Benchoam Photography',
    theme: 'benchoam',
    category: 'design',
    tools: ['Photoshop'],
    deliverables: [
      { en: 'RAW & eye photo editing', es: 'Edición RAW y de ojos' },
      { en: 'Composites', es: 'Montajes' },
      { en: 'Logo, ads & editorial', es: 'Logo, publicidad y editorial' },
    ],
    card: benchoam('door-vendor.jpg', 1280, 1054).src,
    prints: { front: benchoam('irises-four.jpg', 1280, 1280), back: benchoam('red-wall.jpg', 1090, 725) },
    cardDescription: {
      en: 'Photo editing and design for a photographer: RAW edits, composites, iris portraits, ads and price lists.',
      es: 'Edición de fotografía y diseño para un fotógrafo: edición RAW, montajes, retratos de iris, publicidad y listas de precios.',
    },
    description: {
      before: { en: 'Photo editing and design for a ', es: 'Edición de fotografía y diseño para un ' },
      emphasis: { en: 'photographer', es: 'fotógrafo' },
      after: { en: ', from the RAW file to ads and printed pieces.', es: ', del archivo RAW a la publicidad y las piezas impresas.' },
    },
    role: [{ en: 'Photo Editor', es: 'Editora de fotografía' }, { en: 'Graphic Designer', es: 'Diseñadora gráfica' }],
    timeline: [{ en: '2020 – 2022', es: '2020 – 2022' }],
    context: {
      en: 'Alan Benchoam is a photographer. From 2020 to 2022 I edited his photos and designed pieces for his work, including Ventanas al Alma, his line of framed prints and jewelry made from a photo of your own eye.',
      es: 'Alan Benchoam es fotógrafo. De 2020 a 2022 edité sus fotografías y diseñé piezas para su trabajo, entre ellas Ventanas al Alma, su línea de cuadros y joyas hechos a partir de una foto de tu propio ojo.',
    },
    challenge: {
      en: 'Handle very different jobs for one photographer, from retouching and composites to ads and price lists, and keep the photos at their best in all of them.',
      es: 'Resolver trabajos muy distintos para un mismo fotógrafo, del retoque y los montajes a la publicidad y las listas de precios, sin que las fotos pierdan calidad en ninguno.',
    },
    goal: {
      en: 'Photos ready to print and sell, and pieces that present his work and Ventanas al Alma clearly.',
      es: 'Fotos listas para imprimir y vender, y piezas que presenten con claridad su trabajo y Ventanas al Alma.',
    },
    badge: { top: { en: 'alan benchoam', es: 'alan benchoam' }, bottom: { en: 'photography', es: 'photography' } },
    sections: [
      {
        id: 'raw',
        icon: 'camera',
        title: { en: 'RAW editing', es: 'Edición RAW' },
        description: { en: 'Color, light and detail worked from the RAW file.', es: 'Color, luz y detalle trabajados desde el archivo RAW.' },
        rows: [
          [
            { picture: benchoam('lakeside.jpg', 1280, 968), caption: { en: 'Lakeside at sunset', es: 'Atardecer junto al lago' } },
            { picture: benchoam('red-wall.jpg', 1090, 725), caption: { en: 'Portrait against a red wall', es: 'Retrato frente a una pared roja' } },
          ],
          [
            { picture: benchoam('rider.jpg', 640, 501), caption: { en: 'Rider in traditional dress', es: 'Jinete con traje típico' } },
            { picture: benchoam('food.jpg', 1280, 853), caption: { en: 'Food photography', es: 'Fotografía de comida' } },
            { picture: benchoam('portrait-bw.jpg', 755, 683), caption: { en: 'Black-and-white portrait', es: 'Retrato en blanco y negro' } },
          ],
        ],
      },
      {
        id: 'composites',
        icon: 'layers',
        title: { en: 'Composites', es: 'Montajes' },
        description: { en: 'Several images combined into one: new scenes, collages and prints placed in a room.', es: 'Varias imágenes en una sola: escenas nuevas, collages y cuadros ambientados en un espacio.' },
        rows: [
          [
            { picture: benchoam('door-vendor.jpg', 1280, 1054), caption: { en: 'Door, vendor and sign', es: 'Puerta, vendedor y letrero' } },
            { picture: benchoam('dancers.jpg', 1280, 1137), caption: { en: 'Dancers across a triptych', es: 'Bailarines en un tríptico' } },
          ],
          [
            { picture: benchoam('door-turquoise.jpg', 1280, 497), caption: { en: 'Turquoise door', es: 'Puerta turquesa' } },
            { picture: benchoam('door-wood.jpg', 1280, 494), caption: { en: 'Wooden door', es: 'Puerta de madera' } },
          ],
          [
            { picture: benchoam('triptych-room.jpg', 782, 718), caption: { en: 'Door triptych in a room', es: 'Tríptico de puertas ambientado' } },
            { picture: benchoam('gallery-wall.jpg', 1280, 1280), caption: { en: 'Gallery wall', es: 'Pared de cuadros' } },
            { picture: benchoam('puertas-huehue.jpg', 1142, 1280), caption: { en: 'Puertas de Huehue collage', es: 'Collage Puertas de Huehue' } },
          ],
        ],
      },
      {
        id: 'eyes',
        icon: 'eye',
        title: { en: 'Eye photo editing', es: 'Edición de ojos' },
        description: { en: 'Iris photographs edited for the Ventanas al Alma prints.', es: 'Fotografías de iris editadas para los cuadros de Ventanas al Alma.' },
        rows: [
          [
            { picture: benchoam('irises-four.jpg', 1280, 1280), caption: { en: 'Four iris prints', es: 'Cuatro cuadros de iris' } },
            { picture: benchoam('irises-eight.jpg', 1280, 665), caption: { en: 'A series of eight irises', es: 'Una serie de ocho iris' } },
          ],
        ],
      },
      {
        id: 'logo',
        icon: 'pen',
        title: { en: 'Logo', es: 'Logotipo' },
        description: { en: 'The Ventanas al Alma logo: an iris drawn as a burst of black lines.', es: 'El logo de Ventanas al Alma: un iris dibujado como un estallido de líneas negras.' },
        rowHeight: 420,
        rows: [
          [{ picture: benchoam('logo.jpg', 1247, 1280), caption: { en: 'Symbol and name', es: 'Símbolo y nombre' } }],
        ],
      },
      {
        id: 'advertising',
        icon: 'megaphone',
        title: { en: 'Advertising', es: 'Publicidad' },
        description: { en: 'A roll-up banner, bank promotions, gallery posters and a stand for a mall.', es: 'Un banner roll-up, promociones con un banco, afiches para la galería y un stand para centro comercial.' },
        rows: [
          [
            { picture: benchoam('banner.jpg', 1280, 1278), caption: { en: 'Roll-up banner', es: 'Banner roll-up' } },
            { picture: benchoam('promo-bicredit.jpg', 1280, 1280), caption: { en: 'BiCredit promotion', es: 'Promoción BiCredit' } },
            { picture: benchoam('promo-club-bi.jpg', 1276, 1280), caption: { en: 'Club Bi promotion', es: 'Promoción Club Bi' } },
          ],
          [
            { picture: benchoam('poster-biwi.jpg', 1280, 1013), caption: { en: 'Vintage-style poster', es: 'Afiche de estilo vintage' } },
            { picture: benchoam('poster-sixpack.jpg', 1280, 997), caption: { en: 'Six-pack poster', es: 'Afiche del six-pack' } },
          ],
          [
            { picture: benchoam('stand-drawing.jpg', 1280, 1117), caption: { en: 'Stand with measurements', es: 'Stand con medidas' } },
            { picture: benchoam('stand-placement.jpg', 1280, 958), caption: { en: 'Placement in the mall', es: 'Ubicación en el centro comercial' } },
            { picture: benchoam('stand-mall.jpg', 1280, 960), caption: { en: 'Stand mockup', es: 'Simulación del stand' } },
          ],
        ],
      },
      {
        id: 'editorial',
        icon: 'book',
        title: { en: 'Editorial design', es: 'Diseño editorial' },
        description: { en: 'Price lists and an eye color chart that explain the products.', es: 'Listas de precios y una tabla de color de ojos que explican los productos.' },
        rows: [
          [
            { picture: benchoam('eye-color-chart.jpg', 1075, 1280), caption: { en: "Baby's eye color chart", es: 'Tabla de color de ojos del bebé' } },
            { picture: benchoam('prices-frames.jpg', 990, 1280), caption: { en: 'Price list: frames', es: 'Lista de precios: cuadros' } },
            { picture: benchoam('prices-jewelry.jpg', 857, 1280), caption: { en: 'Price list: jewelry and frames', es: 'Lista de precios: joyas y cuadros' } },
          ],
        ],
      },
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
  const caption = (item: { title: Localized; description: Localized }): Caption => ({ title: t(item.title), description: t(item.description) })
  const details = project.category === 'design'
    ? {
      category: project.category,
      tools: project.tools,
      cover: project.card,
      deliverables: project.deliverables.map(t),
      prints: project.prints,
      ...('sections' in project
        ? {
          sections: project.sections.map((section) => ({
            id: section.id,
            icon: section.icon,
            ...caption(section),
            rowHeight: section.rowHeight ?? 540,
            rows: section.rows.map((row) => row.map((piece) => ({ picture: piece.picture, caption: t(piece.caption) }))),
          })),
        }
        : {
          brand: {
            logos: project.logos.map((logo) => ({ picture: logo.picture, label: t(logo.label), width: logo.width })),
            palette: project.palette,
            typography: project.typography?.map((type) => ({ family: type.family, role: t(type.role), specimen: type.specimen })),
            piecesPerRow: project.piecesPerRow ?? 2,
            pieces: project.pieces.map((piece) => ({ picture: piece.picture, ...caption(piece) })),
          },
        }),
    }
    : {
      category: project.category,
      tools: project.stack.map((tool) => tool.name),
      cover: project.gallery[0].image,
      stack: project.stack.map((tool) => ({ name: tool.name, use: t(tool.use) })),
      code: { file: project.code.file, lines: project.code.lines, caption: t(project.code.caption) },
      links: project.links,
      gallery: project.gallery.map((item) => ({ image: item.image, ...caption(item) })),
      mobile: project.mobile && { copy: t(project.mobile.copy), image: project.mobile.image },
    }

  return {
    ...details,
    slug: project.slug,
    title: project.title,
    theme: project.theme,
    cardDescription: t(project.cardDescription),
    description: { before: t(project.description.before), emphasis: t(project.description.emphasis), after: t(project.description.after) },
    role: project.role.map(t),
    timeline: project.timeline.map(t),
    context: t(project.context),
    challenge: t(project.challenge),
    goal: t(project.goal),
    badge: { top: t(project.badge.top), bottom: t(project.badge.bottom) },
    thinkingCopy: project.thinkingCopy && t(project.thinkingCopy),
    thinking: project.thinking?.map((item) => ({ icon: item.icon, ...caption(item) })),
    process: project.process?.map(caption),
    quote: project.quote && t(project.quote),
    takeaways: project.takeaways?.map(t),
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
