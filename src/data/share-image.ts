import { getImage } from 'astro:assets';
import { absoluteUrl } from './seo';
import { propertyPhotographs, type StayPhotograph } from './stays';

/** A JPEG for machines to fetch, such as link previews and search engines. Visitors never download it. */
export async function publicJpeg({ src, position }: StayPhotograph, width: number, height: number) {
  const { src: path } = await getImage({ src, position, width, height, fit: 'cover', format: 'jpeg', quality: 80 });
  return { url: absoluteUrl(path), width, height };
}

/** Shown when a page is shared. Both stays and the pool are in it. */
export const shareImage = {
  ...(await publicJpeg(propertyPhotographs.bothStays, 1200, 630)),
  alt: propertyPhotographs.bothStays.alt,
};
