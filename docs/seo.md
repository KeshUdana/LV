# SEO

How search engines and link previews see the site. Structured data has its own page: [structured-data.md](structured-data.md).

## Where things are

| File | Job |
| --- | --- |
| `src/data/seo.ts` | The address, title and description of each public page |
| `src/components/SEOHead.astro` | Writes them into the page, with the canonical address, icons and share tags |
| `src/data/share-image.ts` | Cuts the share photograph during the build |
| `src/pages/sitemap.xml.ts` | Writes the sitemap from the list in `seo.ts` |
| `public/robots.txt` | Crawler rules and the sitemap's address |

**To add a page:** add it to `pages` in `seo.ts` and pass `seo={pages.name}` to `BaseLayout`. It then joins the sitemap by itself. The build stops if a page is given another page's details.

Everything is plain HTML made during the build. There is no SEO package and no JavaScript.

## Titles and descriptions

| Page | Title | Description |
| --- | --- | --- |
| `/` | Leknin Villa \| Villa and Cabin Stay in Tangalle, Sri Lanka | Discover Leknin Villa in Tangalle, Sri Lanka. Explore a welcoming villa, a separate cabin and a garden swimming pool on the southern coast. |
| `/stay/` | Stay at Leknin Villa \| Villa and Cabin in Tangalle | Explore two places to stay at Leknin Villa in Tangalle, Sri Lanka: a two-bedroom villa and a separate cabin, with their facilities and booking links. |
| `/gallery/` | Leknin Villa Gallery \| Villa, Cabin and Garden | Explore photographs of Leknin Villa, including its villa, separate cabin, garden, swimming pool and outdoor spaces. |
| `/tangalle/` | Discover Tangalle \| Local Guide by Leknin Villa | Explore Tangalle, Sri Lanka, with a short guide to beaches, a rock temple, wildlife and day trips recommended by Leknin Villa. |
| `/contact/` | Contact Leknin Villa \| Tangalle, Sri Lanka | Contact Leknin Villa in Tangalle, Sri Lanka, by WhatsApp, telephone or email, and find the Airbnb listings for the villa and the cabin. |

Titles are Keshawa's from the Phase 9 brief. The Stay, Tangalle and Contact descriptions were reworded to be shorter or to name what the page has. Google often shows text from the page instead of the description, so none of this is certain to appear as written.

## Canonical addresses

- Always `https://lekninvilla.com`, without `www`, and with a slash at the end, as `trailingSlash: 'always'` and Cloudflare serve them.
- Built from `siteUrl` in `property.ts` and the page's own path, never from the address the page was opened at.
- Internal links use the same form.
- Redirects from `www` and from HTTP belong to Phase 12.

## Sitemap

`https://lekninvilla.com/sitemap.xml` lists the five pages above and nothing else. It has no `lastmod`, because nothing records when a page really changed, and Google uses that date only when it is reliable. It also ignores `priority` and `changefreq`, so they are left out.

## robots.txt

Every crawler is allowed, with the explicit rule for OAI-SearchBot kept as it was. Phase 9 added only the `Sitemap:` line. The preview pages are not blocked here, because a crawler must be able to open them to see that they are `noindex`. AI crawler policy belongs to Phase 10.

## Pages kept out of search

`/design-preview/` and `/layout-preview/` are `noindex, nofollow`, have no canonical address, share tags or structured data, and are not in the sitemap or the navigation. Delete them before launch.

There is no 404 page yet. Cloudflare returns the right status with an empty page. See [launch-readiness.md](launch-readiness.md).

## Sharing

Every public page has Open Graph and X card tags. They use the page's own title, description and canonical address, and one shared photograph.

| | |
| --- | --- |
| Photograph | `cabin-and-villa-by-pool.jpg`: the cabin, the villa and the pool. Rights confirmed by Keshawa on 23 December 2026 |
| File | JPEG, 1200 × 630, 208 KB. Visitors never download it |
| Wordmark | None. Previews already print the name beside the picture |
| Locale | `en_LK`, from the brief |

## Icons

The approved logo is too wide and detailed to read at 16 pixels, so the icon is its leaf: complete, with the logo's own outline and gold, on the site's ivory.

| File | For |
| --- | --- |
| `public/favicon.svg` | Browsers |
| `public/favicon.png`, 96px | Google Search, whose list of supported icon formats does not include SVG, and older browsers |
| `public/apple-touch-icon.png`, 180px | iPhone and iPad home screens |

Keep these file names. Google asks for the icon's address to stay the same.

## Audit before Phase 9

| Finding | Result |
| --- | --- |
| Titles, descriptions, canonical addresses | All present, unique and correct |
| Broken links, missing anchors, orphaned pages | None |
| Headings, language, alt text | One `h1` on each page, no skipped levels, `lang="en"`, every image has an `alt` |
| Preview pages | Already `noindex`, but also carried share tags. Removed |
| Sitemap, icons, share image, structured data | Missing. Added |
| Pages wrongly marked `noindex` | None |

## Checks, 23 December 2026

Run on the built files and in Chrome against Wrangler:

- Type check and build: no errors.
- All five pages: one title, description and canonical address each, no duplicates, no `noindex`, no preview or local addresses.
- Every internal link, anchor and image file exists. The sitemap parses and lists five addresses.
- Each page body is identical to the one before this phase.
- No console errors, and nothing blocked by the Content Security Policy.

Still to do on the live site: see [launch-readiness.md](launch-readiness.md).

## References

- [Titles](https://developers.google.com/search/docs/appearance/title-link), [descriptions](https://developers.google.com/search/docs/appearance/snippet) and [site names](https://developers.google.com/search/docs/appearance/site-names)
- [Canonical addresses](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Icons in search results](https://developers.google.com/search/docs/appearance/favicon-in-search)
- [Open Graph](https://ogp.me/)
