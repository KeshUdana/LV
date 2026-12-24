# Production deployment

How Leknin Villa went live at `https://lekninvilla.com/`, and how to undo it. Phase 12, 24 December 2026.

**State:** live since 24 December 2026, after Keshawa approved the launch. The live site passed its tests. Google has read the sitemap and indexed the home page. What is still open is in [launch-readiness.md](launch-readiness.md).

## Release

| | |
| --- | --- |
| Live release | `main` at `ce0e18b` (pull requests 1 to 14, all merged), published 24 December 2026 at 12:45 Sri Lanka time. Worker version `7a900d1e-2304-463e-8b6a-b86553676b12` |
| First tested release | `main` at `6edd301` (pull requests 1 to 11) |
| Worker | `leknin-villa`, assets only: no code, bindings or secrets |
| Clean checkout of `6edd301` | `npm ci`, `npm audit` (0 vulnerabilities), type check (0 errors), build (8 pages), `wrangler deploy --dry-run` (546 files): all passed |
| Clean checkout of `bcdf91a` | The same checks passed: 6 pages, 541 files. The two design preview pages are gone, and every other file is unchanged |
| Local test of `6edd301` | Five pages and the 404 page at 390 and 1440 px: no broken image, console error, sideways scrolling or third-party request. Every internal link and all 525 hashed files answered 200 |

## Deploying

There is no automated deployment yet, so there is nothing to compete with. From a clean, up-to-date `main`:

```sh
npm ci
npm run build
npx wrangler deploy
```

`npx wrangler login` signs in through the browser first. **This publishes straight to `https://lekninvilla.com/`.** `wrangler.jsonc` names the domain, so the sign-in also needs permission for the zone's routes. `npm run preview` is the place to test, because the `workers.dev` addresses are switched off in the configuration.

**Proposed for later: Cloudflare Workers Builds.** Cloudflare builds and deploys each merge to `main`. It creates its own token, so GitHub needs no secret and no workflow file. Settings: branch `main`, build command `npm run build`, deploy command `npx wrangler deploy`, preview builds off, access to this repository only. It needs the owner's approval, and `main` should be protected first, because every merge would go live. Do not add a GitHub Actions deployment as well.

## Preview, 24 December 2026

Version `456d9589-6de0-40ec-9374-c516e15a44b8`, built from a clean checkout of `6edd301` and published to a `workers.dev` address only.

| Check | Result |
| --- | --- |
| Pages, `robots.txt`, sitemap, icons and a missing address | 200, and 404 for the missing one. Every body identical to the build |
| Hashed files | 525 of 525 identical |
| Security headers | All six on every response, as in `_headers`. `noindex` on all of them |
| Chrome at 390 and 1440 px, five pages and the 404 page | No broken image, console error, failed request, third-party request or sideways scrolling |
| Canonical, share tags, JSON-LD, sitemap | Correct, and only the production address appears |
| Links | All 45 internal links work. Both Airbnb links open the right listing. WhatsApp opens the right number |

Found:

- A missing file under `/_astro/` answers 404 with the one-year cache header, as the local preview suggested. No real file is missing, so the risk is low. `_headers` cannot tell a 404 from a real file. Accepted.
- Cloudflare adds `NEL` and `Report-To` headers, which ask browsers to report failed connections to Cloudflare. The live domain sends them too. Whether to turn them off is open.
- `http://` is not redirected on the test address. The real domain does redirect.

Not tested: Safari, Firefox, a real phone, a screen reader, page speed on Cloudflare, and the three outside links on the Tangalle page.

## Live site, 24 December 2026

Tested from a computer in Sri Lanka, against Cloudflare's address for the domain, because that computer's DNS still gave the old one.

| Check | Result |
| --- | --- |
| Certificate | Valid for `lekninvilla.com` and `*.lekninvilla.com`, issued by Google Trust Services, until 22 February 2027. Cloudflare renews it. TLS 1.2 and 1.3 work |
| Redirects | `http://` and `www` lead to `https://lekninvilla.com/` with a 301 and keep the path and query. `http://www` takes two steps. `/stay` leads to `/stay/` with a 307. No loops |
| Files | Five pages, `robots.txt`, sitemap, icons and all 524 hashed files identical to the build. Missing addresses and the removed preview pages answer 404 |
| Headers | All six security headers. No `noindex` |
| Caching | Pages are always rechecked. Hashed files are kept for a year |
| Chrome at 390 and 1440 px, five pages and the 404 page | No console error, broken image, sideways scrolling or request to another site |
| Canonical, share tags, JSON-LD, sitemap, links | Correct. All 40 internal links work. Airbnb, WhatsApp, phone and email links lead to the right places |
| Crawler names | Ten search and AI crawler names get the normal pages. This imitates them and does not prove that a real one has visited |

