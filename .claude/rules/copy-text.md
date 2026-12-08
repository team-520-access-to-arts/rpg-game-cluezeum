---
paths:
  - "copy/**"
  - "src/copy-loader.ts"
---

# Editing copy text

`copy/README.md` is the editors' guide. Follow it, and also:

- Keep every key unchanged: role IDs, artwork IDs, field names, and the `form`/`people` ending keys. Only the text values are copy.
- `answer` must match one of the three `options` exactly. Keep exactly three options.
- Quote a value with double quotes if it contains `: ` or starts with `"`, `'`, `#`, `-`, `[` or `{`. Curly quotes and apostrophes need no quoting.
- Artwork facts (title, date, medium, credit, status, source) must match the museum record linked in `source`. Introductions paraphrase the record. Don't add facts the record doesn't support.
- Questions must be answerable from the image or from museum information the game names. Frame interpretations as the player's.
- State details instead of pointing to sources. Replace "The Met identifies X" or "MoMA discusses Y" with X or Y itself, and explain technical terms in a few words. Use only facts from the museum record, standard technique definitions or well-documented history, and log new facts in `docs/asset-sources.md` or `docs/met-sources.md`.
- Don't change `rights` text without checking `ACKNOWLEDGEMENTS.md` and the museum's terms.
- Moving the correct answer to a different option position breaks saves in progress. Say so in the commit or PR.
- If you change a string listed under "Copy strings the browser tests assert" in `AGENTS.md`, update the test in `tests/` too.
- When adding a field or file, extend the validator in `src/copy-loader.ts`, add tests to `src/copy-loader.test.ts`, and document it in `copy/README.md` and the file's header comment.
- Verify with `npm test`. The loader rejects bad copy at import, so a failing test usually names the YAML entry to fix.
