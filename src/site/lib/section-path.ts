/** Browser history for section URLs. Host rewrites serve the locale document. */

import { getLocale } from '../copy/translate'
import { DEFAULT_VENUE_ID } from './location-pick'
import { headState } from './seo'
import {
  canonicalPagePath,
  isVenueSlug,
  parsePagePath,
  parseVenuePath,
  sectionPath,
  slugForId,
  slugForScene,
  venuePath,
  type SectionSlug,
  type VenueSlug,
} from './paths'

type Listener = () => void

const listeners = new Set<Listener>()

let holdUntil = 0
let addressVenue: VenueSlug | null = null
let headVenue: VenueSlug | null | undefined

function defaultVenue(): VenueSlug {
  return isVenueSlug(DEFAULT_VENUE_ID) ? DEFAULT_VENUE_ID : 'mokotow'
}

export function setAddressVenue(venue: VenueSlug) {
  addressVenue = venue
}

function venueForAddress(): VenueSlug {
  if (addressVenue) return addressVenue
  if (typeof location !== 'undefined') {
    const fromPath = parseVenuePath(location.pathname)?.venue
    if (fromPath) return fromPath
  }
  return defaultVenue()
}

function setMeta(attrName: 'name' | 'property', key: string, value: string) {
  document.head.querySelector(`meta[${attrName}="${key}"]`)?.setAttribute('content', value)
}

function setAlternate(lang: string, href: string) {
  document.head.querySelector(`link[rel="alternate"][hreflang="${lang}"]`)?.setAttribute('href', href)
}

function ensureHead(venue: VenueSlug | null) {
  if (headVenue === venue) return
  headVenue = venue
  if (typeof document === 'undefined') return
  const state = headState(venue ?? undefined)
  document.title = state.title
  setMeta('name', 'description', state.description)
  setMeta('property', 'og:url', state.url)
  setMeta('property', 'og:title', state.title)
  setMeta('property', 'og:description', state.description)
  setMeta('name', 'twitter:title', state.title)
  setMeta('name', 'twitter:description', state.description)
  document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', state.url)
  setAlternate('en', state.en)
  setAlternate('pl', state.pl)
  setAlternate('x-default', state.en)
  const script = document.head.querySelector('script[type="application/ld+json"]')
  if (script) script.textContent = state.json
}

function notify() {
  for (const listener of listeners) listener()
}

export function subscribeSectionPath(listener: Listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function currentSectionSlug(): SectionSlug | '' {
  return parsePagePath(location.pathname)?.slug ?? ''
}

export function holdSectionPath(ms: number) {
  holdUntil = Date.now() + ms
}

export function releaseSectionPath() {
  holdUntil = 0
}

export function sectionPathHeld() {
  return Date.now() < holdUntil
}

export function writeVenuePath(venue: VenueSlug, mode: 'push' | 'replace') {
  setAddressVenue(venue)
  ensureHead(venue)
  const next = venuePath(venue, getLocale())
  if (location.pathname === next) {
    notify()
    return
  }
  const href = `${next}${location.search}${location.hash}`
  if (mode === 'push') history.pushState({ venue }, '', href)
  else history.replaceState({ venue }, '', href)
  notify()
}

export function writeSectionPath(slug: SectionSlug | '', mode: 'push' | 'replace') {
  if (slug === 'addresses') {
    writeVenuePath(venueForAddress(), mode)
    return
  }
  ensureHead(null)
  const next = sectionPath(slug, getLocale())
  if (location.pathname === next) {
    notify()
    return
  }
  const href = `${next}${location.search}${location.hash}`
  if (mode === 'push') history.pushState({ slug }, '', href)
  else history.replaceState({ slug }, '', href)
  notify()
}

export function slugAtPort(port: HTMLElement): SectionSlug | '' {
  const y = port.scrollTop
  let current: SectionSlug | '' = ''
  for (const child of port.children) {
    if (!(child instanceof HTMLElement)) continue
    const scene = child.dataset.pathScene ?? child.dataset.scene
    if (!scene) continue
    const slug = slugForScene(scene)
    if (slug == null) continue
    const top = child.getBoundingClientRect().top - port.getBoundingClientRect().top + port.scrollTop
    if (top <= y + 8) current = slug
  }
  return current
}

export function syncSectionPathFromPort(port: HTMLElement) {
  if (sectionPathHeld()) return
  writeSectionPath(slugAtPort(port), 'replace')
}

export function plainLeftClick(event: {
  button: number
  metaKey: boolean
  ctrlKey: boolean
  shiftKey: boolean
  altKey: boolean
}) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

export function pathForId(id: string) {
  const slug = slugForId(id)
  if (slug == null) return sectionPath('', getLocale())
  return sectionPath(slug, getLocale())
}

export function canonicalLocationPath() {
  return canonicalPagePath(location.pathname)
}
