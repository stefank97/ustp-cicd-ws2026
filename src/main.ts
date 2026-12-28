import './style.css';
import {
  COLUMNS, ROWS, SHAPES, PIECE_TYPES,
  type PieceType, type Piece,
  createBoard, shuffle, createPiece, collision as hasCollision, rotateWithKicks, dropDistance,
  mergePiece, clearLines, scoreForLines, levelForLines, dropInterval, journeyLevel
} from './game';

const CELL = 30;

// --- Fantasy Sound System (Web Audio API, all code, no assets) ---
class Sound {
  private ctx: AudioContext;
  private muted = false;
  constructor() {
    this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  play(type: keyof typeof SOUNDS) {
    if (this.muted) return;
    const now = this.ctx.currentTime;
    SOUNDS[type](this.ctx, now);
  }
  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }
  isMuted() { return this.muted; }
}

// Fantasy sound palette: each is a synth function
const SOUNDS = {
  move(ctx: AudioContext, t: number) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.value = 340;
    g.gain.value = 0.07;
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + 0.07);
  },
  rotate(ctx: AudioContext, t: number) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = 520;
    g.gain.value = 0.09;
    o.connect(g).connect(ctx.destination);
    o.start(t); o.frequency.linearRampToValueAtTime(660, t + 0.09); o.stop(t + 0.11);
  },
  drop(ctx: AudioContext, t: number) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'square';
    o.frequency.value = 180;
    g.gain.value = 0.13;
    o.connect(g).connect(ctx.destination);
    o.start(t); o.frequency.linearRampToValueAtTime(90, t + 0.13); o.stop(t + 0.15);
  },
  clear(ctx: AudioContext, t: number) {
    for (let i = 0; i < 3; i++) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.value = 420 + i * 60;
      g.gain.value = 0.11 - i * 0.03;
      o.connect(g).connect(ctx.destination);
      o.start(t + i * 0.04); o.stop(t + i * 0.09);
    }
  },
  hold(ctx: AudioContext, t: number) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.value = 260;
    g.gain.value = 0.09;
    o.connect(g).connect(ctx.destination);
    o.start(t); o.frequency.linearRampToValueAtTime(180, t + 0.13); o.stop(t + 0.15);
  },
  gameover(ctx: AudioContext, t: number) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sawtooth';
    o.frequency.value = 110;
    g.gain.value = 0.13;
    o.connect(g).connect(ctx.destination);
    o.start(t); o.frequency.linearRampToValueAtTime(60, t + 0.5); g.gain.linearRampToValueAtTime(0, t + 0.5); o.stop(t + 0.5);
  },
};
const sound = new Sound();

// --- End Fantasy Sound System ---

// Herr der Ringe: Farben passend zu den Motiven
const COLORS: Record<PieceType, [string, string]> = {
  I: ['#d6e7ef', '#b7c9d6'], // Elbensilber: silbrig-blau
  O: ['#e7cfa3', '#b89c5a'], // Hobbit-Holz: warmes Holz
  T: ['#b78aff', '#8053d6'], // Zauberer-Amethyst: magisch-violett
  S: ['#7edc8a', '#3e7d4c'], // Waldläufer-Blatt: grün
  Z: ['#b84c3a', '#7a1e13'], // Ork-Eisen: rostrot
  J: ['#5b9cff', '#3864d8'], // Zwergenstein: steinblau
  L: ['#ffe08a', '#bfa13a'], // Rohan-Gold: goldgelb
};

function getElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`The game UI is incomplete: ${selector} not found.`);
  return element;
}

function get2dContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas rendering is unavailable.');
  return ctx;
}

const gameCanvas = getElement<HTMLCanvasElement>('#game-canvas');
const holdCanvas = getElement<HTMLCanvasElement>('#hold-canvas');
const nextCanvas = getElement<HTMLCanvasElement>('#next-canvas');
const overlay = getElement<HTMLDivElement>('#overlay');
const overlayKicker = getElement<HTMLSpanElement>('#overlay-kicker');
const overlayTitle = getElement<HTMLElement>('#overlay-title');
const overlayCopy = getElement<HTMLSpanElement>('#overlay-copy');
const overlayButton = getElement<HTMLButtonElement>('#overlay-button');
const scoreElement = getElement<HTMLElement>('#score');
const bestElement = getElement<HTMLElement>('#best');
const levelElement = getElement<HTMLElement>('#level');
const linesElement = getElement<HTMLElement>('#lines');
const holdStatus = getElement<HTMLElement>('#hold-status');
const levelNameElement = document.querySelector<HTMLElement>('#level-name');

