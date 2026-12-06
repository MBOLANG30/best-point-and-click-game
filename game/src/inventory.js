// inventory.js — the inventory strip along the bottom of the screen: every object
// the keeper carries, drawn as a small painted icon, plus empty slot outlines so the
// strip reads as an inventory even before it fills. Clicking an item selects it;
// clicking it again puts it away. One job only: show and pick items.

import { ITEMS, VIEW_W, INVENTORY_SLOTS } from './state.js';

const STRIP = { y: 652, h: 60, slot: 56, gap: 10 };

export function inventoryStripRect() {
  const count = INVENTORY_SLOTS; // the strip keeps its shape as items come and go.
  const w = count * STRIP.slot + (count - 1) * STRIP.gap;
  return { x: (VIEW_W - w) / 2, y: STRIP.y, w, h: STRIP.h };
}

export function itemSlotAt(state, px, py) {
  const rect = inventoryStripRect();
  if (py < rect.y || py > rect.y + rect.h) return -1;
  for (let i = 0; i < state.inventory.length; i++) {
    const sx = rect.x + i * (STRIP.slot + STRIP.gap);
    if (px >= sx && px <= sx + STRIP.slot) return i;
  }
  return -1;
}

function drawLetterIcon(ctx, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.06);
  ctx.fillStyle = '#f2e8c8';
  ctx.fillRect(-14, -10, 28, 20);
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-14, -10, 28, 20);
  ctx.beginPath();
  ctx.moveTo(-14, -10);
  ctx.lineTo(0, 2);
  ctx.lineTo(14, -10);
  ctx.stroke();
  ctx.fillStyle = '#c65b7c';
  ctx.beginPath();
  ctx.arc(0, 1, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawMatchesIcon(ctx, cx, cy) {
  ctx.fillStyle = '#7a3d2a';
  ctx.fillRect(cx - 13, cy - 9, 26, 18);
  ctx.fillStyle = '#e8d5a4';
  ctx.fillRect(cx - 13, cy - 9, 26, 6);
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 8, cy + 2);
  ctx.lineTo(cx + 2, cy + 2);
  ctx.moveTo(cx - 8, cy + 6);
  ctx.lineTo(cx + 6, cy + 6);
  ctx.stroke();
  ctx.fillStyle = '#f7a94b';
  ctx.beginPath();
  ctx.arc(cx + 9, cy + 4, 2.5, 0, Math.PI * 2);
  ctx.fill();
}

function drawKeyIcon(ctx, cx, cy) {
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx - 9, cy - 3, 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - 2, cy - 3);
  ctx.lineTo(cx + 12, cy - 3);
  ctx.moveTo(cx + 8, cy - 3);
  ctx.lineTo(cx + 8, cy + 5);
  ctx.moveTo(cx + 12, cy - 3);
  ctx.lineTo(cx + 12, cy + 5);
  ctx.stroke();
}

function drawLensIcon(ctx, cx, cy) {
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 11, 0, Math.PI * 2);
  ctx.stroke();
  const g = ctx.createRadialGradient(cx - 4, cy - 5, 1, cx, cy, 11);
  g.addColorStop(0, 'rgba(190, 220, 255, 0.95)');
  g.addColorStop(1, 'rgba(120, 160, 220, 0.55)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 6, cy - 2);
  ctx.lineTo(cx - 1, cy - 6);
  ctx.stroke();
}

const ICONS = { letter: drawLetterIcon, matches: drawMatchesIcon, key: drawKeyIcon, lens: drawLensIcon };

export function drawInventory(ctx, state) {
  const rect = inventoryStripRect();
  // Strip backing.
  ctx.fillStyle = 'rgba(16, 10, 26, 0.82)';
  ctx.beginPath();
  ctx.roundRect(rect.x - 14, rect.y - 6, rect.w + 28, rect.h + 12, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 217, 138, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(rect.x - 14, rect.y - 6, rect.w + 28, rect.h + 12, 12);
  ctx.stroke();

  for (let i = 0; i < INVENTORY_SLOTS; i++) {
    const sx = rect.x + i * (STRIP.slot + STRIP.gap);
    const sy = rect.y + 2;
    const itemId = state.inventory[i];
    const selected = itemId && state.selectedItem === itemId;
    ctx.fillStyle = selected ? 'rgba(255, 217, 138, 0.28)' : 'rgba(255, 235, 200, 0.07)';
    ctx.strokeStyle = selected ? '#ffd98a' : 'rgba(255, 235, 200, 0.35)';
    ctx.lineWidth = selected ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.roundRect(sx, sy, STRIP.slot, STRIP.slot, 8);
    ctx.fill();
    ctx.stroke();
    if (itemId) {
      ICONS[itemId](ctx, sx + STRIP.slot / 2, sy + STRIP.slot / 2 - 2);
      // Tiny name under the icon.
      ctx.fillStyle = selected ? '#ffe9b8' : 'rgba(255, 233, 184, 0.75)';
      ctx.font = '10px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      const name = ITEMS[itemId].name.split(' ')[0];
      ctx.fillText(name, sx + STRIP.slot / 2, sy + STRIP.slot - 3);
    }
  }

  // Label for the strip, on its right so it never sits under the cat's rug.
  ctx.fillStyle = 'rgba(255, 233, 184, 0.6)';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Tas Penjaga', rect.x + rect.w + 14, rect.y + rect.h / 2);
}
