# Launch readiness

What must happen before and just after launch. Details stay in the documents linked here.

## Needed from the owner

| Item | Why |
| --- | --- |
| Approve the page wording | [content-inventory.md](content-inventory.md) lists it, page by page |
| The exact street address. It may be public, and is to be added later | For the Contact page and structured data |
| Rename the Airbnb and Google listings | They still show the former name. The villa listing and the Google listing also have wrong or different details, listed in [ai-discoverability.md](ai-discoverability.md) |
| Facebook and Instagram addresses, if any | For the footer and structured data |

Tasks outside the website, such as the old enquiry database and the old domain, are in [content-inventory.md](content-inventory.md) and [security.md](security.md).

## Before launch

- [ ] Delete `src/pages/design-preview.astro` and `src/pages/layout-preview.astro`.
- [ ] Add a 404 page. Missing pages are empty for now. Pass its details to `BaseLayout` with `noindex`, and do not add it to `pages` in `seo.ts`.
- [ ] Phase 11: security, accessibility and performance.
- [ ] Phase 12: connect the domain, with redirects from `www` and HTTP to `https://lekninvilla.com`. Then choose the Cloudflare settings in section C of [ai-discoverability.md](ai-discoverability.md).

## On the live site

None of these can be done locally, and none has been done yet.

- [ ] Open `/sitemap.xml`, `/robots.txt` and the share image on the live domain.
- [ ] Do the "After launch" checks in [ai-discoverability.md](ai-discoverability.md).
- [ ] Check that the live domain does not send `X-Robots-Tag: noindex`.
- [ ] Run the [Rich Results Test](https://search.google.com/test/rich-results) and the [Schema.org validator](https://validator.schema.org/) on each page.
- [ ] Verify the domain in [Search Console](https://search.google.com/search-console/), submit the sitemap and inspect the five pages.
- [ ] Share a link in WhatsApp and on Facebook to see the preview.