const context = get2dContext(gameCanvas);
const holdContext = get2dContext(holdCanvas);
const nextContext = get2dContext(nextCanvas);

let board = createBoard();
let bag: PieceType[] = [];
let upcoming: PieceType[] = [];
let active = createPiece(drawFromBag());
let held: PieceType | null = null;
let canHold = true;
let score = 0;
let lines = 0;
let level = 1;
let best = readBest();
let paused = false;
let gameOver = false;
let lastDrop = 0;
let animationFrame = 0;

function collision(piece: Piece, dx = 0, dy = 0, matrix = piece.matrix): boolean {
  return hasCollision(board, piece, dx, dy, matrix);
}

function drawFromBag(): PieceType {
  if (bag.length === 0) bag.push(...shuffle(PIECE_TYPES));
  return bag.pop()!;
}

function fillUpcoming(): void {
  while (upcoming.length < 6) upcoming.push(drawFromBag());
}

function spawnNext(): void {
  fillUpcoming();
  active = createPiece(upcoming.shift()!);
  fillUpcoming();
  canHold = true;
  holdStatus.textContent = 'SAVE FOR LATER';
  if (collision(active)) finishGame();
}

function rotateActive(): void {
  if (paused || gameOver) return;
  const rotated = rotateWithKicks(board, active);
  if (rotated) {
    active = rotated;
    sound.play('rotate');
  }
}

function move(dx: number, dy: number): boolean {
  if (paused || gameOver || collision(active, dx, dy)) return false;
  active.x += dx;
  active.y += dy;
  if (dy > 0) score += 1;
  sound.play('move');
  return true;
}

function holdPiece(): void {
  if (paused || gameOver || !canHold) return;
  const currentType = active.type;
  if (held) {
    active = createPiece(held);
    held = currentType;
    if (collision(active)) finishGame();
  } else {
    held = currentType;
    spawnNext();
  }
  canHold = false;
  holdStatus.textContent = 'HOLD USED';
  sound.play('hold');
}

function hardDrop(): void {
  if (paused || gameOver) return;
  const distance = dropDistance(board, active);
  active.y += distance;
  score += distance * 2;
  sound.play('drop');
  lockPiece();
}

// Animation state for line-clear runes
let runeAnimations: { rows: { y: number, runes: string[] }[], time: number } | null = null;
const RUNE_ANIMATION_DURATION = 700;
const RUNE_CHARS = [
  'ᚠ','ᚢ','ᚦ','ᚨ','ᚱ','ᚲ','ᚷ','ᚹ','ᚺ','ᚾ','ᛁ','ᛃ','ᛇ','ᛈ','ᛉ','ᛋ','ᛏ','ᛒ','ᛖ','ᛗ','ᛚ','ᛜ','ᛟ','ᛞ','ᚪ','ᚫ','ᚣ','ᛡ','ᛠ'
];
function randomRunes(length: number): string[] {
  return Array.from({length}, () => RUNE_CHARS[Math.floor(Math.random()*RUNE_CHARS.length)]);
}

function lockPiece(): void {
  const result = clearLines(mergePiece(board, active));
  board = result.board;
  if (result.cleared > 0) {
    score += scoreForLines(result.cleared, level);
    lines += result.cleared;
    level = levelForLines(lines);
    const clearedRows: number[] = [];
    for (let y = 0; y < result.cleared; y++) clearedRows.push(y);
    runeAnimations = {
      rows: clearedRows.map(y => ({ y, runes: randomRunes(COLUMNS) })),
      time: performance.now()
    };
    sound.play('clear');
  }
  updateStats();
  spawnNext();
}

function finishGame(): void {
  gameOver = true;
  best = Math.max(best, score);
  try { localStorage.setItem('vector-blocks-best', String(best)); } catch { /* Storage can be unavailable in private browsing. */ }
  sound.play('gameover');
  showOverlay('REISE BEENDET', 'Die Gemeinschaft ruht.', 'Doch das Abenteuer geht weiter. Wage einen neuen Versuch!', 'NOCHMALS WAGEN', restart);
  updateStats();
}

function readBest(): number {
  try {
    const saved = Number(localStorage.getItem('vector-blocks-best'));
    return Number.isFinite(saved) ? saved : 0;
  } catch {
    return 0;
  }
}

function updateStats(): void {
  scoreElement.textContent = String(score).padStart(6, '0');
  bestElement.textContent = String(best).padStart(6, '0');
  levelElement.textContent = String(level).padStart(2, '0');
  linesElement.textContent = String(lines).padStart(2, '0');
  if (levelNameElement) {
    const journey = journeyLevel(level);
    levelNameElement.textContent = journey.name;
    levelNameElement.style.color = journey.accent;
  }
}

