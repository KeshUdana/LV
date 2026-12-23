# AI discoverability

How AI search assistants reach and read the site, checked on 23 December 2026 for Phase 10. No setting can make an assistant recommend Leknin Villa. This work removes obstacles and keeps the facts clear.

Each item has one of these labels:

- **Implemented**: changed in this repository.
- **Verified locally**: checked on the built site, on a computer.
- **Verified in production**: seen on the live domain. **Nothing has this label yet**, because the site is not live.
- **Requires Cloudflare dashboard access**
- **Requires owner confirmation**

## A. Crawlers

| Crawler | Operator | Purpose | Policy | Rule in robots.txt |
| --- | --- | --- | --- | --- |
| OAI-SearchBot | OpenAI | Decides what ChatGPT search can show | Allow | Named |
| ChatGPT-User | OpenAI | Opens a page when a ChatGPT user's question needs it | Allow | Named |
| GPTBot | OpenAI | Training | Allow, as already approved | General |
| Claude-SearchBot | Anthropic | Claude's search index | Allow | Named |
| Claude-User | Anthropic | Opens a page when a Claude user's question needs it | Allow | Named |
| ClaudeBot | Anthropic | Training | Allow, unchanged | General |
| PerplexityBot | Perplexity | Perplexity's search index. Not training | Allow | Named |
| Perplexity-User | Perplexity | Opens a page when a Perplexity user's question needs it | Allow | Named |
| Googlebot | Google | Google Search | Allow | General |
| Bingbot | Microsoft | Bing Search | Allow | General |

OAI-AdsBot only visits pages submitted as ChatGPT ads. The property runs none, so it has no rule of its own.

## B. robots.txt

**Implemented** and **verified locally**. The whole file:

```txt
# AI search, and pages opened because someone asked an assistant.
# A crawler named here ignores the group below, so this group allows everything too.
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
Allow: /

# All other crawlers, including Googlebot, Bingbot, GPTBot and ClaudeBot
User-agent: *
Allow: /

Sitemap: https://lekninvilla.com/sitemap.xml
```

- **What changed:** five names joined OAI-SearchBot. They were already allowed by the general rule, so this states the policy and changes nobody's access.
- **How groups work:** a crawler obeys the group that names it and ignores `*`. If a `Disallow` is ever added to the general group, decide whether the named group needs it too.
- **Training crawlers are not named,** because their policy did not change.
- **Limits:** the file is a request, not a lock. OpenAI and Perplexity say that visits made for a user may not follow it. OpenAI says a change can take about 24 hours to reach search.
- **Preview pages** stay `noindex` and out of the sitemap. They are not blocked here, because a crawler must open them to see the `noindex`.

## C. Cloudflare AI Crawl Control

**Requires Cloudflare dashboard access.** There was nothing to inspect: the domain's nameservers are still the registrar's, and the domain shows a parking page. Cloudflare's zone settings start to matter when the domain is connected in Phase 12. `wrangler.jsonc` and `_headers` contain nothing that blocks a crawler.

Cloudflare can block a crawler whatever robots.txt says. When the domain is added, set:

| Where | Setting | Wanted |
| --- | --- | --- |
| Security > Settings, filter "Bot traffic" > AI Crawler and Agent access policies | Search | Allow (do not block) |
| Same place | Agent, and each Personal Agent | Allow (do not block) |
| Same place | Training | Allow (do not block), which matches today's policy |
| Same place | Enable Bot Preference Sync | Off. With any policy set to block or disallow, it adds Cloudflare's own rules above ours |
| AI Crawl Control > crawler table | The eight AI crawlers in section A | Allow |
| Security > Settings, filter "Client-side abuse" | Email Address Obfuscation | **Off.** Cloudflare turns it on by itself. It replaces the email address in the HTML, so crawlers cannot read it, and it adds a script |
| Security > Settings, filter "Bot traffic" | Bot Fight Mode | Leave off. See section D |

Cloudflare documents "Allow" as the default for all three policies on new domains. Check anyway, as defaults change and the setup screens ask about them. Then open `https://lekninvilla.com/robots.txt` and compare it with section B, line by line.

