import { createContext, useContext } from 'react'
import catalog from '../copy/en.json' with { type: 'json' }

export type VenueId = (typeof catalog.locations.tabs)[number]['id']

export const ADDRESSES_ID = 'cs-nav-addresses'
export const DEFAULT_VENUE_ID: VenueId = catalog.locations.tabs[0].id

export type LocationPickValue = {
  id: VenueId
  setId: (id: VenueId) => void
  /** Scrolls to the locations scene. A venue id opens that club. */
  open: (id?: VenueId) => void
}

export const LocationPickContext = createContext<LocationPickValue | null>(null)

export function useLocationPick() {
  const value = useContext(LocationPickContext)
  if (!value) throw new Error('Location pick is missing')
  return value
}
