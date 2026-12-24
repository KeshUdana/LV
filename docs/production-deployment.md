# Production deployment

How Leknin Villa goes live at `https://lekninvilla.com/`, and how to undo it. Phase 12, 24 December 2026.

**State:** the test preview is deployed and passed its checks. The domain is untouched. Everything under "Connect the domain" needs the owner's explicit approval first.

## Release

| | |
| --- | --- |
| Release | `main` at `6edd301`, which holds Phases 0 to 11 (pull requests 1 to 11, all merged) |
| Worker | `leknin-villa`, assets only: no code, bindings or secrets |
| Clean checkout | `npm ci`, `npm audit` (0 vulnerabilities), type check (0 errors), build (8 pages), `wrangler deploy --dry-run` (546 files): all passed |
| Local test of that build | Five pages and the 404 page at 390 and 1440 px: no broken image, console error, sideways scrolling or third-party request. Every internal link and all 525 hashed files answered 200 |

## Deploying

There is no automated deployment yet, so there is nothing to compete with. From a clean, up-to-date `main`:

```sh
npm ci
npm run build
npx wrangler deploy
```

`npx wrangler login` signs in through the browser first. Until a domain is connected, this publishes only to `leknin-villa.<account>.workers.dev`, which sends `X-Robots-Tag: noindex`.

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
- Cloudflare adds `NEL` and `Report-To` headers, which ask browsers to report failed connections to Cloudflare. Look for them on the live domain and decide whether to turn them off in the zone's Network settings.
- `http://` is not redirected on the test address. Step 6 below does it for the real domain.

Not tested: Safari, Firefox, a real phone, a screen reader, page speed on Cloudflare, and the three outside links on the Tangalle page.

## DNS before the change

Read from public DNS on 24 December 2026. Registrar: Namecheap. Nameservers: `dns1.registrar-servers.com` and `dns2.registrar-servers.com`.

| Name | Type | Value | Plan |
| --- | --- | --- | --- |
| `lekninvilla.com` | A | `192.64.119.212` (Namecheap forwarding to `www`) | Replaced by the Worker |
| `www` | CNAME | `parkingpage.namecheap.com` | Replaced by the redirect |
| `lekninvilla.com` | MX | 10 `eforward1`, 10 `eforward2`, 10 `eforward3`, 15 `eforward4`, 20 `eforward5`, all `.registrar-servers.com` | See "Email" |
| `lekninvilla.com` | TXT | `v=spf1 include:spf.efwd.registrar-servers.com ~all` | See "Email" |

No AAAA, CAA or DS record, no wildcard and no verification record was found. Nor were DMARC, common DKIM names, `mail`, `webmail`, `ftp`, `autodiscover`, `autoconfig`, `cpanel`, `blog` or `booking`. Public DNS cannot list every name, so **compare this with Namecheap's Advanced DNS page and save a copy before changing anything.**

### Email

The property's address is a Gmail address and does not depend on this domain. The MX and SPF records belong to Namecheap's free email forwarding, which [works only on Namecheap's own nameservers](https://www.namecheap.com/support/knowledgebase/article.aspx/308/2214/how-to-set-up-free-email-forwarding-for-a-domain/). Copying the records to Cloudflare would not keep it working.

- **No forwarding address in use:** nothing is lost. Copy the records anyway and remove them later.
- **An address in use:** set up Cloudflare Email Routing, which is free, before the nameserver change, or stop.

## Connect the domain

Do not start without approval. A Worker's custom domain [needs an active Cloudflare zone](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), so the nameservers must move. Registration stays at Namecheap, and the Free plan is enough.

1. **Save the records.** Namecheap, Advanced DNS: copy every record, and check whether email forwarding is in use.
2. **Add the site to Cloudflare**, on the Free plan, in the account that holds the Worker. Compare the imported records with the saved copy. Choose the crawler settings in section C of [ai-discoverability.md](ai-discoverability.md).
3. **Change the nameservers** at Namecheap to the two that Cloudflare gives. This usually takes hours and can take up to 48. Until the next steps, visitors keep getting the parking page. There is no DNSSEC to turn off first.
4. **When the zone is active,** delete the imported apex A record and the `www` CNAME. Add `lekninvilla.com` to the Worker as a Custom Domain. Cloudflare creates the record and the certificate.
5. **Redirect `www`.** Add a proxied AAAA record for `www` to `100::`, then a [Redirect Rule](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/): request URL `https://www.*`, target `https://${1}`, status 301, preserve query string on.
6. **Redirect HTTP.** Turn on "Always Use HTTPS".
7. **Turn off** Email Address Obfuscation, Rocket Loader and Bot Fight Mode, which add scripts.
8. **Test** everything in "On the live site" in [launch-readiness.md](launch-readiness.md).
9. **Record it in the repository:** `routes` with `custom_domain`, and `workers_dev` and `preview_urls` set to `false`. Without this, the next deployment can turn the `workers.dev` address back on.

HSTS stays off until the live site has been stable. Its steps are in [security.md](security.md). Do not use HSTS preload.

## Undoing things

| Problem | Do this |
| --- | --- |
| A bad release | Cloudflare: Workers & Pages, `leknin-villa`, Deployments, choose the last good version, [Rollback](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/). Or `npx wrangler rollback`. Then revert the change on `main`, or the next deployment brings it back |
| A deployment fails | The previous version stays live. Read the error, fix it on a branch, deploy again |
| A bad redirect | Cloudflare: Rules, turn off the redirect rule. Browsers remember a 301, so test in a private window |
| The domain goes wrong | Remove the Custom Domain from the Worker. As a last resort set Namecheap's nameservers back to "Namecheap BasicDNS" and restore the saved records. This can take up to 48 hours |

The first deployment, `456d9589`, is the version to return to until there is a newer good one. Cloudflare may delete versions older than 30 days, so the lasting copy is the Git history. Write down any emergency change here.

**Logs:** the Worker runs no code, so it has no logs of its own. Use the zone's Analytics and Security > Analytics > Events, and Workers & Pages > `leknin-villa` > Deployments.

**Access:** administrators are the owners of the Cloudflare, GitHub and Namecheap accounts. The list of people is not kept in this public repository.

## Google Search Console, after launch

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
