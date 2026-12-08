# Mission copy

The text of every artwork question and clue in Cluezeum lives in this folder. The app reads these files directly, so what you write here is what players see.

| File | Chapter | Layout |
| --- | --- | --- |
| `van-gogh-missions.yaml` | The Van Gogh Chapter (MoMA, 5 works) | role → artwork → mission. Each role has its own mission per artwork. |
| `sky-archive-missions.yaml` | The Sky Archive (The Met, 7 works) | artwork → mission. Roles share one question per artwork and each has its own `prompts` entry. |

Each file starts with a short guide to its fields: `title`, `prompt`/`prompts`, `question`, `options`, `answer`, `hint`, `clue` and `explanation`.

## Editing

1. Open the file and change the text after a field name. Keep the indentation as it is.
2. Write the correct answer in `answer` exactly as it appears in `options`. Order the three options as you want them on the device buttons.
3. Save. If `npm run dev` is running, the open app updates right away. The deployed site changes once the edit is merged to `main` and the Pages workflow publishes it.

Text with a colon followed by a space (`: `) or starting with a quote, `#`, `-` or `[` must be wrapped in double quotes. Other text, including apostrophes and curly quotes, works as is. For example:

```yaml
prompt: "Open a case file: how can an image record a changing sky?"
```

## What is checked

When the app or tests load, every mission is checked. A broken file stops the app with a message naming the file and the entry to fix, for example:

```
Mission copy error in copy/van-gogh-missions.yaml at "detective.starry.answer": "A tall tree" must match one of the options word for word
```

The checks find missing or empty fields, misspelled field names, a role or artwork with no mission, options that are not exactly three, and answers that match no option. Run `npm test` before opening a pull request.

## Keep in mind

- **Keys are IDs.** Leave role keys (`detective`, `collector`, `artist`, `messenger`) and artwork keys (`starry`, `met-dawn`, …) unchanged. In the Van Gogh file, `roulin` under a role is the *Portrait of Joseph Roulin* artwork, not the Messenger. The comment above each artwork gives its title.
- **Saved games store option positions.** Rewording is always safe. Moving the correct answer to a different position makes in-progress saves unreadable, so those players start over after a notice.
- **Accuracy.** Questions should be about details players can see or about the museum record. Check changes against [docs/met-sources.md](../docs/met-sources.md) and [docs/asset-sources.md](../docs/asset-sources.md).
- **Tests use some text.** The browser tests in `tests/` search for a few strings, such as the heading "The cypress clue" and the hint "Start at the bottom-left". Update them if you change those strings.
- Artwork details, role descriptions and endings remain in `src/content.ts` and `src/met-content.ts`.
