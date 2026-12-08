import { describe, expect, it } from 'vitest';
import { missionsByArtwork, missionsByRole } from './mission-copy';
import { missions, artworkIds, roleIds } from './content';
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
  it('read a role under its copy name and reject the game ID there', () => {
    const named = { messenger: { starry: base } };
    expect(missionsByRole('test.yaml', named, ['roulin'], ['starry'], { roulin: 'messenger' }).roulin.starry.title).toBe('T');
    expect(() => missionsByRole('test.yaml', { roulin: { starry: base } }, ['roulin'], ['starry'], { roulin: 'messenger' })).toThrow(/unknown field "roulin"/);
  });
  it('report a missing artwork or role prompt', () => {
    expect(() => missionsByRole('test.yaml', { detective: {} }, ['detective'], ['starry'])).toThrow(/"detective\.starry"/);
    const { prompt, ...shared } = base;
    expect(() => missionsByArtwork('test.yaml', { starry: { ...shared, prompts: {} } }, ['detective'], ['starry'])).toThrow(/starry\.prompts\.detective/);
  });
});
