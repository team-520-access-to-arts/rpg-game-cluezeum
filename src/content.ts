import { metArtworks, metArtworkIds, metRoles } from './met-content';
import { missionsByArtwork, missionsByRole, type Mission } from './mission-copy';
import vanGoghCopy from '../copy/van-gogh-missions.yaml';
import skyArchiveCopy from '../copy/sky-archive-missions.yaml';
export const artworkIds = ['starry', 'olive', 'roulin', 'potato', 'gachet'] as const;
type MomaArtworkId = typeof artworkIds[number];
export type ArtworkId = MomaArtworkId | typeof metArtworkIds[number];
export type ChapterId = 'moma' | 'met';
export interface Artwork { title:string; artist?:string; date:string; medium:string; source:string; status:string; credit:string; alt:string; detail:string; theme:Theme; museum?:string; checked?:string }
export interface Role { name:string; label:string; subtitle:string; story:string; symbol:string; endings:Record<Theme,{title:string;text:string}> }
export const roleIds = ['detective', 'collector', 'artist', 'roulin'] as const;
export type RoleId = typeof roleIds[number];
export type Theme = 'form' | 'people';
export const roles: Record<RoleId, { name: string; label: string; subtitle: string; story: string; symbol: string; endings: Record<Theme, { title: string; text: string }> }> = {
  detective: { name: 'The Detective', label: 'Detective', subtitle: 'Look closer. Connect the clues.', symbol: 'search', story: 'A curator has left five works and an unfinished exhibition title. Follow the details to discover the thread that connects them.', endings: {
    form: { title: 'Pattern Finder', text: 'Your case is built on what repeats: rising shapes, curling lines, and light against dark. You name your exhibition “A World in Motion.” The evidence was in plain sight; looking closely made it a story.' },
    people: { title: 'Keeper of Human Stories', text: 'Your trail leads from a quiet village to the people who give a place its meaning. You name your exhibition “The Lives Between the Lines.” Your strongest clue is a connection, not a culprit.' } } },
  collector: { name: 'The Collector', label: 'Collector', subtitle: 'Five works. One point of view.', symbol: 'frames', story: 'You have five spaces in an imaginary exhibition. Collect visual connections, then decide what kind of collection you want to share.', endings: {
    form: { title: 'Cabinet of Movement', text: 'You arrange your virtual collection by visual rhythm. Branches answer curls, etched lines answer brushstrokes, and light gathers the eye. Your collection invites visitors to follow a line from one work to another.' },
    people: { title: 'Cabinet of Connection', text: 'You arrange your virtual collection around everyday company: a village, a meal, a familiar face. Your exhibition makes room for small human gestures alongside the great night sky.' } } },
  artist: { name: 'The Artist', label: 'Artist', subtitle: 'See the world in a new way.', symbol: 'pen', story: 'Fill an imaginary sketchbook with five ways of seeing. Borrow an idea from each work—not the image itself—and choose what your own next work will explore.', endings: {
    form: { title: 'Rhythm Maker', text: 'Your sketchbook is full of energetic marks: curved paths, crossing lines, and bright shapes against dark ones. Your next drawing begins with a rhythm. Find something ordinary nearby and draw the movement you see in it.' },
    people: { title: 'Story Painter', text: 'Your sketchbook follows the human presence in a scene: a roof, a shared table, a hand near a face. Your next drawing begins with a gesture. What small detail would help someone feel the story without words?' } } },
  roulin: { name: 'The Messenger', label: 'Historical figure', subtitle: 'Walk an imagined trail as Roulin.', symbol: 'mail', story: 'Take an imagined role inspired by Joseph Roulin, Van Gogh’s friend and a postal employee. Gather five visual postcards for a visitor. This adventure is fiction, not Roulin’s testimony.', endings: {
    form: { title: 'Messenger of Places', text: 'Your imaginary postcards carry the movement of places: a night sky, a grove, and the marks that bring a scene to life. Your message to the next visitor is simple: slow down, and follow where the lines lead.' },
    people: { title: 'Messenger of People', text: 'Your imaginary postcards carry moments of company and attention. A portrait and a shared table become invitations to notice other people. Your message to the next visitor: a small gesture can tell a large story.' } } },
};
const momaArtworks: Record<MomaArtworkId, Artwork> = {
  starry: { title:'The Starry Night', date:'June 1889', medium:'Oil on canvas', source:'https://www.moma.org/collection/works/79802', status:'On view · Gallery 501', credit:'Acquired through the Lillie P. Bliss Bequest (by exchange)', alt:'A blue night sky with bright stars and a crescent moon above a village; a dark cypress rises at the left.', detail:'MoMA identifies the tall foreground tree as a cypress. The scene combines observation and imagination.', theme:'form' },
  olive: { title:'The Olive Trees', date:'June–July 1889', medium:'Oil on canvas', source:'https://www.moma.org/collection/works/80013', status:'On view · Gallery 501', credit:'Mrs. John Hay Whitney Bequest', alt:'Twisting olive trees beneath blue mountains and a pale, curling cloud.', detail:'Painted at Saint-Rémy in 1889. MoMA discusses this landscape alongside The Starry Night.', theme:'form' },
  roulin: { title:'Portrait of Joseph Roulin', date:'Early 1889', medium:'Oil on canvas', source:'https://www.moma.org/collection/works/79105', status:'Collection work · Not on view', credit:'Acquired by exchange, 1989; full credit in the MoMA record', alt:'A bearded man in a blue uniform and cap marked POSTES, against a green floral background.', detail:'Joseph Roulin was a postal employee and a friend of Van Gogh in Arles.', theme:'people' },
  potato: { title:'The Potato Eaters', date:'1885', medium:'Lithograph', source:'https://www.moma.org/collection/works/64997', status:'Collection work · Not on view', credit:'Gift of Mr. and Mrs. A. A. Rosen', alt:'Five figures sit around a table beneath a hanging lamp. The central foreground figure faces away.', detail:'This MoMA work is a lithograph, not the similarly titled oil painting.', theme:'people' },
  gachet: { title:'Portrait of Dr. Gachet', date:'1890', medium:'Etching', source:'https://www.moma.org/collection/works/71621', status:'Collection work · Not on view', credit:'Gift of Abby Aldrich Rockefeller', alt:'An etched portrait of a man holding a pipe near his face; fine lines model his hair, hand, and jacket.', detail:'The full title is Portrait of Dr. Gachet (Man with a Pipe). This work is an etching.', theme:'form' },
};
export type { Mission } from './mission-copy';
// The copy files call the Messenger role "messenger"; its game ID stays "roulin" so existing saves load.
const copyRoleKeys = { roulin: 'messenger' } as const;
export const momaMissions = missionsByRole('van-gogh-missions.yaml', vanGoghCopy, roleIds, artworkIds, copyRoleKeys);
export const metMissions = missionsByArtwork('sky-archive-missions.yaml', skyArchiveCopy, roleIds, metArtworkIds, copyRoleKeys);
export const imageUrl = (id: ArtworkId) => `${import.meta.env.BASE_URL}art/${id}.jpg`;

export const allArtworkIds: ArtworkId[] = [...artworkIds,...metArtworkIds];
export const artworks: Record<ArtworkId,Artwork> = {...momaArtworks,...metArtworks};
export const missions = Object.fromEntries(roleIds.map(role=>[role,{...momaMissions[role],...metMissions[role]}])) as Record<RoleId,Record<ArtworkId,Mission>>;
export const chapterArtworks = (chapter:ChapterId): readonly ArtworkId[] => chapter==='met'?metArtworkIds:artworkIds;
export const chapterRoles = (chapter:ChapterId): Record<RoleId,Role> => chapter==='met'?metRoles:roles;
export const chapterTitle = (chapter:ChapterId) => chapter==='met'?'The Sky Archive':'The Van Gogh Chapter';
