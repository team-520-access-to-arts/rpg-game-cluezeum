# Agent instructions: Cluezeum

Cluezeum is a static, mobile-first museum RPG built with React, TypeScript and Vite. Players pick a role, find artworks, answer observation questions and reach one of eight endings per chapter. There are two chapters:

- **The Van Gogh Chapter:** five MoMA works, IDs `starry`, `olive`, `roulin`, `potato`, `gachet`.
- **The Sky Archive:** seven Met works, IDs `met-*`.

There is no backend, account system, analytics, API key or environment configuration. Keep it that way unless the user asks otherwise.

This file is for any coding agent. `CLAUDE.md` imports it, and `.claude/rules/` adds rules that load only when relevant files are edited.

## Commands

Requires Node 20.19+ (CI uses Node 22).

```sh
npm ci                 # install
npm run dev            # dev server: http://127.0.0.1:5173/rpg-game-cluezeum/
npm test               # Vitest unit tests (src/**/*.test.ts)
npm run build          # tsc -b + vite build → dist/
npm run test:e2e       # Playwright browser tests (starts its own dev server on :4173)
PLAYWRIGHT_CHANNEL=chrome npm run test:e2e   # if Playwright's Chromium is missing but Chrome is installed
npx tsc -b             # type-check only
```

If `npm run test:e2e` fails with `Executable doesn't exist`, the browser is missing: that isn't a test failure. Use the Chrome channel, or ask before running `npx playwright install chromium`, because it downloads a browser.

The app is served under the base path `/rpg-game-cluezeum/`, set in `vite.config.ts`. Use it in URLs.

## Repository map

| Path | What it holds |
| --- | --- |
| `copy/*.yaml` | **All player-facing story text.** Exhibition details, artwork details, missions, role intros and endings. Read `copy/README.md` before editing. |
| `src/copy-loader.ts` | Validates the YAML and turns it into typed records. Errors name the file and entry. |
| `src/content.ts` | Artwork and role IDs, each artwork's `theme`, and the loading of the copy files. Exports `artworks`, `missions`, `roles`, `chapterRoles`. |
| `src/met-content.ts` | Met artwork IDs and the exhibition record. |
| `src/game.ts` | Pure, stage-guarded state machine: `createGame`, `transition`, `branchOptions`, `getEnding`. Route order is hard-coded here. |
| `src/persistence.ts` | Cookie save (`cluezeum_progress_v1`, 30 days). Validates a save by replaying it through `game.ts`. |
| `src/App.tsx`, `src/components/` | UI, including interface text such as buttons, screen headings and dialogs. |
| `vite.config.ts` | Includes the plugin that turns `.yaml` into data modules at build time. |
| `public/art/` | Artwork images. Third-party rights apply: see "Content and rights". |
| `tests/*.spec.ts` | Playwright journeys. Some assert exact copy strings. |
| `docs/` | Provenance and verification records (`asset-sources.md`, `met-sources.md`, `artwork-verification.md`), plans and specs. |
| `dist/`, `test-results/` | Generated. Never edit or commit. |

## How the pieces connect

- **Text vs. logic.** Text lives in `copy/`. IDs, themes, route order and branching live in code. Don't move game rules into YAML, and don't hard-code story text in components: add it to `copy/` and load it through `copy-loader.ts`.
- **IDs are load-bearing.** Role IDs (`detective`, `collector`, `artist`, `messenger`) and artwork IDs are YAML keys, image file names (`public/art/<id>.jpg`), cookie values and test inputs. `roulin` is the *Portrait of Joseph Roulin* artwork, not the Messenger role.
- **Routes:**
  - *Van Gogh:* starts at `starry`. The first branch offers `olive` or `roulin`. The second branch offers the two remaining works.
  - *Sky Archive:* starts at `met-dawn`. The first branch offers `met-sunset` or `met-paris`, and the second `met-gouache` or `met-clouds`. Fixed stops: `met-sea` after the first pair, and `met-sketch` last.
  - *Endings:* the majority theme of the player's two choices picks the ending. If they're split, the second choice decides.
- **Answers.** In YAML, `answer` is the option's text. The loader turns it into `correct`, a 0–2 index, and `transition` accepts only that index.
- **Saves replay the game.** `decodeProgress` rebuilds a saved state by replaying correct answers and choices for up to 45 steps. A save is rejected if it's longer than 3,500 characters. Changing route order, option positions, role IDs or artwork IDs makes existing saves invalid. Players then see a notice and start over. Mention this when a change causes it.

## Working rules

