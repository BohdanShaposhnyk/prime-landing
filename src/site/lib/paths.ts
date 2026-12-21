/** Section URLs. English is `/offers/`. Polish is `/pl/offers/`. Home stays `/` and `/pl/`.
 * A venue URL is `/mokotow/` or `/pl/mokotow/`. It is its own document, not a section rewrite.
 */

import type { Locale } from '../copy/translate.ts'

export const SECTION_SLUGS = [
  'zones',
  'offers',
  'events',
  'addresses',
  'reviews',
  'questions',
  'atmosphere',
  'app',
  'contact',
] as const

export type SectionSlug = (typeof SECTION_SLUGS)[number]

/** Club documents. Same ids as the location tabs. */
export const VENUE_SLUGS = ['mennica', 'mokotow', 'wroclaw'] as const

export type VenueSlug = (typeof VENUE_SLUGS)[number]

const VENUE_SET = new Set<string>(VENUE_SLUGS)

export function isVenueSlug(value: string): value is VenueSlug {
  return VENUE_SET.has(value)
}

export function asVenueSlug(value: string): VenueSlug {
  if (!isVenueSlug(value)) throw new Error(`Unknown venue ${value}`)
  return value
}

export function venuePath(venue: VenueSlug, locale: Locale = 'en'): string {
  if (locale === 'pl') return `/pl/${venue}/`
  return `/${venue}/`
}

/** `/mokotow`, `/mokotow/`, and `/pl/mokotow/index.html` are the same club. */
export function parseVenuePath(pathname: string): { locale: Locale; venue: VenueSlug } | null {
  const trimmed = pathname.split('?')[0]?.split('#')[0] ?? '/'
  const raw = trimmed.replace(/\/+$/, '') || '/'
  const polish = raw === '/pl' || raw.startsWith('/pl/')
  const rest = (polish ? raw.slice('/pl'.length) : raw).replace(/^\//, '').replace(/\/index\.html$/, '')
  if (!isVenueSlug(rest)) return null
  return { locale: polish ? 'pl' : 'en', venue: rest }
}

export const SECTION_IDS = {
  zones: 'cs-nav-zones',
  offers: 'cs-nav-offers',
  events: 'cs-nav-events',
  addresses: 'cs-nav-addresses',
  reviews: 'cs-nav-reviews',
  questions: 'cs-nav-questions',
  atmosphere: 'cs-nav-atmosphere',
  app: 'cs-nav-app',
  contact: 'cs-nav-contact',
} as const satisfies Record<SectionSlug, string>

export const HERO_ID = 'cs-nav-hero'

/** `data-scene` on the snap child. Locations is Addresses in the URL. Basement is Contact. */
export const SCENE_SLUGS = {
  hero: '',
  zones: 'zones',
  offers: 'offers',
  events: 'events',
  locations: 'addresses',
  reviews: 'reviews',
  questions: 'questions',
  atmosphere: 'atmosphere',
  app: 'app',
  basement: 'contact',
} as const satisfies Record<string, SectionSlug | ''>

export type PageMatch = {
  locale: Locale
  slug: SectionSlug | ''
}

const SLUG_SET = new Set<string>(SECTION_SLUGS)

export function isSectionSlug(value: string): value is SectionSlug {
  return SLUG_SET.has(value)
}

export function sectionPath(slug: SectionSlug | '' = '', locale: Locale = 'en'): string {
  if (locale === 'pl') return slug ? `/pl/${slug}/` : '/pl/'
  return slug ? `/${slug}/` : '/'
}

export function sectionId(slug: SectionSlug | ''): string {
  return slug ? SECTION_IDS[slug] : HERO_ID
}

export function slugForId(id: string): SectionSlug | '' | null {
  if (id === HERO_ID) return ''
  for (const slug of SECTION_SLUGS) {
    if (SECTION_IDS[slug] === id) return slug
  }
  return null
}

export function slugForScene(scene: string): SectionSlug | '' | null {
  if (!Object.hasOwn(SCENE_SLUGS, scene)) return null
  return SCENE_SLUGS[scene as keyof typeof SCENE_SLUGS]
}

/** Known home or section path, with or without the trailing slash. */
export function parsePagePath(pathname: string): PageMatch | null {
  const trimmed = pathname.split('?')[0]?.split('#')[0] ?? '/'
  const raw = trimmed.replace(/\/+$/, '') || '/'

  if (raw === '/' || raw === '/index.html') return { locale: 'en', slug: '' }
  if (raw === '/pl' || raw === '/pl/index.html') return { locale: 'pl', slug: '' }

  const polish = raw.startsWith('/pl/')
  const rest = polish ? raw.slice('/pl/'.length) : raw.startsWith('/') ? raw.slice(1) : raw
  if (!isSectionSlug(rest)) return null
  return { locale: polish ? 'pl' : 'en', slug: rest }
}

export function canonicalPagePath(pathname: string): string | null {
  const venue = parseVenuePath(pathname)
  if (venue) return venuePath(venue.venue, venue.locale)

  const parsed = parsePagePath(pathname)
  if (!parsed) return null
  if (parsed.slug === '' && (pathname === '/index.html' || pathname === '/pl/index.html')) {
    return pathname
  }
  return sectionPath(parsed.slug, parsed.locale)
}

/** Document the host should serve for a section URL. */
export function localeDocumentPath(locale: Locale): '/' | '/pl/' {
  return locale === 'pl' ? '/pl/' : '/'
}

export function sectionPathList(): string[] {
  const paths: string[] = []
  for (const locale of ['en', 'pl'] as const) {
    for (const slug of SECTION_SLUGS) {
      paths.push(sectionPath(slug, locale))
      paths.push(sectionPath(slug, locale).slice(0, -1))
    }
  }
  return paths
}
