export const metArtworkIds = ['met-dawn','met-sunset','met-paris','met-sea','met-gouache','met-clouds','met-sketch'] as const;
export type MetArtworkId = typeof metArtworkIds[number];
export const metExhibition = {
 title: 'Chasing Clouds',
 source: 'https://www.metmuseum.org/exhibitions/chasing-clouds',
 objects: 'https://www.metmuseum.org/exhibitions/chasing-clouds/exhibition-objects',
 dates: 'September 14, 2026–February 28, 2027',
 checked: 'November 27, 2026',
 location: 'The Met Fifth Avenue · Gallery 852',
 note: 'A virtual companion to Chasing Clouds. All seven works are listed in the exhibition. Four individual collection records say “Not on view”; their physical availability is unconfirmed. Check the museum before visiting. This game is not a gallery walking route.',
};
// Artwork labels and introductions, missions, role intros and endings live in copy/sky-archive-*.yaml.

