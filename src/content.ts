import { metArtworkIds } from './met-content';
import { artworksFromCopy, missionsByArtwork, missionsByRole, rolesFromCopy, type ArtworkCopy, type Mission, type Role } from './copy-loader';
import vanGoghCopy from '../copy/van-gogh-missions.yaml';
import vanGoghRolesCopy from '../copy/van-gogh-roles.yaml';
import skyArchiveCopy from '../copy/sky-archive-missions.yaml';
import skyArchiveRolesCopy from '../copy/sky-archive-roles.yaml';
import vanGoghArtworksCopy from '../copy/van-gogh-artworks.yaml';
import skyArchiveArtworksCopy from '../copy/sky-archive-artworks.yaml';
export const artworkIds = ['starry', 'olive', 'roulin', 'potato', 'gachet'] as const;
type MomaArtworkId = typeof artworkIds[number];
export type ArtworkId = MomaArtworkId | typeof metArtworkIds[number];
export type ChapterId = 'moma' | 'met';
export interface Artwork extends ArtworkCopy { theme: Theme }
export type { Role } from './copy-loader';
export const roleIds = ['detective', 'collector', 'artist', 'messenger'] as const;
export type RoleId = typeof roleIds[number];
export type Theme = 'form' | 'people';
export const roles = rolesFromCopy('van-gogh-roles.yaml', vanGoghRolesCopy, roleIds);
export const metRoles = rolesFromCopy('sky-archive-roles.yaml', skyArchiveRolesCopy, roleIds);
// Which way each artwork leans when it is a route choice: it sets the branch order and the ending.
// Everything players read about an artwork is in copy/van-gogh-artworks.yaml and copy/sky-archive-artworks.yaml.
const artworkThemes: Record<ArtworkId, Theme> = { starry: 'form', olive: 'form', roulin: 'people', potato: 'people', gachet: 'form',
  'met-dawn': 'people', 'met-sunset': 'form', 'met-paris': 'people', 'met-sea': 'form', 'met-gouache': 'form', 'met-clouds': 'people', 'met-sketch': 'people' };
const withThemes = <A extends ArtworkId>(copy: Record<A, ArtworkCopy>) =>
  Object.fromEntries(Object.entries<ArtworkCopy>(copy).map(([id, fields]) => [id, { ...fields, theme: artworkThemes[id as A] }])) as Record<A, Artwork>;
const momaArtworks = withThemes(artworksFromCopy('van-gogh-artworks.yaml', vanGoghArtworksCopy, artworkIds));
const metArtworks = withThemes(artworksFromCopy('sky-archive-artworks.yaml', skyArchiveArtworksCopy, metArtworkIds));
export type { Mission } from './copy-loader';
export const momaMissions = missionsByRole('van-gogh-missions.yaml', vanGoghCopy, roleIds, artworkIds);
export const metMissions = missionsByArtwork('sky-archive-missions.yaml', skyArchiveCopy, roleIds, metArtworkIds);
export const imageUrl = (id: ArtworkId) => `${import.meta.env.BASE_URL}art/${id}.jpg`;

export const allArtworkIds: ArtworkId[] = [...artworkIds,...metArtworkIds];
export const artworks: Record<ArtworkId,Artwork> = {...momaArtworks,...metArtworks};
export const missions = Object.fromEntries(roleIds.map(role=>[role,{...momaMissions[role],...metMissions[role]}])) as Record<RoleId,Record<ArtworkId,Mission>>;
export const chapterArtworks = (chapter:ChapterId): readonly ArtworkId[] => chapter==='met'?metArtworkIds:artworkIds;
export const chapterRoles = (chapter:ChapterId): Record<RoleId,Role> => chapter==='met'?metRoles:roles;
export const chapterTitle = (chapter:ChapterId) => chapter==='met'?'The Sky Archive':'The Van Gogh Chapter';
