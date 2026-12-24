import type { ImageMetadata } from 'astro';
import cabinAcrossPool from '../assets/images/cabin-across-pool.jpg';
import cabinAndVilla from '../assets/images/cabin-and-villa-by-pool.jpg';
import cabinBedroom from '../assets/images/cabin-bedroom.jpg';
import cabinEvening from '../assets/images/cabin-evening.jpg';
import cabinInterior from '../assets/images/cabin-interior.jpg';
import cabinShower from '../assets/images/cabin-shower.jpg';
import cabinVeranda from '../assets/images/cabin-veranda.jpg';
import cabinWashbasin from '../assets/images/cabin-washbasin.jpg';
import gardenPath from '../assets/images/garden-path.jpg';
import gardenPool from '../assets/images/garden-pool.jpg';
import villaBathroom from '../assets/images/villa-bathroom.jpg';
import villaEvening from '../assets/images/villa-evening.jpg';
import villaFront from '../assets/images/villa-front.jpg';
import villaKingBedroom from '../assets/images/villa-king-bedroom.jpg';
import villaKitchen from '../assets/images/villa-kitchen.jpg';
import villaLivingRoom from '../assets/images/villa-living-room.jpg';
import villaSecondBedroom from '../assets/images/villa-second-bedroom.jpg';
import villaVeranda from '../assets/images/villa-veranda-evening.jpg';
import { property, type Accommodation, type AccommodationId } from './property';

/**
 * Photographs of each stay, and the wording built from its facts.
 *
 * The facts are in property.ts. Photographs are here because astro.config.mjs
 * reads property.ts, and it cannot load images.
 */

export interface StayPhotograph {
  src: ImageMetadata;
  alt: string;
  /** The edge to keep when the photograph is cropped. The centre by default. */
  position?: 'top' | 'bottom' | 'left';
}

/** Every photograph shows the stay it is listed under. Sources: docs/phase-5-image-selection.md. */
export const stayPhotographs = {
  villa: {
    evening: {
      src: villaEvening,
      alt: 'The villa at night, its doors and veranda lit, with a path curving across the lawn',
    },
    front: {
      src: villaFront,
      alt: 'The front of the villa: white walls, a tiled roof and a timber-posted veranda facing the lawn',
      position: 'bottom',
    },
    livingRoom: {
      src: villaLivingRoom,
      alt: 'Villa living room with a cushioned sofa, cane armchairs, a bookcase and green walls',
    },
    kingBedroom: {
      src: villaKingBedroom,
      alt: 'Villa bedroom with a king-size bed, a white crib and glazed doors to the garden',
    },
    secondBedroom: {
      src: villaSecondBedroom,
      alt: 'Villa bedroom with a queen-size bed and a single bed beside a curtained window',
    },
    bathroom: {
      src: villaBathroom,
      alt: 'Villa bathroom with a freestanding bath and a shower under a glazed roof',
    },
    kitchen: {
      src: villaKitchen,
      alt: 'Villa kitchen with dark worktops, a stove and a washing machine under a timber ceiling',
    },
    veranda: {
      src: villaVeranda,
      alt: 'Chairs on the villa veranda at night, looking out to the garden',
    },
  },
  cabin: {
    evening: {
      src: cabinEvening,
      alt: 'The cabin at night, light filling the tall windows under its steep roof',
      position: 'bottom',
    },
    acrossPool: {
      src: cabinAcrossPool,
      alt: 'The steep-roofed cabin among trees, seen across the swimming pool',
      position: 'top',
    },
    veranda: {
      src: cabinVeranda,
      alt: 'The front of the cabin: two chairs on the veranda beneath the roof beams and tall windows',
    },
    bedroom: {
      src: cabinBedroom,
      alt: 'Cabin king-size bed with a white canopy net, beside a shelf with a kettle and a small fridge',
    },
    interior: {
      src: cabinInterior,
      alt: 'Inside the cabin: timber floor, high windows and a door through to the bathroom',
    },
    shower: {
      src: cabinShower,
      alt: 'The cabin’s open-air shower, with banana leaves above its dark walls',
      position: 'top',
    },
    washbasin: {
      src: cabinWashbasin,
      alt: 'Round white washbasin and a timber-framed mirror in the cabin bathroom',
    },
  },
} satisfies Record<AccommodationId, Record<string, StayPhotograph>>;

export const propertyPhotographs = {
  bothStays: {
    src: cabinAndVilla,
    alt: 'The cabin on the left and the villa on the right, with trees and the swimming pool between them',
    position: 'top',
  },
  gardenPath: {
    src: gardenPath,
    alt: 'A paved path curving through the lawn beneath tall trees, past the end of the villa',
  },
  pool: {
    src: gardenPool,
    alt: 'The swimming pool and its tiled terrace with white chairs, seen between two tree trunks',
  },
} satisfies Record<string, StayPhotograph>;

function findStay(id: AccommodationId): Accommodation {
  const stay = property.accommodations.find((accommodation) => accommodation.id === id);
  if (!stay) throw new Error(`property.ts has no accommodation called "${id}"`);
  return stay;
}

export const villa = findStay('villa');
export const cabin = findStay('cabin');

export const count = (number: number, noun: string) => `${number} ${noun}${number === 1 ? '' : 's'}`;

export const guestLimit = (stay: Accommodation) => `Up to ${count(stay.maxGuests, 'guest')}`;

/** "2 bedrooms, 2 bathrooms" */
export const roomCount = (stay: Accommodation) =>
  `${count(stay.bedrooms, 'bedroom')}, ${count(stay.bathrooms, 'bathroom')}`;

/** "14:00" becomes "2 pm", and "12:00" becomes "12 noon". */
export function clockTime(time: string): string {
  const [hour = 0, minute = 0] = time.split(':').map(Number);
  if (hour === 12 && minute === 0) return '12 noon';
  const minutes = minute === 0 ? '' : `.${String(minute).padStart(2, '0')}`;
  return `${hour % 12 || 12}${minutes} ${hour < 12 ? 'am' : 'pm'}`;
}

export const coolingLabel = (stay: Accommodation) =>
  stay.bedrooms > 1 ? 'Air-conditioned bedrooms' : 'Air conditioning';

export interface FactGroup {
  label: string;
  items: readonly string[];
}

/** Everything confirmed about a stay, in groups. Groups with nothing confirmed are left out. */
export function factGroups(stay: Accommodation): FactGroup[] {
  const { comfort, kitchen, outdoor, practical } = stay.facilities;
  const bathrooms = [count(stay.bathrooms, 'bathroom'), stay.bathroomDetail].filter(Boolean).join(', ');

  return [
    { label: 'Guests', items: [guestLimit(stay)] },
    { label: 'Bedrooms', items: [count(stay.bedrooms, 'bedroom'), ...stay.beds] },
    { label: 'Bathrooms', items: [bathrooms] },
    { label: 'Comfort', items: stay.airConditionedBedrooms ? [coolingLabel(stay), ...comfort] : comfort },
    { label: 'Kitchen', items: kitchen },
    { label: 'Outdoors', items: outdoor },
    { label: 'Practical', items: practical },
  ].filter(({ items }) => items.length > 0);
}
