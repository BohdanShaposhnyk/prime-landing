import { useLayoutEffect, useEffect, useSyncExternalStore, type RefObject } from 'react'
import { usePrefersReducedMotion } from './media'
import { scrollSnapPortTo } from '../lib/nav'
import { parsePagePath, parseVenuePath, sectionId } from '../lib/paths'
import {
  canonicalLocationPath,
  currentSectionSlug,
  holdSectionPath,
  releaseSectionPath,
  setAddressVenue,
  subscribeSectionPath,
  syncSectionPathFromPort,
  writeSectionPath,
} from '../lib/section-path'

export function useVenueSlug() {
  return useSyncExternalStore(
    subscribeSectionPath,
    () => parseVenuePath(location.pathname)?.venue ?? null,
    () => null,
  )
}

/** Keep the address bar on the scene in the snap port. Deep links jump there on load. */
export function useSectionPath(
  portRef: RefObject<HTMLDivElement | null>,
  onDeepLink?: () => void,
) {
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    const port = portRef.current
    if (!port) return
    const canonical = canonicalLocationPath()
    if (canonical && location.pathname !== canonical && !location.pathname.endsWith('index.html')) {
      history.replaceState(history.state, '', `${canonical}${location.search}${location.hash}`)
    }
    const venue = parseVenuePath(location.pathname)
    if (venue) setAddressVenue(venue.venue)
    const slug = venue ? 'addresses' : currentSectionSlug()
    if (!slug) return
    onDeepLink?.()
    holdSectionPath(2000)
    const jump = () => scrollSnapPortTo(port, sectionId(slug), true)
    jump()
    const frame = requestAnimationFrame(jump)
    const later = window.setTimeout(jump, 50)
    const settle = window.setTimeout(() => {
      jump()
      releaseSectionPath()
    }, 400)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(later)
      window.clearTimeout(settle)
      releaseSectionPath()
    }
  }, [onDeepLink, portRef])

  useEffect(() => {
    const port = portRef.current
    if (!port) return

    const onScroll = () => {
      syncSectionPathFromPort(port)
    }

    const onPop = () => {
      const venue = parseVenuePath(location.pathname)
      if (venue) setAddressVenue(venue.venue)
      const slug = venue ? 'addresses' : (parsePagePath(location.pathname)?.slug ?? '')
      holdSectionPath(reduced ? 80 : 900)
      scrollSnapPortTo(port, sectionId(slug), reduced)
      writeSectionPath(slug, 'replace')
    }

    port.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('popstate', onPop)
    return () => {
      port.removeEventListener('scroll', onScroll)
      window.removeEventListener('popstate', onPop)
    }
  }, [portRef, reduced])
}
