# Phase 11: initial audit

What the audit found on 23 December 2026, before anything was changed. The state after the fixes is in [security-audit.md](security-audit.md), [accessibility-audit.md](accessibility-audit.md) and [performance-audit.md](performance-audit.md).

Audited: `main` after pull request 10, built cleanly and served by Wrangler with the real `_headers` rules. All five public pages, both preview pages and a missing address.

## To fix

| # | Finding | Severity |
| --- | --- | --- |
| 1 | `npm audit` reports five packages, two of them high, all through `svgo`. Patched versions of all of them now exist | Medium here: build tools only, and the code is never loaded |
| 2 | The Content Security Policy blocks the browser's own styling of a photograph opened on its own. Enlarged gallery photographs sit in the top left corner instead of the centre, with three console errors each | Medium |
| 3 | A missing page is an empty response. Visitors see the browser's own error, with no way back to the site | Medium |
| 4 | On a phone with the text size doubled, the Stay page is wider than the screen (492px on 390px). The lists of facts and the check-in table cause it | Medium |
| 5 | A gallery photograph's link is read out as its description only. Nothing says that it opens a larger photograph | Low |
| 6 | A few links are smaller than the 44px we aim for: "About the Villa" and "About the Cabin" (27px tall), and "Stay" and "Villa" in the menus (31px wide). All pass the 24px that WCAG 2.2 AA requires | Low |
| 7 | The policy allows scripts and a web app manifest. The site has neither | Low |
| 8 | The home page's garden photograph has no size between 640 and 800px, so most phones and tablets download the largest | Low |

## Over budget, to explain rather than cut

First visits above 350 KB: tablets at double density (Home 424, Gallery 428, Stay 395 KB), and triple-density phones on slow 4G (Home 394, Gallery 424, Stay 458 KB). On fast connections phones stay within budget: 332 KB at most.

## Checked, with nothing to fix

- **Secrets:** none in the files or the Git history.
- **Lockfile:** all 474 packages come from the npm registry with SHA-512 checksums.
- **Links:** every internal link, anchor and image exists. All six outside addresses open, and each Airbnb button leads to its own listing.
- **Keyboard:** every control is reachable in order with a visible outline, on phone and desktop sizes.
- **axe:** no violations on any public page at six widths.
- **Largest Contentful Paint:** 1.9 to 2.2 s, medians on slow 4G. Layout shift 0.02 at most.
- **Photographs:** all sized, lazy-loaded below the first screen, with one priority image on a page. No duplicate downloads.
