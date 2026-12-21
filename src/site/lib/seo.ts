/** Crawlable head for https://primelounge.club/. Injected into each locale HTML file by Vite. */

import { getLocale, localePath, questionIds, t, type Locale } from '../copy/translate.ts'
import { venuePath, VENUE_SLUGS, type VenueSlug } from './paths.ts'

export const SITE_ORIGIN = 'https://primelounge.club'
export const SITE_URL = `${SITE_ORIGIN}/`
export const PL_URL = `${SITE_ORIGIN}/pl/`

export const COMPANY_NAME = 'Prime Cyber Lounge Sp. z o.o.'
/** Polish NIP. The VAT id is the same number with the PL prefix. */
export const COMPANY_NIP = '5273090507'
export const COMPANY_VAT_ID = `PL${COMPANY_NIP}`

const ORGANIZATION_ID = `${SITE_URL}#organization`
const SITE_NAME = 'Prime'

export type InstagramProfile = {
  id: 'warsaw' | 'wroclaw'
  handle: 'prime_warsaw' | 'prime_wroclaw'
  city: string
  href: 'https://www.instagram.com/prime_warsaw/' | 'https://www.instagram.com/prime_wroclaw/'
}

export function instagramProfiles(): InstagramProfile[] {
  return [
    {
      id: 'warsaw',
      handle: 'prime_warsaw',
      city: t('common.warsaw'),
      href: 'https://www.instagram.com/prime_warsaw/',
    },
    {
      id: 'wroclaw',
      handle: 'prime_wroclaw',
      city: t('common.wroclaw'),
      href: 'https://www.instagram.com/prime_wroclaw/',
    },
  ]
}

/** Built for the document locale. Node SEO calls `instagramProfiles()` after `setLocale`. */
export const INSTAGRAMS = instagramProfiles()

export function tiktokProfile() {
  return {
    label: t('basement.tiktok'),
    href: 'https://www.tiktok.com/@primelounge.club' as const,
  }
}

export const TIKTOK = tiktokProfile()

export type SeoVenue = {
  id: 'mennica' | 'mokotow' | 'wroclaw'
  shortName: string
  name: string
  streetAddress: string
  addressLocality: string
  /** Published on the postal address when we have one. */
  postalCode?: string
  telephone: string
  telephoneLabel: string
  telegram: string
  instagram: InstagramProfile['href']
  /** Google listing id. The address link and the map embed both use it. */
  mapsCid: string
  latitude: number
  longitude: number
}

/** Same Google listing for a click and, with `output=embed`, for the iframe. */
export function mapsHref(cid: string, embed = false) {
  const embedFlag = embed ? '&output=embed' : ''
  return `https://www.google.com/maps?cid=${cid}&hl=${t('meta.lang')}&z=16${embedFlag}`
}

const VENUE_IDS = VENUE_SLUGS

const VENUE_DATA: Record<
  VenueSlug,
  {
    telephone: string
    telegram: string
    instagram: InstagramProfile['href']
    mapsCid: string
    latitude: number
    longitude: number
    postalCode?: string
  }
> = {
  mennica: {
    telephone: '+48530811888',
    telegram: 'https://t.me/primewarsaw',
    instagram: 'https://www.instagram.com/prime_warsaw/',
    mapsCid: '14272506656234488151',
    latitude: 52.2341,
    longitude: 20.9927,
  },
  mokotow: {
    telephone: '+48530822888',
    telegram: 'https://t.me/primemokotow',
    instagram: 'https://www.instagram.com/prime_warsaw/',
    mapsCid: '8832738091500516673',
    latitude: 52.176772,
    longitude: 21.001543,
    postalCode: '02-697',
  },
  wroclaw: {
    telephone: '+48530881888',
    telegram: 'https://t.me/primewroclaw',
    instagram: 'https://www.instagram.com/prime_wroclaw/',
    mapsCid: '1448489213028860593',
    latitude: 51.1057,
    longitude: 17.0324,
    postalCode: '50-051',
  },
}

export function seoVenues(): SeoVenue[] {
  return VENUE_IDS.map((id) => {
    const data = VENUE_DATA[id]
    return {
      id,
      shortName: t(`venues.${id}.shortName`),
      name: t(`venues.${id}.name`),
      streetAddress: t(`venues.${id}.street`),
      addressLocality: t(`venues.${id}.city`),
      telephoneLabel: t(`venues.${id}.phoneLabel`),
      ...data,
    }
  })
}

/** Built for the document locale. Node SEO calls `seoVenues()` after `setLocale`. */
export const SEO_VENUES: SeoVenue[] = seoVenues()

export function pageUrl(locale: Locale = getLocale()) {
  return `${SITE_ORIGIN}${localePath(locale)}`
}

export function venuePageUrl(id: VenueSlug, locale: Locale = getLocale()) {
  return `${SITE_ORIGIN}${venuePath(id, locale)}`
}

function attr(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
}

function plain(value: string) {
  return value.replace(/<\/?(?:em|booking)>/g, '')
}

