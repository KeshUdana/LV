import hostChandi from '../assets/images/host-chandi.jpg';
import hostEshantha from '../assets/images/host-eshantha.jpg';
import { property } from './property';
import type { StayPhotograph } from './stays';

/**
 * The hosts, for the home page. Keshawa confirmed the names and supplied the
 * photographs on 23 December 2026, and passed on the roles from the owners on
 * 24 December. Say nothing about the hosts here beyond
 * these and the story below, unless they have confirmed it.
 */
export interface Host {
  name: string;
  /** Shown under the name. `null` shows nothing. */
  role: string | null;
  photo: StayPhotograph;
}

export const hosts: readonly Host[] = [
  {
    name: 'Eshantha',
    role: 'Founder',
    photo: { src: hostEshantha, alt: 'Eshantha smiling, in a pale pink shirt' },
  },
  {
    name: 'Chandi',
    role: 'Host',
    photo: { src: hostChandi, alt: 'Chandi smiling, in a white blouse' },
  },
];

/**
 * The story from the old website, used at Keshawa's request. What was changed
 * and left out is in docs/content-inventory.md.
 */
export const hostStory: readonly string[] = [
  `${property.name} was born from a spontaneous stop by Eshantha and his family, captivated by the stunning Pallikudawa Bay and its vibrant natural beauty. Drawn to the lush greenery, friendly birdlife and serene atmosphere, Eshantha couldn’t forget this tropical paradise, and decided to bring a dream retreat to life.`,
  'Despite pandemic setbacks, the vision for a peaceful, private haven came to life, surrounded by trees, birds and ocean breeze.',
];
