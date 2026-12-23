# Security audit

Phase 11, 23 December 2026. The standing rules are in [security.md](security.md). What was found before the fixes is in [phase-11-initial-audit.md](phase-11-initial-audit.md).

**Result:** no critical or high issue in the website. It has no server code, forms, accounts, cookies, scripts or third-party requests. Nothing has been checked in production, because the site is not live.

## Findings

| Finding | Severity | Status |
| --- | --- | --- |
| Five `npm audit` warnings, two rated high | Medium for this project | Fixed. `npm audit` reports none |
| The Content Security Policy pushed enlarged gallery photographs off centre and logged errors | Medium | Fixed, verified locally |
| The policy allowed scripts and a web app manifest, which the site does not have | Low | Fixed, verified locally |
| `Permissions-Policy` covered only camera, microphone and location | Low | Fixed. Six more device features are off |
| A missing file under `/_astro/` gets the one-year cache header with its 404 in the local preview | Low | Requires production verification |
| HSTS is off | Low | Accepted until HTTPS has proved stable on the live domain. Steps are in [security.md](security.md) |
| Risks left by the old website | See [security.md](security.md) | Requires owner action |

## Dependencies

All warnings came through one chain: `astro` 7.5.3, `svgo` 4.1.0, `css-select` 6.0.0, then the two packages below. All are transitive except Astro. They are build tools, and nothing from them reaches visitors.

| Package | Was | Now | Advisories |
| --- | --- | --- | --- |
| `css-what` | 7.0.0 | 8.1.0 | Moderate: [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4), [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942), [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff) |
| `domutils` | 3.2.2 | 4.1.2 | High: [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr). Moderate: [GHSA-qx47-vpjg-465w](https://github.com/advisories/GHSA-qx47-vpjg-465w), [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762), [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj), [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp) |

`css-select`, `svgo` and `astro` were listed only because they depend on these two.

**Why not a normal update:** the newest Astro and `svgo` still ask for the old versions. `npm audit fix --force` would go back to Astro 5.

**What was done:** `overrides` in `package.json` gives `svgo`, and nothing else, `css-select` 7.0.0 and `css-what` 8.1.0. `css-select` 7 brings the patched `domutils` with it. These are new major versions that `svgo` does not list as supported, so they were tested:

- `svgo` gave identical output before and after, on both of the site's SVG files and on a test file with complex selectors.
- After a clean `npm ci`: no type errors, the build passed, and `npm audit` found nothing.
- This build never loads `svgo`, because Astro's SVG optimiser is off. A fault in it could not change the site.

**To do later:** remove the `overrides` when `svgo` asks for `css-what` 8.1 or later itself. Run `npm audit` before launch and monthly.

The lockfile's packages all come from the npm registry with SHA-512 checksums. `wrangler` has a newer minor version (4.177.0) with no security reason to take it now.

## Headers

Checked on all five pages, a redirect, a missing page and each kind of file, served by Wrangler 4.176.2.

| Header | Value | Verdict |
| --- | --- | --- |
| `Content-Security-Policy` | See below | Tightened |
| `X-Content-Type-Options` | `nosniff` | Right |
| `X-Frame-Options` | `DENY` | Right. Also covers photographs opened on their own |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Right |
| `Permissions-Policy` | Nine device features, all off | Extended |
| `Cross-Origin-Opener-Policy` | `same-origin` | Right. Airbnb and WhatsApp links are unaffected |
| `Strict-Transport-Security` | Not sent | Waiting for the live domain |
| Any `Access-Control-` header | Not sent | Right. Nothing needs cross-origin access |

`Cross-Origin-Resource-Policy` was considered and left out. It could stop search engines and link previews showing the photographs, and the site has nothing private to protect.

### Content Security Policy

```txt
default-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
```

- No outside address, no `'unsafe-inline'` and no scripts at all. There is no reporting address.
- **Result:** no violation on any public page or the 404 page, at six widths.
- **Structured data** is JSON that browsers do not run, so it needs no exception.
- **Photographs opened from the gallery** have their own policy. Browsers centre a photograph with their own inline styles, which the main policy blocked. WebP files now get a policy that says nothing about styles and still forbids scripts and framing. An image file cannot carry either, so this gives nothing away. It was checked in Chrome only.
- **Lighthouse** reports "robots.txt is not valid" because its own request for the file is blocked by this policy. The file is valid, and search engines do not fetch it that way. With `connect-src 'self'` added for a test, the SEO score rose from 92 to 100. The policy was not loosened for this.

## Secrets and personal data

- **Files and full Git history:** searched for common key and token formats, passwords, private keys, Firebase settings and environment files. None found. A pattern search cannot prove that there is nothing.
- **Photographs:** none has camera or location data (EXIF, XMP or GPS).
- **Personal data:** only the property's public contact details and the hosts' approved names, photographs and story.
- **The build needs no secret.** `.gitignore` covers environment files.
- **GitHub Actions:** none configured, so there are no workflow permissions to review.
- **GitHub secret scanning:** its settings need the owner's sign-in, so they were not seen. See the actions below.

## External links

| Link | Result |
| --- | --- |
| Villa and Cabin on Airbnb | Each opens its own listing. New tab with `rel="noopener"`, or the same tab from the footer |
| Turtle Watch Rekawa, Sri Lanka Tourism, UNESCO | All open, over HTTPS, in a new tab with `rel="noopener"` |
| WhatsApp | `https://wa.me/`, opens a chat with the right number |
| Email and phone | `mailto:` and `tel:`, matching `property.ts` |
| Social, Booking.com | None shown, as none are confirmed |

## Cloudflare

- Assets only: no `main` script, no bindings and no secrets. `wrangler deploy --dry-run` confirms "No bindings found".
- `workers.dev` addresses send `noindex`, and every canonical address points to the live domain, so a preview cannot replace it in search.
- The two preview pages and the 404 page are `noindex` and outside the sitemap. The preview pages contain nothing sensitive. Delete them before launch.
- `robots.txt` is unchanged. Requests with the names of ten crawlers, including OAI-SearchBot, Claude-SearchBot and PerplexityBot, got the same pages as a browser.

### Manual actions, for the owner

None has been done. All need a sign-in or approval.

1. GitHub: under Settings, turn on secret scanning with push protection and Dependabot alerts, and review who can push to `main`.
2. Two-step sign-in on Cloudflare, GitHub, the domain registrar and the property's email.
3. Cloudflare, in Phase 12: the settings in section C of [ai-discoverability.md](ai-discoverability.md), and "Always Use HTTPS". If a deployment token is ever needed, limit it to this one Worker.
4. After the live domain works: set `workers_dev` and `preview_urls` to `false` in `wrangler.jsonc`, so that only the real address is public. Preview addresses can be opened by anyone who has them.
5. HSTS, in the steps in [security.md](security.md).

## Limits

- Local tests cannot show Cloudflare's own additions, HTTPS or redirects from the live domain.
- Automated checks do not prove that there are no weaknesses.
