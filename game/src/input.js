// input.js — mouse and keyboard: where the pointer is in game coordinates, what it
// hovers, Tab cycling through hotspots and characters, Enter to use, Esc to close
// dialogue, number keys to pick inventory items. One job only: turn raw events into
// game actions. The canvas keeps a pointer cursor over anything that answers back.

import { hitAt, focusList } from './hotspots.js';
import { itemSlotAt } from './inventory.js';
import { dialogueBoxRect } from './dialogue.js';
import { useHotspot, useCharacter, selectInventoryItem, examineMap } from './puzzle.js';
import { playClick, unlockAudio } from './audio.js';

export function toGameCoords(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
}

function activateTarget(state, target) {
  if (!target) return;
  playClick();
  if (target.kind === 'hotspot') useHotspot(state, target.id);
  else useCharacter(state, target.id);
}

export function attachInput(canvas, state) {
  const mouse = { x: -1, y: -1 };

  canvas.addEventListener('pointermove', (e) => {
    const p = toGameCoords(canvas, e.clientX, e.clientY);
    mouse.x = p.x;
    mouse.y = p.y;
    state.hover = hitAt(p.x, p.y);
    canvas.style.cursor = state.hover ? 'pointer' : 'default';
  });

  canvas.addEventListener('pointerleave', () => {
    state.hover = null;
    canvas.style.cursor = 'default';
  });

  canvas.addEventListener('pointerdown', (e) => {
    unlockAudio();
    const p = toGameCoords(canvas, e.clientX, e.clientY);
    mouse.x = p.x;
    mouse.y = p.y;

    // The ending screen restarts on any click.
    if (state.ending && state.dialogue === null) {
      window.location.reload();
      return;
    }

    // A click anywhere closes an open dialogue first.
    if (state.dialogue) {
      const box = dialogueBoxRect();
      const inside = p.x >= box.x && p.x <= box.x + box.w && p.y >= box.y && p.y <= box.y + box.h;
      if (!inside) {
        state.dialogue = null;
        return;
      }
      // Clicking the box itself also closes it.
      state.dialogue = null;
      return;
    }

    // Inventory first: the strip sits at the bottom.
    const slot = itemSlotAt(state, p.x, p.y);
    if (slot >= 0) {
      playClick();
      selectInventoryItem(state, slot);
      return;
    }

    const target = hitAt(p.x, p.y);
    activateTarget(state, target);
    // The wall map hides a memory for curious players: no ring, no label, just
    // a quiet corner worth clicking (x 60..230, y 90..270).
    if (!target && p.x >= 60 && p.x <= 230 && p.y >= 90 && p.y <= 270) {
      playClick();
      examineMap(state);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      state.dialogue = null;
      state.selectedItem = null;
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const list = focusList();
      state.focusIndex = (state.focusIndex + (e.shiftKey ? list.length - 1 : 1)) % list.length;
      state.hover = list[state.focusIndex];
      return;
    }
    if (e.key === 'Enter') {
      const target = focusList()[state.focusIndex];
      if (state.dialogue) {
        state.dialogue = null;
        return;
      }
      activateTarget(state, target);
      return;
    }
    if (e.key >= '1' && e.key <= '4') {
      const idx = Number(e.key) - 1;
      if (state.inventory[idx]) {
        playClick();
        selectInventoryItem(state, idx);
      }
    }
  });

  return mouse;
}
