import { metArtworks, metArtworkIds } from './met-content';
import { missionsByArtwork, missionsByRole, rolesFromCopy, type Mission, type Role } from './copy-loader';
import vanGoghCopy from '../copy/van-gogh-missions.yaml';
import vanGoghRolesCopy from '../copy/van-gogh-roles.yaml';
import skyArchiveCopy from '../copy/sky-archive-missions.yaml';
import skyArchiveRolesCopy from '../copy/sky-archive-roles.yaml';
export const artworkIds = ['starry', 'olive', 'roulin', 'potato', 'gachet'] as const;
type MomaArtworkId = typeof artworkIds[number];
export type ArtworkId = MomaArtworkId | typeof metArtworkIds[number];
export type ChapterId = 'moma' | 'met';
export interface Artwork { title:string; artist?:string; date:string; medium:string; source:string; status:string; credit:string; alt:string; detail:string; theme:Theme; museum?:string; checked?:string }
export type { Role } from './copy-loader';
export const roleIds = ['detective', 'collector', 'artist', 'messenger'] as const;
export type RoleId = typeof roleIds[number];
export type Theme = 'form' | 'people';
export const roles = rolesFromCopy('van-gogh-roles.yaml', vanGoghRolesCopy, roleIds);
export const metRoles = rolesFromCopy('sky-archive-roles.yaml', skyArchiveRolesCopy, roleIds);
const momaArtworks: Record<MomaArtworkId, Artwork> = {
  starry: { title:'The Starry Night', date:'June 1889', medium:'Oil on canvas', source:'https://www.moma.org/collection/works/79802', status:'On view · Gallery 501', credit:'Acquired through the Lillie P. Bliss Bequest (by exchange)', alt:'A blue night sky with bright stars and a crescent moon above a village; a dark cypress rises at the left.', detail:'MoMA identifies the tall foreground tree as a cypress. The scene combines observation and imagination.', theme:'form' },
  olive: { title:'The Olive Trees', date:'June–July 1889', medium:'Oil on canvas', source:'https://www.moma.org/collection/works/80013', status:'On view · Gallery 501', credit:'Mrs. John Hay Whitney Bequest', alt:'Twisting olive trees beneath blue mountains and a pale, curling cloud.', detail:'Painted at Saint-Rémy in 1889. MoMA discusses this landscape alongside The Starry Night.', theme:'form' },
  roulin: { title:'Portrait of Joseph Roulin', date:'Early 1889', medium:'Oil on canvas', source:'https://www.moma.org/collection/works/79105', status:'Collection work · Not on view', credit:'Acquired by exchange, 1989; full credit in the MoMA record', alt:'A bearded man in a blue uniform and cap marked POSTES, against a green floral background.', detail:'Joseph Roulin was a postal employee and a friend of Van Gogh in Arles.', theme:'people' },
  potato: { title:'The Potato Eaters', date:'1885', medium:'Lithograph', source:'https://www.moma.org/collection/works/64997', status:'Collection work · Not on view', credit:'Gift of Mr. and Mrs. A. A. Rosen', alt:'Five figures sit around a table beneath a hanging lamp. The central foreground figure faces away.', detail:'This MoMA work is a lithograph, not the similarly titled oil painting.', theme:'people' },
  gachet: { title:'Portrait of Dr. Gachet', date:'1890', medium:'Etching', source:'https://www.moma.org/collection/works/71621', status:'Collection work · Not on view', credit:'Gift of Abby Aldrich Rockefeller', alt:'An etched portrait of a man holding a pipe near his face; fine lines model his hair, hand, and jacket.', detail:'The full title is Portrait of Dr. Gachet (Man with a Pipe). This work is an etching.', theme:'form' },
};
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
