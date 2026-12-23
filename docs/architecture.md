# Architecture

## Summary

Astro builds every page to plain HTML and CSS. Cloudflare Workers static assets serves the files. No code runs on a server, and no JavaScript is sent to visitors.

| Area | Choice | Reason |
| --- | --- | --- |
| Framework | Astro 7, `output: 'static'` | Content site; sends no JavaScript by default |
| Language | TypeScript, Astro's `strict` settings | Property facts are type-checked on every build |
| Styling | Plain CSS with variables | A handful of pages does not justify a CSS framework |
| Hosting | Cloudflare Workers static assets, no adapter | Requests for static files are free, and there is no server code to maintain |
| Node.js | 22.23.4 or later, even-numbered releases | Astro's stated requirement |

## Structure

| Path | Contents |
| --- | --- |
| `src/data/property.ts` | Every business fact, typed |
| `src/data/links.ts` | Navigation, booking and contact addresses, built from the property facts |
| `src/data/stays.ts` | Photographs of each stay with their descriptions, and wording built from the facts, such as "2 pm" and the grouped facilities |
| `src/data/gallery.ts` | The gallery's sections, photographs, captions and order |
| `src/data/destination.ts` | The places on the Tangalle page. Sources are in [tangalle-research.md](tangalle-research.md) |
| `src/data/hosts.ts` | The hosts' names, photographs and story |
| `src/data/seo.ts` | Address, title and description of every public page. Also the source of the sitemap |
| `src/data/share-image.ts`, `src/data/structured-data.ts` | The photograph for link previews, and the Schema.org data |
| `src/layouts/BaseLayout.astro` | HTML shell: `SEOHead` in the head, and the site shell below |
| `src/components/` | Page head: `SEOHead` and `StructuredData`. Site shell: `SiteHeader`, `SiteFooter` and `MobileActionBar`. Home page: `HomeHero`, `PropertyIntroduction`, `StayPreview` and `Hosts`. Tangalle page: `DestinationSection`. Both stays: `StayPhoto`, `StayFacts` and `BookingLink`. Gallery: `GallerySection`, which also uses `StayPhoto` |
| `src/pages/` | One file per page, and `sitemap.xml.ts` |
| `src/styles/tokens.css` | Design tokens: colour, type, spacing, containers, breakpoints, buttons |
| `src/styles/base.css` | Reset, headings, links and focus outline |
| `src/styles/layout.css` | Containers, sections, columns, running text |
| `src/styles/components.css` | Text styles, buttons and photograph frames |
| `src/styles/fonts.css` | Font faces and size-matched fallbacks |
| `src/styles/global.css` | Imports the other style files, in order |
| `src/assets/fonts/` | Font files and their licences |
| `src/assets/images/` | The logo and photographs. Sources are in the image selection notes for [Phase 4](phase-4-image-selection.md), [Phase 5](phase-5-image-selection.md) and [Phase 6](phase-6-image-selection.md) |
| `public/_headers` | Response headers, read by Cloudflare |
| `public/robots.txt` | Crawler rules |
| `public/favicon.svg`, `favicon.png`, `apple-touch-icon.png` | Icons made from the logo's leaf. Keep their names |
| `wrangler.jsonc` | Cloudflare deployment settings |

The design rules are in [design-system.md](design-system.md).

### The site shell

`BaseLayout` gives every page a skip link, the header, one `main`, the footer and the phone action bar. Only `/design-preview/` turns this off, with `shell={false}`.

Every Book button points to `/stay/#choose-your-stay`, the choice between the villa and the cabin. Keep that `id`.

### The two stays

Facts are in `property.ts`. Photographs are in `stays.ts`, because `astro.config.mjs` reads `property.ts` and cannot load images. `/stay/#villa` and `/stay/#cabin` open each stay's own section.

`BookingLink` is the only component that makes an Airbnb button. It takes one stay and uses that stay's own address, so the two cannot be mixed up. Without an address it shows nothing.

### The gallery

`gallery.ts` lists the sections, and each section lists its rows. A row names one of five arrangements, which `GallerySection` draws. To add, move or remove a photograph, edit `gallery.ts` only. The links at the top of the page are ordinary anchors made from the same list: `#villa`, `#cabin` and `#garden-and-pool`.

Each photograph is a link to a larger, uncropped WebP of itself, made by the `enlarge` option of `StayPhoto`. The browser shows the file on its own and the Back button returns to the same place. This needs no JavaScript.

A lightbox was considered. The browser's built-in `popover` feature could show the larger photograph on the page with a caption and a close button, also without JavaScript, for more HTML on each of the 23 photographs. It was left out because plain links do the job in every browser.

