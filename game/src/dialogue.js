// dialogue.js — the dialogue box: a parchment panel above the inventory strip with
// the speaker's name and their line, word-wrapped, plus a "click to continue" hint.
// One job only: show a line and lay it out. The puzzle module decides which line.

import { VIEW_W } from './state.js';

const BOX = { x: 40, y: 468, w: 900, h: 168 };

export function dialogueBoxRect() {
  return { ...BOX };
}

export function dialogueOpen(state) {
  return state.dialogue !== null;
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line !== '') lines.push(line);
  return lines;
}

export function drawDialogue(ctx, state) {
  if (!state.dialogue) return;
  const { speaker, text } = state.dialogue;
  const { x, y, w, h } = BOX;

  // Panel with a soft shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.roundRect(x + 5, y + 6, w, h, 12);
  ctx.fill();
  ctx.fillStyle = '#efe3c2';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(138, 106, 58, 0.4)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x + 8, y + 8, w - 16, h - 16, 8);
  ctx.stroke();

  // Speaker name in a small brass tag.
  ctx.font = 'bold 17px Georgia, serif';
  const nameW = ctx.measureText(speaker).width + 28;
  ctx.fillStyle = '#2e4a6a';
  ctx.beginPath();
  ctx.roundRect(x + 18, y - 16, nameW, 30, 8);
  ctx.fill();
  ctx.fillStyle = '#ffe9b8';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(speaker, x + 32, y + 1);

  // The line itself, wrapped to the panel. Long lines (the letter) get a smaller
  // face so all four wrapped lines still fit inside the box.
  ctx.fillStyle = '#2a1e12';
  ctx.font = text.length > 140 ? '18px Georgia, serif' : '20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  const lines = wrapText(ctx, text, w - 56);
  lines.slice(0, 4).forEach((ln, i) => {
    ctx.fillText(ln, x + 28, y + 34 + i * 28);
  });

  // Continue hint.
  ctx.fillStyle = 'rgba(42, 30, 18, 0.55)';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillText('klik untuk lanjut ▸', x + w - 18, y + h - 12);
}
