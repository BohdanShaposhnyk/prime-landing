import { createContext, useContext } from 'react'
import { getCatalog, type Catalog } from '../copy/translate'

export type VenueId = Catalog['locations']['tabs'][number]['id']

export const ADDRESSES_ID = 'cs-nav-addresses'
export const DEFAULT_VENUE_ID: VenueId = getCatalog().locations.tabs[0].id

export type LocationPickValue = {
  id: VenueId
  setId: (id: VenueId) => void
  /** Selects the club and puts its URL in the address bar. */
  pick: (id: VenueId) => void
  /** Scrolls to the locations scene. A venue id opens that club. */
  open: (id?: VenueId) => void
}

export const LocationPickContext = createContext<LocationPickValue | null>(null)

export function useLocationPick() {
  const value = useContext(LocationPickContext)
  if (!value) throw new Error('Location pick is missing')
  return value
}
