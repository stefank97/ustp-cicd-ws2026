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

### Middle-earth Level Journey
Each level represents a location in Middle-earth. As you clear lines, you travel from The Shire → Rivendell → Moria → Rohan → Mordor, with each location having its own color accent. The current location is shown in the level panel.

### Lord of the Rings Tetrominoes
Each piece represents a people or motif of Middle-earth and is shown with its name in the preview:
- I: Elven Silver
- O: Hobbit Wood
- T: Wizard Amethyst
- S: Ranger Leaf
- Z: Orc Iron
- J: Dwarven Stone
- L: Rohan Gold

### Background Graphic
The board sits atop a stylized parchment map of Middle-earth (SVG graphic, no third-party assets). The map is subtle and does not distract from gameplay.

### Epic Fantasy Sound Effects
Every action (move, rotate, drop, clear, hold, game over) now plays a unique fantasy sound, synthesized in code using the Web Audio API. No third-party assets are used. Use the 🔊 Mute button in the left panel to toggle sound.

### Line-clear runes animation
When you clear lines, randomly chosen glowing runes appear briefly over the cleared rows, evoking ancient Middle-earth magic. The animation fades out in 0.7 seconds and does not block gameplay.

On small screens, use the touch controls. The game features a seven-piece randomizer, ghost piece, hold slot, preview, level progression, and local high score.