Lighthouse 13.9.1 on the live site, mobile, median of three runs. These are simulated, not real visitors.

| Page | Score | Main content | Layout shift | Blocking | Size |
| --- | --- | --- | --- | --- | --- |
| Home | 99 | 1.64 s | 0 | 5 ms | 316 KiB |
| Stay | 100 | 1.35 s | 0 | 0 ms | 284 KiB |
| Gallery | 100 | 1.44 s | 0 | 0 ms | 299 KiB |
| Tangalle | 100 | 1.16 s | 0 | 0 ms | 61 KiB |
| Contact | 100 | 1.46 s | 0 | 0 ms | 119 KiB |

**Found and fixed:** Cloudflare's Real User Monitoring was on by default and added a tracking script to every page. The Content Security Policy blocked it, but each page logged an error. It is now disabled for the zone, and the pages were clean when tested again.

Not tested: Safari, Firefox, a real phone, a screen reader, IPv6, and the UNESCO link, which refuses automated browsers.

## DNS now

Nameservers: `chad.ns.cloudflare.com` and `sara.ns.cloudflare.com`. The zone became active on 24 December 2026, on the Free plan. DNSSEC is off.

| Name | Type | Value |
| --- | --- | --- |
| `lekninvilla.com` | Worker custom domain | `leknin-villa` |
| `www` | CNAME, proxied | `lekninvilla.com`, for the redirect rule |
| `lekninvilla.com` | MX and SPF TXT | Unchanged, as in the table below |
| `lekninvilla.com` | TXT | Google's verification value. Do not delete it |

## DNS before the change

Read from public DNS on 24 December 2026. Registrar: Namecheap. Nameservers: `dns1.registrar-servers.com` and `dns2.registrar-servers.com`.

| Name | Type | Value | What happened |
| --- | --- | --- | --- |
| `lekninvilla.com` | A | `192.64.119.212` (Namecheap forwarding to `www`) | Deleted, replaced by the Worker |
| `www` | CNAME | `parkingpage.namecheap.com` | Now points to `lekninvilla.com` |
| `lekninvilla.com` | MX | 10 `eforward1`, 10 `eforward2`, 10 `eforward3`, 15 `eforward4`, 20 `eforward5`, all `.registrar-servers.com` | Kept. See "Email" |
| `lekninvilla.com` | TXT | `v=spf1 include:spf.efwd.registrar-servers.com ~all` | Kept. See "Email" |

No AAAA, CAA or DS record, no wildcard and no verification record was found. Nor were DMARC, common DKIM names, `mail`, `webmail`, `ftp`, `autodiscover`, `autoconfig`, `cpanel`, `blog` or `booking`. Cloudflare's import found the same eight records.

### Email

