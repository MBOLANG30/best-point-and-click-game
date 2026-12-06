// hotspots.js — the three usable hotspots: where they are, whether a point is inside
// one, and how they show themselves (a slow pulse ring plus a small name chip, so the
// player — and a screenshot shrunk to a thumbnail — can see at a glance what answers
// back). Characters are hit-tested here too, since they share the same cursor rules.

import { HOTSPOTS, CHARACTERS } from './state.js';

export function pointInShape(shape, px, py) {
  if (shape.kind === 'circle') {
    const dx = px - shape.x;
    const dy = py - shape.y;
    return dx * dx + dy * dy <= shape.r * shape.r;
  }
  return px >= shape.x && px <= shape.x + shape.w && py >= shape.y && py <= shape.y + shape.h;
}

export function hitAt(px, py) {
  for (const h of HOTSPOTS) {
    if (pointInShape(h.shape, px, py)) return { kind: 'hotspot', id: h.id, name: h.name };
  }
  for (const c of CHARACTERS) {
    if (pointInShape(c.shape, px, py)) return { kind: 'character', id: c.id, name: c.name };
  }
  return null;
}

export function focusList() {
  return [
    ...HOTSPOTS.map((h) => ({ kind: 'hotspot', id: h.id, name: h.name })),
    ...CHARACTERS.map((c) => ({ kind: 'character', id: c.id, name: c.name })),
  ];
}

function shapeCenter(shape) {
  if (shape.kind === 'circle') return { x: shape.x, y: shape.y, r: shape.r };
  return { x: shape.x + shape.w / 2, y: shape.y + shape.h / 2, r: Math.min(shape.w, shape.h) / 2 };
}

function drawChip(ctx, x, y, text, active) {
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(text).width + 22;
  const h = 26;
  ctx.fillStyle = active ? 'rgba(20, 12, 32, 0.92)' : 'rgba(20, 12, 32, 0.78)';
  ctx.strokeStyle = active ? '#ffd98a' : 'rgba(255, 217, 138, 0.55)';
  ctx.lineWidth = active ? 2 : 1.5;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe9b8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
}

export function drawHotspots(ctx, state, now, frozen) {
  const pulse = frozen ? 0.5 : (Math.sin(now / 500) + 1) / 2;
  for (const h of HOTSPOTS) {
    const c = shapeCenter(h.shape);
    const hovered = state.hover && state.hover.kind === 'hotspot' && state.hover.id === h.id;
    const focused = focusList()[state.focusIndex] &&
      focusList()[state.focusIndex].kind === 'hotspot' &&
      focusList()[state.focusIndex].id === h.id;
    const active = hovered || focused;

    // Pulse ring around the hotspot.
    const r = c.r + 6 + pulse * 6;
    ctx.strokeStyle = active
      ? 'rgba(255, 217, 138, 0.95)'
      : `rgba(255, 217, 138, ${0.35 + pulse * 0.3})`;
    ctx.lineWidth = active ? 3 : 2;
    ctx.setLineDash([8, 7]);
    ctx.beginPath();
    ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // A small dot at the hotspot's heart, so it reads even when shrunk.
    ctx.fillStyle = active ? '#ffd98a' : 'rgba(255, 217, 138, 0.75)';
    ctx.beginPath();
    ctx.arc(c.x, c.y, active ? 5 : 4, 0, Math.PI * 2);
    ctx.fill();

    drawChip(ctx, h.labelAt.x, h.labelAt.y, h.name, active);
  }
}
