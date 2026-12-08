---
paths:
  - "src/App.tsx"
  - "src/components/**"
  - "src/styles.css"
  - "index.html"
  - "tests/**"
---

# Interface

- Story text belongs in `copy/`. Interface text, such as buttons, screen headings, notices and dialogs, may stay in components. If interface text starts describing artworks, roles or the exhibition, move it to `copy/`.
- Keep the three-button model. Keys `1`, `2`, `3` trigger the device buttons, and their labels change with context.
- Each page or stage change focuses the page heading through `titleRef` (`tabIndex={-1}`). New screens must do the same.
- Touch targets at least 44px, a visible `:focus-visible` outline, real `<button>` and `<a>` elements, and `alt` text from the artwork's `alt` field.
- Layouts must work at 320px wide. `tests/met.spec.ts` and `tests/app.spec.ts` check overflow. Run `npm run test:e2e` after layout or copy-length changes.
- The game must stay playable with cookies blocked and without speech synthesis. A test covers both.
- `styles.css` is mostly minified: one very long line holds the base styles, followed by a line per media query. Make exact, small replacements, put new rules in the matching media-query line or at the end, and don't reformat the file.
- Browser tests find elements by role and visible text. When changing visible text, search `tests/` for it first.
