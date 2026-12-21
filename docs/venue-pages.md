# Venue pages are built. Service pages are not.

`/mennica/`, `/mokotow/`, and `/wroclaw/`, plus the same three under `/pl/`, are real documents. Each cold-loads at 200 with its own title, description, canonical, heading, and paragraph. The React app is still the one scroll, opened on that club. Service URLs such as `/karaoke` are not in this build.

The audit asks for two layers. First, a page each for Prime Mennica, Prime Mokotów, and Prime Wrocław, with that club’s photos, address, rates, hours, and booking. Then service URLs such as `/karaoke`, `/cinema`, `/gaming`, `/bar`, and `/menu`. The point is local search: a query like “karaoke Warsaw” needs its own result, with its own title and heading. The homepage title covers the brand and every service at once, so it is a weak match for one service in one city.

## What the site stays

The page stays one scroll: hero, spiral, offers, events, locations, reviews, questions, atmosphere, app, basement. A venue or service URL is another entry into that same scroll, opened already on the matching card. Same components, different first card, different title, heading, and paragraph.

The working layout, once there is copy for it:

- The homepage spiral is the three venues. Scroll still picks a card.
- Each venue card has a short second axis of that club’s services, with that club’s stills and line.
- The homepage remains the brand tour, with one `h1`, and still mentions every club and every service.
- A venue path such as `/mokotow` opens the same spiral already on Mokotów.
- A service path such as `/mokotow/karaoke` opens that venue’s service axis already on karaoke.

Three venues times the zone list is about twenty snap stops. That full matrix does not go on the homepage scroll. The homepage spiral stays the three venues. Service depth belongs to the venue it describes.

## What counts as a page

The same React component can render every URL. Search engines do not see components. They request a URL the way a new tab does, and they never watch a scroll session.

A path counts when a cold load of it returns status 200 and the first paint is about that club or that service:

- its own `<title>`, meta description, and heading
- a paragraph that is true of that club or that service
- a canonical that points at itself (`/mokotow` canonicals to `/mokotow`, the homepage canonicals to `/`)
- a normal link in the page, an `<a href>`, plus a row in `sitemap.xml`

Changing the address bar while the visitor scrolls does not create that page. A path that exists only after a person scrolls is invisible to a crawler. If `/mokotow` still paints the hero first and then scrolls down through the same full page, the URL is indexed as a copy of the homepage and folded back into `/`.

The HTML for each path has to contain that heading and paragraph before JavaScript runs. The audit already flagged an empty view-source on the homepage. These URLs are the case where that has to be fixed: the build writes one HTML document per path.

## Host

These URLs are not redirects. A redirect to `/` deletes the extra result.

The venue documents are real files (`mennica/index.html` and the rest), so the host answers 200. They are not rewritten onto `/`. A missing slash redirects to the slashed path. `public/.htaccess` still serves `404.html` for an unknown path.

`/index.html` keeps its 301 to `/`. `www` and `http` keep their redirects to `https://primelounge.club/`. Unknown paths that are not in this set still 404.

## Paths to expect in the plan

Venue ids already in the site: `mennica`, `mokotow`, `wroclaw`.

Zone ids already in the site: `play`, `sim`, `bar`, `karaoke`, `room`, `hall`, `hookah`. `prices` is a card on the spiral, not a service a person searches for.

The audit names root service paths (`/karaoke`, `/cinema`, `/gaming`, `/bar`, `/menu`). The layout above nests the service under the venue (`/mokotow/karaoke`). The plan should say which of those it is actually writing copy for. Build the set that has a real paragraph, not the full city × service grid.

Copy stays in `src/site/copy/en.json` and `src/site/copy/pl.json`. Paths, venue ids, and map data stay in TypeScript. The venue URLs exist in both languages. Service pages still need their own paragraphs.

## What the content plan has to bring

One block per URL they want indexed:

- the path
- title, description, and the heading
- a short paragraph that is not the homepage sentence with the city swapped
- which photos belong to that club or that service
- hours, if they differ from the shared `16:00-03:00`
- rates, only where a number is allowed to be published
- the booking link for that club, if it differs from `https://prime.booking.enes.tech/`

Swapping “Warsaw” for “Wrocław” in the same paragraph is a doorway page. Google treats those as spam, and the audit already asked for real differences between the clubs.

Schema that the homepage deliberately leaves off can start here, per URL, once the fields exist: `LocalBusiness` for a venue, `BreadcrumbList` on an inner path, `Service` when a service page has its own copy. Prices go into schema only when they are published on the page.

## When the plan arrives

Check it against this note before building.

1. Every requested URL has its own paragraph and its own photos. Drop any row that is a renamed copy.
2. Confirm root service paths versus venue/service paths, and keep the smaller set.
3. The homepage scroll stays the three-venue spiral. Service depth is per venue.
4. Each path cold-loads at 200, with its heading in the HTML, its own canonical, a real link, and a sitemap row.
5. No redirect from those paths to `/`.
