import type { StayPhotograph } from './stays';

/**
 * The hosts' story on the home page.
 *
 * While it is `pending`, the section is left out of the page completely. The
 * draft and the questions for the hosts are in docs/content-inventory.md.
 * Change it to `approved` only when the hosts have agreed to the exact words,
 * the names and the photograph.
 */
export interface ApprovedHostStory {
  status: 'approved';
  heading: string;
  /** The first paragraph is set larger. Two or three short ones are enough. */
  paragraphs: readonly [string, ...string[]];
  /** The hosts' names as they want them shown, or `null` to show none. */
  signature: string | null;
  /** The hosts or the property. `null` gives a layout with text only. */
  photo: (StayPhotograph & { caption?: string }) | null;
}

export type HostStory = { status: 'pending' } | ApprovedHostStory;

export const hostStory: HostStory = { status: 'pending' };
