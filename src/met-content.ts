import { exhibitionFromCopy } from './copy-loader';
import exhibitionCopy from '../copy/sky-archive-exhibition.yaml';

export const metArtworkIds = ['met-dawn','met-sunset','met-paris','met-sea','met-gouache','met-clouds','met-sketch'] as const;
export type MetArtworkId = typeof metArtworkIds[number];
export const metExhibition = exhibitionFromCopy('sky-archive-exhibition.yaml', exhibitionCopy);
// Exhibition details, artwork labels and introductions, missions, role intros and endings live in copy/sky-archive-*.yaml.

