/** Browser history for section URLs. Host rewrites serve the locale document. */

import { getLocale } from '../copy/translate'
import {
  canonicalPagePath,
  parsePagePath,
  sectionPath,
  slugForId,
  slugForScene,
  type SectionSlug,
} from './paths'

type Listener = () => void

const listeners = new Set<Listener>()

let holdUntil = 0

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

export function writeSectionPath(slug: SectionSlug | '', mode: 'push' | 'replace') {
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
