/**
 * Places to visit from Tangalle, for the /tangalle/ page.
 *
 * Every statement here has a source in docs/tangalle-research.md. Update both
 * together. Leave out opening times, prices, distances and travel times: they
 * change, or nobody has verified them from the property.
 */

export interface DestinationPlace {
  /** `pending` keeps a place off the site until its facts have a reliable source. */
  status: 'verified' | 'pending';
  name: string;
  /** Where it is, described from Tangalle town and never from the property. */
  location: string;
  description: string;
  /** Why a guest might enjoy it. */
  appeal: string;
  /** Season, safety or etiquette. */
  goodToKnow: string | null;
  /** The place's own site or an official body's page. Never a tour seller. */
  officialLink: { label: string; href: string } | null;
}

export interface DestinationGroup {
  id: string;
  heading: string;
  introduction: string;
  /** The sand background. */
  surface?: boolean;
  places: readonly DestinationPlace[];
}

const groups: readonly DestinationGroup[] = [
  {
    id: 'coast',
    heading: 'Along the coast',
    introduction: 'Long sand on one side of town, rocks and coves on the other.',
    places: [
      {
        status: 'verified',
        name: 'Medaketiya Beach',
        location: 'North-east of Tangalle town',
        description: 'A long, straight stretch of golden sand that begins near the town, with guesthouses along it.',
        appeal: 'Somewhere to walk a good way with the sea beside you.',
        goodToKnow: 'The beach drops steeply into the water, and there are dangerous currents in places.',
        officialLink: null,
      },
      {
        status: 'verified',
        name: 'Goyambokka',
        location: 'South-west of Tangalle town',
        description: 'A rocky headland with a sandy beach on either side.',
        appeal: 'A smaller, more enclosed shore than the long beach at Medaketiya.',
        goodToKnow: 'Reports differ on how safe the water is, so ask locally before you swim.',
        officialLink: null,
      },
      {
        status: 'verified',
        name: 'Hummanaya Blowhole',
        location: 'Kudawella, along the coast to the south-west',
        description:
          'Waves push into a cavern under the rocks, and the pressure sends spray up through an opening above.',
        appeal: 'Its name comes from the sound it makes, which carries some way before you reach it.',
        goodToKnow:
          'It depends on the waves. The spray is usually highest from April to September, and on a calm day there may be little to see.',
        officialLink: null,
      },
    ],
  },
  {
    id: 'culture-and-nature',
    heading: 'A temple, turtles and birds',
    introduction: 'Three quite different places, each worth taking slowly.',
    surface: true,
    places: [
      {
        status: 'verified',
        name: 'Mulkirigala Rock Temple',
        location: 'Inland, north-west of Tangalle',
        description:
          'A Buddhist temple on a great rock. Steps climb from terrace to terrace, past caves with painted walls and reclining Buddha statues.',
        appeal: 'There are old paintings to stop for on the way up, and a wide view over the countryside.',
        goodToKnow:
          'This is a place of worship. Cover your shoulders and knees, leave your shoes at the entrance and take no photographs inside.',
        officialLink: null,
      },
      {
        status: 'verified',
        name: 'Rekawa turtle beach',
        location: 'Rekawa, along the coast to the east',
        description:
          'Sea turtles come ashore here after dark to lay their eggs. A community project protects the nests and guides visitors in the evenings.',
        appeal: 'With patience, you may see a wild turtle nesting, in the company of people who look after the beach.',
        goodToKnow:
          'A sighting is never certain. Most turtles come from April to July, and few from October to January. Flash, white torches and touching the turtles are not allowed.',
        officialLink: {
          label: 'Read Turtle Watch Rekawa’s visitor advice',
          href: 'https://www.turtlewatchrekawa.org/read-before-visit-us',
        },
      },
      {
        status: 'verified',
        name: 'Kalametiya Bird Sanctuary',
        location: 'On the coast to the east, towards Hambantota',
        description: 'Two linked lagoons, Kalametiya and Lunama, with mangroves, reed beds and salt marsh around them.',
        appeal: 'Herons, egrets, pelicans and kingfishers are among the birds recorded here.',
        goodToKnow: 'There are birds all year. Migrants join them from about November to March.',
        officialLink: null,
      },
    ],
  },
  {
    id: 'day-trips',
    heading: 'For a longer day',
    introduction: 'Two places further away. Allow most of a day for either.',
    places: [
      {
        status: 'verified',
        name: 'Udawalawe National Park',
        location: 'Inland, well to the north',
        description: 'Open grassland and scrub around a large reservoir, where wild elephants live all year.',
        appeal: 'Elephants and many kinds of birds to watch on a guided safari, across wide, open country.',
        goodToKnow: 'Keep a respectful distance, and never feed the animals.',
        officialLink: {
          label: 'See Udawalawe on Sri Lanka Tourism',
          href: 'https://www.srilanka.travel/bliss/places/udawalawe',
        },
      },
      {
        status: 'verified',
        name: 'Galle Fort',
        location: 'Galle, west along the coast',
        description:
          'A walled old town, founded by the Portuguese in the 16th century and now a UNESCO World Heritage Site.',
        appeal: 'Narrow streets, old buildings, small shops and a walk along the ramparts above the sea.',
        goodToKnow: 'Go in the cooler part of the day, and take care near the edges of the ramparts.',
        officialLink: {
          label: 'Read about Galle at UNESCO',
          href: 'https://whc.unesco.org/en/list/451',
        },
      },
    ],
  },
];

/** What the page shows: verified places only, and no empty groups. */
export const destinationGroups: readonly DestinationGroup[] = groups
  .map((group) => ({ ...group, places: group.places.filter(({ status }) => status === 'verified') }))
  .filter(({ places }) => places.length > 0);
