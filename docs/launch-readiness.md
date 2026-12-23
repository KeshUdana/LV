# Launch readiness

What must happen before and just after launch. Details stay in the documents linked here.

**State on 23 December 2026:** the website itself is ready for Phase 12. It is not ready to go live until the owner's items and the "Before launch" list are done.

## Status

| Area | State | Details |
| --- | --- | --- |
| Security | No critical or high issue in the site. `npm audit` is clean | [security-audit.md](security-audit.md) |
| Accessibility | No known WCAG 2.2 AA failure. Not tried with a real screen reader | [accessibility-audit.md](accessibility-audit.md) |
| Performance | 1.9 to 2.2 s to the main content on simulated slow 4G, on a phone. The limit is 2.5 s | [performance-audit.md](performance-audit.md) |
| Search and AI crawlers | Ready. Only the live site can confirm it | [seo.md](seo.md), [ai-discoverability.md](ai-discoverability.md) |

## Settled by Keshawa, 23 December 2026

Checked again in Phase 11 against `property.ts`, the pages and the structured data. All agree.

- **Air conditioning:** in both of the villa's bedrooms, and in the cabin.
- **Pool:** villa and cabin guests share it. No page gives hours or calls it private.
- **Street address and map position:** approved for publication. The address on the Contact page matches the structured data. The position is only in the structured data.
- **Hosts:** the names, photographs, story and Chandi's role are approved.
- **Photograph rights:** the property holds the rights to the Airbnb photographs, which are all the site uses apart from the two host portraits Keshawa supplied. The old website's attraction photographs have no recorded licence and stay off the site.

## Needed from the owner

| Item | Why |
| --- | --- |
| Approve the page wording | [content-inventory.md](content-inventory.md) lists it, page by page |
| Rename the Airbnb and Google listings | They still show the former name. The villa listing also disagrees with the site about air conditioning and the pool, and the Google listing about the phone number |
| Confirm the pool's hours, if the site should give them | The two Airbnb listings disagree. The site says nothing |
| Facebook and Instagram addresses, if any | For the footer and structured data |
| Try the site with a screen reader, and in Safari and Firefox | It needs a person and a device |
| Account security: two-step sign-in and GitHub settings | "Manual actions" in [security-audit.md](security-audit.md) |

Tasks outside the website, such as the old enquiry database and the old domain, are in [content-inventory.md](content-inventory.md) and [security.md](security.md).

## Before launch

- [x] Add a 404 page.
- [x] Phase 11: security, accessibility and performance.
- [ ] Delete `src/pages/design-preview.astro` and `src/pages/layout-preview.astro`.
- [ ] Run `npm audit` again.
- [ ] Phase 12: connect the domain, with redirects from `www` and HTTP to `https://lekninvilla.com`. Then choose the Cloudflare settings in section C of [ai-discoverability.md](ai-discoverability.md).

## On the live site

None of these can be done locally, and none has been done yet.

- [ ] Open all five pages, `/sitemap.xml`, `/robots.txt`, the share image and a missing address, which must answer 404.
- [ ] Check that the headers match [security-audit.md](security-audit.md), and that Cloudflare has added no script. Look at the browser console on each page and on an enlarged photograph.
- [ ] Check caching: one year for `/_astro/`, always rechecked for pages, and how a missing file under `/_astro/` is cached.
- [ ] Turn off the `workers.dev` addresses, then start HSTS with the steps in [security.md](security.md).
- [ ] Run [PageSpeed Insights](https://pagespeed.web.dev/) on each page.
- [ ] Do the "After launch" checks in [ai-discoverability.md](ai-discoverability.md), including real visits by the AI crawlers.
- [ ] Check that the live domain does not send `X-Robots-Tag: noindex`.
- [ ] Run the [Rich Results Test](https://search.google.com/test/rich-results) and the [Schema.org validator](https://validator.schema.org/) on each page.
- [ ] Verify the domain in [Search Console](https://search.google.com/search-console/), submit the sitemap and inspect the five pages.
- [ ] Update the Google Business Profile, once renamed, with the website's address.
- [ ] Share a link in WhatsApp and on Facebook to see the preview.
