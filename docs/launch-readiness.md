# Launch readiness

What had to happen before launch, and what is still open after it. Details stay in the documents linked here.

**State on 24 December 2026:** the site is live at `https://lekninvilla.com/` and passed its live tests. The results are in [production-deployment.md](production-deployment.md). Open items are listed below.

## Status

| Area | State | Details |
| --- | --- | --- |
| Security | No critical or high issue in the site. `npm audit` is clean | [security-audit.md](security-audit.md) |
| Accessibility | No known WCAG 2.2 AA failure. Not tried with a real screen reader | [accessibility-audit.md](accessibility-audit.md) |
| Performance | 1.2 to 1.6 s to the main content on the live site, on simulated slow 4G and a phone. The limit is 2.5 s | [performance-audit.md](performance-audit.md) |
| Search and AI crawlers | Open to every crawler. Google has read the sitemap and indexed the home page. No real AI crawler visit is confirmed | [seo.md](seo.md), [ai-discoverability.md](ai-discoverability.md) |

## Settled by Keshawa, 23 December 2026

Checked again in Phase 11 against `property.ts`, the pages and the structured data. All agree.

- **Air conditioning:** in both of the villa's bedrooms, and in the cabin.
- **Pool:** villa and cabin guests share it. No page gives hours or calls it private.
- **Street address and map position:** approved for publication. The address on the Contact page matches the structured data. The position is only in the structured data.
- **Hosts:** the names, photographs, story and Chandi's role are approved.
- **Photograph rights:** the property holds the rights to the Airbnb photographs, which are all the site uses apart from the two host portraits Keshawa supplied. The old website's attraction photographs have no recorded licence and stay off the site.

## Owner sign-off, 24 December 2026

| Item | State | Blocks launch? |
| --- | --- | --- |
| Page wording, including the headline and the 404 page. [content-inventory.md](content-inventory.md) lists it | Approved by Keshawa on 24 December 2026, after the preview | No |
| Removal of the two preview pages | Approved and done, 24 December 2026 | No |
| Whether email forwarding on the domain was in use | Not confirmed. It stopped when the nameservers moved | No |
| Air conditioning, pool access, address, map position, hosts and their story | Confirmed | No |
| Pool hours | Not given, and left off the site | No |
| Photograph rights | Confirmed by Keshawa for the property. Whether a hired photographer took any, and what that licence allows, is not recorded | No, but the owner should check |
| Logo | Confirmed | No |
| Account sign-in protection | The owner's decision, settled on 24 December 2026 | No |
| GitHub: `main` has no branch protection or rules. Secret scanning and Dependabot alerts could not be read | Pending | No, but protect `main` before deployments become automatic |
| Safari, Firefox and a real screen reader | Not reported as done | No, but do it on the live site |
| Airbnb names. Checked on 24 December 2026: **both still show the former name**, and the villa listing calls the pool private | Pending | No, but guests will see two names |
| Google listing | Pending. See [production-deployment.md](production-deployment.md) | No |
| Facebook and Instagram addresses | Pending | No |
| Booking.com | Not applicable. No listing | No |

Tasks outside the website, such as the old enquiry database and the old domain, are in [content-inventory.md](content-inventory.md) and [security.md](security.md).

## Before launch

- [x] Add a 404 page.
- [x] Phase 11: security, accessibility and performance.
- [x] Delete the two design preview pages.
- [x] Run `npm audit` again: 0 vulnerabilities on 24 December 2026.
- [x] Build and test a clean checkout of `main`.
- [x] Deploy to a `workers.dev` address and test it.
- [x] Connect the domain, with redirects from `www` and HTTP, using [production-deployment.md](production-deployment.md).

## On the live site

Checked on 24 December 2026 unless still open.

- [x] Open all five pages, `/sitemap.xml`, `/robots.txt`, the share image and a missing address, which must answer 404.
- [x] Check that the headers match [security-audit.md](security-audit.md), and that Cloudflare has added no script. One was found and turned off. Look at the browser console on each page and on an enlarged photograph.
- [x] Check caching: one year for `/_astro/`, always rechecked for pages, and how a missing file under `/_astro/` is cached.
- [x] Turn off the `workers.dev` addresses.
- [ ] Start HSTS with the steps in [security.md](security.md), once the site has been stable.
- [x] Run Lighthouse on each live page.
- [ ] Run [PageSpeed Insights](https://pagespeed.web.dev/) on each page.
- [ ] Do the "After launch" checks in [ai-discoverability.md](ai-discoverability.md), including real visits by the AI crawlers.
- [x] Check that the live domain does not send `X-Robots-Tag: noindex`.
- [ ] Run the [Rich Results Test](https://search.google.com/test/rich-results) and the [Schema.org validator](https://validator.schema.org/) on each page.
- [x] Verify the domain in [Search Console](https://search.google.com/search-console/).
- [x] Submit the sitemap and see Google read it. The home page is indexed.
- [ ] See the other four pages indexed.
- [ ] Open the UNESCO link on the Tangalle page once by hand.
- [ ] Turn on automatic renewal for the domain at the registrar. The registration ends on 22 December 2027.
- [ ] Update the Google Business Profile, once renamed, with the website's address.
- [ ] Share a link in WhatsApp and on Facebook to see the preview.
