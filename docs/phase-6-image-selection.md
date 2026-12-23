# Phase 6 image selection

Reviewed on 23 December 2026: the same 78 photographs on the two Airbnb listings, 61 for the villa and 17 for the cabin. The gallery shows 23, of which 13 are new to the site. Each appears once. Order and descriptions are in `src/data/gallery.ts`.

The files are as Airbnb delivered them, with no edits, no AI enhancement and no location or camera data. Astro makes separate, smaller copies for visitors.

## Rights

| Photographs | Status |
| --- | --- |
| All 23 in the gallery, from the Airbnb listings | **Confirmed.** Keshawa said on 23 December 2026 that the property holds the rights |
| Written permission or a credit line from the photographer, if one was hired | Not seen. Worth having on file before launch |
| Attraction photographs in the old repository | **No recorded licence.** Not used |

## In the gallery, in order

| File in `src/assets/images/` | Caption | Original | Source |
| --- | --- | --- | --- |
| `villa-from-lawn.jpg` | Opening photograph | 2560 × 3413, 1185 KB | New, `1a096585` |
| `villa-sitting-area.jpg` | The living room | 2560 × 1920, 189 KB | New, `4dbdf87b` |
| `villa-corridor.jpg` | The corridor | 2560 × 3413, 349 KB | New, `8de5cedb` |
| `villa-courtyard.jpg` | The courtyard | 2560 × 3413, 583 KB | New, `cc686c44` |
| `villa-dining-table.jpg` | The dining table | 2560 × 1706, 163 KB | New, `eb8a0739` |
| `villa-king-bedroom.jpg` | The king bedroom | 2560 × 1920, 179 KB | Already on Stay |
| `villa-loft-bedroom.jpg` | The second bedroom | 2560 × 3413, 409 KB | New, `13baf896` |
| `villa-kitchen.jpg` | The kitchen | 2560 × 3837, 590 KB | Already on Stay |
| `villa-bath-and-basin.jpg` | One of the bathrooms | 2560 × 1920, 200 KB | New, `dfa4e1b5` |
| `villa-evening.jpg` | The villa after dark | 2560 × 1920, 292 KB | Already on Home |
| `cabin-from-steps.jpg` | The way in | 2560 × 3413, 687 KB | New, `0864dce0` |
| `cabin-canopy-bed.jpg` | The bedroom | 2560 × 3413, 482 KB | New, `db97ad3b` |
| `cabin-veranda.jpg` | The veranda | 2560 × 3413, 956 KB | Already on Stay |
| `cabin-pantry-shelf.jpg` | The pantry shelf | 2560 × 3413, 342 KB | New, `348dccb3` |
| `cabin-washbasin.jpg` | The washbasin | 2560 × 3413, 430 KB | Already on Stay |
| `cabin-shower.jpg` | The open-air shower | 2560 × 3835, 890 KB | Already on Stay |
| `cabin-evening.jpg` | The cabin after dark | 2560 × 5535, 567 KB | Already on Home |
| `cabin-and-villa-by-pool.jpg` | The cabin, the villa and the pool | 2560 × 1920, 661 KB | Already on Stay |
| `garden-pool.jpg` | The pool terrace | 2560 × 3413, 940 KB | Already on Stay |
| `garden-path-under-trees.jpg` | The path | 2560 × 3837, 1313 KB | New, `764931cc` |
| `garden-at-night.jpg` | The garden at night | 2560 × 1920, 464 KB | New, `30fa08d8` |
| `garden-from-veranda.jpg` | From the veranda | 2560 × 3413, 963 KB | Already on Home |
| `garden-peacock.jpg` | A visitor | 2560 × 3413, 1068 KB | New, `fa9879a9` |

## What visitors download

Sizes in KB, for each width in pixels. Wide photographs are cut to 3:2 and tall ones to 4:5. Browsers pick one AVIF, or WebP if they cannot show AVIF; a JPEG covers the few that show neither. The larger version is the whole photograph, uncropped, and is fetched only when someone opens it.

The opening photograph loads at once with high priority. All the others are lazy-loaded.

