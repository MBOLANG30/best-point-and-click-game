// render.js — one frame of the game, in order: the painted hut, the keeper and his
// cat, the hotspot glows and labels, the dialogue box, the inventory strip, the
// ending banner, and the hover name that follows the cursor. One job only: draw the
// state the other modules own.

import { VIEW_W, VIEW_H, TITLE } from './state.js';
import { drawScene } from './scene.js';
import { drawCharacters } from './characters.js';
import { drawHotspots } from './hotspots.js';
import { drawDialogue } from './dialogue.js';
import { drawInventory } from './inventory.js';

function drawEndingBanner(ctx, state, now, frozen) {
  if (!state.ending) return;
  // The lighthouse answers: a warm wash over the whole scene.
  const pulse = frozen ? 0.5 : (Math.sin(now / 600) + 1) / 2;
  ctx.fillStyle = `rgba(20, 10, 40, ${0.35 - pulse * 0.1})`;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.shadowColor = 'rgba(255, 190, 90, 0.9)';
  ctx.shadowBlur = 34;
  ctx.fillText('SENJA MENYALA', VIEW_W / 2, 150);
  ctx.shadowBlur = 0;
  ctx.font = 'italic 24px Georgia, serif';
  ctx.fillStyle = '#f2e8c8';
  ctx.fillText('Mercusuar kembali berjaga di tanjung.', VIEW_W / 2, 214);
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = 'rgba(242, 232, 200, 0.85)';
  ctx.fillText('Terima kasih sudah bermain — klik di mana saja untuk bermain lagi.', VIEW_W / 2, 258);
  if (state.foundMemory) {
    ctx.font = 'italic 18px Georgia, serif';
    ctx.fillStyle = '#ffd98a';
    ctx.fillText('Peta di dinding itu kini terasa lebih hidup.', VIEW_W / 2, 292);
  }
}

function drawHoverName(ctx, state, mouse) {
  if (!state.hover || mouse.x < 0) return;
  const label = state.hover.name;
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(label).width + 18;
  const x = Math.min(Math.max(mouse.x + 16, 8), VIEW_W - w - 8);
  const y = Math.min(mouse.y + 18, VIEW_H - 34);
  ctx.fillStyle = 'rgba(20, 12, 32, 0.9)';
  ctx.strokeStyle = 'rgba(255, 217, 138, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 26, 7);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe9b8';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 9, y + 14);
}

function drawTitle(ctx) {
  // A quiet title in the top-left corner, so the game names itself in every shot.
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = 'rgba(255, 233, 184, 0.85)';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText(TITLE, 24, 36);
  ctx.fillStyle = 'rgba(255, 233, 184, 0.5)';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText('Gubuk penjaga mercusuar — senja terakhir sebelum gelap', 24, 64);
}

export function drawFrame(ctx, state, mouse, now, frozen) {
  drawScene(ctx, state, now);
  drawCharacters(ctx, state, now);
  drawHotspots(ctx, state, now, frozen);
  drawDialogue(ctx, state);
  drawInventory(ctx, state);
  drawTitle(ctx);
  drawEndingBanner(ctx, state, now, frozen);
  drawHoverName(ctx, state, mouse);
}
