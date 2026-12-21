import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Connect, type Plugin } from 'vite'
import { setLocale, type Locale } from './src/site/copy/translate.ts'
import { assertCrawlMarkup, assertVenueMarkup, crawlMarkup } from './src/site/lib/crawl.ts'
import { notFoundHtml } from './src/site/lib/not-found.ts'
import {
  canonicalPagePath,
  localeDocumentPath,
  parsePagePath,
  parseVenuePath,
  venuePath,
  VENUE_SLUGS,
  type VenueSlug,
} from './src/site/lib/paths.ts'
import { headMarkup } from './src/site/lib/seo.ts'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

const NOT_FOUND_FONTS = [
  ['fonts/bebas-neue-latin-400-normal.woff2', '@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2'],
  ['fonts/bebas-neue-latin-ext-400-normal.woff2', '@fontsource/bebas-neue/files/bebas-neue-latin-ext-400-normal.woff2'],
  ['fonts/barlow-latin-400-normal.woff2', '@fontsource/barlow/files/barlow-latin-400-normal.woff2'],
  ['fonts/barlow-latin-ext-400-normal.woff2', '@fontsource/barlow/files/barlow-latin-ext-400-normal.woff2'],
  ['fonts/barlow-latin-500-normal.woff2', '@fontsource/barlow/files/barlow-latin-500-normal.woff2'],
  ['fonts/barlow-latin-ext-500-normal.woff2', '@fontsource/barlow/files/barlow-latin-ext-500-normal.woff2'],
] as const

function fontPath(spec: string) {
  return path.join(rootDir, 'node_modules', spec)
}

function localeFromHtml(html: string, filename = '', urlPath = ''): Locale {
  const file = `${filename} ${urlPath}`.replaceAll('\\', '/')
  if (/(^|\/)pl(\/|$)/.test(file) || /<html\b[^>]*\slang="pl"/.test(html)) return 'pl'
  return 'en'
}

function applyLocale(html: string, filename?: string, urlPath?: string) {
  const locale = localeFromHtml(html, filename, urlPath)
  setLocale(locale)
  return locale
}

function marked(marker: string, body: string) {
  return `<!--${marker}-->\n    ${body}\n    <!--/${marker}-->`
}

function venueFrom(originalUrl?: string, requestPath = ''): VenueSlug | undefined {
  return parseVenuePath(originalUrl || requestPath)?.venue
}

function fillMarked(html: string, marker: string, body: string) {
  const start = `<!--${marker}-->`
  const end = `<!--/${marker}-->`
  const pattern = new RegExp(`${start}[\\s\\S]*?${end}`)
  if (!pattern.test(html)) throw new Error(`Built HTML is missing ${start}`)
  return html.replace(pattern, marked(marker, body))
}

/** Same sentences as the page, written into the file the host serves. */
function primeCrawl(): Plugin {
  return {
    name: 'prime-crawl',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        applyLocale(html, ctx.filename, ctx.path)
        if (!html.includes('<!--prime-crawl-->')) {
          throw new Error('index.html is missing <!--prime-crawl-->')
        }
        const venue = venueFrom(ctx.originalUrl, ctx.path)
        const next = html.replace('<!--prime-crawl-->', marked('prime-crawl', crawlMarkup(venue)))
        if (venue) assertVenueMarkup(next, venue)
        else assertCrawlMarkup(next)
        return next
      },
    },
  }
}

function primeSeo(): Plugin {
  return {
    name: 'prime-seo',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        applyLocale(html, ctx.filename, ctx.path)
        const venue = venueFrom(ctx.originalUrl, ctx.path)
        return html.replace('<!--prime-seo-->', marked('prime-seo', headMarkup(venue)))
      },
    },
  }
}

