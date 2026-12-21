/**
 * In-page scenes.
 * Addresses opens locations. Reviews opens the Google strip that follows it.
 * Questions opens the list after reviews.
 * Zones is the services list: play zone, sim racing, bar, karaoke, private room, cinema hall, hookah.
 */
import { t } from '../copy/translate'
import { HERO_ID, SECTION_IDS, slugForId, type SectionSlug } from './paths'
import { holdSectionPath, pathForId, plainLeftClick, releaseSectionPath, writeSectionPath } from './section-path'

export const PAGE_LINKS = [
  { id: SECTION_IDS.zones, slug: 'zones', label: t('nav.zones') },
  { id: SECTION_IDS.offers, slug: 'offers', label: t('nav.offers') },
  { id: SECTION_IDS.addresses, slug: 'addresses', label: t('nav.addresses') },
  { id: SECTION_IDS.reviews, slug: 'reviews', label: t('nav.reviews') },
  { id: SECTION_IDS.questions, slug: 'questions', label: t('nav.questions') },
  { id: SECTION_IDS.app, slug: 'app', label: t('nav.app') },
  { id: SECTION_IDS.contact, slug: 'contact', label: t('nav.contact') },
] as const satisfies readonly { id: string; slug: SectionSlug; label: string }[]

/** Footer omits Contact. That scene is the footer itself. */
export const FOOTER_LINKS = PAGE_LINKS.filter((link) => link.id !== SECTION_IDS.contact)

/** Scroll a section to the top of the snap port. Reduced motion jumps. */
export function scrollSnapPortTo(port: HTMLElement, id: string, reduced: boolean) {
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top - port.getBoundingClientRect().top + port.scrollTop
  port.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
}

/** Jump the snap port and put the section path in the address bar. */
export function goToSection(
  port: HTMLElement,
  id: string,
  reduced: boolean,
  mode: 'push' | 'replace' = 'push',
) {
  const slug = slugForId(id)
  if (slug == null) return
  holdSectionPath(reduced ? 80 : 900)
  scrollSnapPortTo(port, id, reduced)
  writeSectionPath(slug, mode)
  const release = () => {
    releaseSectionPath()
    port.removeEventListener('scrollend', release)
  }
  port.addEventListener('scrollend', release)
  window.setTimeout(release, reduced ? 100 : 1000)
}

export function onSectionLinkClick(
  event: {
    button: number
    metaKey: boolean
    ctrlKey: boolean
    shiftKey: boolean
    altKey: boolean
    preventDefault: () => void
  },
  port: HTMLElement | null,
  id: string,
  reduced: boolean,
) {
  if (!port || !plainLeftClick(event)) return
  event.preventDefault()
  goToSection(port, id, reduced, 'push')
}

export function sectionHref(id: string) {
  return pathForId(id)
}

export { HERO_ID }
