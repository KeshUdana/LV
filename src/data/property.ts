/**
 * The single source of truth for facts about the property.
 *
 * Pages, the footer, metadata and structured data must read from here.
 * `null` means "not confirmed yet": leave it out of the page, never guess.
 * docs/content-inventory.md records where each fact came from.
 */

export interface PhoneNumber {
  /** As shown to guests. */
  display: string;
  /** International format without spaces, for `tel:` links. */
  e164: `+${number}`;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface PostalAddress {
  /** Everything before the town, one entry for each line, spelled as the owner writes it. */
  streetLines: readonly string[];
  postalCode: string | null;
}

export interface CheckTimes {
  /** 24-hour local times, such as "14:00". */
  checkInFrom: string;
  checkInUntil: string | null;
  checkOutBefore: string;
}

export type AccommodationId = 'villa' | 'cabin';

/** Confirmed facilities only, worded for guests. An empty list shows nothing. */
export interface Facilities {
  comfort: readonly string[];
  kitchen: readonly string[];
  outdoor: readonly string[];
  practical: readonly string[];
}

export interface Accommodation {
  /** Also the anchor of its section on the Stay page: /stay/#villa. */
  id: AccommodationId;
  name: string;
  /** One sentence, for previews. */
  summary: string;
  /** The opening paragraph on the Stay page. */
  description: string;
  maxGuests: number;
  bedrooms: number;
  /** One entry for each bedroom, in order. */
  beds: readonly string[];
  bathrooms: number;
  /** Follows "1 bathroom, " in the list of facts. */
  bathroomDetail: string | null;
  /** `true` only where the owner has confirmed it. */
  airConditionedBedrooms: boolean | null;
  facilities: Facilities;
  checkTimes: CheckTimes | null;
  mealsProvided: boolean | null;
  airbnbUrl: string | null;
}

export interface Property {
  name: string;
  siteUrl: string;
  /** Language of the site content, as a BCP 47 tag. */
  language: string;
  location: {
    town: string;
    country: string;
    countryCode: string;
    address: PostalAddress | null;
    coordinates: Coordinates | null;
  };
  contact: {
    email: string;
    phone: PhoneNumber;
    whatsapp: PhoneNumber;
  };
  accommodations: readonly Accommodation[];
  /** Facilities of the property as a whole, worded to sit in a sentence. `null` until confirmed. */
  sharedFacilities: readonly string[] | null;
  /** Who may use the pool, as a sentence. No opening hours are confirmed. */
  poolAccess: string | null;
  /** For the whole property, not for each stay. */
  parkingSpaces: number | null;
  /** Show no Booking.com link or button while this is `null`. */
  bookingComUrl: string | null;
  social: {
    facebook: string | null;
    instagram: string | null;
  };
}

export const property: Property = {
  name: 'Leknin Villa',
  siteUrl: 'https://lekninvilla.com',
  language: 'en',
  location: {
    town: 'Tangalle',
    country: 'Sri Lanka',
    countryCode: 'LK',
    address: {
      streetLines: ['Dhamaniyagaha watta', 'Pattalegoda Road', 'Pallikudawa'],
      postalCode: null,
    },
    coordinates: { latitude: 6.0185537, longitude: 80.7877539 },
  },
  contact: {
    email: 'lekninvilla@gmail.com',
    phone: { display: '+94 77 240 4696', e164: '+94772404696' },
    whatsapp: { display: '+94 77 240 4696', e164: '+94772404696' },
  },
  accommodations: [
    {
      id: 'villa',
      name: 'Villa',
      summary: 'Room for a family or a few friends, with a comfortable living space and the garden outside.',
      description:
        'A spacious two-bedroom villa with a tiled roof, high timber ceilings and a comfortable living space. Doors open onto the veranda, the lawn and the trees beyond.',
      maxGuests: 5,
      bedrooms: 2,
      beds: ['One king-size bed, with a crib', 'One queen-size bed and one single bed'],
      bathrooms: 2,
      bathroomDetail: null,
      airConditionedBedrooms: true,
      facilities: {
        comfort: ['Wi-Fi'],
        kitchen: ['Refrigerator', 'Electric stove', 'Kettle'],
        outdoor: ['Garden access', 'Shared swimming pool'],
        practical: ['Workspace', 'Washing machine'],
      },
      checkTimes: { checkInFrom: '14:00', checkInUntil: '19:00', checkOutBefore: '11:00' },
      mealsProvided: false,
      airbnbUrl: 'https://www.airbnb.com/rooms/1522893590581047482',
    },
    {
      id: 'cabin',
      name: 'Cabin',
      summary: 'A steep roof, tall windows and a veranda of its own, in a corner of the garden.',
      description:
        'A separate cabin with a steep roof, tall windows and its own veranda. Inside are timber floors and a king-size bed under a high ceiling. The bathroom is open to the air.',
      maxGuests: 2,
      bedrooms: 1,
      beds: ['One king-size bed'],
      bathrooms: 1,
      bathroomDetail: 'open-air with a hot shower',
      airConditionedBedrooms: true,
      facilities: {
        comfort: ['Ceiling fan', 'Wi-Fi'],
        kitchen: ['Small pantry', 'Kettle', 'Minibar'],
        outdoor: ['Its own veranda', 'Shared swimming pool'],
        practical: ['Study desk'],
      },
      checkTimes: { checkInFrom: '14:00', checkInUntil: '20:00', checkOutBefore: '12:00' },
      mealsProvided: false,
      airbnbUrl: 'https://www.airbnb.com/rooms/1480985174894724855',
    },
  ],
  sharedFacilities: ['a garden swimming pool', 'lawns', 'paved paths', 'shade trees'],
  poolAccess: 'Guests of the villa and the cabin share the pool.',
  parkingSpaces: 1,
  bookingComUrl: null,
  social: {
    facebook: null,
    instagram: null,
  },
};
