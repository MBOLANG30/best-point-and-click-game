// main.js — boots the game: fits the 1280x720 canvas to the window, runs the frame
// loop, and honours ?shot= presets so the maker can photograph exact story moments
// (cover, dialogue, puzzle, ending) with frozen animation. The presets only set the
// same state a player reaches by playing; the game is fully playable without them.

import { createState, STAGE } from './state.js';
import { attachInput } from './input.js';
import { drawFrame } from './render.js';
import { BAHAR_LINES, NARRATION } from './state.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = createState();
const mouse = attachInput(canvas, state);

function fitCanvas() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  canvas.style.width = `${Math.floor(1280 * scale)}px`;
  canvas.style.height = `${Math.floor(720 * scale)}px`;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

// ?shot=cover|dialogue|puzzle|ending — set up a story moment for a screenshot.
// Frozen time keeps the pulse rings and the beam identical on every capture.
const shot = new URLSearchParams(window.location.search).get('shot');
const frozen = shot !== null;

function applyShot(name) {
  if (name === 'cover') {
    // Mid-game: letter read, brass key in the tas, Pak Bahar speaking.
    state.stage = STAGE.KEY_FOUND;
    state.inventory = ['letter', 'key'];
    state.dialogue = { speaker: 'Pak Bahar', text: BAHAR_LINES[STAGE.KEY_FOUND] };
  } else if (name === 'dialogue') {
    state.stage = STAGE.DUSK;
    state.dialogue = { speaker: 'Pak Bahar', text: BAHAR_LINES[STAGE.DUSK] };
  } else if (name === 'puzzle') {
    // The chest stands open; the lens is found.
    state.stage = STAGE.LENS_FOUND;
    state.chestOpen = true;
    state.inventory = ['letter', 'lens'];
    state.dialogue = { speaker: 'Narasi', text: NARRATION.chestOpened };
  } else if (name === 'ending') {
    state.stage = STAGE.LIT;
    state.chestOpen = true;
    state.lanternLit = true;
    state.ending = true;
    state.foundMemory = true; // the ending shot shows the secret's last line.
    state.inventory = ['letter', 'matches'];
    state.dialogue = null;
  }
}
if (shot) applyShot(shot);

// Expose the state for play-testing from the console and from automation.
window.__game = { state, applyShot };

const FROZEN_NOW = 42000;
let start = performance.now();

function frame(now) {
  const t = frozen ? FROZEN_NOW : now - start;
  drawFrame(ctx, state, mouse, t, frozen);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