function showOverlay(kicker: string, title: string, copy: string, buttonText: string, action: () => void): void {
  overlayKicker.textContent = kicker;
  overlayTitle.textContent = title;
  overlayCopy.textContent = copy;
  overlayButton.innerHTML = `${buttonText} <span>→</span>`;
  overlayButton.onclick = action;
  overlay.hidden = false;
  overlayTitle.style.fontFamily = "var(--rune), var(--mono), serif";
  // Show journey location in overlay kicker if in-game
  if (!gameOver && !paused && levelNameElement) {
    overlayKicker.textContent = journeyLevel(level).name;
    overlayKicker.style.color = journeyLevel(level).accent;
  }
}

function togglePause(): void {
  if (gameOver) return;
  paused = !paused;
  if (paused) showOverlay('RUHEPAUSE', 'Raste am Wegesrand.', 'Deine Steine warten auf dich.', 'WEITERSPIELEN', togglePause);
  else overlay.hidden = true;
  lastDrop = performance.now();
}

function restart(): void {
  board = createBoard();
  bag = [];
  upcoming = [];
  held = null;
  canHold = true;
  score = 0;
  lines = 0;
  level = 1;
  paused = false;
  gameOver = false;
  active = createPiece(drawFromBag());
  fillUpcoming();
  overlay.hidden = true;
  holdStatus.textContent = 'SAVE FOR LATER';
  lastDrop = performance.now();
  updateStats();
}

