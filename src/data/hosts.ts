import hostChandi from '../assets/images/host-chandi.jpg';
import hostEshantha from '../assets/images/host-eshantha.jpg';
import type { StayPhotograph } from './stays';

/**
 * The hosts, for the home page. Keshawa confirmed the names and supplied the
 * photographs on 23 December 2026. Say nothing else about the hosts here
 * unless they have confirmed it.
 */
export interface Host {
  name: string;
  photo: StayPhotograph;
}

export const hosts: readonly Host[] = [
  {
    name: 'Eshantha',
    photo: { src: hostEshantha, alt: 'Eshantha smiling, in a pale pink shirt' },
  },
  {
    name: 'Chandi',
    photo: { src: hostChandi, alt: 'Chandi smiling, in a white blouse' },
  },
];
