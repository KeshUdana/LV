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

**The home page is at the limit on slow connections.** The villa preview is fetched alongside the hero and costs it about 0.3 seconds: with the preview blocked, the same test gave 2.2 to 2.3 s, or 2.6 s at triple density. Results varied by up to a second between runs. Phase 5 times come from a throttled Chrome, because Lighthouse failed to record a trace on that day, so do not compare them exactly with Phase 4. Cloudflare can send the hero first over HTTP/2 or HTTP/3, which the local test cannot show. Measure again on a Cloudflare address in Phase 11, before adding more photographs to the home page. `content-visibility: auto` on the preview was tried and did not delay the download.

### Exceptions

- **Browsers without AVIF** get WebP, where the largest phone hero is 212 KB. Current versions of the main browsers support AVIF, so few visitors are affected.
- **Triple-density phones** get a hero up to 960px wide, about 2.5 image pixels for each screen pixel instead of 3. The difference is hard to see, and a larger version was 164 KB.
- **Tablets and desktops** get their own crops, 70 to 207 KB in the sizes tested. The 130 KB limit is for phones.

## Rules

- Static HTML by default. JavaScript only where HTML and CSS cannot do the job.
- No third-party scripts, external fonts, embeds, background videos or image sliders.
- Serve photographs through Astro's image tools as AVIF or WebP, in several widths, with width and height set.
- Load the hero image first with high priority. Never lazy-load it. Lazy-load everything below the first screen.
- Two font files at most: Marcellus regular (14.6 KB), and Source Sans 3 as one variable file covering all weights (28.9 KB). Two separate Source Sans weights would have been 31.4 KB.
- Both fonts cover Latin characters only. Sinhala or Tamil text would need another font and a new budget decision.

## How to measure

Run `npm run build`, then:

```sh
gzip -9c dist/index.html | wc -c
cat dist/_astro/*.css | gzip -9c | wc -c
ls -l dist/_astro
```

Also run Lighthouse in mobile mode against `npm run preview`. Phase 4 scored 99 for performance and 100 for accessibility. In Phase 5 both pages scored 100 for accessibility.
