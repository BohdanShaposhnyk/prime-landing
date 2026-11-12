import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { assertCrawlMarkup, crawlMarkup } from './src/site/lib/crawl.ts'
import { notFoundHtml } from './src/site/lib/not-found.ts'
import { headMarkup } from './src/site/lib/seo.ts'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

const NOT_FOUND_FONTS = [
  ['fonts/bebas-neue-latin-400-normal.woff2', '@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2'],
  ['fonts/barlow-latin-400-normal.woff2', '@fontsource/barlow/files/barlow-latin-400-normal.woff2'],
  ['fonts/barlow-latin-500-normal.woff2', '@fontsource/barlow/files/barlow-latin-500-normal.woff2'],
] as const

function fontPath(spec: string) {
  return path.join(rootDir, 'node_modules', spec)
}

/** Same sentences as the page, written into the file the host serves. */
function primeCrawl(): Plugin {
  return {
    name: 'prime-crawl',
    transformIndexHtml(html) {
      if (!html.includes('<!--prime-crawl-->')) {
        throw new Error('index.html is missing <!--prime-crawl-->')
      }
      const next = html.replace('<!--prime-crawl-->', crawlMarkup())
      assertCrawlMarkup(next)
      return next
    },
  }
}

function primeSeo(): Plugin {
  const markup = headMarkup()
  return {
    name: 'prime-seo',
    transformIndexHtml(html) {
      return html.replace('<!--prime-seo-->', markup)
    },
  }
}

/** Real 404 document plus the faces it uses. Unknown HTML paths get it in dev too. */
function primeNotFound(): Plugin {
  const html = notFoundHtml()
  return {
    name: 'prime-not-found',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0] ?? ''
        const font = NOT_FOUND_FONTS.find(([name]) => url === `/${name}`)
        if (font) {
          res.setHeader('Content-Type', 'font/woff2')
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
          res.end(readFileSync(fontPath(font[1])))
          return
        }
        const accept = req.headers.accept ?? ''
        const document = req.method === 'GET' || req.method === 'HEAD'
        if (!document || !accept.includes('text/html')) return next()
        if (url === '/' || url === '/index.html' || url === '/404.html') return next()
        if (url.startsWith('/@') || url.startsWith('/src/') || url.startsWith('/node_modules/')) return next()
        if (/\.[a-z0-9]+$/i.test(url)) return next()
        res.statusCode = 404
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.setHeader('X-Robots-Tag', 'noindex')
        res.end(html)
      })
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
  plugins: [react(), tailwindcss(), primeSeo(), primeCrawl(), primeNotFound()],
  resolve: {
    alias: {
      '@': path.resolve(rootDir, './src'),
    },
  },
})
