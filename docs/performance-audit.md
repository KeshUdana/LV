# Performance audit

Phase 11, 23 December 2026. The limits are in [performance-budget.md](performance-budget.md). What was found before the fixes is in [phase-11-initial-audit.md](phase-11-initial-audit.md).

**Result:** every page meets the 2.5 s limit for Largest Contentful Paint on simulated slow 4G, as a median. No page meets the 2.0 s target on every device. There is still no JavaScript.

## How it was measured

- **Site:** the production build, served by Wrangler 4.176.2 on the same computer, compressed with gzip.
- **Computer:** Windows 11, Intel Core i7-13620H, 16 GB. Chrome 159, headless, with an empty cache for each run.
- **Slow 4G:** 562 ms delay and 1.47 Mbps on real downloads, with the processor four times slower.
- **Repeats:** three runs on each page. The first run after starting Chrome is often slower. It is included.
- These are laboratory numbers, not visitors' experience, and not Cloudflare's network.

## Loading

Phone: 390px at triple density. Desktop: 1440px. Times in seconds.

| Page | Phone LCP, median | Phone runs | Desktop LCP, median | Desktop runs | Largest element |
| --- | --- | --- | --- | --- | --- |
| Home | 2.2 | 2.2 to 2.9 | 2.2 | 2.1 to 2.5 | Hero photograph |
| Stay | 2.1 | 2.0 to 2.1 | 2.3 | 2.3 to 2.4 | Opening photograph |
| Gallery | 2.0 | 2.0 | 2.0 | 2.0 | Opening photograph |
| Tangalle | 1.9 | 1.9 to 2.4 | 1.9 | 1.8 to 2.0 | A paragraph |
| Contact | 2.0 | 1.9 to 2.1 | 2.2 | 1.9 to 3.6 | Veranda photograph |

- **Cumulative Layout Shift:** 0 everywhere except Tangalle, at 0.017 at most. The target is 0.05.
- **Total Blocking Time:** 126 ms at most. With no scripts, this is the browser's own layout work.
- **Interaction to Next Paint:** not measured. It exists only as data from real visitors, and Total Blocking Time is not a substitute for it. With no JavaScript there is little that could delay a tap.

### What the home page waits for

| Step, median phone run | Time |
| --- | --- |
| HTML starts to arrive | 0.57 s |
| Hero request starts | 0.72 s |
| Hero finishes downloading, 127 KB | 2.05 s |
| Hero is on screen | 2.18 s |

The browser finds the hero at once, in the HTML, and asks for it first. Most of the wait is the download itself. A smaller or rougher photograph is the only large saving left, and it was not made, because the hero's look is approved.

## First visit

Unthrottled, before scrolling, in KB. The limit is 350 KB on a phone.

| Page | Phone, 3x | Phone, 2x | Tablet, 768px 2x | Desktop | Phone 3x on slow 4G |
| --- | --- | --- | --- | --- | --- |
| Home | 333 | 268 | **412** | 267 | **394** |
| Stay | 283 | 184 | **395** | 335 | **459** |
| Gallery | 315 | 215 | **429** | 263 | **425** |
| Tangalle | 65 | 65 | 65 | 65 | 65 |
| Contact | 148 | 124 | 101 | 101 | 148 |

After scrolling to the end, with every photograph on the page:

| Page | Phone, 3x | Phone, 2x | Tablet | Desktop |
| --- | --- | --- | --- | --- |
| Home | 436 | 326 | 453 | 314 |
| Stay | 1,176 | 766 | 991 | 837 |
| Gallery | 1,333 | 790 | 1,372 | 1,004 |
| Tangalle | 176 | 137 | 137 | 137 |
| Contact | 148 | 124 | 101 | 101 |

### Why some are over 350 KB

**Accepted limitation.** Everything needed for the first screen is within the limit. The rest is photographs that Chrome chooses to fetch early.

- **Slow connections:** Chrome starts lazy photographs from further down the page, so that they are ready in time. They come after the first photograph and do not delay it. Only JavaScript could change this.
- **Tablets:** the screen is tall and dense, so four to nine lazy photographs count as near it. The first photograph alone is 130 to 143 KB.
- **Gallery, the 204 to 417 KB reported in Phase 6:** the same two reasons. Lazy loading, sizes and caching are all correct.

Opening a photograph in the gallery downloads one more file, 80 to 491 KB. Nobody downloads it without asking.

## Photographs

Checked in Chrome on all five pages, on two phones, a tablet and a desktop.

- All are AVIF, with WebP and JPEG for older browsers. All have a width and height. None is broken or downloaded twice.
- One photograph on each page has priority: the opening one. The Tangalle page has none, because its first screen is text. Everything below is lazy.
- No photograph is delivered much larger than its frame on phones. Some small desktop ones are up to 1.6 times wider than needed, which costs a few KB each.
- **Changed:** the home page's garden photograph gained a 720px size. Double-density phones and tablets now get 68 KB instead of 81 KB. Quality and appearance are the same.

## CSS, fonts and scripts

| Item | Result |
| --- | --- |
| CSS | Two files on each page: 3.3 KB shared, 0.1 to 1 KB for the page. They block rendering briefly, and moving them into the HTML would weaken the Content Security Policy |
| JavaScript | None, and no third-party requests |
| Fonts | Two files, 43 KB: Marcellus, and Source Sans 3 as one file for all weights. Latin only. Text shows at once in a size-matched system font |
| Font preloading | Not added. It would compete with the first photograph |
| HTML | 7.4 KB at most with full gzip compression. Wrangler's lighter setting sends 11.7 KB |

## Caching

Seen in the local preview. **Requires production verification.**

| Files | Rule | Why |
| --- | --- | --- |
| `/_astro/`: CSS, fonts, photographs | One year, `immutable` | Names contain a hash, so a changed file has a new name |
| HTML, `robots.txt`, sitemap, icons | `max-age=0, must-revalidate` | Changes show at once. An unchanged page answers 304 with no body |

The one-year rule also reaches 404 answers under `/_astro/` in the preview. If Cloudflare does the same, a browser that asks for a file during a deployment could remember that it was missing. Check it on the live site.

## Lighthouse

Version 13.9.1, mobile settings.

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| All five | Not available | 100 | 100 | 92 |

- **Performance** could not be scored. Lighthouse stops with `NO_NAVSTART` in both Chrome 159 and Edge 159 on this computer, because it cannot find the start of the page load in the browser's recording. The measurements above replace it. Run [PageSpeed Insights](https://pagespeed.web.dev/) on the live site.
- **SEO** loses 8 points to one false alarm about `robots.txt`, explained in [security-audit.md](security-audit.md). Without it the score is 100.

## To check on the live site

- PageSpeed Insights on all five pages.
- Loading from a phone in Sri Lanka.
- Real visitors' Core Web Vitals in Search Console, once there are enough visits.
