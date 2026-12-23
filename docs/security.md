# Security

The site has no server code, forms, accounts, database, cookies or third-party scripts. The main risks are the accounts behind it: Cloudflare, GitHub, the domain registrar and the property's email. Turn on two-step sign-in for all four.

## Response headers

Set in `public/_headers`, which Cloudflare applies to every file it serves.

| Header | Effect |
| --- | --- |
| `Content-Security-Policy` | Blocks everything except the site's own scripts, styles, images and fonts. Forms and framing are blocked |
| `X-Content-Type-Options` | Stops browsers guessing file types |
| `X-Frame-Options` | Stops other sites framing the page, for older browsers |
| `Referrer-Policy` | Other sites see only the domain a visitor came from, not the page |
| `Permissions-Policy` | Turns off camera, microphone and location |
| `Cross-Origin-Opener-Policy` | Isolates the page from windows opened by other sites |

The policy has no `'unsafe-inline'`. To keep it that way, `astro.config.mjs` writes all CSS and scripts to separate files. Two things to watch:

- **Astro's image components** can add inline styles for some layout options. Check the browser console in Phase 4.
- **Cloudflare features that edit pages**, such as Email Address Obfuscation and Rocket Loader, add scripts to the HTML. Turn them off when the domain is connected.

## HTTPS and HSTS

HSTS tells browsers to refuse plain HTTP. A mistake is hard to undo, so it starts disabled, as a comment in `_headers`. After the live domain has worked over HTTPS without problems:

1. Turn on "Always Use HTTPS" in Cloudflare.
2. Set `max-age=86400` (one day) and watch for a week.
3. Raise it to `max-age=2592000` (30 days) and watch for a month.
4. Raise it to `max-age=31536000` (one year).

Add `includeSubDomains` only once every subdomain is known to use HTTPS.

## External links

Booking links come from `src/data/property.ts` and open in a new tab through `BookingLink`, which also tells screen readers so. Links that open a new tab must have `rel="noopener"`.

## Secrets and dependencies

- The site needs no secrets. `.gitignore` excludes `.env*` and `.dev.vars*`. If automated deployment is added later, its token belongs in the hosting settings, not in this public repository.
- Versions are pinned and locked. Install with `npm ci` in automated builds.
- Run `npm audit` monthly and before launch.

**Known audit warning, 23 December 2026:** five warnings, two of them high, all from two packages, `css-what` and `domutils`, which Astro uses through `svgo` to process SVG files. It runs only during the build, on files we supply, so visitors are not exposed. The only automatic fix is a downgrade to Astro 5. Recheck when Astro updates.

## Risks left by the old website

Found in Phase 0. The owner needs to act on both before launch. Details are in the Phase 0 report rather than here, because this repository is public.

1. **Old Firebase database.** The old booking form saved guest contact details. The owner should check who can read it, export anything needed, then delete the rest. Its access rules have not been tested.
2. **Expired old domain.** Someone else could register it and receive visitors meant for the property. The owner should decide whether to renew it and redirect it.
