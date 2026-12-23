# Structured data

Each public page carries one block of Schema.org data, as JSON-LD, that tells search engines what the page and the property are. `src/data/structured-data.ts` builds it from the property facts, and `StructuredData.astro` writes it into the page.

The rule: include only what the page shows and the owner has confirmed.

## What each page has

| Type | Identifier | Pages |
| --- | --- | --- |
| `WebSite` | `https://lekninvilla.com/#website` | All five |
| `LodgingBusiness` | `https://lekninvilla.com/#lodgingbusiness` | All five, the same each time |
| `WebPage` | The page's address and `#webpage` | All five, each its own |
| `Accommodation`, twice | `https://lekninvilla.com/stay/#villa` and `#cabin` | Stay only, where the details are shown |

The business is linked to its two stays with `containsPlace`, and each stay points back with `containedInPlace`. Keep the identifiers: they are how search engines know that every page means the same property. The Tangalle page is marked as being about the town.

## Why `LodgingBusiness`

One property rents two separate places to short-stay guests, which is what the type describes.

- **Not `Hotel`:** nothing confirms a hotel classification.
- **Not `VacationRental`:** Google's feature for it is limited to eligible sites and needs a Hotel Center account and more steps. This markup does not claim it.
- **The stays are `Accommodation`:** places inside the property, not businesses of their own.

## Properties used

| Entity | Properties |
| --- | --- |
| Business | Name, address of the website, description, photograph, phone, email, town and country, map position |
| Each stay | Name, link, description, photograph, most guests, bedrooms, bathrooms, beds, facilities |

Facilities use the same words as the Stay page and come from the same list. They include the villa's air conditioning and the shared pool, both confirmed by Keshawa on 23 December 2026.

## Left out on purpose

| Property | Reason |
| --- | --- |
| Street address, postal code | To be added later. Keshawa said on 23 December 2026 that the address may be public, but wants it right first |
| Opening hours | None are confirmed. Check-in times are not opening hours |
| Pool hours | None are confirmed |
| Price range | Prices are on Airbnb and change |
| Ratings and reviews | The site collects none, and copying them from Airbnb is not allowed |
| Links to Airbnb or Google Maps as the same property (`sameAs`) | Those listings still carry the former name |
| Breadcrumbs | The site shows none |
| Questions and answers | No page has them |

Google lists `address` and `name` as required for local businesses and asks for as much of the address as possible. The town and country are there. Add the street in `structured-data.ts` once Keshawa supplies it.

The map position is the one in `property.ts`. Keshawa approved publishing it on 23 December 2026, which replaces the instruction in the Phase 9 brief to leave it out. Never use the old website's coordinates.

## Safety

- The data is not a script that runs, so the Content Security Policy needs no exception. Checked in Chrome.
- `<` is escaped, so no text can close the element early.

## Checks, 23 December 2026

| Check | Result |
| --- | --- |
| JSON parses, and every identifier and image it refers to exists | Passed on all five pages |
| [Schema.org validator](https://validator.schema.org/), given the HTML of Home, Stay and Contact with the map position, and Tangalle before it was added | 0 errors, 0 warnings. Gallery has the same structure as Home |
| [Google Rich Results Test](https://search.google.com/test/rich-results) | **Not run.** Run it on the live site |

Passing these checks does not promise any special display in Google.

## References

- [Google: local business](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Google: structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Google: vacation rentals](https://developers.google.com/search/docs/appearance/structured-data/vacation-rental)
- [LodgingBusiness](https://schema.org/LodgingBusiness), [Accommodation](https://schema.org/Accommodation) and [Hotel](https://schema.org/Hotel)
