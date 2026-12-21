/**
 * Semantic body for the static document. Same sentences as the page, no images
 * or video. The host serves this file as-is. React leaves the node in place.
 */

import { getLocale, localePath, questionIds, t, type Catalog } from '../copy/translate.ts'
import { BOOKING_URL } from './booking.ts'
import { COMPANY_NAME, COMPANY_NIP, instagramProfiles, mapsHref, seoVenues, tiktokProfile } from './seo.ts'

const APP_STORE = 'https://apps.apple.com/app/senet-id/id6748773918'
const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.enestech.senetid'

const TOKEN = /<em>([\s\S]*?)<\/em>|<booking>([\s\S]*?)<\/booking>/g

function esc(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

/** Copy may contain `<em>` and `<booking>`. Everything else is escaped. */
function rich(source: string) {
  let html = ''
  let last = 0
  for (const match of source.matchAll(TOKEN)) {
    const start = match.index ?? 0
    html += esc(source.slice(last, start))
    if (match[1] != null) html += `<em>${esc(match[1])}</em>`
    else html += `<a href="${esc(BOOKING_URL)}">${esc(match[2] ?? '')}</a>`
    last = start + match[0].length
  }
  return html + esc(source.slice(last))
}

function el(tag: string, body: string) {
  return `<${tag}>${body}</${tag}>`
}

export function crawlMarkup() {
  const zoneIds = t('zones.order') as readonly (keyof Catalog['zones']['cards'])[]
  const zones = zoneIds
    .map((id) => el('li', `${esc(t(`zones.cards.${id}.word`))}. ${esc(t(`zones.cards.${id}.line`))}`))
    .join('')

  const offers = t('offers.items')
    .map((offer) =>
      el(
        'li',
        [
          el('h3', esc(offer.kicker)),
          el('p', `${esc(offer.figure)} ${esc(offer.unit)}`),
          el('p', `${esc(offer.lead)} ${esc(offer.rest)}`),
          el('p', esc(offer.note)),
        ].join(''),
      ),
    )
    .join('')

  const photos = Object.values(t('events.photos'))
    .map((alt) => el('li', esc(alt)))
    .join('')

  const venues = seoVenues().map((venue) => {
    const address = t('locations.addressLine', {
      street: venue.streetAddress,
      city: venue.addressLocality,
    })
    return el(
      'li',
      [
        el('h3', esc(venue.name)),
        el('p', esc(address)),
        el('p', `<a href="${esc(`tel:${venue.telephone}`)}">${esc(venue.telephoneLabel)}</a>`),
        el('p', `<a href="${esc(mapsHref(venue.mapsCid))}">${esc(t('locations.openMaps', { address }))}</a>`),
      ].join(''),
    )
  }).join('')

  const reviews = t('reviews.items')
    .map((review) => {
      const venue = t('reviews.venueLabel')[review.venue as keyof Catalog['reviews']['venueLabel']]
      return el(
        'li',
        [
          el('blockquote', el('p', esc(review.quote))),
          el('p', esc(review.name)),
          el('p', esc(t('reviews.byline', { venue, date: review.date }))),
        ].join(''),
      )
    })
    .join('')

  const partners = [...t('reviews.partners.a'), ...t('reviews.partners.b')]
    .map((partner) => el('li', esc(partner.name)))
    .join('')

  const questions = questionIds
    .map((id) => el('li', el('h3', esc(t(`questions.${id}.q`))) + el('p', rich(t(`questions.${id}.a`)))))
    .join('')

  const instagrams = instagramProfiles()
    .map((profile) => `<a href="${esc(profile.href)}">${esc(profile.city)}</a>`)
    .join(' ')

  const languages = [
    `<a href="${esc(localePath('en'))}" hreflang="en" lang="en">${esc(t('common.english'))}</a>`,
    `<a href="${esc(localePath('pl'))}" hreflang="pl" lang="pl">${esc(t('common.polish'))}</a>`,
  ].join(' ')

  const year = new Date().getFullYear()
  const tiktok = tiktokProfile()

  return [
    '<main>',
    '<header>',
    el(
      'p',
      [t('hero.kickerLead'), t('hero.kickerMark'), t('hero.kickerTail')]
        .filter(Boolean)
        .map(esc)
        .join(' '),
    ),
    el('h1', esc(t('hero.support'))),
    el('h2', esc(t('hero.heading'))),
    el('p', esc(t('hero.mark'))),
    el('p', esc(t('common.bookNight'))),
    el('p', languages),
    '</header>',
    '<section>',
    el('h2', esc(t('zones.srHeading'))),
    el('ul', zones),
    '</section>',
    '<section>',
    el('h2', `${esc(t('offers.titlePrime'))} ${esc(t('offers.titleRest'))}`),
    el('p', esc(t('offers.support'))),
    el('p', esc(t('offers.srVerbs'))),
    el('ul', offers),
    '</section>',
    '<section>',
    el(
      'h2',
      getLocale() === 'pl'
        ? `${esc(t('events.titleRest'))} ${esc(t('events.titlePrime'))}`
        : `${esc(t('events.titlePrime'))} ${esc(t('events.titleRest'))}`,
    ),
    el('p', esc(t('events.support'))),
    el('ul', photos),
    '</section>',
    '<section>',
    el('h2', esc(t('locations.label'))),
    el('ul', venues),
    '</section>',
    '<section>',
    el('h2', esc(t('reviews.title'))),
    el('p', esc(t('reviews.srSummary', { score: t('reviews.score') }))),
    el('p', esc(t('reviews.summary'))),
    el('ul', reviews),
    el('h3', esc(t('reviews.partnersKicker'))),
    el('ul', partners),
    '</section>',
    '<section>',
    el('h2', esc(t('questions.title'))),
    el('p', esc(t('questions.support'))),
    el('ul', questions),
    '</section>',
    '<section>',
    el('h2', esc(t('atmosphere.label'))),
    '</section>',
    '<section>',
    el('h2', esc(t('app.label'))),
    el('p', rich(t('app.body'))),
    el('p', `<a href="${esc(APP_STORE)}">${esc(t('app.appStore'))}</a>`),
    el('p', `<a href="${esc(PLAY_STORE)}">${esc(t('app.playStore'))}</a>`),
    '</section>',
    '<footer>',
    el('p', esc(t('basement.srStay'))),
    el(
      'p',
      `<a href="${esc(`mailto:${t('basement.franchiseMail')}`)}">${esc(t('basement.franchiseMail'))}</a>`,
    ),
    el('p', instagrams),
    el('p', `<a href="${esc(tiktok.href)}">${esc(tiktok.label)}</a>`),
    el('p', esc(t('basement.copyright', { year, company: COMPANY_NAME, nip: COMPANY_NIP }))),
    '</footer>',
    '</main>',
  ].join('')
}

/** Phrases the built document must contain. A missing one fails the build. */
export function assertCrawlMarkup(html: string) {
  const required = [
    t('hero.heading'),
    t('hero.support'),
    t('zones.cards.karaoke.word'),
    t('zones.cards.karaoke.line'),
    t('zones.cards.hall.line'),
    t('zones.cards.hookah.line'),
    t('offers.items')[0]?.lead ?? '',
    t('offers.items')[1]?.figure ?? '',
    t('venues.mennica.street'),
    t('venues.mokotow.street'),
    t('venues.wroclaw.street'),
    t('questions.hours.q'),
    t('facts.hours'),
    t('questions.pay.q'),
    t('reviews.items')[0]?.quote.slice(0, 48) ?? '',
    t('app.label'),
    t('app.body').replace(/<\/?(?:em|booking)>/g, '').slice(0, 32),
    t('basement.franchiseMail'),
    t('common.english'),
    t('common.polish'),
  ]
  const missing = required.filter((phrase) => phrase && !html.includes(esc(phrase)))
  if (missing.length) {
    throw new Error(`Crawlable HTML is missing: ${missing.join(' | ')}`)
  }
  const foreign =
    getLocale() === 'pl'
      ? 'Gaming Lounge & Entertainment in Warsaw and Wrocław'
      : 'Lokal gamingowy i rozrywka w Warszawie i Wrocławiu'
  if (html.includes(foreign)) {
    throw new Error(`Crawlable HTML contains the other locale: ${foreign}`)
  }
}
