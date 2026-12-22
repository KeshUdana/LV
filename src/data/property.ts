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
  street: string;
  locality: string;
  postalCode: string | null;
}

export interface CheckTimes {
  /** 24-hour local times, such as "14:00". */
  checkInFrom: string;
  checkInUntil: string | null;
  checkOutBefore: string;
}

export interface Accommodation {
  id: 'villa' | 'cabin';
  name: string;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  /** `true` only where the owner has confirmed it. */
  airConditionedBedrooms: boolean | null;
  checkTimes: CheckTimes | null;
  /** Confirmed amenities only. `null` until the owner has checked the list. */
  amenities: readonly string[] | null;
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
  /** Facilities shared by the whole property. `null` until confirmed. */
  sharedFacilities: readonly string[] | null;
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
    address: null,
    coordinates: null,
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
      maxGuests: 5,
      bedrooms: 2,
      bathrooms: 2,
      airConditionedBedrooms: true,
      checkTimes: null,
      amenities: null,
      airbnbUrl: 'https://www.airbnb.com/rooms/1522893590581047482',
    },
    {
      id: 'cabin',
      name: 'Cabin',
      maxGuests: 2,
      bedrooms: 1,
      bathrooms: 1,
      airConditionedBedrooms: null,
      checkTimes: null,
      amenities: null,
      airbnbUrl: 'https://www.airbnb.com/rooms/1480985174894724855',
    },
  ],
  sharedFacilities: null,
  bookingComUrl: null,
  social: {
    facebook: null,
    instagram: null,
  },
};