/** One HTML file per club, cloned from the locale document after the bundle hash is in place. */
function primeVenuePages(): Plugin {
  let outDir = ''
  return {
    name: 'prime-venue-pages',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      if (!outDir) return
      for (const locale of ['en', 'pl'] as const) {
        const sourceName = locale === 'pl' ? 'pl/index.html' : 'index.html'
        const source = readFileSync(path.join(outDir, sourceName), 'utf8')
        setLocale(locale)
        for (const venue of VENUE_SLUGS) {
          let next = fillMarked(source, 'prime-seo', headMarkup(venue))
          next = fillMarked(next, 'prime-crawl', crawlMarkup(venue))
          assertVenueMarkup(next, venue)
          const dest = path.join(outDir, ...(locale === 'pl' ? ['pl', venue] : [venue]), 'index.html')
          mkdirSync(path.dirname(dest), { recursive: true })
          writeFileSync(dest, next)
        }
      }
    },
  }
}

const HOME_PATHS = new Set(['/', '/index.html', '/404.html', '/pl', '/pl/', '/pl/index.html'])

function splitUrl(raw: string | undefined) {
  const value = raw ?? '/'
  const q = value.indexOf('?')
  if (q === -1) return { path: value, search: '' }
  return { path: value.slice(0, q), search: value.slice(q) }
}

/** Real 404 document plus the faces it uses. Unknown HTML paths get it in dev too. */
function primeNotFound(): Plugin {
  const html = notFoundHtml()
  const serve = (dev: boolean): Connect.NextHandleFunction => (req, res, next) => {
        const { path: url, search } = splitUrl(req.url)
        const font = NOT_FOUND_FONTS.find(([name]) => url === `/${name}`)
        if (font) {
          res.setHeader('Content-Type', 'font/woff2')
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
          res.end(readFileSync(fontPath(font[1])))
          return
        }
        const page = parsePagePath(url)
        const canonical = canonicalPagePath(url)
        if (page && canonical && url !== canonical && url !== '/index.html' && url !== '/pl/index.html') {
          res.statusCode = 301
          res.setHeader('Location', `${canonical}${search}`)
          res.end()
          return
        }
        if (page?.slug) {
          req.url = `${localeDocumentPath(page.locale)}${search}`
          return next()
        }
        if (url === '/pl') {
          res.statusCode = 301
          res.setHeader('Location', `/pl/${search}`)
          res.end()
          return
        }
        const venue = parseVenuePath(url)
        if (venue) {
          const canonicalVenue = venuePath(venue.venue, venue.locale)
          if (url !== canonicalVenue) {
            res.statusCode = 301
            res.setHeader('Location', `${canonicalVenue}${search}`)
            res.end()
            return
          }
          if (dev) req.url = `${localeDocumentPath(venue.locale)}${search}`
          return next()
        }
        const accept = req.headers.accept ?? ''
        const document = req.method === 'GET' || req.method === 'HEAD'
        if (!document || !accept.includes('text/html')) return next()
        if (HOME_PATHS.has(url)) return next()
        if (url.startsWith('/@') || url.startsWith('/src/') || url.startsWith('/node_modules/')) return next()
        if (/\.[a-z0-9]+$/i.test(url)) return next()
        res.statusCode = 404
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.setHeader('X-Robots-Tag', 'noindex')
        res.end(html)
  }
  return {
    name: 'prime-not-found',
    configureServer(server) {
      server.middlewares.use(serve(true))
    },
    configurePreviewServer(server) {
      server.middlewares.use(serve(false))
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: '404.html', source: html })
      for (const [name, spec] of NOT_FOUND_FONTS) {
        this.emitFile({
          type: 'asset',
          fileName: name,
          source: readFileSync(fontPath(spec)),
        })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), primeSeo(), primeCrawl(), primeVenuePages(), primeNotFound()],
  resolve: {
    alias: {
      '@': path.resolve(rootDir, './src'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(rootDir, 'index.html'),
        pl: path.resolve(rootDir, 'pl/index.html'),
      },
    },
  },
})
