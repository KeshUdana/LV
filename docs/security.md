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

The policy has no `'unsafe-inline'`. To keep it that way, `astro.config.mjs` writes all CSS and scripts to separate files. The structured data in each page is JSON, which browsers do not run, so the policy does not block it. Two things to watch:

- **Astro's image components** can add inline styles for some layout options. Check the browser console in Phase 4.
- **Cloudflare features that edit pages**, such as Email Address Obfuscation and Rocket Loader, add scripts to the HTML. Turn them off when the domain is connected. Obfuscation is on by default and also hides the email address from search and AI crawlers.
- **Bot Fight Mode** adds a script too, and can challenge search and AI crawlers with no way to make exceptions. Leave it off. See [ai-discoverability.md](ai-discoverability.md).

## HTTPS and HSTS

HSTS tells browsers to refuse plain HTTP. A mistake is hard to undo, so it starts disabled, as a comment in `_headers`. After the live domain has worked over HTTPS without problems:

1. Turn on "Always Use HTTPS" in Cloudflare.
2. Set `max-age=86400` (one day) and watch for a week.
3. Raise it to `max-age=2592000` (30 days) and watch for a month.
4. Raise it to `max-age=31536000` (one year).

Add `includeSubDomains` only once every subdomain is known to use HTTPS.

## External links

Booking links come from `src/data/property.ts` and open in a new tab through `BookingLink`, which also tells screen readers so. Links that open a new tab must have `rel="noopener"`.

The Tangalle page links to three outside sites from `src/data/destination.ts`: the turtle project at Rekawa, Sri Lanka Tourism and UNESCO. Check now and then that they still lead where they should.

## Secrets and dependencies

- The site needs no secrets. `.gitignore` excludes `.env*` and `.dev.vars*`. If automated deployment is added later, its token belongs in the hosting settings, not in this public repository.
- Versions are pinned and locked. Install with `npm ci` in automated builds.
- Run `npm audit` monthly and before launch.

**Known audit warning, unresolved, checked again on 23 December 2026:** five warnings, two of them high. They all come from two packages, `css-what` and `domutils`, which Astro installs through `svgo`, an SVG optimiser.

- **Exposure:** none found. Astro loads `svgo` only when its SVG optimiser is turned on, and this project does not turn it on. Nothing from these packages reaches visitors.
- **Why it is not fixed:** we already have the newest Astro (7.5.3) and `svgo` (4.1.0), and both still ask for the affected versions. `npm audit fix --force` would downgrade to Astro 5. Forcing the fixed packages in would put new major versions under a `css-select` release that does not support them.
- **Next step:** recheck when Astro or `svgo` updates, and before launch.

## Risks left by the old website

Found in Phase 0. The owner needs to act on both before launch. Details are in the Phase 0 report rather than here, because this repository is public.

1. **Old Firebase database.** The old booking form saved guest contact details. The owner should check who can read it, export anything needed, then delete the rest. Its access rules have not been tested.
2. **Expired old domain.** Someone else could register it and receive visitors meant for the property. The owner should decide whether to renew it and redirect it.
