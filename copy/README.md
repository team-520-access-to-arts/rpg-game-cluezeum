# Game copy

This folder holds the text players read in Cluezeum: exhibition and artwork details, every artwork question and clue, and each role's introduction and endings. The app reads these files directly, so what you write here is what players see.

| File | Chapter | Contents |
| --- | --- | --- |
| `sky-archive-exhibition.yaml` | The Sky Archive | Chasing Clouds title, dates, location, visiting note and exhibition links. |
| `van-gogh-artworks.yaml` | The Van Gogh Chapter (MoMA, 5 works) | Each artwork's title, date, medium, display status, credit, museum link, image description and introduction. |
| `sky-archive-artworks.yaml` | The Sky Archive (The Met, 7 works) | The same, plus artist, museum and the date each record was checked. |
| `van-gogh-missions.yaml` | The Van Gogh Chapter | Missions, by role → artwork. Each role has its own mission per artwork. |
| `sky-archive-missions.yaml` | The Sky Archive | Missions, by artwork. Roles share one question per artwork and each has its own `prompts` entry. |
| `van-gogh-roles.yaml` | The Van Gogh Chapter | Each role's name, card label, tagline, introduction and two endings. |
| `sky-archive-roles.yaml` | The Sky Archive | The same, for this chapter. |

Each file starts with a short guide to its fields. Every role has two endings. `form` is for players whose route choices follow lines, movement and image-making, and `people` is for players who follow people and observation. If a player's two choices point different ways, the second decides.

## Editing

1. Open the file and change the text after a field name. Keep the indentation as it is.
2. In mission files, write the correct answer in `answer` exactly as it appears in `options`. Order the three options as you want them on the device buttons. To explain a technical term, end an option with a short definition in brackets, for example `Stippling (clusters of tiny dots)`. The on-screen list shows the full option, and the device button shows only `Stippling`.
3. Save. If `npm run dev` is running, the open app updates right away. The deployed site changes once the edit is merged to `main` and the Pages workflow publishes it.

Text with a colon followed by a space (`: `) or starting with a quote, `#`, `-` or `[` must be wrapped in double quotes. Other text, including apostrophes and curly quotes, works as is. For example:

```yaml
prompt: "Open a case file: how can an image record a changing sky?"
```

## What is checked

When the app or tests load, every file is checked. A broken file stops the app with a message naming the file and the entry to fix, for example:

```
Copy error in copy/van-gogh-missions.yaml at "detective.starry.answer": "A tall tree" must match one of the options word for word
```

The checks find missing or empty fields, misspelled field names, a role or artwork with no mission, a role missing an ending, a museum link that doesn't start with `https://`, options that are not exactly three, and answers that match no option. Run `npm test` before opening a pull request.

## Keep in mind

- **Keys are IDs.** Leave ending keys (`form`, `people`), role keys (`detective`, `collector`, `artist`, `messenger`) and artwork keys (`starry`, `met-dawn`, …) unchanged. In the Van Gogh file, `roulin` under a role is the *Portrait of Joseph Roulin* artwork, not the Messenger. The comment above each artwork gives its title.
- **Saved games store option positions.** Rewording is always safe. Moving the correct answer to a different position makes in-progress saves unreadable, so those players start over after a notice.
- **Teach in the text.** Explanations and introductions should give the actual details, such as what the museum record says or what a technique is. Avoid lines like "the museum record explains…". Players shouldn't have to visit another site to learn.
- **Accuracy.** Artwork details must match the museum records. Image descriptions (`alt`) should describe only what is visible. Questions should be about details players can see or about the museum record. Check changes against [docs/met-sources.md](../docs/met-sources.md) and [docs/asset-sources.md](../docs/asset-sources.md).
- **Tests use some text.** The browser tests in `tests/` search for a few strings, such as the heading "The cypress clue", the hint "Start at the bottom-left" and some role names. Update them if you change those strings.
- **Still in code:** each artwork's theme (`form` or `people`) in `src/content.ts`, which sets branch order and endings. Interface text such as button labels, screen headings and the "A few things to know" dialog is in `src/App.tsx`.

## License

The original writing in this folder is licensed under [Creative Commons Attribution-NonCommercial 4.0 International](LICENSE) (CC BY-NC 4.0). Others may share and adapt it for non-commercial purposes if they credit "Cluezeum game writing by Team 520 Access to Arts, CC BY-NC 4.0". Facts, titles and credit lines taken from museum records are not covered. The project's code is under the MIT License in the repository root.
