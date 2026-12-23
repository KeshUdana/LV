import { property } from './property';

/**
 * The title, description and address of every public page.
 *
 * The pages, their canonical addresses, the sitemap and the structured data all
 * read from here. Temporary pages are not listed: they pass their own details
 * to BaseLayout, marked `noindex`, which keeps them out of the sitemap.
 */

export interface PageSeo {
  /** With a slash at both ends, as Cloudflare serves it. */
  path: string;
  title: string;
  /** About 150 characters. Search engines may show other text from the page instead. */
  description: string;
  /** Keeps a temporary page out of search results. */
  noindex?: boolean;
}

const { name } = property;
const { town, country } = property.location;

export const pages = {
  home: {
    path: '/',
    title: `${name} | Villa and Cabin Stay in ${town}, ${country}`,
    description: `Discover ${name} in ${town}, ${country}. Explore a welcoming villa, a separate cabin and a garden swimming pool on the southern coast.`,
  },
  stay: {
    path: '/stay/',
    title: `Stay at ${name} | Villa and Cabin in ${town}`,
    description: `Explore two places to stay at ${name} in ${town}, ${country}: a two-bedroom villa and a separate cabin, with their facilities and booking links.`,
  },
  gallery: {
    path: '/gallery/',
    title: `${name} Gallery | Villa, Cabin and Garden`,
    description: `Explore photographs of ${name}, including its villa, separate cabin, garden, swimming pool and outdoor spaces.`,
  },
  tangalle: {
    path: '/tangalle/',
    title: `Discover ${town} | Local Guide by ${name}`,
    description: `Explore ${town}, ${country}, with a short guide to beaches, a rock temple, wildlife and day trips recommended by ${name}.`,
  },
  contact: {
    path: '/contact/',
    title: `Contact ${name} | ${town}, ${country}`,
    description: `Contact ${name} in ${town}, ${country}, by WhatsApp, telephone or email, and find the Airbnb listings for the villa and the cabin.`,
  },
} satisfies Record<string, PageSeo>;

/** A full address on the live domain, never on a preview or local one. */
export const absoluteUrl = (path: string) => new URL(path, property.siteUrl).href;