The property's address is a Gmail address and does not depend on this domain. The MX and SPF records belong to Namecheap's free email forwarding, which [works only on Namecheap's own nameservers](https://www.namecheap.com/support/knowledgebase/article.aspx/308/2214/how-to-set-up-free-email-forwarding-for-a-domain/). The records were kept, but forwarding stopped when the nameservers moved. No one has said that an `@lekninvilla.com` address was in use. If one is wanted, set up Cloudflare Email Routing, which is free.

## Connect the domain

A Worker's custom domain [needs an active Cloudflare zone](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), so the nameservers had to move. Registration stays at Namecheap. Steps 1 to 8 are done and kept here in case they must be repeated.

1. **Save the records.** Namecheap, Advanced DNS: copy every record, and check whether email forwarding is in use.
2. **Add the site to Cloudflare**, on the Free plan, in the account that holds the Worker. Compare the imported records with the saved copy. Choose the crawler settings in section C of [ai-discoverability.md](ai-discoverability.md).
3. **Change the nameservers** at Namecheap to the two that Cloudflare gives. This usually takes hours and can take up to 48. Until the next steps, visitors keep getting the parking page. There is no DNSSEC to turn off first.
4. **When the zone is active,** delete the imported apex A record and the `www` CNAME. Add `lekninvilla.com` to the Worker as a Custom Domain. Cloudflare creates the record and the certificate.
5. **Redirect `www`.** Point the `www` CNAME at `lekninvilla.com`, proxied, then add a [Redirect Rule](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/): request URL `https://www.*`, target `https://${1}`, status 301, preserve query string on.
6. **Redirect HTTP.** Turn on "Always Use HTTPS".
7. **Turn off** Email Address Obfuscation, Real User Monitoring (Speed), Rocket Loader and Bot Fight Mode, which add scripts, and Bot Preference Sync, which edits `robots.txt`. The first two and Bot Preference Sync were on by default.
8. **Test** everything in "On the live site" in [launch-readiness.md](launch-readiness.md).
9. **Record it in the repository:** `routes` with `custom_domain`, and `workers_dev` and `preview_urls` set to `false`. Then deploy, or turn off the `workers.dev` addresses in the Worker's Domains tab, and check that they no longer answer.

HSTS stays off until the live site has been stable. Its steps are in [security.md](security.md). Do not use HSTS preload.

## Undoing things

| Problem | Do this |
| --- | --- |
| A bad release | Cloudflare: Workers & Pages, `leknin-villa`, Deployments, choose the last good version, [Rollback](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/). Or `npx wrangler rollback`. Then revert the change on `main`, or the next deployment brings it back |
| A deployment fails | The previous version stays live. Read the error, fix it on a branch, deploy again |
| A bad redirect | Cloudflare: Rules, turn off the redirect rule. Browsers remember a 301, so test in a private window |
| The domain goes wrong | Remove the Custom Domain from the Worker. As a last resort set Namecheap's nameservers back to "Namecheap BasicDNS" and restore the saved records. This can take up to 48 hours |

The live version is `7a900d1e`. The one before it, `cea2a0b4`, is also good and is the one to return to if the live one fails. The older `456d9589` still contains the design preview pages. Cloudflare may delete versions older than 30 days, so the lasting copy is the Git history. Write down any emergency change here.

**Logs:** the Worker runs no code, so it has no logs of its own. Use the zone's Analytics and Security > Analytics > Events, and Workers & Pages > `leknin-villa` > Deployments.

**Access:** administrators are the owners of the Cloudflare, GitHub and Namecheap accounts. The list of people is not kept in this public repository.

## Google Search Console

**24 December 2026:** the Domain property is verified and the sitemap is submitted. Google answered "General HTTP error" for the sitemap and rejected the indexing request for the home page, less than 20 minutes after the nameservers changed. The live test said "Robots.txt unreachable". The files answer normally, and Cloudflare's log shows no blocked Google request. The likely cause was that Google still had the old address. At 11:29 the same day, Sri Lanka time, the live test of the home page passed with no change to the site: "URL is available to Google". The owner had recreated the property in between and submitted the sitemap again: "Success", five pages found. By 11:49 the home page was indexed. The other four pages have not been confirmed. Do not send repeated indexing requests.

1. The owner signs in at [Search Console](https://search.google.com/search-console/) with the property's Google account and adds a **Domain** property for `lekninvilla.com`. Developers get access as users.
2. Add Google's TXT value in Cloudflare DNS, beside the existing TXT records. Never replace one or delete the token later.
3. Submit `https://lekninvilla.com/sitemap.xml` and check that it lists five pages.
4. Inspect the five pages and request indexing once for each. A request does not mean that Google has indexed a page. That can take days or weeks.
5. Monthly, look at: page indexing, crawl errors, sitemap status, HTTPS and Core Web Vitals reports, and searches, clicks, impressions and position.

## Google Business Profile, for the owner

The existing Google Maps listing is the same property under its former name, so **do not create a second one.**

1. Check eligibility first. Google [does not accept](https://support.google.com/business/answer/13763036?hl=en) "rental or for-sale properties such as vacation homes", while [hotels can have a profile](https://support.google.com/business/answer/9178356). Which one a hosted villa and cabin count as is not settled, and a rejected profile can be removed. Describe the business as it is.
2. If it is eligible, request ownership of the existing listing with the property's own Google account, then correct the name, phone number and website.
3. Google allows a name change after a rebrand. If it treats this one as a new business, follow its instructions rather than running two listings.
