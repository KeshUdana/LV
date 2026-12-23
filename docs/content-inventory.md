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
| Beds | One king with a crib; one queen and one single | One bed, size not stated | Yes |
| Bathrooms | 2 | 1, open-air with a hot shower | Yes |
| Air conditioning | In the bedrooms | Yes | **Villa: no, see below.** Cabin: yes |
| Other comfort | Wi-Fi | Ceiling fan, Wi-Fi | Yes |
| Kitchen | Refrigerator, electric stove, kettle | Small pantry, kettle, minibar | Yes |
| Practical | Workspace, washing machine | Study desk, one parking space | Yes |
| Outdoors | Garden access | Its own veranda | Yes |
| Check-in | 2 pm to 7 pm | 2 pm to 8 pm | Yes |
| Check-out | Before 11 am | Before 12 noon | Yes |
| Meals | Not provided | Not stated, so not mentioned | Villa only |

Shared grounds: garden swimming pool, lawns, paved paths and shade trees.

## Questions for the owner

| Question | Why it matters | On the site until answered |
| --- | --- | --- |
| **Does each villa bedroom have air conditioning now?** | The owner confirmed it, but the live listing puts it under "not included", and a guest review there says the villa has none. The photographs show only fans | Says "Air-conditioned bedrooms", as confirmed. If it is wrong, set `airConditionedBedrooms` to `null` for the villa. If it is right, the listing needs correcting |
| **Who may use the pool, and when?** | The villa listing says private and open 24 hours. The cabin listing says shared, with specific hours | Says only "garden swimming pool". `poolAccess` is `null` for both |
| Is there one parking space in total, or one for each stay? | Each listing offers one. Parking was to be left out on 22 December, then listed for the cabin on 23 December | Shown for the cabin only |
| Are meals provided for cabin guests? | The cabin listing does not say | Not mentioned |
| Should the site mention housekeeping? | The villa listing says guests change the bed linen and tidy the rooms themselves | Not mentioned |
| What size is the cabin bed? | The listing says only "1 bed" | "One bed" |

The listings also state things nobody has confirmed for the website, so they are left out: pets, smoking, quiet hours, parties, a hammock, a high chair, more kitchen equipment, land area, walking times and ratings.

## Missing

| Item | Needed by |
| --- | --- |
| Designer's original logo file. The approved SVG in use is an automatic tracing, with slightly rough edges at large sizes | Before the logo is printed or shown large |
| Confirmation that the property holds the rights to the Airbnb photographs in use | Before launch |
| Hosts' names as they should appear, their story and a photo | Phase 7 |
| Consent from anyone recognisable in a photograph | Before that photograph is used |
| Postal address and map coordinates | Phase 7 |
| Guest reviews the owner may quote, with their source | Before any review section |
| Facebook and Instagram links, if any. The footer leaves them out until then | Before launch |
| Working Booking.com link. None exists, so the site shows no Booking.com button | Phase 8, optional |
| Better photographs, listed in [phase-5-image-selection.md](phase-5-image-selection.md) | Before launch, optional |

## Home page wording, for the owner to approve

| Text | Basis |
| --- | --- |
| Headline: "A quieter kind of escape." | Draft marketing line, not a confirmed tagline |
| "Small property", "lawns, paved paths and shade trees", "steep roof and tall windows" | What the photographs show |
| "Suits a family or a few friends", "made for two" | The confirmed guest numbers: 5 and 2 |
| "Two places to stay, one garden to share" | Tells villa guests that the garden is shared. Airbnb lists the villa's pool as private, although cabin guests also use it |

## Stay page wording, for the owner to approve

| Text | Basis |
| --- | --- |
| Heading: "Find your place at Leknin Villa." | Suggested by Keshawa for Phase 5 |
| Villa: "tiled roof, high timber ceilings", "doors open onto the veranda, the lawn and the trees" | What the photographs show |
| Cabin: "steep roof, tall windows and its own veranda", "timber floors", "in a corner of the garden" | Photographs and the cabin listing |
| "Guests have the use of its kitchen" | Villa listing |

### Host story draft

Not published. This condenses the story on the old website and adds nothing to it. The hosts have not approved it: they need to confirm the events, put it in their own words and decide which names appear.

> The hosts and their family stopped here by chance. They were drawn to the trees and the birds, and made a retreat of their own.

## Do not use

The old website made these claims. The Phase 0 research found them wrong, unsupported or not wanted.

- Beachfront. The live listings put the beach 120 to 150 metres away.
- Infinity pool or ocean view from the pool. It is a garden pool.
- Private chef, daily housekeeping or complimentary airport transfer.
- Four bedrooms or eight guests.
- The old map coordinates, and every distance based on them.
- "Five stars", "100+ happy guests" and the unsourced guest quotes.
- The old attraction photographs, which have no recorded licence.
- Minimum stay, pets and children policies, and the name of the nearest beach. Left out at Keshawa's request. So was parking, until the cabin's space was added in Phase 5.
- Any former name of the property.

## Business tasks outside the website

These do not block development, but must be settled before launch.

1. **Google Business Profile.** Google Maps already has a listing under the property's previous name. Do not create another yet. First check whether the property is eligible, who controls the existing listing, and how Google wants the rename handled.
2. **Old enquiry database and old domain.** See "Risks left by the old website" in [security.md](security.md).
3. **Airbnb names.** The owner is renaming both listings to Leknin Villa.
4. **Booking.com.** Ask for a working listing link, or confirmation that there is none.
