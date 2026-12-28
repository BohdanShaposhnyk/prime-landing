import { useEffect, useState, type MouseEvent, type RefObject } from 'react'
import { useTranslation } from '../copy'
import { getLocale } from '../copy/translate'
import { usePrefersReducedMotion } from '../hooks/media'
import { useVenueSlug } from '../hooks/section-path'
import { useLocationPick } from '../lib/location-pick'
import { HERO_ID, onSectionLinkClick, PAGE_LINKS, sectionHref } from '../lib/nav'
import { asVenueSlug, venuePath } from '../lib/paths'
import { plainLeftClick } from '../lib/section-path'
import { HeroMark } from '../sections/hero/mark'
import { LanguageSwitch } from './language-switch'

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.75">
      {open ? (
        <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
      ) : (
        <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  )
}

function HeaderVenues() {
  const { t } = useTranslation()
  const { open } = useLocationPick()
  const pathVenue = useVenueSlug()

  return (
    <nav aria-label={t('common.citiesLocations')} className="flex items-center">
      {t('locations.tabs').map((tab, index) => {
        const current = pathVenue === tab.id
        return (
          <span key={tab.id} className="inline-flex items-center">
            {index > 0 ? (
              <span aria-hidden className="shrink-0 px-1 text-[length:var(--cs-text-kicker)] leading-none text-[var(--cs-ice)] sm:px-1.5">
                ·
              </span>
            ) : null}
            <a
              href={venuePath(asVenueSlug(tab.id), getLocale())}
              aria-current={current ? 'page' : undefined}
              className={`inline-flex h-11 shrink-0 items-center rounded-sm px-px no-underline transition-colors hover:text-[var(--cs-gold)] focus-visible:text-[var(--cs-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cs-ice)] sm:px-1.5 ${current ? 'text-[var(--cs-gold)]' : 'text-[var(--cs-ice)]'}`}
              onClick={(event) => {
                if (!plainLeftClick(event)) return
                event.preventDefault()
                open(tab.id)
              }}
            >
              <span className="font-[family-name:var(--cs-body)] text-[length:var(--cs-text-kicker)] tracking-[0.14em] whitespace-nowrap uppercase underline decoration-1 underline-offset-[0.35em] sm:tracking-[var(--cs-track-micro)]">
                {tab.label}
              </span>
            </a>
          </span>
        )
      })}
    </nav>
  )
}

/** Viewport chrome over the snap port. Off through the hero intro, then stays on screen. */
export function SiteHeader({
  portRef,
  shown,
}: {
  portRef: RefObject<HTMLDivElement | null>
  shown: boolean
}) {
  const { t } = useTranslation()
  const reduced = usePrefersReducedMotion()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    setOpen(false)
    onSectionLinkClick(event, portRef.current, id, reduced)
  }

  return (
    <>
      {open ? (
        <button
          type="button"
          aria-label={t('common.menuClose')}
          className="fixed inset-0 z-40 bg-black/45"
          onClick={() => setOpen(false)}
        />
      ) : null}
      <header
        inert={shown ? undefined : true}
        className={`fixed inset-x-0 top-0 z-50 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.62),rgba(0,0,0,0.28)_55%,transparent)] pt-[env(safe-area-inset-top)] transition-transform duration-300 ease-out motion-reduce:transition-none ${shown ? 'translate-y-0' : '-translate-y-full'}`}
      >
        <div className="flex h-[var(--cs-header-bar)] items-center px-4 sm:px-6">
          <a
            href={sectionHref(HERO_ID)}
            aria-label={t('common.prime')}
            className="shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cs-ice)]"
            onClick={(event) => go(event, HERO_ID)}
          >
            <HeroMark />
          </a>
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <HeaderVenues />
            <LanguageSwitch className="ml-1 hidden sm:flex" />
            <button
              type="button"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-[var(--cs-ice)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cs-ice)]"
              aria-expanded={open}
              aria-controls="cs-site-menu"
              aria-label={open ? t('common.menuClose') : t('common.menuOpen')}
              onClick={() => setOpen((value) => !value)}
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </div>
        <nav
          id="cs-site-menu"
          aria-label={t('common.page')}
          hidden={!open}
          className="mx-4 mb-3 rounded-[var(--cs-radius-panel)] border border-[color-mix(in_srgb,var(--cs-ice)_14%,transparent)] bg-[var(--cs-pitch)] px-2 py-2 sm:mx-6"
        >
          <ul className="flex flex-col">
            {PAGE_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={sectionHref(link.id)}
                  className="block w-full rounded-xl px-3 py-3 text-left font-[family-name:var(--cs-body)] text-[0.95rem] text-[var(--cs-ice)] hover:bg-[color-mix(in_srgb,var(--cs-ice)_8%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cs-ice)]"
                  onClick={(event) => go(event, link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="sm:hidden">
              <LanguageSwitch className="inline-flex flex-col items-start px-3 py-2" inline />
            </li>
          </ul>
        </nav>
      </header>
    </>
  )
}