### The hosts

`Hosts` sits after the stays on the home page and shows the story and each host from `hosts.ts`: a photograph and a name.

### The Tangalle page

`destination.ts` holds every place, and `DestinationSection` draws one group of them. A place marked `pending` stays off the page. Record a source in [tangalle-research.md](tangalle-research.md) before adding one. Locations are described from Tangalle town, so they stay useful whichever way a guest arrives.

### The Contact page

`contact.astro` holds ordinary links: `https://wa.me/` for WhatsApp, `tel:` and `mailto:`. All three are built in `links.ts` from the property facts, and the header, footer, action bar and other pages use the same ones. The page has no form, map or widget. Its Airbnb buttons come from `BookingLink`.

`BaseLayout` turns off automatic phone number links (`format-detection`). Without that, an iPhone would turn the WhatsApp number, which is plain text, into a link that starts a phone call.

### Differences from the suggested structure

- **Fonts are in `src/assets/fonts/`, not `public/fonts/`.** Astro then adds a content hash to each file name, so browsers can cache fonts for a year and still pick up a replacement at once.
- **There is no `public/images/`.** Files in `public/` are served untouched. Photographs belong in `src/assets/images/`, where Astro resizes and compresses them.

## Dependencies

| Package | Type | Purpose |
| --- | --- | --- |
| `astro` | Runtime (used at build time only) | Builds the site |
| `typescript` | Development | Type checking. Held at version 6 because `@astrojs/check` does not support 7 yet |
| `@astrojs/check` | Development | Checks types inside `.astro` files |
| `wrangler` | Development | Previews the built site with its real headers, and deploys it |

None of these reach the visitor's browser. Versions are pinned exactly. `overrides` in `package.json` gives `svgo`, which Astro installs, patched versions of two packages. The reason, and when to remove it, are in [security-audit.md](security-audit.md).

## Cloudflare

`wrangler.jsonc` describes an assets-only Worker: it has no `main` script. Cloudflare serves `dist/` as follows.

- **Addresses:** `/stay/index.html` is served at `/stay/`. Other spellings redirect to it.
- **Missing pages:** Cloudflare returns a 404 status. The page shown is `404.html`, built from `src/pages/404.astro`. It is not in `seo.ts`, so it stays out of the sitemap.
- **Headers and caching:** set in `public/_headers`, and explained in [security.md](security.md). Hashed files in `/_astro/` are cached for a year. Everything else is rechecked on each visit, which is Cloudflare's default.
- **Redirects:** none are needed yet. When they are, add `public/_redirects`.
- **Search engines:** `workers.dev` addresses send `X-Robots-Tag: noindex`, so only the real domain can be indexed.

The production domain is not configured. Connecting it needs the owner's approval, and the domain's nameservers must be on Cloudflare.

### Wrangler or the `cf` tool

Cloudflare now also offers a newer command-line tool, `cf`, and Astro's deployment guide uses it. This project uses Wrangler because `wrangler dev` serves the built files with the real `_headers` rules, while `cf dev` runs Astro's own development server. Wrangler prints a notice about `cf`; it can be ignored. `cf migrate` converts the configuration if we switch later.

## Search and AI crawlers

- `robots.txt` allows every crawler. The crawlers behind ChatGPT, Claude and Perplexity search are named in one group. GPTBot and ClaudeBot, which gather training data, are allowed by the general rule. Changing that needs approval.
- Cloudflare's own AI crawler settings can override `robots.txt`. The settings to choose when the domain is connected are in [ai-discoverability.md](ai-discoverability.md).
- Every public page takes its unique title and description from `seo.ts`. Titles, canonical addresses, the sitemap, share tags and icons are explained in [seo.md](seo.md), and Schema.org data in [structured-data.md](structured-data.md).
- `/design-preview/` and `/layout-preview/` are internal review pages, also marked `noindex, nofollow`. Keep them out of the sitemap and the navigation, and delete them before launch.

## Roadmap

| Phase | Scope | Status |
| --- | --- | --- |
| 0 | Research and blueprint | Done |
| 1 | Foundation | Done |
| 2 | Design system and typography | Done |
| 3 | Header, navigation and footer | Done |
| 4 | Home page hero and introduction | Done |
| 5 | Accommodation and facilities | Done |
| 6 | Gallery | Done |
| 7 | Hosts and Tangalle guide | Done |
| 8 | Contact and booking links | Done |
| 9 | SEO and structured data | Done |
| 10 | AI crawler access | Done |
| 11 | Security, accessibility and performance | Awaiting review |
| 12 | Final testing and launch | Not started |
