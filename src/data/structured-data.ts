import { property, type Accommodation } from './property';
import { absoluteUrl, pages, type PageSeo } from './seo';
import { publicJpeg, shareImage } from './share-image';
import { cabin, coolingLabel, stayPhotographs, villa } from './stays';
import { stayPath } from './links';

/**
 * Schema.org data for search engines, built from the property facts.
 *
 * Add only what the page itself shows and the owner has confirmed. The choices,
 * and what is left out on purpose, are in docs/structured-data.md.
 */

const { contact, location, name } = property;

const websiteId = absoluteUrl('/#website');
const businessId = absoluteUrl('/#lodgingbusiness');
const stayId = (stay: Accommodation) => absoluteUrl(stayPath(stay.id));

const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: absoluteUrl('/'),
  name,
  inLanguage: property.language,
  publisher: { '@id': businessId },
};

const business = {
  '@type': 'LodgingBusiness',
  '@id': businessId,
  name,
  url: absoluteUrl('/'),
  description: `A small property in ${location.town}, ${location.country}, with a villa and a separate cabin around a garden swimming pool.`,
  image: shareImage.url,
  telephone: contact.phone.e164,
  email: contact.email,
  address: {
    '@type': 'PostalAddress',
    ...(location.address && { streetAddress: location.address.streetLines.join(', ') }),
    addressLocality: location.town,
    addressCountry: location.countryCode,
  },
  ...(location.coordinates && { geo: { '@type': 'GeoCoordinates', ...location.coordinates } }),
};

/** The guide is about the town, not the property. */
const town = {
  '@type': 'Place',
  name: location.town,
  containedInPlace: { '@type': 'Country', name: location.country },
};

const stayImages = {
  villa: await publicJpeg(stayPhotographs.villa.front, 1200, 800),
  cabin: await publicJpeg(stayPhotographs.cabin.acrossPool, 1200, 1500),
};

function accommodation(stay: Accommodation) {
  const { comfort, kitchen, outdoor, practical } = stay.facilities;
  const facilities = [...comfort, ...kitchen, ...outdoor, ...practical];
  if (stay.airConditionedBedrooms) facilities.unshift(coolingLabel(stay));

  return {
    '@type': 'Accommodation',
    '@id': stayId(stay),
    name: `The ${stay.name}`,
    url: stayId(stay),
    description: stay.description,
    image: stayImages[stay.id].url,
    // C62 is the unit code for a plain count, here of people.
    occupancy: { '@type': 'QuantitativeValue', maxValue: stay.maxGuests, unitCode: 'C62' },
    numberOfBedrooms: stay.bedrooms,
    numberOfBathroomsTotal: stay.bathrooms,
    bed: stay.beds,
    amenityFeature: facilities.map((facility) => ({
      '@type': 'LocationFeatureSpecification',
      name: facility,
      value: true,
    })),
    containedInPlace: { '@id': businessId },
  };
}

/** Everything one page says about itself. Only the Stay page describes the villa and the cabin. */
export function structuredData({ path, title, description }: PageSeo) {
  const url = absoluteUrl(path);
  const stays = path === pages.stay.path ? [villa, cabin] : [];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      website,
      stays.length > 0 ? { ...business, containsPlace: stays.map((stay) => ({ '@id': stayId(stay) })) } : business,
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: property.language,
        isPartOf: { '@id': websiteId },
        about: path === pages.tangalle.path ? town : { '@id': businessId },
      },
      ...stays.map(accommodation),
    ],
  };
}
