import { describe, expect, it } from 'vitest';
import { artworksFromCopy, buttonLabel, exhibitionFromCopy, missionsByArtwork, missionsByRole, rolesFromCopy } from './copy-loader';
import { missions, artworkIds, roleIds, chapterRoles, artworks, allArtworkIds } from './content';
import { metArtworkIds } from './met-content';

const base = { title: 'T', prompt: 'P', question: 'Q?', options: ['A', 'B', 'C'], answer: 'B', hint: 'H', clue: 'C', explanation: 'E' };
const one = (entry: object) => ({ detective: { starry: entry } });
const load = (entry: object) => missionsByRole('test.yaml', one(entry), ['detective'], ['starry']);

describe('mission copy files', () => {
  it('provide a complete mission for every role and artwork in both chapters', () => {
    for (const role of roleIds) for (const id of [...artworkIds, ...metArtworkIds]) {
      const m = missions[role][id];
      expect(m.options).toHaveLength(3);
      expect(m.options[m.correct]).toBeTruthy();
    }
  });
  it('shorten button labels by leaving off a trailing definition in brackets', () => {
    expect(buttonLabel('Cross-hatching (layers of crossing lines)')).toBe('Cross-hatching');
    expect(buttonLabel('Sideways, in profile (seen from the side)')).toBe('Sideways, in profile');
    expect(buttonLabel('A dark tree')).toBe('A dark tree');
    expect(buttonLabel('[Cloud Study] (Paris) view')).toBe('[Cloud Study] (Paris) view');
    expect(buttonLabel('(only brackets)')).toBe('(only brackets)');
    expect(load({ ...base, options: ['A (first)', 'B', 'C'], answer: 'A (first)' }).detective.starry.buttons).toEqual(['A', 'B', 'C']);
  });
  it('turn the written answer into the matching option position', () => {
    expect(load(base).detective.starry.correct).toBe(1);
  });
  it.each([
    ['an answer that is not an option', { ...base, answer: 'D' }, /detective\.starry\.answer.*word for word/],
    ['a missing field', { ...base, hint: undefined }, /detective\.starry\.hint.*missing or empty/],
    ['a misspelled field', { ...base, hnit: 'x' }, /unknown field "hnit"/],
    ['the wrong number of options', { ...base, options: ['A', 'B'] }, /exactly three options/],
  ])('report %s with the file and entry to fix', (_, entry, message) => {
    expect(() => load(entry)).toThrow(/copy\/test\.yaml/);
    expect(() => load(entry)).toThrow(message);
  });
  it('report a missing artwork or role prompt', () => {
    expect(() => missionsByRole('test.yaml', { detective: {} }, ['detective'], ['starry'])).toThrow(/"detective\.starry"/);
    const { prompt, ...shared } = base;
    expect(() => missionsByArtwork('test.yaml', { starry: { ...shared, prompts: {} } }, ['detective'], ['starry'])).toThrow(/starry\.prompts\.detective/);
  });
});

describe('role copy files', () => {
  const role = { name: 'The Detective', label: 'Detective', subtitle: 'S', story: 'Story', endings: { form: { title: 'F', text: 'FT' }, people: { title: 'P', text: 'PT' } } };
  const loadRole = (entry: object) => rolesFromCopy('roles.yaml', { detective: entry }, ['detective']);
  it('provide an intro and both endings for every role in both chapters', () => {
    for (const chapter of ['moma', 'met'] as const) for (const id of roleIds) {
      const r = chapterRoles(chapter)[id];
      expect(r.story).toBeTruthy();
      expect(r.endings.form.title).not.toBe(r.endings.people.title);
    }
  });
  it.each([
    ['a missing ending', { ...role, endings: { form: role.endings.form } }, /"detective\.endings\.people"/],
    ['an empty ending text', { ...role, endings: { ...role.endings, people: { title: 'P', text: ' ' } } }, /detective\.endings\.people\.text.*missing or empty/],
    ['a misspelled ending key', { ...role, endings: { ...role.endings, peopel: role.endings.people } }, /unknown field "peopel"/],
    ['a missing story', { ...role, story: undefined }, /detective\.story/],
  ])('report %s with the file and entry to fix', (_, entry, message) => {
    expect(() => loadRole(entry)).toThrow(/copy\/roles\.yaml/);
    expect(() => loadRole(entry)).toThrow(message);
  });
});

describe('artwork copy files', () => {
  const art = { title: 'T', date: 'June 1889', medium: 'Oil on canvas', status: 'On view', credit: 'Gift', rights: 'Public domain', source: 'https://example.org/1', alt: 'A', detail: 'D' };
  const loadArt = (entry: object) => artworksFromCopy('art.yaml', { starry: entry }, ['starry']);
  it('describe every artwork in both chapters, with a museum link and a theme', () => {
    for (const id of allArtworkIds) {
      expect(artworks[id].source).toMatch(/^https:\/\//);
      expect(['form', 'people']).toContain(artworks[id].theme);
    }
  });
  it('accept an unquoted year and leave out optional fields', () => {
    const loaded = loadArt({ ...art, date: 1885 }).starry;
    expect(loaded.date).toBe('1885');
    expect(loaded).not.toHaveProperty('artist');
  });
  it.each([
    ['a link that is not https', { ...art, source: 'moma.org/works/1' }, /starry\.source.*https:\/\//],
    ['a missing image description', { ...art, alt: '' }, /starry\.alt.*missing or empty/],
    ['a misspelled field', { ...art, credits: 'x' }, /unknown field "credits"/],
  ])('report %s with the file and entry to fix', (_, entry, message) => {
    expect(() => loadArt(entry)).toThrow(/copy\/art\.yaml/);
    expect(() => loadArt(entry)).toThrow(message);
  });
});

describe('exhibition copy file', () => {
  const show = { title: 'T', dates: 'D', location: 'L', checked: 'C', note: 'N', source: 'https://example.org/show', objects: 'https://example.org/objects' };
  it('loads every field', () => expect(exhibitionFromCopy('show.yaml', show)).toEqual(show));
  it.each([
    ['a link that is not https', { ...show, objects: 'example.org/objects' }, /"objects".*https:\/\//],
    ['a missing note', { ...show, note: undefined }, /"note".*missing or empty/],
    ['a misspelled field', { ...show, date: 'x' }, /unknown field "date"/],
  ])('report %s with the file and field to fix', (_, entry, message) => {
    expect(() => exhibitionFromCopy('show.yaml', entry)).toThrow(/copy\/show\.yaml/);
    expect(() => exhibitionFromCopy('show.yaml', entry)).toThrow(message);
  });
});
