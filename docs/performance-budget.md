# Performance budget

These limits apply to the home page on a phone, on a first visit, before scrolling. Images deferred until the visitor scrolls do not count. The limits are targets: do not ruin a photograph to meet one. Raise it with the owner instead.

| Measure | Limit | Phase 4 |
| --- | --- | --- |
| Total transfer, compressed | 350 KB | 230 to 262 KB |
| Hero image | 130 KB | 92 to 124 KB |
| Fonts | 80 KB | 43.4 KB in 2 files |
| Logo, compressed | none set | 4.7 KB |
| CSS, compressed | 15 KB | 3.6 KB |
| JavaScript, compressed | 5 KB | 0 |
| HTML, compressed | 20 KB | 2.3 KB |
| Third-party requests | 0 | 0 |

Phase 4 figures were measured in Chrome at phone sizes on 22 December 2026, against the built site served by Wrangler. HTML, CSS and logo are gzip sizes. The lower figures are for double-density phones, the higher ones for triple-density phones. The total includes the introduction photograph (79 KB): it is lazy-loaded, but Chrome fetches it early because it is close to the first screen. The styles for `/design-preview/` are a separate 1 KB file that only that page loads.

| Experience, simulated slow 4G | Limit | Phase 4 |
| --- | --- | --- |
| Largest Contentful Paint | 2.5 s, aiming for 2.0 s | 2.0 s in Lighthouse; 2.1 to 2.5 s on a triple-density phone |
| Interaction to Next Paint | 200 ms | Not measured; the page has no scripts to delay it |
| Cumulative Layout Shift | 0.1, aiming for 0.05 | 0; 0.01 at 320px wide |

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

Also run Lighthouse in mobile mode against `npm run preview`. Phase 4 scored 99 for performance and 100 for accessibility.
