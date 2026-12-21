import BorderGlow from '@/site/bits/BorderGlow'
import MicroSlats from '@/site/bits/MicroSlats'
import SplitFlapText from '@/site/bits/SplitFlapText'
import { BookNightButton } from '../components/book-night'
import { useTranslation } from '../copy'
import type { Catalog } from '../copy/translate'
import { GoldWord } from '../components/gold-word'
import { useInView } from '../hooks/in-view'
import { usePrefersReducedMotion } from '../hooks/media'
import { useSceneParallax } from '../hooks/scene-parallax'
import { lockupClass, sceneVeilClass, supportClass, violet } from '../lib/palette'

const amountClass =
  'font-[family-name:var(--cs-display)] text-[length:var(--cs-offers-figure)] leading-none tracking-[var(--cs-track-display)] text-[var(--cs-ice)]'

const unitClass =
  'mb-[0.06em] font-[family-name:var(--cs-body)] text-[length:var(--cs-offers-unit)] leading-none font-medium text-[var(--cs-gold)]'

const lineClass =
  'font-[family-name:var(--cs-body)] text-[length:var(--cs-offers-line)] leading-snug font-normal text-[var(--cs-ice)]'

/** Same violet / ice pair as the hero MoltenMetal accents, on a near-black field. */
const SLAT_BG = '#07060C'

const GLOW = {
  glowColor: '248 100 74',
  colors: [violet.accent, violet.glint, violet.void],
  edgeSensitivity: 46,
  coneSpread: 8,
  glowRadius: 12,
} as const

const glassClass = 'bg-[color-mix(in_srgb,#07060C_62%,transparent)]'

const glassContentClass = 'justify-start'

/** Rates keep the % inside the figure so sentences stay "20%". Cards still treat it as a unit. */
function offerAmount(figure: string, unit: string) {
  if (!unit && figure.endsWith('%')) {
    return { figure: figure.slice(0, -1), unit: '%' }
  }
  return { figure, unit }
}

function OffersCopy() {
  const { t } = useTranslation()
  const verbs = t('offers.verbs')
  const padTo = verbs.reduce((max, word) => Math.max(max, word.length), 1)

  return (
    <div className="cs-px-copy relative z-20 flex min-w-0 flex-col justify-start pt-[var(--cs-header-h)] pb-[var(--cs-offers-col-pb)] pl-5 pr-5 sm:pl-8 sm:pr-8 md:h-full md:min-h-0 md:justify-center md:pr-6 lg:pl-12 lg:pr-10">
      <h2 id="cs-offers-title" className={lockupClass}>
        <span className="block">
          <GoldWord>{t('offers.titlePrime')}</GoldWord>
        </span>
        <span className="block">{t('offers.titleRest')}</span>
      </h2>
      <p className={`mt-[var(--cs-offers-step)] max-w-[24rem] ${supportClass}`}>
        {t('offers.support')}
      </p>
      <div className="mt-[var(--cs-offers-step)] flex w-fit max-w-full flex-col items-start">
        <p className="sr-only">{t('offers.srVerbs')}</p>
        <p
          aria-hidden
          className="mb-2 font-[family-name:var(--cs-body)] text-[0.95rem] leading-relaxed font-normal text-[var(--cs-ice)] sm:mb-2.5 sm:text-[1.02rem]"
        >
          {t('offers.leadIn')}
        </p>
        <SplitFlapText
          aria-hidden
          words={[...verbs]}
          loop
          charset="AĄBCĆDEĘFGHIJKLŁMNŃOÓPQRSŚTUVWXYZŹŻ"
          padTo={padTo}
          flipsPerChar={5}
          flipDuration={0.1}
          stagger={0.045}
          cycleDelay={2000}
          tileColor="#161222"
          textColor="#F4F7FF"
          tileRadius={6}
          gap="0.1em"
          fontSize="var(--cs-offers-flap)"
          className="max-w-full gap-[0.1em]"
        />
      </div>
      <div className="mt-[var(--cs-offers-step)]">
        <BookNightButton />
      </div>
    </div>
  )
}

function OfferCard({
  offer,
  animated,
}: {
  offer: Catalog['offers']['items'][number]
  animated: boolean
}) {
  const amount = offerAmount(offer.figure, offer.unit)

  return (
    <BorderGlow
      className={`w-full ${glassClass}`}
      contentClassName={glassContentClass}
      mesh={false}
      edgeSensitivity={GLOW.edgeSensitivity}
      glowColor={GLOW.glowColor}
      backgroundColor="rgba(10, 8, 18, 0.28)"
      borderRadius={16}
      glowRadius={GLOW.glowRadius}
      glowIntensity={0.55}
      coneSpread={GLOW.coneSpread}
      animated={animated}
      colors={[...GLOW.colors]}
      fillOpacity={0}
    >
      <div
        data-offers-card
        className="flex h-full flex-col justify-start px-[var(--cs-offers-card-px)] py-[var(--cs-offers-card-py)] text-left"
      >
        <p className="flex items-end gap-[0.22em]">
          <span className={amountClass}>{amount.figure}</span>
          {amount.unit ? <span className={unitClass}>{amount.unit}</span> : null}
        </p>
        <p className={`mt-[var(--cs-offers-line-mt)] ${lineClass}`}>{offer.line}</p>
      </div>
    </BorderGlow>
  )
}

export default function Offers() {
  const { t } = useTranslation()
  const offers = t('offers.items')
  const reduced = usePrefersReducedMotion()
  const [rootRef, seen] = useInView<HTMLElement>({ once: true, threshold: 0.45 })
  useSceneParallax(rootRef, !reduced)
  const sweep = seen && !reduced

  return (
    <section
      ref={rootRef}
      aria-labelledby="cs-offers-title"
      data-scene="offers"
      className="cs-scene cs-px relative isolate overflow-hidden text-[var(--cs-ice)]"
      style={{ backgroundColor: SLAT_BG }}
    >
      <div aria-hidden className="cs-px-plane pointer-events-none absolute inset-0">
        <MicroSlats
          preset="tide"
          color="#241C3A"
          glintColor={violet.accent}
          backgroundColor={SLAT_BG}
          speed={0.32}
          contrast={1.7}
          fog={0.22}
          glint={1.2}
          gap={4}
          interactive={false}
          intro={!reduced}
        />
      </div>
      <div aria-hidden className={sceneVeilClass} />
      <div className="relative z-20 flex h-full min-h-0 flex-col">
        <div className="relative flex min-h-0 flex-1 flex-col md:grid md:grid-cols-2">
          <OffersCopy />
          <ul className="cs-px-mid relative grid min-h-0 flex-1 grid-cols-2 content-center gap-[var(--cs-offers-card-gap)] px-5 pb-[var(--cs-offers-list-pb)] sm:px-8 md:flex md:h-full md:flex-none md:flex-col md:justify-center md:pt-[var(--cs-header-h)] md:pr-8 md:pl-6 lg:pr-12 lg:pl-8">
            {offers.map((offer, index) => (
              <li
                key={offer.id}
                className={`min-w-0 ${index === offers.length - 1 ? 'col-span-2 md:col-span-1' : ''}`}
              >
                <OfferCard offer={offer} animated={sweep} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