| Photograph | Widths | AVIF | WebP | Larger version, WebP |
| --- | --- | --- | --- | --- |
| `villa-from-lawn` | 480, 800, 960, 1280, 1600, 2400 | 22, 52, 70, 100, 129, 192 | 32, 78, 103, 143, 186, 287 | 1500 × 2000, 491 KB |
| `villa-sitting-area` | 400, 640, 900, 1200 | 6, 14, 22, 32 | 7, 15, 26, 37 | 2000 × 1500, 107 KB |
| `villa-corridor` | 400, 640, 900, 1200 | 8, 17, 28, 42 | 9, 19, 30, 42 | 1500 × 2000, 82 KB |
| `villa-courtyard` | 400, 640, 900, 1200 | 13, 28, 49, 76 | 16, 35, 58, 84 | 1500 × 2000, 170 KB |
| `villa-dining-table` | 400, 640, 900, 1200 | 7, 13, 21, 31 | 8, 15, 23, 34 | 2000 × 1333, 85 KB |
| `villa-king-bedroom` | 400, 640, 900, 1200 | 7, 14, 22, 32 | 8, 15, 24, 35 | 2000 × 1500, 97 KB |
| `villa-loft-bedroom` | 400, 640, 900, 1200 | 11, 21, 35, 51 | 13, 24, 38, 52 | 1500 × 2000, 98 KB |
| `villa-kitchen` | 400, 640, 900, 1200 | 12, 25, 41, 63 | 15, 28, 46, 65 | 1334 × 1999, 125 KB |
| `villa-bath-and-basin` | 400, 640, 900, 1200 | 7, 15, 25, 37 | 9, 17, 27, 39 | 2000 × 1500, 114 KB |
| `villa-evening` | 480, 800, 1200, 1600, 2400 | 13, 32, 59, 85, 133 | 16, 39, 68, 97, 157 | 2000 × 1500, 191 KB |
| `cabin-from-steps` | 400, 640, 900, 1200 | 18, 41, 69, 99 | 23, 54, 92, 132 | 1500 × 2000, 237 KB |
| `cabin-canopy-bed` | 400, 640, 900, 1200 | 11, 23, 39, 57 | 15, 30, 48, 66 | 1500 × 2000, 123 KB |
| `cabin-veranda` | 400, 640, 900, 1200 | 25, 53, 89, 128 | 38, 82, 134, 184 | 1500 × 2000, 333 KB |
| `cabin-pantry-shelf` | 400, 640, 900, 1200 | 9, 18, 29, 43 | 10, 19, 30, 43 | 1500 × 2000, 80 KB |
| `cabin-washbasin` | 400, 640, 900, 1200 | 11, 24, 40, 60 | 12, 25, 40, 58 | 1500 × 2000, 109 KB |
| `cabin-shower` | 400, 640, 900, 1200 | 14, 34, 65, 105 | 17, 40, 73, 112 | 1335 × 2000, 224 KB |
| `cabin-evening` | 400, 640, 900, 1200 | 16, 30, 46, 61 | 22, 39, 59, 80 | 925 × 2000, 85 KB |
| `cabin-and-villa-by-pool` | 400, 640, 900, 1200 | 13, 32, 60, 94 | 19, 48, 89, 137 | 2000 × 1500, 368 KB |
| `garden-pool` | 400, 640, 900, 1200 | 24, 56, 96, 143 | 35, 81, 137, 199 | 1500 × 2000, 353 KB |
| `garden-path-under-trees` | 400, 640, 900, 1200 | 30, 74, 134, 199 | 46, 111, 197, 289 | 1334 × 1999, 472 KB |
| `garden-at-night` | 400, 640, 900, 1200 | 16, 37, 64, 95 | 24, 56, 97, 140 | 2000 × 1500, 363 KB |
| `garden-from-veranda` | 400, 640, 900, 1200 | 23, 53, 95, 145 | 33, 78, 136, 198 | 1500 × 2000, 361 KB |
| `garden-peacock` | 400, 640, 900, 1200 | 29, 71, 120, 174 | 47, 109, 180, 253 | 1500 × 2000, 444 KB |

## Left out on purpose

- **Surroundings.** No photograph of Tangalle has a recorded licence, so the gallery has no such section. Add one to `gallerySections` when there is.
- **Dining room views `4c04edfd`, `0b720e59`, `a696b948` and `e0e3f4ee`.** A gift bag labelled with the property's former name stands on the table in the one checked closely, and the others show the same scene.
- **Gift bags, and the gate with its sign.** They show the former name.
- **`bf3d564b`, the pool from above.** The paving around the pool is different from today's red tiles.
- **`be51ab5a`, the living room.** The courtyard looks different from the newer photographs.
- **`d2a88508` and `c79f1ab9`.** A person is in view, and in the first a parked car.
- Near-duplicates, and the toilet.

## Worth retaking

| Photograph | Why |
| --- | --- |
| King bedroom | Christmas cushions, and the crib mattress is still in its plastic wrapping |
| Kitchen | Strong orange cast. It is the only photograph of the kitchen |
| Bathroom with basin | A washing-up sponge on the counter |
| Cabin veranda and shower | Colours look heavily processed |
| Path under the trees | Dark, with strong contrast |
| Garden at night | Shows a hammock, which nobody has confirmed is still there. The description does not mention it |
