import { useCallback, useEffect, useMemo, useState, type ReactNode, type RefObject } from 'react'
import { usePrefersReducedMotion } from '../hooks/media'
import { goToSection } from './nav'
import { parseVenuePath, isVenueSlug } from './paths'
import { setAddressVenue, subscribeSectionPath, writeVenuePath } from './section-path'
import { ADDRESSES_ID, DEFAULT_VENUE_ID, LocationPickContext, type VenueId } from './location-pick'

export function LocationPickProvider({
  portRef,
  children,
}: {
  portRef: RefObject<HTMLDivElement | null>
  children: ReactNode
}) {
  const reduced = usePrefersReducedMotion()
  const [id, setIdState] = useState<VenueId>(() => {
    const fromPath = typeof location !== 'undefined' ? parseVenuePath(location.pathname)?.venue : undefined
    if (fromPath) {
      setAddressVenue(fromPath)
      return fromPath
    }
    if (isVenueSlug(DEFAULT_VENUE_ID)) setAddressVenue(DEFAULT_VENUE_ID)
    return DEFAULT_VENUE_ID
  })

  const setId = useCallback((next: VenueId) => {
    if (isVenueSlug(next)) setAddressVenue(next)
    setIdState(next)
  }, [])

  const pick = useCallback(
    (next: VenueId) => {
      setId(next)
      if (isVenueSlug(next)) writeVenuePath(next, 'push')
    },
    [setId],
  )

  const open = useCallback(
    (next?: VenueId) => {
      const venue = next ?? id
      setId(venue)
      const port = portRef.current
      if (!port) return
      goToSection(port, ADDRESSES_ID, reduced, 'push')
    },
    [id, portRef, reduced, setId],
  )

  useEffect(() => {
    return subscribeSectionPath(() => {
      const venue = parseVenuePath(location.pathname)?.venue
      if (!venue || !isVenueSlug(venue)) return
      setAddressVenue(venue)
      setIdState((current) => (current === venue ? current : venue))
    })
  }, [])

  const value = useMemo(() => ({ id, setId, pick, open }), [id, setId, pick, open])

  return <LocationPickContext.Provider value={value}>{children}</LocationPickContext.Provider>
}
