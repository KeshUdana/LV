import cabinCanopyBed from '../assets/images/cabin-canopy-bed.jpg';
import cabinFromSteps from '../assets/images/cabin-from-steps.jpg';
import cabinPantryShelf from '../assets/images/cabin-pantry-shelf.jpg';
import gardenAtNight from '../assets/images/garden-at-night.jpg';
import gardenFromVeranda from '../assets/images/garden-from-veranda.jpg';
import gardenPathUnderTrees from '../assets/images/garden-path-under-trees.jpg';
import gardenPeacock from '../assets/images/garden-peacock.jpg';
import villaBathAndBasin from '../assets/images/villa-bath-and-basin.jpg';
import villaCorridor from '../assets/images/villa-corridor.jpg';
import villaCourtyard from '../assets/images/villa-courtyard.jpg';
import villaDiningTable from '../assets/images/villa-dining-table.jpg';
import villaFromLawn from '../assets/images/villa-from-lawn.jpg';
import villaLoftBedroom from '../assets/images/villa-loft-bedroom.jpg';
import villaSittingArea from '../assets/images/villa-sitting-area.jpg';
import { stayPath } from './links';
import { propertyPhotographs, stayPhotographs, type StayPhotograph } from './stays';

/**
 * The gallery's photographs, in the order they appear.
 *
 * Each one appears once. Those already on other pages come from stays.ts, so
 * their descriptions are written once. Sources: docs/phase-6-image-selection.md.
 */

export interface GalleryPhotograph extends StayPhotograph {
  caption: string;
}

/**
 * The arrangements GallerySection can draw, named after the shapes in them from
 * left to right. `offset` is two tall photographs, the second set lower.
 */
export type GalleryRow =
  | { layout: 'wide'; photos: readonly [GalleryPhotograph] }
  | { layout: 'landscape-portrait' | 'portrait-landscape' | 'offset'; photos: readonly [GalleryPhotograph, GalleryPhotograph] }
  | { layout: 'trio'; photos: readonly [GalleryPhotograph, GalleryPhotograph, GalleryPhotograph] };

export interface GallerySection {
  /** The anchor: /gallery/#villa. */
  id: string;
  /** In the gallery's own navigation. */
  label: string;
  heading: string;
  introduction: string;
  link?: { label: string; href: string };
  /** The sand background. */
  surface?: boolean;
  rows: readonly GalleryRow[];
}

/** The first photograph on the page. */
export const galleryOpening: StayPhotograph = {
  src: villaFromLawn,
  alt: 'The villa across a sunlit lawn, with a curving path, a tall palm and overhanging branches',
};

const { villa, cabin } = stayPhotographs;

export const gallerySections: readonly GallerySection[] = [
  {
    id: 'villa',
    label: 'Villa',
    heading: 'The Villa',
    introduction: 'Polished floors, dark timber and high ceilings, with doors open to the garden.',
    link: { label: 'About the Villa', href: stayPath('villa') },
    rows: [
      {
        layout: 'landscape-portrait',
        photos: [
          {
            src: villaSittingArea,
            alt: 'Cane chairs and a sofa against a deep green wall, beside bookshelves and an opening to a planted courtyard',
            caption: 'The living room',
          },
          {
            src: villaCorridor,
            alt: 'White corridor with a panel of red floor tiles under a pitched timber ceiling and a woven lamp',
            caption: 'The corridor',
          },
        ],
      },
      {
        layout: 'portrait-landscape',
        photos: [
          {
            src: villaCourtyard,
            alt: 'Small walled courtyard with red floor tiles, a tree stump and climbing plants on the roof mesh',
            caption: 'The courtyard',
          },
          {
            src: villaDiningTable,
            alt: 'Timber dining table laid with woven mats, next to a tall door open to the garden',
            caption: 'The dining table',
          },
        ],
      },
      {
        layout: 'landscape-portrait',
        photos: [
          { ...villa.kingBedroom, caption: 'The king bedroom' },
          {
            src: villaLoftBedroom,
            alt: 'Villa bedroom with steep timber steps up to a railed loft, and a bathroom through the far door',
            caption: 'The second bedroom',
          },
        ],
      },
      {
        layout: 'portrait-landscape',
        photos: [
          { ...villa.kitchen, caption: 'The kitchen' },
          {
            src: villaBathAndBasin,
            alt: 'Bathroom with a freestanding bath, a dark shower wall under a glazed roof and a long washbasin counter',
            caption: 'One of the bathrooms',
          },
        ],
      },
      { layout: 'wide', photos: [{ ...villa.evening, caption: 'The villa after dark' }] },
    ],
  },
  {
    id: 'cabin',
    label: 'Cabin',
    heading: 'The Cabin',
    introduction: 'A steep roof over one timber-floored room, with a shower open to the sky.',
    link: { label: 'About the Cabin', href: stayPath('cabin') },
    surface: true,
    rows: [
      {
        layout: 'offset',
        photos: [
          {
            src: cabinFromSteps,
            alt: 'Steps up to the cabin’s small lawn, its steep roof sheltering a timber front and two chairs',
            caption: 'The way in',
          },
          {
            src: cabinCanopyBed,
            alt: 'Cabin bed inside a white canopy net, under a sloping ceiling with a woven lamp and a fan',
            caption: 'The bedroom',
          },
        ],
      },
      {
        layout: 'trio',
        photos: [
          { ...cabin.veranda, caption: 'The veranda' },
          {
            src: cabinPantryShelf,
            alt: 'Corner of the cabin with a shelf of cups and glasses above a small fridge, and a timber bench',
            caption: 'The pantry shelf',
          },
          { ...cabin.washbasin, caption: 'The washbasin' },
        ],
      },
      {
        layout: 'offset',
        photos: [
          { ...cabin.shower, caption: 'The open-air shower' },
          { ...cabin.evening, caption: 'The cabin after dark' },
        ],
      },
    ],
  },
  {
    id: 'garden-and-pool',
    label: 'Garden and Pool',
    heading: 'Garden and Pool',
    introduction: 'The grounds that the villa and the cabin share.',
    rows: [
      {
        layout: 'landscape-portrait',
        photos: [
          { ...propertyPhotographs.bothStays, caption: 'The cabin, the villa and the pool' },
          { ...propertyPhotographs.pool, caption: 'The pool terrace' },
        ],
      },
      {
        layout: 'portrait-landscape',
        photos: [
          {
            src: gardenPathUnderTrees,
            alt: 'Two paved tracks curving through the lawn in the shade of tall trees',
            caption: 'The path',
            position: 'bottom',
          },
          {
            src: gardenAtNight,
            alt: 'The garden at night, tree trunks and leaves lit from below, with the pool glowing behind them',
            caption: 'The garden at night',
            position: 'bottom',
          },
        ],
      },
      {
        layout: 'offset',
        photos: [
          {
            src: gardenFromVeranda,
            alt: 'View from a timber-posted veranda across the lawn and paved paths to the swimming pool',
            caption: 'From the veranda',
          },
          {
            src: gardenPeacock,
            alt: 'A peacock perched among the branches above a garden wall',
            caption: 'A visitor',
          },
        ],
      },
    ],
  },
];
