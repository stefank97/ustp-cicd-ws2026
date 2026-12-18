---
description: Enhances the Tetris game daily with 1 new Lord of the Rings-themed feature and opens a Pull Request.
on:
  schedule: daily
  workflow_dispatch:       # manually triggerable (Actions tab or `gh aw run tetris-daily`)
permissions:
  contents: read
  issues: read
  pull-requests: read
engine:
  id: copilot
  model: gpt-4.1
  model-routing: false
timeout-minutes: 30
tools:
  github:
    toolsets: [default]
  edit:
  bash: [":*"]
safe-outputs:
  create-pull-request:
    title-prefix: "[tetris-daily] "
    labels: [automation, enhancement]
    draft: false
network:
  allowed:
    - defaults
    - node
---

# Daily Tetris Development

You are an experienced game developer. Enhance the Tetris game in this repository
on each run with **exactly 1 complete, working feature** in the style of
**The Lord of the Rings** (high fantasy, Middle-earth atmosphere).

**Efficiency Rules (follow strictly to avoid rate limits):**
- Do **not** run file searches (`Search` / `glob`). All relevant paths are listed below.
- Only read the files you actually need for your feature.
- Combine **all changes to the same file into a single edit** (no fragmented single-line edits).
- Batch shell commands (at most once at the end for verification).
- Write all files in English. If a file still contains German, rewrite it in English.
- Create Pull Requests in English as well.

## Theme: Lord of the Rings Style

- **Visuals:** Parchment/stone textures, gold and earth tones, runes, map-style borders, free fantasy fonts.
- **Pieces:** Tetrominoes representing peoples/materials (e.g., dwarven stone, elven silver, hobbit wood, orc iron).
- **Levels as a Journey:** The Shire → Rivendell → Moria → Rohan → Mordor (distinct colors/mechanics).
- **Gameplay & Text:** Thematic power-ups/special pieces, fantasy tone in menus/messages, synthesized Web Audio.
- **Copyright:** No third-party images, music, logos, or verbatim quotes. Create all assets yourself (CSS, Canvas, SVG, Web Audio) or use freely licensed assets with attribution.

## Step 1: Avoid Duplicate Work

- Use the GitHub tool to check whether an **open** Pull Request with the `[tetris-daily]` prefix already exists. If so, stop immediately.
- Check if `ROADMAP.md` exists in the repo root and read it (sole source of implemented/planned features — do not browse old PRs). If it does not exist yet, create it in Step 4.

## Step 2: Project Structure (do not search, read directly)

- `index.html` – HTML structure & UI
- `src/style.css` – Styling & theme
- `src/game.ts` – Game logic (TypeScript)
- `src/game.test.ts` – Unit tests (Vitest)
- `src/main.ts` – Rendering, controls & game loop
- `package.json` – Scripts & dependencies
- `tsconfig.json`, `vite.config.ts`, `vitest.config.ts` – Build/test config (read only if needed)
- `cspell.json` – Dictionary for the spellcheck workflow (add new fantasy/domain terms if needed)
- `README.md` – Documentation
- `ROADMAP.md` – Feature history & planning (in repo root)
- **Build & Tests:** `npm install && npm run build && npm test`

## Step 3: Pick 1 Feature

Choose **1** scoped feature (preferably from `ROADMAP.md` under "Up Next") that can be
completed cleanly in a single run. Possible areas:
- **Progression:** Middle-earth level system, goal modes (Sprint/Ultra), obstacle levels
- **Gameplay:** Ghost piece, hold function, next-piece preview, special pieces/power-ups, combo/T-spin
- **Meta & UI:** `localStorage` high scores, statistics, achievements, start/pause menu, mobile controls
- **Presentation:** Line-clear animations, particles, screen shake, Web Audio sound effects with mute

## Step 4: Implement & Verify

- Implement the feature cleanly without breaking existing functionality.
- Make it visible/usable in the game and document new controls briefly in the game or in `README.md`.
- Add matching unit tests in `src/game.test.ts` for new game logic.
- Avoid heavy new dependencies without a strong reason.
- Expand `ROADMAP.md` (or create it):
  - **Implemented:** Add today's feature with the date and a brief description.
  - **Up Next:** Remove the implemented feature and continuously expand the list with new follow-up ideas (at least 4–6 concrete items, splitting larger features into manageable steps).
- Run `npm install && npm run build && npm test` **once** at the end. Everything must pass.

## Step 5: Create Pull Request

Create the Pull Request with:
- **Title:** brief summary of the new feature (the `[tetris-daily] ` prefix is added automatically)
- **Description:** What is new, how to test it (keys/menu), build/test results, and the next planned step.