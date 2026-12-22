# Performance budget

These limits apply to the home page on a phone, on a first visit, before scrolling. Images deferred until the visitor scrolls do not count. The limits are targets: do not ruin a photograph to meet one. Raise it with the owner instead.

| Measure | Limit | Phase 3 |
| --- | --- | --- |
| Total transfer, compressed | 350 KB | about 52 KB |
| Hero image | 130 KB | none yet |
| Fonts | 80 KB | 43.4 KB in 2 files |
| Logo, compressed | none set | 4.7 KB |
| CSS, compressed | 15 KB | 3.2 KB |
| JavaScript, compressed | 5 KB | 0 |
| HTML, compressed | 20 KB | 1.1 KB |
| Third-party requests | 0 | 0 |

Phase 3 figures are gzip sizes of the built files on 22 December 2026. The home page is temporary, so they show the cost of the foundation, design system and site shell, not of the finished site. The styles for `/design-preview/` are a separate 1 KB file that only that page loads.

| Experience, simulated slow 4G | Limit |
| --- | --- |
| Largest Contentful Paint | 2.5 s, aiming for 2.0 s |
| Interaction to Next Paint | 200 ms |
| Cumulative Layout Shift | 0.1, aiming for 0.05 |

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

From Phase 4, also run Lighthouse in mobile mode against `npm run preview`.
