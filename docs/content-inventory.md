# Content inventory

What we know about the property, where it came from, and what is still missing. Only facts in the first table are in `src/data/property.ts`.

## Confirmed by the owner's side

Given by Keshawa on 22 December 2026.

| Fact | Value |
| --- | --- |
| Name | Leknin Villa |
| Domain | lekninvilla.com |
| Town | Tangalle, Sri Lanka |
| Email | lekninvilla@gmail.com |
| Phone and WhatsApp | +94 77 240 4696 |
| Villa listing | https://www.airbnb.com/rooms/1522893590581047482 |
| Cabin listing | https://www.airbnb.com/rooms/1480985174894724855 |
| Logo | SVG approved and supplied by Keshawa for Phase 3 |

The two listing links come from the Phase 0 report. The property owner is updating the names shown on Airbnb.

## The two stays

Given by Keshawa on 22 and 23 December 2026, and compared with the live Airbnb listings on 23 December. These are in `property.ts` and on the site.

| Fact | Villa | Cabin | Listing agrees? |
| --- | --- | --- | --- |
| Guests | 5 | 2 | Yes |
| Bedrooms | 2 | 1 | Yes |
| Beds | One king with a crib; one queen and one single | One king | Yes; the cabin listing gives no size |
| Bathrooms | 2 | 1, open-air with a hot shower | Yes |
| Air conditioning | In the bedrooms | Yes | **Villa: no, the listing is out of date.** Cabin: yes |
| Other comfort | Wi-Fi | Ceiling fan, Wi-Fi | Yes |
| Kitchen | Refrigerator, electric stove, kettle | Small pantry, kettle, minibar | Yes |
| Practical | Workspace, washing machine | Study desk | Yes |
| Outdoors | Garden access | Its own veranda | Yes |
| Check-in | 2 pm to 7 pm | 2 pm to 8 pm | Yes |
| Check-out | Before 11 am | Before 12 noon | Yes |
| Meals | Not provided | Not provided | Villa: yes. Cabin: not stated |

Shared grounds: garden swimming pool, lawns, paved paths, shade trees and one parking space.

## Answered by Keshawa on 23 December 2026

| Subject | Answer | On the site |
| --- | --- | --- |
| Villa air conditioning | Both bedrooms have it | "Air-conditioned bedrooms" |
| Pool | Anyone staying can use it, so villa and cabin guests share it | Said in both lists of facts and in the garden section |
| Parking | One space for the property. Two cars could fit in practice | "One space" only, in "Before you arrive" |
| Meals | None, for either stay | Said in "Before you arrive" |
| Cabin bed | King size | "One king bed" |
| Tidying | Villa guests do it themselves; help can be arranged for a special need | Left out, at Keshawa's request |
| Airbnb photographs | The property holds the rights | In use |

Still open: **pool hours.** The villa listing says 24 hours and the cabin listing says specific hours. The site gives none.

The listings also state things nobody has confirmed for the website, so they are left out: pets, smoking, quiet hours, parties, a hammock, a high chair, more kitchen equipment, land area, walking times and ratings.

## Missing

| Item | Needed by |
| --- | --- |
| Designer's original logo file. The approved SVG in use is an automatic tracing, with slightly rough edges at large sizes | Before the logo is printed or shown large |
| Hosts' names as they should appear, their approval of the story, and a photo if they want one | Before the story is published |
| Consent from anyone recognisable in a photograph | Before that photograph is used |
| Postal address and map coordinates | Before any map link, directions or distance |
| Name of the nearest beach. The sources disagree | Before the site names one |
| The hosts' own tips, such as where to eat or which market to visit | Optional, for the Tangalle page |
| Guest reviews the owner may quote, with their source | Before any review section |
| Facebook and Instagram links, if any. The footer leaves them out until then | Before launch |
| Working Booking.com link. None exists, so the site shows no Booking.com button | Phase 8, optional |
| Better photographs, listed in [phase-5-image-selection.md](phase-5-image-selection.md) | Before launch, optional |

## Gallery wording, for the owner to approve

