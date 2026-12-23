# Phase 5 image selection

Reviewed on 23 December 2026: the 61 photographs on the villa's Airbnb listing and the 17 on the cabin's. Each was matched to its building by the listing it is on and by what it shows: the villa has polished concrete floors and tiled roofs, the cabin has timber floors and a steep A-shaped roof.

The files are as Airbnb delivered them, at 2560 px wide, with no edits. They contain no location or camera data. Astro cuts and compresses them when the site is built, so visitors never receive the originals. They total 11.7 MB in the repository with the Phase 4 files.

## In use

| File in `src/assets/images/` | Shows | Used on | Airbnb image |
| --- | --- | --- | --- |
| `villa-evening.jpg` | Villa, lit at night | Home page | `b767afae`, villa |
| `cabin-evening.jpg` | Cabin, lit at night | Home page | `b478d27c`, cabin |
| `cabin-and-villa-by-pool.jpg` | Both buildings and the pool | Stay, opening | `5949db29`, cabin |
| `villa-front.jpg` | Villa front, daytime | Stay, villa | `04f42731`, villa |
| `villa-living-room.jpg` | Living room | Stay, villa | `929db85d`, villa |
| `villa-kitchen.jpg` | Kitchen and washing machine | Stay, villa | `9f8b38fd`, villa |
| `villa-king-bedroom.jpg` | King bed and crib | Stay, villa | `15ca7b4d`, villa |
| `villa-second-bedroom.jpg` | Queen and single beds | Stay, villa | `1aad656c`, villa |
| `villa-bathroom.jpg` | One bathroom | Stay, villa | `1a483f7b`, villa |
| `villa-veranda-evening.jpg` | Veranda at night | Stay, villa | `d72674f6`, villa |
| `cabin-across-pool.jpg` | Cabin, daytime | Stay, cabin | `a1a4474d`, cabin |
| `cabin-bedroom.jpg` | Bed, kettle shelf, small fridge | Stay, cabin | `13fdee97`, cabin |
| `cabin-veranda.jpg` | Front and veranda | Stay, cabin | `1c8487ec`, cabin |
| `cabin-interior.jpg` | High windows and timber floor | Stay, cabin | `a4f7bd8c`, cabin |
| `cabin-shower.jpg` | Open-air shower | Stay, cabin | `4f1a2aff`, cabin |
| `cabin-washbasin.jpg` | Washbasin | Stay, cabin | `22508b06`, cabin |
| `garden-path.jpg` | Paved path, trees, end of the villa | Stay, garden | `d710d5da`, villa |
| `garden-pool.jpg` | Pool and terrace | Stay, garden | `1e71a797`, cabin |

Descriptions for screen readers are in `src/data/stays.ts`, next to each photograph.

## Missing or worth retaking

| Photograph | Why |
| --- | --- |
| Villa's second bathroom | Not identifiable on the listing. The page shows one and says so |
| Villa workspace | None that clearly shows a desk set up for work |
| Air-conditioning units in the villa bedrooms | None shows one. See the open question in [content-inventory.md](content-inventory.md) |
| Cabin study desk | The only one also shows a television, which the listing says is not offered |
| Villa kitchen | Strong orange cast from the lighting. A daylight photograph would be better |
| King bedroom | Christmas cushions on the bed |
| Cabin veranda and shower | Colours look heavily processed. Natural versions would match the rest |

## Left out on purpose

- Photographs with a person, a parked car or the pool-cleaning hose in view.
- The gift bags printed with the property's former name, and the entrance gate with its sign.
- The gate, toilet and peacock photographs: nothing to add on this page.
