// puzzle.js — the story's rules: what each click does, in which stage, and how Pak
// Bahar remembers it. The puzzle is solved from the story, never by combining
// everything with everything: the letter names the key's hiding place, the key opens
// the chest, the lens belongs to the keeper, and only then does the lantern light.

import { STAGE, BAHAR_LINES, LETTER_TEXT, NARRATION, MEMORY_TEXT, MEMORY_TEXT_AGAIN } from './state.js';
import { playPickup, playUnlock, playBell, playMeow, playSelect } from './audio.js';

function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}

function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

function removeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

export function readLetter(state) {
  if (state.stage === STAGE.DUSK) {
    say(state, 'Surat Terlipat', LETTER_TEXT);
    state.stage = STAGE.LETTER_READ;
    playPickup();
  } else {
    say(state, 'Surat Terlipat', LETTER_TEXT);
  }
  state.moves++;
}

export function talkToBahar(state) {
  if (state.stage === STAGE.LENS_FOUND && state.inventory.includes('lens')) {
    // Giving the lens is the keeper's turning point: he remembers his father.
    removeItem(state, 'lens');
    state.stage = STAGE.LENS_GIVEN;
    say(state, 'Pak Bahar', BAHAR_LINES[STAGE.LENS_FOUND]);
    playUnlock();
  } else {
    say(state, 'Pak Bahar', BAHAR_LINES[state.stage]);
  }
  state.moves++;
}

export function petCat(state) {
  state.catMeows++;
  say(state, 'Si Kucing', NARRATION.cat);
  playMeow();
  state.moves++;
}

// The wall map hides a memory: it is not a hotspot (no ring, no label), just a
// quiet corner for a curious player. Finding it changes the ending's last line.
export function examineMap(state) {
  if (state.foundMemory) {
    say(state, 'Kenangan', MEMORY_TEXT_AGAIN);
  } else {
    state.foundMemory = true;
    say(state, 'Kenangan', MEMORY_TEXT);
    playPickup();
  }
  state.moves++;
}

export function useWindow(state) {
  if (state.stage === STAGE.DUSK) {
    say(state, 'Narasi', NARRATION.windowBeforeLetter);
  } else if (state.stage === STAGE.LETTER_READ) {
    addItem(state, 'key');
    state.stage = STAGE.KEY_FOUND;
    say(state, 'Narasi', NARRATION.windowKeyFound);
    playPickup();
  } else if (state.lanternLit) {
    say(state, 'Narasi', 'Mercusuar itu kini menyala — cahayanya menyapu laut seperti dulu.');
  } else {
    say(state, 'Narasi', 'Di luar jendela, laut menunggu lentera menyala. Pot geranium itu sudah kosong.');
  }
  state.moves++;
}

export function useChest(state) {
  if (state.chestOpen) {
    say(state, 'Narasi', NARRATION.chestEmpty);
    state.moves++;
    return;
  }
  if (state.selectedItem === 'key') {
    state.chestOpen = true;
    removeItem(state, 'key');
    addItem(state, 'lens');
    state.stage = STAGE.LENS_FOUND;
    say(state, 'Narasi', NARRATION.chestOpened);
    playUnlock();
  } else if (state.inventory.includes('key')) {
    say(state, 'Narasi', 'Kunci itu ada di tasku — pilih dulu kunci di tas, lalu klik peti.');
  } else {
    say(state, 'Narasi', NARRATION.chestLocked);
  }
  state.moves++;
}

export function useLantern(state) {
  if (state.lanternLit) {
    say(state, 'Narasi', NARRATION.lanternLit);
    state.moves++;
    return;
  }
  if (state.stage === STAGE.LENS_GIVEN) {
    state.lanternLit = true;
    state.stage = STAGE.LIT;
    state.ending = true;
    say(state, 'Narasi', NARRATION.lanternLit);
    playBell();
  } else if (state.selectedItem === 'matches') {
    say(state, 'Narasi', NARRATION.useMatchesOnLantern);
  } else if (state.stage >= STAGE.LENS_FOUND && state.stage < STAGE.LENS_GIVEN) {
    say(state, 'Narasi', 'Berikan lensa itu pada Pak Bahar dulu — ia yang tahu cara memasangnya.');
  } else {
    say(state, 'Narasi', NARRATION.lanternNeedsLens);
  }
  state.moves++;
}

export function useHotspot(state, id) {
  if (id === 'window') useWindow(state);
  else if (id === 'chest') useChest(state);
  else if (id === 'lantern') useLantern(state);
}

export function useCharacter(state, id) {
  if (id === 'bahar') talkToBahar(state);
  else if (id === 'cat') petCat(state);
}

export function selectInventoryItem(state, index) {
  const id = state.inventory[index];
  if (!id) return;
  if (id === 'letter') {
    readLetter(state);
    return;
  }
  state.selectedItem = state.selectedItem === id ? null : id;
  // Selecting an item shows only the brass ring around its slot — no dialogue
  // box, so the player can use it on a hotspot with the very next click instead
  // of first dismissing a narration line.
  if (state.selectedItem) playSelect();
  state.moves++;
}
