# Performance budget

These limits apply to the home page on a phone, on a first visit, before scrolling. Images deferred until the visitor scrolls do not count. The limits are targets: do not ruin a photograph to meet one. Raise it with the owner instead.

| Measure | Limit | Home, Phase 4 | Home, Phase 5 | Stay page |
| --- | --- | --- | --- | --- |
| Total transfer, compressed | 350 KB | 230 to 262 KB | 270 to 321 KB | 153 to 272 KB |
| First photograph | 130 KB | 92 to 124 KB | unchanged | 93 KB at most |
| Fonts | 80 KB | 43.4 KB in 2 files | unchanged | the same files |
| Logo, compressed | none set | 4.7 KB | unchanged | the same file |
| CSS, compressed | 15 KB | 3.6 KB | 3.9 KB | 4.1 KB |
| JavaScript, compressed | 5 KB | 0 | 0 | 0 |
| HTML, compressed | 20 KB | 2.3 KB | 3.2 KB | 6 KB |
| Third-party requests | 0 | 0 | 0 | 0 |

Measured in Chrome at phone sizes, 375 to 412px wide, on 22 and 23 December 2026, against the built site served by Wrangler. HTML, CSS and logo are gzip sizes. The higher totals are for triple-density phones. Totals include lazy-loaded photographs that Chrome fetches early because they are near the first screen. On the home page that is now the introduction photograph and the villa preview, which is where the extra 39 to 58 KB comes from.

Scrolling through the whole Stay page downloads 743 KB on a double-density phone, 1.1 MB on a triple-density phone, and 0.8 to 1 MB on tablets and desktops, for 16 photographs.

| Experience, simulated slow 4G | Limit | Home, Phase 4 | Home, Phase 5 | Stay page |
| --- | --- | --- | --- | --- |
| Largest Contentful Paint | 2.5 s, aiming for 2.0 s | 2.0 s in Lighthouse; 2.1 to 2.5 s on a triple-density phone | about 2.5 s; 2.9 s on a triple-density phone | 1.3 to 1.9 s |
| Interaction to Next Paint | 200 ms | Not measured; the page has no scripts to delay it | the same | the same |
| Cumulative Layout Shift | 0.1, aiming for 0.05 | 0; 0.01 at 320px wide | 0 | 0 |

### Phase 6: the late hero, found and fixed

The hero was lazy-loaded by mistake. Astro's `getImage()` adds `loading="lazy"` unless told otherwise, and it came before our own `loading="eager"`. Browsers use the first of two. So the hero waited for the CSS and then shared the connection with the preview photographs. `HomeHero` now passes the loading settings to `getImage()`. The photographs, their quality and the page's appearance did not change.

| Largest Contentful Paint, 390px phone at triple density | Median of 3 | Range |
| --- | --- | --- |
| Home, before the fix | 4.3 s | 4.3 to 4.7 s |
| **Home, after the fix** | **2.1 s** | 2.0 to 2.1 s |
| **Gallery** | **1.9 s** | 1.9 to 2.1 s |
| Stay | 1.9 s | 1.9 s |

These are from Chrome with Lighthouse's slow 4G settings applied to real downloads and a four times slower processor. It is a harsher test than the one in the table above, so compare only within this table. Layout shift was 0 on all of them. Measure again on a Cloudflare address in Phase 11.

### Gallery page

| Measure | Result |
| --- | --- |
| HTML and CSS, compressed | 6.8 KB and about 5 KB. No JavaScript |
| Opening photograph | 53 KB on a double-density phone, 101 KB at triple density |
| First visit, before scrolling | 204 KB at double density, 305 KB at triple density, 417 KB on a double-density tablet, 252 KB on a 1440px desktop |
| First visit on slow 4G | 414 KB at triple density, because Chrome fetches lazy photographs from further down the page on slow connections. They do not delay the opening photograph |
| All 23 photographs, after scrolling | 0.8 MB at double density, 1.3 MB at triple density, 1 MB on a 1440px desktop |
| One larger version, when opened | 80 to 491 KB |

With JavaScript turned off, browsers ignore lazy loading by design, so the whole page downloads at once: 0.8 MB on a double-density phone.

