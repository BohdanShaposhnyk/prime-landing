import { useSyncExternalStore } from 'react'
import { useTranslation } from '../copy'
import { getLocale } from '../copy/translate'
import { sectionPath } from '../lib/paths'
import { currentSectionSlug, subscribeSectionPath } from '../lib/section-path'

const linkClass =
  'inline-flex h-11 items-center rounded-sm px-1 font-[family-name:var(--cs-body)] text-[length:var(--cs-text-kicker)] tracking-[0.14em] uppercase text-[var(--cs-ice)] transition-colors hover:text-[var(--cs-gold)] focus-visible:text-[var(--cs-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cs-ice)]'

function useSectionSlug() {
  return useSyncExternalStore(subscribeSectionPath, currentSectionSlug, () => '' as const)
}

export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { t } = useTranslation()
  const locale = getLocale()
  const slug = useSectionSlug()

  return (
    <nav aria-label={t('common.language')} className={`items-center ${className || 'flex'}`}>
      <a
        href={sectionPath(slug, 'en')}
        hrefLang="en"
        lang="en"
        aria-current={locale === 'en' ? 'page' : undefined}
        className={`${linkClass}${locale === 'en' ? ' text-[var(--cs-gold)]' : ''}`}
      >
        {t('common.langEn')}
      </a>
      <span aria-hidden className="px-0.5 text-[length:var(--cs-text-kicker)] leading-none text-[var(--cs-ice)]">
        ·
      </span>
      <a
        href={sectionPath(slug, 'pl')}
        hrefLang="pl"
        lang="pl"
        aria-current={locale === 'pl' ? 'page' : undefined}
        className={`${linkClass}${locale === 'pl' ? ' text-[var(--cs-gold)]' : ''}`}
      >
        {t('common.langPl')}
      </a>
    </nav>
  )
}