| Text | Basis |
| --- | --- |
| Heading: "A closer look at Leknin Villa." | Suggested by Keshawa for Phase 6 |
| "Polished floors, dark timber and high ceilings, with doors open to the garden" | What the photographs show |
| "A steep roof over one timber-floored room, with a shower open to the sky" | Photographs and the confirmed open-air bathroom |
| "The grounds that the villa and the cabin share" | Confirmed for the pool on 23 December |
| "A visitor", under the peacock | On the cabin's Airbnb listing. Not a promise that guests will see one |

Sources and rights for every gallery photograph are in [phase-6-image-selection.md](phase-6-image-selection.md).

## Home page wording, for the owner to approve

| Text | Basis |
| --- | --- |
| Headline: "A quieter kind of escape." | Draft marketing line, not a confirmed tagline |
| "Small property", "lawns, paved paths and shade trees", "steep roof and tall windows" | What the photographs show |
| "Suits a family or a few friends", "made for two" | The confirmed guest numbers: 5 and 2 |
| "Two places to stay, one garden to share" | Tells villa guests that the garden is shared, which Keshawa confirmed for the pool on 23 December |

## Stay page wording, for the owner to approve

| Text | Basis |
| --- | --- |
| Heading: "Find your place at Leknin Villa." | Suggested by Keshawa for Phase 5 |
| Villa: "tiled roof, high timber ceilings", "doors open onto the veranda, the lawn and the trees" | What the photographs show |
| Cabin: "steep roof, tall windows and its own veranda", "timber floors", "in a corner of the garden" | Photographs and the cabin listing |
| "The villa has a kitchen, and the cabin has a small pantry" | The facts above |

## Host story draft

**Not published.** The section is built and stays off the home page until the hosts approve it. The draft condenses the story on the old website and adds nothing to it.

> **How we came to be here**
>
> We stopped here by chance, as a family.
>
> The trees and the birds drew us in, and we made a retreat of our own.

The hosts need to answer:

1. Did it happen this way? What would they change or add, in their own words?
2. Are they happy for it to be public?
3. Whose names should appear, if any? The old website and the Airbnb listings name different people, and nobody has confirmed how they are related.
4. Is there a photograph of them they would like to use? Otherwise the section shows the garden path.

Then fill in `src/data/host-story.ts`.

## Tangalle page wording, for the owner to approve

The facts about each place are from research, with sources in [tangalle-research.md](tangalle-research.md). The owner has not checked them yet.

| Text | Basis |
| --- | --- |
| Heading: "Discover Tangalle." | Suggested by Keshawa for Phase 7 |
| "Leknin Villa is in Tangalle, on the southern coast of Sri Lanka" | Confirmed town |
| "And a garden to come back to", with a photograph captioned "The garden at Leknin Villa" | Confirmed garden and pool. The only photograph on the page |
| "A question about the area? Write to…" | Invites guests to ask the hosts for local advice |

## Do not use

The old website made these claims. The Phase 0 research found them wrong, unsupported or not wanted.

- Beachfront. The live listings put the beach 120 to 150 metres away.
- Infinity pool or ocean view from the pool. It is a garden pool.
- Private chef, daily housekeeping or complimentary airport transfer.
- Four bedrooms or eight guests.
- The old map coordinates, and every distance based on them.
- "Five stars", "100+ happy guests" and the unsourced guest quotes.
- The old attraction photographs, which have no recorded licence.
- Minimum stay, pets and children policies, and the name of the nearest beach. Left out at Keshawa's request. So was parking, until Phase 5.
- Any former name of the property.

## Business tasks outside the website

These do not block development, but must be settled before launch.

1. **Google Business Profile.** Google Maps already has a listing under the property's previous name. Do not create another yet. First check whether the property is eligible, who controls the existing listing, and how Google wants the rename handled.
2. **Old enquiry database and old domain.** See "Risks left by the old website" in [security.md](security.md).
3. **Airbnb listings.** The owner is renaming both to Leknin Villa. The villa listing also needs two corrections: it says there is no air conditioning, and that the pool is private.
4. **Booking.com.** Ask for a working listing link, or confirmation that there is none.
