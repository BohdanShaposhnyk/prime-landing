# SEO status — primelounge.club

Audit of `prime-demo-gray.vercel.app`, filtered against this one-page site. Status is what shipped in this repo, or what the client’s host does when `primelounge.club` moves off the old site. The demo Vercel project is private and is deleted after handoff. It does not become production.

## 1. HTTPS — after deploy

The client’s host forces HTTPS once `primelounge.club` points at the new site. Open `https://primelounge.club/` and confirm the lock.

## 2. Human URLs — already fine

The site is one page at `/`.

## 3. Duplicates — done for the file URLs

`/index.html` and `/index.html/` permanently redirect to `/`.

`/index.html` redirects to `/` only when the host reads `vercel.json`. That file is not inside `dist`. On another host, add the same redirect there.

After deploy, send `www.primelounge.club` to the apex and confirm `http://` lands on `https://primelounge.club/`.

## 4. Meta duplicates — already fine

One title and one description.

## 5. Robots — production file left open

`public/robots.txt` stays `Allow: /` with the production sitemap. `Disallow: /` would have blocked the real site. While the demo still exists, `*.vercel.app` responses send `noindex`. Deleting the demo project removes that URL.

After deploy, open `https://primelounge.club/robots.txt` and confirm it allows crawling and lists `https://primelounge.club/sitemap.xml`.

## 6. Sitemap — already in the repo

`public/sitemap.xml` lists `https://primelounge.club/`, `https://primelounge.club/pl/`, and the six venue documents (`/mennica/`, `/mokotow/`, `/wroclaw/`, and the same three under `/pl/`).

After deploy, open `https://primelounge.club/sitemap.xml`. Expect 200 and those eight addresses.

## 7. Server and 404 page — done

Unknown addresses return 404 with a Prime page: black field, “This page is not here”, and a link back home. The page is `noindex`. It replaces the current `primelounge.club` 404 when this build is the live site.

After deploy, open `https://primelounge.club/this-page-is-not-here`. Expect status 404 and the Prime page, not the old club page and not Vercel’s plain 404.

## 8. Broken links — already fine

The crawl found none.

## 9. Redirects inside the page — already fine

The crawl found no 301 or 302 links in the page.

## 10. Headings — done

The only `h1` is `enter your prime`, present before fonts load. The `PRIME` wordmark is a paragraph.

## 11. CMS fields — skipped

There is no admin. Copy is `src/site/copy/en.json`.

## 12. Schema — done for this page

The head has `WebSite` and `FAQPage` for the six questions already on the page. BreadcrumbList, Service, OfferCatalog, and Event stay off: no inner pages, no published hourly prices, no event list.

## 13. Open Graph — done

`og:site_name` is Prime. Image, title, description, and 1200×630 size were already in the head. The old-site image was left out.

## 14. Speed — already fine

The audit measured the homepage at about half a second.

## 15. On-site search — skipped

A lounge landing page does not need a search box.

## 16. Empty pages — already fine

None found.

## 17. Technical pages — already fine

There is no cart or admin to hide.

## 18. Spam — already fine

No stuffing found.

## 19. Title, description, h1 — done as a light title edit

Title: `Prime Warsaw and Wrocław — gaming, karaoke, cinema, hookah, bar`.

The description is unchanged. The `h1` stays `enter your prime`.

## 20. Image alts — skipped

The spreadsheet flags decorative backgrounds, marks, and icons that correctly use an empty alt. Content images already have alts.

## 21. Backlinks — already fine

Nothing to change in the repo.

## 22. Outbound links — already fine

Maps, Instagram, Telegram, the app stores, and booking are the real destinations.

## 23. Search Console — after deploy

Do not commit the token. In DNS for `primelounge.club`, add a TXT record:

`google-site-verification=GWuN4yM7kxnZDeXvOs946ksmgvMhwf3zcepkX6zijWI`

Tell the auditor when it resolves so they can press verify.

## Additional

1. **Booking leaves the site — skipped.** `https://prime.booking.enes.tech/` is the booking system.
2. **A page per venue — built.** `/mennica/`, `/mokotow/`, `/wroclaw/`, and the Polish twins. Service URLs are still not built. See `docs/venue-pages.md`.
3. **Polish — skipped.** The site stays English until a second language is asked for.
4. **Service URLs — skipped.** No `/karaoke`, `/cinema`, `/gaming`, `/bar`, or `/menu` in this pass.
5. **Empty view-source — skipped as a prerender project.** Google runs JavaScript. The `h1` is in the first render, and the FAQ is also in the static JSON-LD.
6. **Photo quality — already fixed.** Zone stills were recompressed.

## Deploy checklist

The private demo on Vercel is not the live site. Hand off the repo, then delete that demo project. Do not upload `dist` by itself: `vercel.json` sits outside it, and that file is the `/index.html` redirect and the asset cache.

**If the client hosts on their own Vercel account:** they import this repo and add `primelounge.club` as the primary domain. Vercel builds the repo. DNS for the domain moves from the old host to their project. In those domain settings, send `www` to the apex and let Vercel force HTTPS.

**If the old host stays:** replace the old files with the contents of `dist`, and on that host force HTTPS, send `www` to the apex, redirect `/index.html` to `/`, and serve `404.html` with status 404.

Then, on the live domain:

1. Open `https://primelounge.club/` and confirm the lock.
2. Open `/robots.txt`. It allows crawling and lists `https://primelounge.club/sitemap.xml`.
3. Open `/sitemap.xml`. Expect 200, the two home URLs, and the six venue URLs.
4. Open `/index.html`. Expect a 301 to `/`.
5. Open `/this-page-is-not-here`. Expect status 404 and the Prime page.
6. In DNS for `primelounge.club`, add the Search Console TXT record from section 23.
7. Tell the auditor the TXT is live.