### Phase 7: the Tangalle page

| Measure | Result |
| --- | --- |
| HTML and CSS, compressed | 4.1 KB and 3.7 KB. No JavaScript |
| First visit, before scrolling | About 60 KB at every width from 320 to 1440px, because the first screens have no photograph |
| Photographs | One, lazy-loaded at the end of the page |
| Layout shift | 0 on phones, 0.0002 or less on tablets and desktops |
| Largest Contentful Paint, slow 4G, triple-density phone | 2.0 s, the median of three (1.8 to 2.1 s), measured as in Phase 6 |
| Accessibility | axe found no problems at 320, 375, 390, 768 and 1440px |

The home page gained two host portraits, 7 to 21 KB each as AVIF and lazy-loaded near the end of the page. Its HTML is 3.9 KB compressed. No layout shift, and axe found no problems at 320, 375, 390, 768 and 1440px.

### Phase 8: the Contact page

| Measure | Result |
| --- | --- |
| HTML and CSS, compressed | 2.3 KB and 3.8 KB. No JavaScript |
| First visit | 118 KB on a double-density phone, 142 KB at triple density, 95 KB on a double-density tablet or a 1440px desktop |
| Photographs | One, the villa's veranda. It loads first, because it is on the first screen on tablets and desktops |
| Layout shift | 0 |
| Largest Contentful Paint, slow 4G, triple-density phone | 1.7 s, the median of three, measured as in Phase 6 |
| Accessibility | axe found no problems at 320, 375, 390, 768, 1024 and 1440px |

The other pages gained one line of HTML each and are otherwise unchanged.

### Phase 9: SEO

| Measure | Result |
| --- | --- |
| HTML, compressed | 0.5 KB more on each page and 0.8 KB on Stay. The largest is Gallery, at 7.2 KB of the 20 KB allowed |
| Site icon | 2 KB, once |
| CSS and JavaScript | CSS unchanged. Still no JavaScript |
| Home, first visit on a double-density phone | 274 KB of the 350 KB allowed |
| Share and structured data photographs | Never downloaded by visitors |

The page bodies and image priorities did not change, so the load times above still apply. They were not measured again.

### Exceptions

- **Browsers without AVIF** get WebP, where the largest phone hero is 212 KB. Current versions of the main browsers support AVIF, so few visitors are affected.
- **Triple-density phones** get a hero up to 960px wide, about 2.5 image pixels for each screen pixel instead of 3. The difference is hard to see, and a larger version was 164 KB.
- **Tablets and desktops** get their own crops, 70 to 207 KB in the sizes tested. The 130 KB limit is for phones.

### Phase 11

All five pages were measured again. The results, and the reasons for each figure over a limit, are in [performance-audit.md](performance-audit.md). Tablets and slow connections go over 350 KB because Chrome fetches lazy photographs early. Lowering the photographs' quality to avoid it is not recommended.

## Rules

- Static HTML by default. JavaScript only where HTML and CSS cannot do the job.
- No third-party scripts, external fonts, embeds, background videos or image sliders.
- Serve photographs through Astro's image tools as AVIF or WebP, in several widths, with width and height set.
- Load the hero image first with high priority. Never lazy-load it, and check the built HTML: `getImage()` adds `loading="lazy"` unless given `loading: 'eager'`. Lazy-load everything below the first screen.
- Two font files at most: Marcellus regular (14.6 KB), and Source Sans 3 as one variable file covering all weights (28.9 KB). Two separate Source Sans weights would have been 31.4 KB.
- Both fonts cover Latin characters only. Sinhala or Tamil text would need another font and a new budget decision.

## How to measure

Run `npm run build`, then:

```sh
gzip -9c dist/index.html | wc -c
cat dist/_astro/*.css | gzip -9c | wc -c
ls -l dist/_astro
```

Also run Lighthouse in mobile mode against `npm run preview`. Lighthouse 13.9.1 does not work with Chrome 159 on the project's computer. Phase 4 scored 99 for performance and 100 for accessibility. In Phase 5 both pages scored 100 for accessibility.
