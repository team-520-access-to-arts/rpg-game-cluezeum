// Reads the editable copy files in /copy and turns them into the records the game uses.
// Mistakes in a copy file (a missing field, a typo in a key, an answer that is not one of the
// options) stop the app with a message that names the file and the entry to fix.

export interface Mission { title: string; prompt: string; question: string; options: [string, string, string]; buttons: [string, string, string]; correct: number; hint: string; clue: string; explanation: string }

/** Device button text for an option: a trailing "(definition)" is left off so the label stays short. */
export const buttonLabel = (option: string) => option.replace(/\s*\([^()]*\)$/, '') || option;

const sharedFields = ['title', 'question', 'options', 'answer', 'hint', 'clue', 'explanation'] as const;
type Entry = Record<string, unknown>;

const fail = (file: string, path: string, problem: string): never => {
  throw new Error(`Copy error in copy/${file} at "${path}": ${problem}`);
};
const asMap = (file: string, path: string, value: unknown): Entry =>
  value && typeof value === 'object' && !Array.isArray(value) ? value as Entry : fail(file, path, 'expected a group of named fields');
// Numbers count as text, so an unquoted year such as `date: 1885` still works.
const text = (file: string, path: string, value: unknown): string =>
  typeof value === 'number' && Number.isFinite(value) ? String(value)
    : typeof value === 'string' && value.trim() ? value.trim() : fail(file, path, 'expected text, but it is missing or empty');
const onlyKeys = (file: string, path: string, map: Entry, allowed: readonly string[]) => {
  const unknown = Object.keys(map).filter(key => !allowed.includes(key));
  if (unknown.length) fail(file, path, `unknown field${unknown.length > 1 ? 's' : ''} ${unknown.map(k => `"${k}"`).join(', ')}; allowed: ${allowed.join(', ')}`);
};

const readMission = (file: string, path: string, entry: Entry, prompt: string): Mission => {
  const options = entry.options;
  if (!Array.isArray(options) || options.length !== 3) fail(file, `${path}.options`, 'expected exactly three options');
  const labels = (options as unknown[]).map((option, i) => text(file, `${path}.options[${i + 1}]`, option)) as [string, string, string];
  const answer = text(file, `${path}.answer`, entry.answer);
  const correct = labels.indexOf(answer);
  if (correct < 0) fail(file, `${path}.answer`, `"${answer}" must match one of the options word for word`);
  if (labels.lastIndexOf(answer) !== correct) fail(file, `${path}.options`, 'the correct answer appears more than once');
  return {
    title: text(file, `${path}.title`, entry.title), prompt, question: text(file, `${path}.question`, entry.question),
    options: labels, buttons: labels.map(buttonLabel) as [string, string, string], correct, hint: text(file, `${path}.hint`, entry.hint), clue: text(file, `${path}.clue`, entry.clue),
    explanation: text(file, `${path}.explanation`, entry.explanation),
  };
};

/** One complete mission per role and artwork: `role → artwork → fields` (fields include `prompt`). */
export function missionsByRole<R extends string, A extends string>(file: string, data: unknown, roles: readonly R[], artworks: readonly A[]): Record<R, Record<A, Mission>> {
  const root = asMap(file, '(top level)', data);
  onlyKeys(file, '(top level)', root, roles);
  return Object.fromEntries(roles.map(role => {
    const group = asMap(file, role, root[role]);
    onlyKeys(file, role, group, artworks);
    return [role, Object.fromEntries(artworks.map(id => {
      const path = `${role}.${id}`;
      const entry = asMap(file, path, group[id]);
      onlyKeys(file, path, entry, ['prompt', ...sharedFields]);
      return [id, readMission(file, path, entry, text(file, `${path}.prompt`, entry.prompt))];
    }))];
  })) as Record<R, Record<A, Mission>>;
}

/** One shared observation per artwork with a role-specific prompt: `artwork → fields + prompts.role`. */
export function missionsByArtwork<R extends string, A extends string>(file: string, data: unknown, roles: readonly R[], artworks: readonly A[]): Record<R, Record<A, Mission>> {
  const root = asMap(file, '(top level)', data);
  onlyKeys(file, '(top level)', root, artworks);
  const entries = artworks.map(id => {
    const entry = asMap(file, id, root[id]);
    onlyKeys(file, id, entry, ['prompts', ...sharedFields]);
    const prompts = asMap(file, `${id}.prompts`, entry.prompts);
    onlyKeys(file, `${id}.prompts`, prompts, roles);
    return { id, entry, prompts };
  });
  return Object.fromEntries(roles.map(role => [role, Object.fromEntries(entries.map(({ id, entry, prompts }) =>
    [id, readMission(file, id, entry, text(file, `${id}.prompts.${role}`, prompts[role]))]))])) as Record<R, Record<A, Mission>>;
}

