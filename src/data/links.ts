import { property, type AccommodationId } from './property';

/** Addresses used by the header, footer and action bar, defined once. */

export interface NavigationLink {
  label: string;
  href: string;
}

export const homePath = '/';

/** The choice between the villa and the cabin. */
export const bookingPath = '/stay/#choose-your-stay';

/** One stay's own section on the Stay page. */
export const stayPath = (id: AccommodationId) => `/stay/#${id}`;

export const mainNavigation: readonly NavigationLink[] = [
  { label: 'Stay', href: '/stay/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Tangalle', href: '/tangalle/' },
  { label: 'Contact', href: '/contact/' },
];

const { email, phone, whatsapp } = property.contact;

export const emailHref = `mailto:${email}`;
export const phoneHref = `tel:${phone.e164}`;
/** WhatsApp wants the number without its plus sign. */
export const whatsappHref = `https://wa.me/${whatsapp.e164.slice(1)}`;
