import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import { useTranslation } from '../copy'
import { getLocale, type Locale } from '../copy/translate'
import { parseVenuePath, sectionPath, venuePath } from '../lib/paths'
import { currentSectionSlug, subscribeSectionPath } from '../lib/section-path'

const locales = ['en', 'pl'] as const

const triggerClass =
  'inline-flex h-11 items-center gap-1 rounded-sm px-1 font-[family-name:var(--cs-body)] text-[length:var(--cs-text-kicker)] tracking-[0.14em] uppercase text-[var(--cs-ice)] transition-colors hover:text-[var(--cs-gold)] focus-visible:text-[var(--cs-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cs-ice)]'

const optionClass =
  'flex h-10 w-full items-center rounded-sm px-3 font-[family-name:var(--cs-body)] text-[length:var(--cs-text-kicker)] tracking-[0.14em] uppercase no-underline transition-colors hover:text-[var(--cs-gold)] focus-visible:text-[var(--cs-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cs-ice)]'

function hrefFor(locale: Locale) {
  const venue = parseVenuePath(location.pathname)?.venue
  if (venue) return venuePath(venue, locale)
  return sectionPath(currentSectionSlug(), locale)
}

function useLocaleHref(locale: Locale) {
  return useSyncExternalStore(
    subscribeSectionPath,
    () => hrefFor(locale),
    () => sectionPath('', locale),
  )
}

function localeLabel(locale: Locale, t: ReturnType<typeof useTranslation>['t']) {
  return locale === 'pl' ? t('common.langPl') : t('common.langEn')
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`size-2.5 shrink-0 transition-transform duration-200 ease-out motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 4.5 6 8l3.5-3.5" />
    </svg>
  )
}

export function LanguageSwitch({
  className = '',
  drop = 'down',
  inline = false,
}: {
  className?: string
  drop?: 'down' | 'up'
  inline?: boolean
}) {
  const { t } = useTranslation()
  const locale = getLocale()
  const english = useLocaleHref('en')
  const polish = useLocaleHref('pl')
  const hrefs: Record<Locale, string> = { en: english, pl: polish }
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLElement>(null)
  const listId = useId()

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <nav
      ref={rootRef}
      aria-label={t('common.language')}
      className={`relative items-center ${className || (inline ? 'inline-flex flex-col items-start' : 'inline-flex')}`}
    >
      <button
        type="button"
        aria-label={t('common.language')}
        aria-expanded={open}
        aria-controls={listId}
        aria-haspopup="true"
        className={triggerClass}
        onClick={() => setOpen((value) => !value)}
      >
        {localeLabel(locale, t)}
        <Chevron open={open} />
      </button>
      <ul
        id={listId}
        hidden={!open}
        className={`${inline ? 'relative mt-1' : `absolute z-[60] ${drop === 'up' ? 'bottom-full left-1/2 mb-1 -translate-x-1/2' : 'top-full left-0 mt-1'}`} min-w-[4.5rem] rounded-sm border border-[color-mix(in_srgb,var(--cs-ice)_14%,transparent)] bg-[var(--cs-pitch)] py-1 shadow-[0_8px_24px_rgba(0,0,0,0.45)]`}
      >
        {locales.map((code) => {
          const current = locale === code
          return (
            <li key={code}>
              <a
                href={hrefs[code]}
                hrefLang={code}
                lang={code}
                aria-current={current ? 'page' : undefined}
                className={`${optionClass} ${current ? 'text-[var(--cs-gold)]' : 'text-[var(--cs-ice)]'}`}
                onClick={() => setOpen(false)}
              >
                {localeLabel(code, t)}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
