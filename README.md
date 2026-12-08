# Cluezeum

A mobile-first, three-button museum RPG prototype inspired by a dedicated e-ink handheld. Explore five verified Van Gogh works from MoMA's collection as a detective, collector, artist, or an imagined messenger inspired by Joseph Roulin.

## Run locally

Requires Node.js 20.19+ (Node 22 recommended).

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, including `/rpg-game-cluezeum/`.

```sh
npm test            # Game routes, endings, and cookie validation
npm run build       # TypeScript checks and static production build
npx playwright install chromium
npm run test:e2e    # Browser gameplay checks
npm run preview     # Serve the production build locally
```

## How it works

- Four roles with twenty original observation missions and eight endings.
- Every route visits five works. Two choices change the order and the narrative emphasis.
- Triangle, circle and square buttons map to keys **1**, **2**, **3**. Labels change with context.
- Artwork tags explicitly simulate NFC. No physical reader or hardware scanning is required.
- User-enabled browser speech provides narration and hints. All content is also readable; voices depend on the browser and operating system.
- A versioned first-party cookie saves progress for 30 days. It contains compact game values, no personal information. Saves are scoped to the repository path and validated by replaying the game. If cookies are blocked, play continues in memory with a notice.
- No backend, database, account, analytics, API keys, or environment configuration. Assets and game content are bundled. Fonts use Google Fonts with system fallbacks; artwork images are hosted with the app.

## Exhibition accuracy

This is a **virtual exhibition**, not a claim that all five works are currently on display. MoMA listed only The Starry Night and The Olive Trees as on view when checked November 13, 2026. The other works are Portrait of Joseph Roulin, The Potato Eaters (**lithograph**), and Portrait of Dr. Gachet (Man with a Pipe) (**etching**). All artwork records are linked in the app. Display information is a dated snapshot.

The narrative is original fiction. Observation answers refer to visible details, not invented facts or historical quotations. This project is independent of MoMA. See [asset sources](docs/asset-sources.md) and [image verification](docs/artwork-verification.md).

## GitHub Pages deployment

The repository is configured for `https://team-520-access-to-arts.github.io/rpg-game-cluezeum/` (target URL, not a claim of current deployment).

1. A repository administrator selects **Settings → Pages → Source → GitHub Actions**.
2. Push the approved code to `main`, or merge a reviewed pull request.
3. The included workflow installs dependencies, runs unit and browser tests, builds the static app, and deploys `dist/` after checks pass.
4. Verify the workflow's deployed URL. If moving to another repository, change `base` in `vite.config.ts` and the URL in `playwright.config.ts`.

No Supabase or server setup is needed. Repository write access and permission to configure Pages are required for publication.

## Structure

- `copy/`: editable YAML for artwork details, every mission question, answer, hint and clue, and each role's introduction and endings. See [copy/README.md](copy/README.md).
- `src/content.ts`: artwork and role IDs and artwork themes. It loads the copy files through `src/copy-loader.ts`.
- `src/met-content.ts`: Met chapter artwork IDs. It loads the exhibition details from `copy/`.
- `src/game.ts`: pure, stage-guarded game transitions.
- `src/persistence.ts`: compact cookie encoding and reachable-state validation.
- `src/App.tsx`, `src/components/`: gallery and handheld UI, audio, journal and dialogs.
- `public/art/`: verified artwork reproductions.
- `tests/`: browser flow checks.
- `docs/superpowers/specs/2026-11-13-cluezeum-design.md`: approved design.
- `AGENTS.md`, `CLAUDE.md`, `.claude/rules/`: instructions for AI coding agents working in this repository.

## Verification status

See [implementation log](docs/implementation-log.md) for executed checks and outstanding deployment or browser-verification work. A production build alone does not establish that the site is deployed.

## The Met chapter: The Sky Archive

Select **The Sky Archive** on the home screen to play seven works from *Chasing Clouds* (September 14, 2026–February 28, 2027). Four fictional perspectives offer two route decisions and eight endings. Artwork introductions link directly to Met records, while mission prompts are labeled as fiction.

The chapter is a virtual companion. All seven works appear in the exhibition object list, but four individual records say “Not on view”; the interface reports this discrepancy and does not promise a physical walking route. See [Met sources and image provenance](docs/met-sources.md). Existing Van Gogh saves remain readable; changing chapters asks before replacing the current adventure.

If Playwright's bundled Chromium is unavailable and Google Chrome is already installed, run `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e`. Otherwise use the browser installation command above.

## License and image rights

Cluezeum is a non-commercial educational project, and it is licensed in two parts:

- **Code:** [MIT License](LICENSE). This covers everything outside `copy/` and `public/art/`.
- **Game writing:** [Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)](copy/LICENSE). This covers the original text in `copy/`: missions, clues, role introductions, endings and artwork introductions. Credit it as "Cluezeum game writing by Team 520 Access to Arts, CC BY-NC 4.0". Facts, titles and credit lines taken from museum records belong to no one and are not claimed.

The artwork images in `public/art/` are **not** covered by either license:

- **The Met (Sky Archive):** public domain images released under the Met's Open Access policy (CC0).
- **MoMA (Van Gogh Chapter):** the works are public domain, but the images are MoMA reproductions. MoMA's website terms allow downloading them for non-commercial educational fair use, with credit to the artist and www.moma.org. That is how this project uses them. Other uses need a license from MoMA.

See [ACKNOWLEDGEMENTS.md](ACKNOWLEDGEMENTS.md) for full credits, each image's source, and the third-party software and fonts. This project is not affiliated with MoMA or The Met.
