import { useRef, useState } from 'react'
import SplitText from '@/site/bits/SplitText'
import { gsap, useGSAP } from '@/site/lib/gsap'
import { BookNightButton } from '../../components/book-night'
import { useTranslation } from '../../copy'
import { TypeScrim } from '../../components/type-scrim'
import { useGoldShine } from '../../hooks/gold-shine'
import { usePrefersReducedMotion } from '../../hooks/media'
import { useVenueSlug } from '../../hooks/section-path'
import { kickerClass, lockupClass, lockupToSupportClass, supportClass } from '../../lib/palette'

function HeroKicker() {
  const { t } = useTranslation()
  const tail = t('hero.kickerTail')

  return (
    <>
      {t('hero.kickerLead')}{' '}
      <span className="text-[var(--cs-gold)] italic">{t('hero.kickerMark')}</span>
      {tail ? ` ${tail}` : null}
    </>
  )
}

export function HeroCopy({ shown = true }: { shown?: boolean }) {
  const { t } = useTranslation()
  const copyRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const goldLive = useGoldShine(copyRef)
  const [revealed, setRevealed] = useState(false)

  useGSAP(
    () => {
      const root = copyRef.current
      if (!root || reduced || !shown) return
      const extras = root.querySelectorAll<HTMLElement>('[data-hero-extra]')
      if (!extras.length) return
      setRevealed(true)
      gsap.fromTo(
        extras,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: 0.18,
          stagger: 0.14,
          ease: 'power3.out',
        },
      )
    },
    { scope: copyRef, dependencies: [reduced, shown] },
  )

  const quiet = reduced || revealed ? '' : 'opacity-0'
  const SupportTag = useVenueSlug() ? 'p' : 'h1'

  return (
    <div
      ref={copyRef}
      className={`pointer-events-none absolute bottom-[max(6rem,env(safe-area-inset-bottom))] left-1/2 z-20 w-[min(92vw,40rem)] -translate-x-1/2 px-4 sm:bottom-[max(3rem,env(safe-area-inset-bottom))]${goldLive ? ' cs-gold-live' : ''}`}
    >
      {shown ? (
        <div className="cs-hero-copy relative flex flex-col items-center text-center">
          <TypeScrim />
          <p
            data-hero-extra=""
            className={`order-1 mb-3 sm:mb-4 ${kickerClass} ${quiet}`}
          >
            <HeroKicker />
          </p>
          <SupportTag
            data-hero-extra=""
            className={`order-3 ${lockupToSupportClass} max-w-[36rem] ${supportClass} ${quiet}`}
          >
            {t('hero.support')}
          </SupportTag>
          <SplitText
            text={t('hero.heading')}
            splitType="words"
            tag="h2"
            id="cs-hero-heading"
            textAlign="center"
            delay={90}
            duration={0.85}
            ease="power3.out"
            from={{ opacity: 0, y: 36 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0}
            rootMargin="0px"
            className={`order-2 ${lockupClass} cs-gold-last`}
          />
          <div
            data-hero-extra=""
            className={`pointer-events-auto order-4 mt-6 sm:mt-8 ${quiet}`}
          >
            <BookNightButton />
          </div>
        </div>
      ) : (
        <div className="cs-hero-copy relative flex flex-col items-center text-center">
          <p className={`order-1 mb-3 sm:mb-4 ${kickerClass} opacity-0`}>
            <HeroKicker />
          </p>
          <SupportTag className={`order-3 ${lockupToSupportClass} max-w-[36rem] ${supportClass} opacity-0`}>
            {t('hero.support')}
          </SupportTag>
          <h2 id="cs-hero-heading" className={`order-2 ${lockupClass} cs-gold-last opacity-0`}>
            {t('hero.heading')}
          </h2>
        </div>
      )}
    </div>
  )
}
