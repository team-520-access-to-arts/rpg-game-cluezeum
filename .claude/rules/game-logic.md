---
paths:
  - "src/game.ts"
  - "src/persistence.ts"
  - "src/content.ts"
  - "src/met-content.ts"
  - "src/*.test.ts"
---

# Game logic and saves

- `transition` is pure and stage-guarded: an action in the wrong stage returns the same state. Keep it that way, and add the wrong-stage cases to tests for any new action.
- Route order lives in `branchOptions` and the `continue` branch of `transition`. Every route must visit each chapter artwork exactly once. Van Gogh routes have 5 stops and 2 choices. Sky Archive routes have 7 stops and 2 choices. `game.test.ts` and `met.test.ts` walk every route and expect 8 distinct endings per chapter. Keep those tests passing, and extend them for new paths.
- `getEnding` picks the majority `theme` of the choices, and the last choice breaks ties. Artwork themes live in `artworkThemes` in `src/content.ts`, not in `copy/`.
- Saves (`cluezeum_progress_v1` cookie) store role ID, chapter, route, answer indexes and choices. `decodeProgress` accepts a save only if replaying the real game reaches the same state within 45 steps and the encoded state is at most 3,500 characters. Renaming IDs, reordering routes or changing answer positions invalidates saves. Note it in the PR.
- A chapter with no `chapter` field is an old Van Gogh save and must keep loading.
- Keep `src/content.ts` free of runtime imports from `src/game.ts` or `src/persistence.ts`. `src/met-content.ts` must not import values from `src/content.ts`, which imports it, because that would create a circular import.