function businessNode(venue: SeoVenue) {
  return {
    '@type': 'EntertainmentBusiness',
    '@id': `${SITE_URL}#${venue.id}`,
    name: venue.name,
    url: venuePageUrl(venue.id),
    telephone: venue.telephone,
    sameAs: [venue.instagram, venue.telegram],
    parentOrganization: { '@id': ORGANIZATION_ID },
    address: {
      '@type': 'PostalAddress',
      streetAddress: venue.streetAddress,
      addressLocality: venue.addressLocality,
      ...(venue.postalCode ? { postalCode: venue.postalCode } : {}),
      addressCountry: 'PL',
    },
    hasMap: mapsHref(venue.mapsCid),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: venue.latitude,
      longitude: venue.longitude,
    },
  }
}

function pageMeta(venueId?: VenueSlug) {
  return {
    title: venueId ? t(`venues.${venueId}.seoTitle`) : t('seo.title'),
    description: venueId ? t(`venues.${venueId}.seoDescription`) : t('seo.description'),
    url: venueId ? venuePageUrl(venueId) : pageUrl(),
  }
}

function structuredData(venueId?: VenueSlug) {
  const home = pageUrl()
  const websiteId = `${home}#website`
  const venues = seoVenues()
  const profiles = instagramProfiles()
  const tiktok = tiktokProfile()
  const sameAs = [...profiles.map((profile) => profile.href), tiktok.href, ...venues.map((venue) => venue.telegram)]
  const venue = venueId ? venues.find((item) => item.id === venueId) : undefined
  const url = venue ? venuePageUrl(venue.id) : home

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: COMPANY_NAME,
        url: SITE_URL,
        logo: `${SITE_ORIGIN}/logo.png`,
        vatID: COMPANY_VAT_ID,
        sameAs,
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: SITE_NAME,
        url: home,
        inLanguage: t('meta.lang'),
        publisher: { '@id': ORGANIZATION_ID },
      },
      ...(venue
        ? [
            {
              '@type': 'WebPage',
              '@id': `${url}#webpage`,
              url,
              name: pageMeta(venue.id).title,
              description: pageMeta(venue.id).description,
              inLanguage: t('meta.lang'),
              isPartOf: { '@id': websiteId },
              about: { '@id': `${SITE_URL}#${venue.id}` },
              mainEntity: { '@id': `${SITE_URL}#${venue.id}` },
              breadcrumb: { '@id': `${url}#breadcrumb` },
            },
            {
              '@type': 'BreadcrumbList',
              '@id': `${url}#breadcrumb`,
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: SITE_NAME, item: home },
                { '@type': 'ListItem', position: 2, name: venue.name, item: url },
              ],
            },
            businessNode(venue),
          ]
        : [
            {
              '@type': 'FAQPage',
              '@id': `${home}#faq`,
              inLanguage: t('meta.lang'),
              isPartOf: { '@id': websiteId },
              mainEntity: questionIds.map((id) => ({
                '@type': 'Question',
                name: t(`questions.${id}.q`),
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: plain(t(`questions.${id}.a`)),
                },
              })),
            },
            ...venues.map((item) => businessNode(item)),
          ]),
    ],
  }
}

function hreflangLinks(venueId?: VenueSlug) {
  const en = venueId ? venuePageUrl(venueId, 'en') : SITE_URL
  const pl = venueId ? venuePageUrl(venueId, 'pl') : PL_URL
  return [
    `<link rel="alternate" hreflang="en" href="${en}" />`,
    `<link rel="alternate" hreflang="pl" href="${pl}" />`,
    `<link rel="alternate" hreflang="x-default" href="${en}" />`,
  ]
}

/** Tags injected before `</head>`. Social crawlers read this HTML and do not run JS. */
export function headMarkup(venueId?: VenueSlug) {
  const meta = pageMeta(venueId)
  const title = attr(meta.title)
  const description = attr(meta.description)
  const image = `${SITE_ORIGIN}/og.jpg`
  const locale = t('meta.ogLocale')
  const alternateLocale = getLocale() === 'pl' ? 'en_US' : 'pl_PL'
  const json = JSON.stringify(structuredData(venueId)).replaceAll('<', '\\u003c')

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${meta.url}" />`,
    ...hreflangLinks(venueId),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${attr(SITE_NAME)}" />`,
    `<meta property="og:url" content="${meta.url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="${attr(locale)}" />`,
    `<meta property="og:locale:alternate" content="${attr(alternateLocale)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<link rel="icon" href="/favicon.png" type="image/png" />`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
    `<script type="application/ld+json">${json}</script>`,
  ].join('\n    ')
}

/** Values the browser writes into the existing head tags when the club changes. */
export function headState(venueId?: VenueSlug) {
  const meta = pageMeta(venueId)
  return {
    title: meta.title,
    description: meta.description,
    url: meta.url,
    en: venueId ? venuePageUrl(venueId, 'en') : SITE_URL,
    pl: venueId ? venuePageUrl(venueId, 'pl') : PL_URL,
    json: JSON.stringify(structuredData(venueId)),
  }
}
