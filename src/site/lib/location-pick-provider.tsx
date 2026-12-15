import { useCallback, useMemo, useState, type ReactNode, type RefObject } from 'react'
import { usePrefersReducedMotion } from '../hooks/media'
import { scrollSnapPortTo } from './nav'
import { ADDRESSES_ID, DEFAULT_VENUE_ID, LocationPickContext, type VenueId } from './location-pick'

export function LocationPickProvider({
  portRef,
  children,
}: {
  portRef: RefObject<HTMLDivElement | null>
  children: ReactNode
}) {
  const reduced = usePrefersReducedMotion()
  const [id, setId] = useState<VenueId>(DEFAULT_VENUE_ID)

  const open = useCallback(
    (next?: VenueId) => {
      if (next) setId(next)
      const port = portRef.current
      if (!port) return
      scrollSnapPortTo(port, ADDRESSES_ID, reduced)
    },
    [portRef, reduced],
  )

  const value = useMemo(() => ({ id, setId, open }), [id, open])

  return <LocationPickContext.Provider value={value}>{children}</LocationPickContext.Provider>
}
