# Phase 4 image selection

Reviewed on 22 December 2026: 61 photographs on the villa's Airbnb listing, 17 on the cabin's, and 28 property and beach photographs in the old repository. Several are duplicates or near-duplicates.

Phase 0 thought every photograph was too small for a large hero. That was true of the old repository, where the longest side is 1280 px. Airbnb supplies the same property photographed more recently at 2560 px wide, with real detail at that size, so no enlargement or AI enhancement was needed.

## Selected

| File in `src/assets/images/` | Used for | Size | Source |
| --- | --- | --- | --- |
| `villa-across-pool-landscape.jpg` | Hero, tablet and desktop | 2560 × 1920, 489 KB | Villa listing, image `ddd44ade` |
| `villa-across-pool-portrait.jpg` | Hero, phones | 2560 × 3368, 1,188 KB | Villa listing, image `0e93224d` |
| `garden-from-veranda.jpg` | Introduction | 2560 × 3413, 963 KB | Villa listing, image `f2b6d14b` |

The files are as Airbnb delivered them, with no edits. They contain no location or camera data. Visitors never receive them: Astro cuts smaller versions when the site is built.

**Why this hero.** It shows the villa, the pool and the garden trees in one natural-looking frame. The same view exists in both landscape and portrait, taken in similar light, so phones get a photograph composed for a tall screen instead of a slice of the wide one.

**Why this introduction photograph.** It is the view a guest has from the veranda. It adds the garden and the timber building work without repeating the hero.

## Hero candidates

| Candidate | Size | Shows | Strengths | Weaknesses | Recommended use |
| --- | --- | --- | --- | --- | --- |
| Airbnb `ddd44ade` | 2560 × 1920, 489 KB | Villa across the pool, landscape | Whole villa visible; natural colour; survives a very wide crop | A bottle and a small orange object by the left tree; neighbouring roof at the right | **Hero, tablet and desktop** |
| Airbnb `0e93224d` | 2560 × 3368, 1,188 KB | The same view, portrait | Trees frame the villa; bright and sharp | Colours slightly stronger than the landscape version | **Hero, phones** |
| Airbnb `5949db29`, cabin listing | 2560 × 1920, 661 KB | Cabin, villa and pool together | The only frame with both places to stay; natural light | Wet paving fills the lower half; a tree hides part of the villa; a wide crop loses the pool | Stay page, Phase 5. Runner-up for the hero |
| Airbnb `04f42731` | 2560 × 1920, 414 KB | Villa front, lawn and palm | Clear architecture; blue sky | No pool; front in shadow | Stay page or gallery |
| Airbnb `e9883068` | 2560 × 1920, 490 KB | Villa behind a large tree | Good garden feeling | The trunk splits the picture | Gallery |
| Airbnb `1a096585` | 2560 × 3413, 1,185 KB | Lawn and villa, portrait | Generous garden and sky | Villa is small in the frame | Gallery |
| Airbnb `d2a88508` | 2560 × 2952, 981 KB | Pool deck, loungers and villa | Shows how guests use the pool | Parked car, pool-cleaning hose and a person in view | Not recommended |
| Airbnb `a1a4474d`, cabin listing | 2560 × 3209, 792 KB | Cabin above the pool, portrait | Striking roof line; natural | Shows only the cabin | Cabin, Phase 5 |
| Old `gallery/11.jpg` | 1280 × 853, 275 KB | Villa across the pool. The Phase 0 favourite | Same strong idea | Half the resolution; darker | Superseded |
| Old `exterior1.jpg` | 1280 × 854, 401 KB | Villa from the garden | Clear subject | Heavily processed colour and halos | Superseded |
| Old `gallery/17.jpg` | 1280 × 960, 325 KB | Pool and villa | Shows the pool's shape | Low resolution; the villa is mostly in shade | Superseded |

File sizes are in thousands of bytes. Interiors, bathrooms, night views and beach photographs were not considered for the hero, because they do not identify the property at a glance.

## To confirm or replace

- The owner should confirm that the property holds the rights to these photographs, including any taken by a hired photographer.
- These are Airbnb's copies, not the camera originals. They are sharp enough to keep. Originals would help only on screens wider than 2560 px.
- If the hero is ever retaken, use the same viewpoint with the bottle and orange object moved out of sight.