export interface Ending { title: string; text: string }
export interface Role { name: string; label: string; subtitle: string; story: string; endings: Record<'form' | 'people', Ending> }

/** Role intros and endings: `role → name, label, subtitle, story, endings.form/people.title/text`. */
export function rolesFromCopy<R extends string>(file: string, data: unknown, roles: readonly R[]): Record<R, Role> {
  const root = asMap(file, '(top level)', data);
  onlyKeys(file, '(top level)', root, roles);
  return Object.fromEntries(roles.map(role => {
    const entry = asMap(file, role, root[role]);
    onlyKeys(file, role, entry, ['name', 'label', 'subtitle', 'story', 'endings']);
    const endings = asMap(file, `${role}.endings`, entry.endings);
    onlyKeys(file, `${role}.endings`, endings, ['form', 'people']);
    const ending = (theme: 'form' | 'people'): Ending => {
      const path = `${role}.endings.${theme}`;
      const e = asMap(file, path, endings[theme]);
      onlyKeys(file, path, e, ['title', 'text']);
      return { title: text(file, `${path}.title`, e.title), text: text(file, `${path}.text`, e.text) };
    };
    return [role, {
      name: text(file, `${role}.name`, entry.name), label: text(file, `${role}.label`, entry.label),
      subtitle: text(file, `${role}.subtitle`, entry.subtitle), story: text(file, `${role}.story`, entry.story),
      endings: { form: ending('form'), people: ending('people') },
    }];
  })) as Record<R, Role>;
}

export interface ArtworkCopy { title: string; artist?: string; date: string; medium: string; status: string; credit: string; rights: string; source: string; museum?: string; checked?: string; alt: string; detail: string }
const artworkRequired = ['title', 'date', 'medium', 'status', 'credit', 'rights', 'source', 'alt', 'detail'] as const;
const artworkOptional = ['artist', 'museum', 'checked'] as const;

/** Artwork labels and introductions: `artwork → title, artist?, date, medium, status, credit, rights, source, museum?, checked?, alt, detail`. */
export function artworksFromCopy<A extends string>(file: string, data: unknown, artworks: readonly A[]): Record<A, ArtworkCopy> {
  const root = asMap(file, '(top level)', data);
  onlyKeys(file, '(top level)', root, artworks);
  return Object.fromEntries(artworks.map(id => {
    const entry = asMap(file, id, root[id]);
    onlyKeys(file, id, entry, [...artworkRequired, ...artworkOptional]);
    const fields: Record<string, string> = {};
    for (const key of artworkRequired) fields[key] = text(file, `${id}.${key}`, entry[key]);
    for (const key of artworkOptional) if (entry[key] !== undefined && entry[key] !== null) fields[key] = text(file, `${id}.${key}`, entry[key]);
    if (!/^https:\/\/\S+$/.test(fields.source)) fail(file, `${id}.source`, 'expected a museum record link starting with https://');
    return [id, fields as unknown as ArtworkCopy];
  })) as Record<A, ArtworkCopy>;
}

export interface ExhibitionCopy { title: string; dates: string; location: string; checked: string; note: string; source: string; objects: string }
const exhibitionFields = ['title', 'dates', 'location', 'checked', 'note', 'source', 'objects'] as const;

/** Exhibition details for a chapter: one group of fields, two of them museum links. */
export function exhibitionFromCopy(file: string, data: unknown): ExhibitionCopy {
  const root = asMap(file, '(top level)', data);
  onlyKeys(file, '(top level)', root, exhibitionFields);
  const fields = Object.fromEntries(exhibitionFields.map(key => [key, text(file, key, root[key])])) as unknown as ExhibitionCopy;
  for (const key of ['source', 'objects'] as const) if (!/^https:\/\/\S+$/.test(fields[key])) fail(file, key, 'expected a museum link starting with https://');
  return fields;
}