## D. Firewall

**Requires Cloudflare dashboard access.** No firewall rules exist for this domain yet, and none are needed at launch: with the settings above, nothing should challenge a crawler. Cloudflare's standard protection stays on for everyone.

- **Bot Fight Mode** challenges traffic that looks automated. Custom rules cannot make exceptions to it, and Perplexity warns that it can challenge its crawlers. It also adds JavaScript to pages. The site has no forms, accounts or server code for it to protect.
- **Under Attack Mode** shows every visitor a browser check that crawlers cannot pass. Use it only during an attack.
- **Never allow by name alone.** Anyone can send a crawler's User-Agent. On Cloudflare's free plan, AI Crawl Control itself recognises crawlers by that header, so its table is not proof of identity.

Add a rule only if Security > Analytics > Events shows a real crawler being blocked by a rule that can be skipped. Match the name **and** the operator's current addresses, one crawler at a time:

```txt
(http.user_agent contains "OAI-SearchBot" and ip.src in {<current ranges from the operator's list>})
```

Set the action to Skip, choose only the feature that blocked it, and place the rule above the one that blocks. Take the ranges from the lists below on that day. They are not copied here, because they change.

## E. OpenAI

| | |
| --- | --- |
| OAI-SearchBot | Allowed by name. This is the one that matters for ChatGPT search. [Addresses](https://openai.com/searchbot.json) |
| ChatGPT-User | Allowed by name. Not used to decide what appears in search. [Addresses](https://openai.com/chatgpt-user.json) |
| GPTBot | Allowed by the general rule. [Addresses](https://openai.com/gptbot.json) |

OpenAI treats the settings separately, but if both OAI-SearchBot and GPTBot are allowed it may use one crawl for both purposes.

## F. Anthropic

| | |
| --- | --- |
| Claude-SearchBot | Allowed by name. Blocking it could reduce visibility in Claude's search |
| Claude-User | Allowed by name. Blocking it stops Claude opening the site for a user |
| ClaudeBot | Training only. Allowed by the general rule |

Anthropic publishes [one address list](https://claude.com/crawling/bots.json) for its crawlers. Since 30 October 2026 it has also begun to honour a general "no AI training" signal in robots.txt. We send none. Cloudflare's Bot Preference Sync can add one, which is another reason to keep it off.

## G. Perplexity

| | |
| --- | --- |
| PerplexityBot | Allowed by name. Search index, not training. [Addresses](https://www.perplexity.ai/perplexitybot.json) |
| Perplexity-User | Allowed by name. Generally ignores robots.txt, because a person asked for the page. [Addresses](https://www.perplexity.ai/perplexity-user.json) |

## H. Can a machine read the pages?

**Verified locally.** Yes. All text, headings, facts, links and structured data are in the HTML as delivered. The pages have no JavaScript, so nothing waits for it. Links are ordinary anchors and every image has alt text.

| Guest question | Answered? | Where |
| --- | --- | --- |
| Where is it? | Yes. The street address is on Contact, and the town is on the other pages listed | Contact, Home, Tangalle, footer |
| What can I stay in? | Yes | Home, Stay |
| How many guests? | Yes: villa 5, cabin 2 | Home, Stay, Contact |
| Bedrooms, bathrooms and beds? | Yes. Beds on Stay only | Home, Stay, Contact |
| What facilities? | Yes, but air conditioning and Wi-Fi are on Stay only | Stay |
| Is there a pool, and who uses it? | Yes: both stays share it. No hours are confirmed | Home, Stay, Tangalle |
| How do I book? | Yes: on Airbnb | Stay, Contact |
| How do I reach the hosts? | Yes: WhatsApp, phone and email | Contact, footer |
| What is there to do nearby? | Yes: eight places | Tangalle |

The visible facts and the structured data come from the same source and agree. Both say that the villa's bedrooms are air-conditioned and that the pool is shared, as Keshawa confirmed.

### Suggested wording, not applied

**Requires owner confirmation.** Three small additions, using only confirmed facts:

1. **Home, "Two places to stay":** "Both have air conditioning and Wi-Fi." The home page mentions neither.
2. **Stay, opening paragraph:** "Choose the larger villa or the separate cabin **in Tangalle**." The page's title and footer name the town, but its main text never does.
3. **Home, "The Villa and the Cabin":** "Dates, prices and booking are on Airbnb." The home page has the buttons but does not say so.

A list of questions and answers is not needed: it would repeat the Stay page. It becomes useful once the owner confirms things guests often ask that the site cannot answer, such as pool hours, pets and the walk to the beach.

## I. The name and facts elsewhere

Assistants compare sources, so different names for one place weaken all of them. Checked on 23 December 2026.

| Source | Name | Other differences from this site |
| --- | --- | --- |
| This site | Leknin Villa | None. Name, phone, email and town are the same on every page and in the structured data |
| Airbnb, villa | **Former name** | **Says no air conditioning, and calls the pool private.** Guests, bedrooms and bathrooms agree |
| Airbnb, cabin | **Former name** | None found. It says the pool is shared, with set hours |
| Google Maps | **Former name** | **Shows a different phone number** and no website. Its position matches ours |
| Booking.com | No listing | |
| Facebook, Instagram | None confirmed | |

The photographs here and on Airbnb show the same property. The site does not link its structured data to these listings (`sameAs`) while they carry the former name.

**Google Business Profile, for the owner.** Do not create a second profile. Sign in with an account the owner controls, open the existing listing on Google Maps and find out who manages it. Google will ask for proof of ownership. Then check Google's rules on eligibility and changing a name, and correct the name, phone number and website.

## J. What is left

| Task | Who | Label |
| --- | --- | --- |
| robots.txt names the AI search crawlers | Done | Implemented, verified locally |
| Approve or change the three wording suggestions | Owner | Requires owner confirmation |
| Rename both Airbnb listings, and correct the villa's air conditioning and pool | Owner | Requires owner confirmation |
| Resolve the Google listing: control, name, phone and website | Owner | Requires owner confirmation |
| Pool hours | Owner | Requires owner confirmation |
| The settings in section C | Whoever connects the domain, Phase 12 | Requires Cloudflare dashboard access |
| The live checks below | After launch | Not yet possible |

### After launch

1. Open robots.txt, the sitemap and the five pages on `https://lekninvilla.com`. Each should load without a challenge, and robots.txt should match section B.
2. Check that the email address appears as plain text in the HTML of the Contact page.
3. After a few days, look at AI Crawl Control and at Security > Analytics > Events for blocked or challenged crawlers.
4. To confirm a visit is genuine, compare its address with the operator's list. The User-Agent alone proves nothing.
5. Add the site to Google Search Console and Bing Webmaster Tools, and submit the sitemap.

## Left out on purpose

`llms.txt`, `llms-full.txt`, `ai.txt`, AI-specific tags, FAQ markup and hidden text. The crawler documentation we read from OpenAI, Anthropic and Perplexity asks for none of them. It asks for access through robots.txt and the firewall.

## Local checks, 23 December 2026

| Check | Result |
| --- | --- |
| Build and type check | 0 errors, 0 warnings |
| Python's robots.txt parser, 11 crawler names by 9 addresses | All 99 allowed. No name listed twice and no `Disallow` |
| robots.txt, sitemap and five pages, requested as a browser and as the 10 crawlers | 77 of 77 returned 200 with identical content, no cookies and no `noindex` |
| Every image and style file linked in the HTML | 518 of 518 returned 200 |
| Preview pages | Still `noindex` |
| Built files before and after this phase | Only robots.txt differed. The street address was added afterwards, to the Contact page and the structured data |

These requests carried a crawler's name but came from our own computer. **They do not show that any real crawler has reached the site.** Anthropic's page gives no full User-Agent strings, so its three crawlers were tested by name only.

## Sources

Read on 23 December 2026.

- [OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Anthropic crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)
- Cloudflare: [AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/), [access policies](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/), [managed robots.txt](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/), [Bot Fight Mode](https://developers.cloudflare.com/bots/get-started/bot-fight-mode/) and [Email Address Obfuscation](https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/)
