[![Build](https://github.com/stefank97/ustp-cicd-ws2026/actions/workflows/build.yml/badge.svg?event=push)](https://github.com/stefank97/ustp-cicd-ws2026/actions/workflows/build.yml)
[![Publish](https://github.com/stefank97/ustp-cicd-ws2026/actions/workflows/publish.yml/badge.svg)](https://github.com/stefank97/ustp-cicd-ws2026/actions/workflows/publish.yml)
[![Release](https://github.com/stefank97/ustp-cicd-ws2026/actions/workflows/release.yml/badge.svg)](https://github.com/stefank97/ustp-cicd-ws2026/actions/workflows/release.yml)

# Github Pages
Link to Github Pages: https://stefank97.github.io/ustp-cicd-ws2026/

# Vector Blocks

A polished, browser-playable Tetris game built with TypeScript. Stack pieces, clear lines, and see how long you can keep the board alive.

## Run locally

```sh
npm install
npm run dev
```

Vite prints a local URL where you can play. To create and preview a production build:

```sh
npm run build
npm run preview
```

## How to play

| Action | Keys |
| --- | --- |
| Move | ← / → (or A / D) |
| Soft drop | ↓ (or S) |
| Rotate | ↑ / X (or W) |
| Hard drop | Space |
| Hold piece | C (or Shift) |
| Pause / resume | P (or Escape) |
| Restart after game over | Enter |

### Herr-der-Ringe-Tetrominos
Jeder Stein steht für ein Volk oder Motiv Mittelerdes und wird im Vorschaufenster mit Namen angezeigt:
- I: Elbensilber
- O: Hobbit-Holz
- T: Zauberer-Amethyst
- S: Waldläufer-Blatt
- Z: Ork-Eisen
- J: Zwergenstein
- L: Rohan-Gold

### Line-clear runes animation
When you clear a line, a glowing runic inscription appears briefly over the cleared row, fading out in 0.7s. Each rune is randomly chosen from a fantasy rune set. The animation is visible in the main game area and does not block gameplay.

### Hintergrundgrafik
Das Spielfeld ist nun auf einer stilisierten Pergamentkarte von Mittelerde platziert (SVG-Grafik, keine Fremdassets). Die Karte ist dezent und stört das Spielgeschehen nicht.

Auf kleinen Bildschirmen nutze die Touch-Steuerung. Das Spiel bietet einen Sieben-Stein-Randomizer, Ghost-Piece, Hold-Slot, Vorschau, Level-Fortschritt und lokalen Highscore.