1. **Branch and PR.** Never commit to `main`: every push to `main` deploys to GitHub Pages. Create a branch, commit as described in rule 2, push, and open a PR only when the user asks.
2. **Split changes into logical commits that are easy to review.** A reviewer should be able to read each commit on its own and see one purpose.
   - **One purpose per commit.** Keep these apart: renames and file moves, refactors that don't change behaviour, behaviour changes, copy edits in `copy/`, dependency changes, and docs. Never mix in an unrelated fix. Put it in its own commit, or mention it to the user.
   - **Mechanical changes first.** Land a rename or move by itself, so its diff is easy to check, then make changes on top of it.
   - **Every commit works.** Each one must pass `npx tsc -b` and `npm test` on its own. Never leave the branch broken between commits.
   - **Tests travel with code.** Put tests in the same commit as the behaviour they cover. Doc updates go with the change, or in a final docs commit.
   - **Stage files by name** (`git add <paths>`), and check `git status` before each commit, so nothing unrelated slips in.
   - **Write useful messages.** Use an imperative subject of 72 characters or fewer that says what changed. The body says why, and calls out effects a reviewer could miss: broken saves, changed asserted strings, rights or license changes, new dependencies.
   - **Tidy before pushing, not after.** Fold "fix typo" and "oops" commits into the commit they fix before the first push. Once a branch is pushed, add new commits instead of rewriting history.
   - **Keep PRs small.** If a request covers several independent changes, suggest separate PRs.
3. **Verify before claiming done.** Run `npm test` and `npm run build`. If you touched UI, layout, copy or routes, also run `npm run test:e2e`. Report the actual results. If a check couldn't run, say so and why.
4. **Prove migrations.** When moving or restructuring content, snapshot the data before the change, for example by dumping `missions` or `artworks` to JSON in a temporary test, and compare after. Delete the temporary test.
5. **Match the code style.** The source is deliberately compact, with dense single-line JSX and expressions. Follow the surrounding style. Don't reformat files you aren't changing. TypeScript runs in `strict` mode, so don't use `any` in app code.
6. **No new runtime dependencies** without asking. Build-time tools are acceptable when justified. Nothing may call external services at runtime. The only exception is the Google Fonts stylesheet already in `src/styles.css`.
7. **Respect the user's working tree.** If a file has uncommitted changes you didn't make, don't overwrite, commit or discard them. Ask first.
8. **Keep docs in sync.** When behaviour, structure or commands change, update `README.md`, `copy/README.md` and this file. Record provenance in `docs/` when artwork facts or images change.

## Content and rights

- **Accuracy.**
  - Artwork facts, meaning titles, dates, media, credit lines and display status, must match the linked museum record.
  - Observation questions must be answerable from visible details or from museum information the game explicitly identifies.
  - Teach in the text itself. Explanations and introductions state the details: what the record says, what a technique is, why something matters. Never write "the museum record explains X" or "MoMA discusses Y" without giving X or Y. Players shouldn't need to leave the game to learn it. Record where each fact came from in `docs/`.
  - Interpretations are framed as the player's view, never as an artist's private intentions.
  - No invented quotes, letters or historical events.
  - The fiction is limited to roles, missions, transitions and endings, and is labelled as fiction.
- **Images.**
  - Met images must be labelled Public Domain or Open Access (CC0) on their object page.
  - MoMA images are used under MoMA's fair use terms for non-commercial education, with citation of the artist, source and www.moma.org.
  - Never add an image without recording its source in `docs/`, adding a row to `ACKNOWLEDGEMENTS.md`, and setting the artwork's `rights` field in `copy/`.
  - Never generate, alter or substitute artwork images.
- **Licenses.** Code is under MIT (`LICENSE`). Original writing in `copy/` is under CC BY-NC 4.0 (`copy/LICENSE`). Neither covers `public/art/`. Don't change the licenses or the copyright holder without the user's instruction.
- **Accessibility.**
  - Every image needs accurate `alt` text describing only what is visible.
  - Keys 1, 2 and 3 map to the three device buttons.
  - Page changes move focus to a heading.
  - Touch targets are at least 44px.
  - Layouts must fit a 320px-wide screen. `tests/` checks this.

## Copy strings the browser tests assert

`tests/*.spec.ts` look for these exact strings. If you change one, update the test in the same commit.

- From `copy/`: "The cypress clue", "Start at the bottom-left", "Keeper of Human Stories", "The Observation Case".
- From the interface: "Find The Starry Night", "Take another look", "Clue collected", "Who will you become?", "Your current lead is The Starry Night.", "Your previous save could not be read", "Cookies unavailable.", "A little curiosity.".
- Role buttons are found by label, such as "Choose Detective".