function paintBlock(ctx: CanvasRenderingContext2D, type: PieceType, x: number, y: number, size: number): void {
  const [light, dark] = COLORS[type];
  const inset = Math.max(1, size * 0.045);
  const gradient = ctx.createLinearGradient(x, y, x + size, y + size);
  gradient.addColorStop(0, light);
  gradient.addColorStop(1, dark);
  ctx.fillStyle = gradient;
  ctx.fillRect(x + inset, y + inset, size - inset * 2, size - inset * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  ctx.fillRect(x + inset * 2, y + inset * 2, size - inset * 4, Math.max(1, size * 0.08));
  ctx.fillStyle = 'rgba(8,12,22,0.16)';
  ctx.fillRect(x + inset * 2, y + size - inset * 3, size - inset * 4, Math.max(1, size * 0.06));
}

function drawBoard(): void {
  context.clearRect(0, 0, gameCanvas.width, gameCanvas.height);
  context.fillStyle = '#0c101a';
  context.fillRect(0, 0, gameCanvas.width, gameCanvas.height);

  context.strokeStyle = 'rgba(145, 163, 194, 0.075)';
  context.lineWidth = 1;
  for (let x = 0; x <= COLUMNS; x++) {
    context.beginPath(); context.moveTo(x * CELL + 0.5, 0); context.lineTo(x * CELL + 0.5, gameCanvas.height); context.stroke();
  }
  for (let y = 0; y <= ROWS; y++) {
    context.beginPath(); context.moveTo(0, y * CELL + 0.5); context.lineTo(gameCanvas.width, y * CELL + 0.5); context.stroke();
  }

  board.forEach((row, y) => row.forEach((type, x) => { if (type) paintBlock(context, type, x * CELL, y * CELL, CELL); }));

  // Runes animation overlay
  if (runeAnimations) {
    const now = performance.now();
    const elapsed = now - runeAnimations.time;
    if (elapsed < RUNE_ANIMATION_DURATION) {
      const alpha = 1 - elapsed / RUNE_ANIMATION_DURATION;
      for (const row of runeAnimations.rows) {
        drawRunesRow(context, row.y, alpha, row.runes);
      }
    } else {
      runeAnimations = null;
    }
  }

  if (!gameOver) {
    const ghostY = active.y + dropDistance(board, active);
    active.matrix.forEach((row, y) => row.forEach((value, x) => {
      if (!value || ghostY + y < 0) return;
      const px = (active.x + x) * CELL;
      const py = (ghostY + y) * CELL;
      context.strokeStyle = 'rgba(190, 204, 229, 0.32)';
      context.lineWidth = 1;
      context.strokeRect(px + 3.5, py + 3.5, CELL - 7, CELL - 7);
    }));
    active.matrix.forEach((row, y) => row.forEach((value, x) => {
      if (value) paintBlock(context, active.type, (active.x + x) * CELL, (active.y + y) * CELL, CELL);
    }));
  }
}

// Draw glowing runes across a cleared row
type DrawCtx = CanvasRenderingContext2D;
function drawRunesRow(ctx: DrawCtx, row: number, alpha: number, runes: string[]) {
  ctx.save();
  ctx.globalAlpha = 0.55 * alpha;
  ctx.font = `bold 22px var(--rune), var(--mono), serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const y = row * CELL + CELL / 2;
  for (let x = 0; x < COLUMNS; x++) {
    const px = x * CELL + CELL / 2;
    ctx.shadowColor = '#ffe08a';
    ctx.shadowBlur = 12;
    ctx.fillStyle = '#ffe08a';
    ctx.fillText(runes[x], px, y);
  }
  ctx.restore();
}

import { PIECE_LORE } from './game';

function drawPreview(ctx: CanvasRenderingContext2D, types: (PieceType | null)[], slots: number): void {
  const width = ctx.canvas.width;
  const height = ctx.canvas.height;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#111622';
  ctx.fillRect(0, 0, width, height);
  const slotHeight = height / slots;

  types.slice(0, slots).forEach((type, index) => {
    if (!type) return;
    const matrix = SHAPES[type];
    const tile = Math.min(20, (width - 28) / Math.max(matrix[0].length, matrix.length));
    const shapeWidth = matrix[0].length * tile;
    const shapeHeight = matrix.length * tile;
    const startX = (width - shapeWidth) / 2;
    const startY = index * slotHeight + (slotHeight - shapeHeight) / 2;
    matrix.forEach((row, y) => row.forEach((value, x) => {
      if (value) paintBlock(ctx, type, startX + x * tile, startY + y * tile, tile);
    }));
    // Fantasy-Lore-Label unter jedem Stein
    ctx.font = '9px var(--rune), var(--mono), serif';
    ctx.fillStyle = '#bfa76a';
    ctx.textAlign = 'center';
    ctx.fillText(PIECE_LORE[type], width / 2, startY + shapeHeight + 13);
    if (index > 0) {
      ctx.strokeStyle = 'rgba(145, 163, 194, 0.09)';
      ctx.beginPath(); ctx.moveTo(14, index * slotHeight); ctx.lineTo(width - 14, index * slotHeight); ctx.stroke();
    }
  });
}

function render(time: number): void {
  if (!paused && !gameOver) {
    if (time - lastDrop >= dropInterval(level)) {
      if (!move(0, 1)) lockPiece();
      lastDrop = time;
    }
  }
  drawBoard();
  drawPreview(holdContext, [held], 1);
  drawPreview(nextContext, upcoming.slice(0, 5), 5);
  // Keep animating runes overlay if active
  if (runeAnimations) animationFrame = requestAnimationFrame(render);
  else animationFrame = requestAnimationFrame(render);
}

function handleKey(event: KeyboardEvent): void {
  const key = event.key.toLowerCase();
  if (['arrowleft', 'arrowright', 'arrowdown', 'arrowup', ' '].includes(key)) event.preventDefault();
  if (key === 'p' || key === 'escape') { togglePause(); return; }
  if (paused || gameOver) {
    if (key === 'enter' && gameOver) restart();
    return;
  }
  switch (key) {
    case 'arrowleft': case 'a': move(-1, 0); break;
    case 'arrowright': case 'd': move(1, 0); break;
    case 'arrowdown': case 's': move(0, 1); break;
    case 'arrowup': case 'x': case 'w': rotateActive(); break;
    case ' ': hardDrop(); break;
    case 'c': case 'shift': holdPiece(); break;
  }
}

window.addEventListener('keydown', handleKey);
document.querySelector('#restart-button')?.addEventListener('click', restart);
document.querySelector('[data-action="left"]')?.addEventListener('click', () => move(-1, 0));
document.querySelector('[data-action="right"]')?.addEventListener('click', () => move(1, 0));
document.querySelector('[data-action="down"]')?.addEventListener('click', () => move(0, 1));
document.querySelector('[data-action="rotate"]')?.addEventListener('click', rotateActive);
document.querySelector('[data-action="drop"]')?.addEventListener('click', hardDrop);
document.querySelector('[data-action="hold"]')?.addEventListener('click', holdPiece);

// Mute button logic
const muteButton = document.querySelector<HTMLButtonElement>('#mute-button');
if (muteButton) {
  muteButton.onclick = () => {
    const muted = sound.toggleMute();
    muteButton.textContent = muted ? '🔇 Unmute' : '🔊 Mute';
  };
  muteButton.textContent = sound.isMuted() ? '🔇 Unmute' : '🔊 Mute';
}

updateStats();
fillUpcoming();
lastDrop = performance.now();
animationFrame = requestAnimationFrame(render);

window.addEventListener('pagehide', () => cancelAnimationFrame(animationFrame));
