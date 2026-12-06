// scene.js — paints the keeper's hut: dusk sky through the window, the sea and the
// lighthouse beyond it, wooden walls and floor, the wall map, the table with its
// brass lantern, and the sea chest. All art is drawn in code; nothing is loaded.

import { VIEW_W, VIEW_H } from './state.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function woodGradient(ctx, x, y, w, h, base, dark) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, base);
  g.addColorStop(1, dark);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

function drawSkyAndSea(ctx, now, lit) {
  // Dusk sky seen through the window: orange low sun, violet above.
  const sky = ctx.createLinearGradient(0, 46, 0, 392);
  sky.addColorStop(0, '#3b2a63');
  sky.addColorStop(0.45, '#7a3d6e');
  sky.addColorStop(0.75, '#e2703a');
  sky.addColorStop(1, '#f7a94b');
  ctx.fillStyle = sky;
  ctx.fillRect(962, 62, 274, 314);

  // First stars pricking the violet upper sky.
  ctx.fillStyle = 'rgba(255, 240, 200, 0.8)';
  for (const [sx, sy, sr] of [[990, 84, 1.6], [1040, 96, 1.2], [1108, 78, 1.8], [1170, 104, 1.2], [1216, 88, 1.5], [1014, 122, 1.1]]) {
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Low sun, half-sunk.
  const sun = ctx.createRadialGradient(1080, 300, 4, 1080, 300, 70);  sun.addColorStop(0, 'rgba(255, 214, 130, 0.95)');
  sun.addColorStop(0.4, 'rgba(255, 160, 80, 0.55)');
  sun.addColorStop(1, 'rgba(255, 160, 80, 0)');
  ctx.fillStyle = sun;
  ctx.fillRect(1000, 220, 160, 160);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(1080, 302, 26, 0, Math.PI * 2);
  ctx.fill();

  // Sea band with slow wave lines.
  const sea = ctx.createLinearGradient(0, 296, 0, 376);
  sea.addColorStop(0, '#b45a3c');
  sea.addColorStop(0.5, '#4a2c5e');
  sea.addColorStop(1, '#241a44');
  ctx.fillStyle = sea;
  ctx.fillRect(962, 296, 274, 80);
  ctx.strokeStyle = 'rgba(255, 190, 120, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const y = 312 + i * 16;
    const wob = Math.sin(now / 900 + i * 1.7) * 6;
    ctx.beginPath();
    ctx.moveTo(966, y);
    ctx.quadraticCurveTo(1060 + wob, y - 5, 1130, y);
    ctx.quadraticCurveTo(1190 - wob, y + 5, 1232, y);
    ctx.stroke();
  }

  // Lighthouse on the point, dark against the sunset — until it shines.
  ctx.fillStyle = '#1c1233';
  ctx.beginPath();
  ctx.moveTo(1188, 296);
  ctx.lineTo(1196, 190);
  ctx.lineTo(1212, 190);
  ctx.lineTo(1220, 296);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = lit ? '#ffe9a8' : '#241a44';
  ctx.fillRect(1194, 172, 20, 18);
  ctx.fillStyle = '#1c1233';
  ctx.beginPath();
  ctx.moveTo(1192, 172);
  ctx.lineTo(1204, 158);
  ctx.lineTo(1216, 172);
  ctx.closePath();
  ctx.fill();
  // Stripes on the tower.
  ctx.fillStyle = 'rgba(247, 169, 75, 0.5)';
  ctx.fillRect(1191, 236, 26, 12);
  ctx.fillRect(1193, 268, 22, 10);

  if (lit) {
    // The sweeping beam: two cones from the lamp room.
    const sweep = (now / 2600) % (Math.PI * 2);
    const bx = 1204;
    const by = 181;
    for (const dir of [sweep, sweep + Math.PI]) {
      const g = ctx.createLinearGradient(bx, by, bx + Math.cos(dir) * 260, by + Math.sin(dir) * 60);
      g.addColorStop(0, 'rgba(255, 233, 168, 0.75)');
      g.addColorStop(1, 'rgba(255, 233, 168, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(bx, by - 6);
      ctx.lineTo(bx + Math.cos(dir) * 260, by + Math.sin(dir) * 60 - 26);
      ctx.lineTo(bx + Math.cos(dir) * 260, by + Math.sin(dir) * 60 + 26);
      ctx.lineTo(bx, by + 6);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255, 233, 168, 0.9)';
    ctx.beginPath();
    ctx.arc(1204, 181, 7, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawWindow(ctx, now, lit) {
  drawSkyAndSea(ctx, now, lit);
  // Wooden frame and crossbars.
  ctx.fillStyle = '#4a2f1d';
  ctx.fillRect(946, 46, 306, 16);
  ctx.fillRect(946, 376, 306, 16);
  ctx.fillRect(946, 46, 16, 346);
  ctx.fillRect(1236, 46, 16, 346);
  ctx.fillRect(1094, 62, 10, 314);
  ctx.fillRect(962, 214, 274, 10);
  ctx.fillStyle = '#5d3a22';
  ctx.fillRect(946, 46, 306, 5);
  // Sill with the geranium pot.
  ctx.fillStyle = '#5d3a22';
  ctx.fillRect(936, 392, 326, 14);
  ctx.fillStyle = '#8a4b2d';
  ctx.beginPath();
  ctx.moveTo(1000, 392);
  ctx.lineTo(1044, 392);
  ctx.lineTo(1038, 360);
  ctx.lineTo(1006, 360);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3f7a3a';
  ctx.beginPath();
  ctx.arc(1022, 352, 14, 0, Math.PI * 2);
  ctx.arc(1008, 358, 10, 0, Math.PI * 2);
  ctx.arc(1036, 358, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c65b7c';
  ctx.beginPath();
  ctx.arc(1014, 346, 5, 0, Math.PI * 2);
  ctx.arc(1030, 344, 5, 0, Math.PI * 2);
  ctx.arc(1022, 338, 5, 0, Math.PI * 2);
  ctx.fill();
}

function drawWallMap(ctx) {
  // A parchment map of the cape, pinned to the wall.
  ctx.save();
  ctx.translate(145, 180);
  ctx.rotate(-0.03);
  ctx.fillStyle = '#e8d5a4';
  ctx.fillRect(-85, -90, 170, 180);
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 3;
  ctx.strokeRect(-85, -90, 170, 180);
  ctx.fillStyle = '#7a9cc6';
  ctx.beginPath();
  ctx.moveTo(-70, 60);
  ctx.quadraticCurveTo(-20, 10, 30, 40);
  ctx.quadraticCurveTo(60, 60, 70, 90);
  ctx.lineTo(70, 90);
  ctx.lineTo(-70, 90);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c9a86a';
  ctx.beginPath();
  ctx.moveTo(-70, -70);
  ctx.quadraticCurveTo(0, -80, 70, -60);
  ctx.quadraticCurveTo(60, 10, 30, 40);
  ctx.quadraticCurveTo(-20, 10, -70, 60);
  ctx.closePath();
  ctx.fill();
  // The lighthouse mark and a dotted route.
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(38, -52, 4, 22);
  ctx.beginPath();
  ctx.moveTo(34, -52);
  ctx.lineTo(44, -52);
  ctx.lineTo(40, -62);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#7a3d2a';
  ctx.setLineDash([3, 5]);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(40, -30);
  ctx.quadraticCurveTo(0, 10, -50, 55);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#5a3a1a';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText('TANJUNG SENJA', -62, -72);
  ctx.font = '11px Georgia, serif';
  ctx.fillText('Mercusuar', 48, -40);
  ctx.restore();
}

function drawShelf(ctx) {
  ctx.fillStyle = '#4a2f1d';
  ctx.fillRect(268, 168, 170, 10);
  // Three jars: rope, oil, shells.
  ctx.fillStyle = '#6a8a9a';
  rr(ctx, 282, 128, 30, 40, 6);
  ctx.fill();
  ctx.fillStyle = '#8a6a4a';
  rr(ctx, 330, 122, 34, 46, 6);
  ctx.fill();
  ctx.fillStyle = '#c9a86a';
  rr(ctx, 384, 132, 30, 36, 6);
  ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(282, 122, 30, 8);
  ctx.fillRect(330, 116, 34, 8);
  ctx.fillRect(384, 126, 30, 8);
}

function drawTableAndLantern(ctx, now, lit) {
  // Table.
  woodGradient(ctx, 110, 430, 390, 22, '#7a5230', '#5d3a22');
  ctx.fillStyle = '#4a2f1d';
  ctx.fillRect(126, 452, 16, 108);
  ctx.fillRect(468, 452, 16, 108);
  ctx.fillStyle = '#6a4526';
  ctx.fillRect(110, 430, 390, 6);
  // A folded chart and a tin cup on the table.
  ctx.fillStyle = '#d8c49a';
  ctx.save();
  ctx.translate(430, 424);
  ctx.rotate(0.08);
  ctx.fillRect(-26, -14, 52, 28);
  ctx.restore();
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(408, 420);
  ctx.lineTo(452, 424);
  ctx.stroke();
  ctx.fillStyle = '#7a8a9a';
  ctx.beginPath();
  ctx.moveTo(180, 430);
  ctx.lineTo(200, 430);
  ctx.lineTo(196, 404);
  ctx.lineTo(184, 404);
  ctx.closePath();
  ctx.fill();

  // The brass lantern, the game's heart.
  const lx = 305;
  const baseY = 430;
  ctx.fillStyle = '#8a6a2a';
  ctx.beginPath();
  ctx.ellipse(lx, baseY, 34, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b08a2e';
  ctx.fillRect(lx - 26, baseY - 58, 52, 58);
  ctx.fillStyle = lit ? 'rgba(255, 220, 130, 0.95)' : 'rgba(60, 50, 70, 0.85)';
  ctx.fillRect(lx - 19, baseY - 52, 38, 46);
  ctx.strokeStyle = '#6a4a1a';
  ctx.lineWidth = 3;
  ctx.strokeRect(lx - 26, baseY - 58, 52, 58);
  ctx.beginPath();
  ctx.moveTo(lx - 26, baseY - 58);
  ctx.lineTo(lx - 18, baseY - 74);
  ctx.lineTo(lx + 18, baseY - 74);
  ctx.lineTo(lx + 26, baseY - 58);
  ctx.closePath();
  ctx.fillStyle = '#8a6a2a';
  ctx.fill();
  ctx.fillStyle = '#b08a2e';
  ctx.beginPath();
  ctx.arc(lx, baseY - 78, 5, 0, Math.PI * 2);
  ctx.fill();
  if (lit) {
    const flick = Math.sin(now / 130) * 2 + Math.sin(now / 47) * 1.5;
    const glow = ctx.createRadialGradient(lx, baseY - 30, 4, lx, baseY - 30, 120);
    glow.addColorStop(0, 'rgba(255, 210, 110, 0.5)');
    glow.addColorStop(1, 'rgba(255, 210, 110, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(lx - 120, baseY - 150, 240, 240);
    ctx.fillStyle = '#ffdf8a';
    ctx.beginPath();
    ctx.moveTo(lx, baseY - 52);
    ctx.quadraticCurveTo(lx - 9 + flick, baseY - 34, lx, baseY - 18);
    ctx.quadraticCurveTo(lx + 9 + flick, baseY - 34, lx, baseY - 52);
    ctx.fill();
    ctx.fillStyle = '#fff3c0';
    ctx.beginPath();
    ctx.ellipse(lx, baseY - 32, 4, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawChest(ctx, open) {
  const x = 892;
  const y = 498;
  const w = 268;
  const h = 148;
  // Body.
  woodGradient(ctx, x, y + 40, w, h - 40, '#6a4526', '#4a2f1d');
  ctx.fillStyle = '#4a2f1d';
  ctx.fillRect(x, y + 40, w, 10);
  // Brass bands.
  ctx.fillStyle = '#b08a2e';
  ctx.fillRect(x + 28, y + 40, 14, h - 40);
  ctx.fillRect(x + w - 42, y + 40, 14, h - 40);
  // Lid: closed dome, or swung open.
  if (open) {
    ctx.save();
    ctx.translate(x + 10, y + 42);
    ctx.rotate(-1.45);
    woodGradient(ctx, 0, -44, w - 20, 44, '#7a5230', '#5d3a22');
    ctx.fillStyle = '#b08a2e';
    ctx.fillRect(18, -44, 14, 44);
    ctx.fillRect(w - 52, -44, 14, 44);
    ctx.restore();
    // The empty dark inside, lens gone.
    ctx.fillStyle = '#1c1026';
    ctx.fillRect(x + 14, y + 40, w - 28, 18);
  } else {
    ctx.fillStyle = '#7a5230';
    ctx.beginPath();
    ctx.moveTo(x, y + 42);
    ctx.lineTo(x, y + 14);
    ctx.quadraticCurveTo(x + w / 2, y - 22, x + w, y + 14);
    ctx.lineTo(x + w, y + 42);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#4a2f1d';
    ctx.lineWidth = 2;
    ctx.stroke();
    // Brass lock.
    ctx.fillStyle = '#c9a227';
    rr(ctx, x + w / 2 - 16, y + 18, 32, 34, 5);
    ctx.fill();
    ctx.fillStyle = '#3a2a1a';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 36, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + w / 2 - 2, y + 36, 4, 10);
  }
}

export function drawScene(ctx, state, now) {
  const lit = state.lanternLit;
  // Back wall: warm planks in dusk shadow.
  woodGradient(ctx, 0, 0, VIEW_W, 470, '#3d2b4a', '#2c1e38');
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.lineWidth = 2;
  for (let y = 58; y < 470; y += 58) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(VIEW_W, y);
    ctx.stroke();
  }
  // Roof beam.
  ctx.fillStyle = '#241a30';
  ctx.fillRect(0, 0, VIEW_W, 26);
  ctx.fillStyle = '#3a2a4a';
  ctx.fillRect(0, 26, VIEW_W, 6);

  drawWindow(ctx, now, lit);
  drawWallMap(ctx);
  drawShelf(ctx);

  // Floor: wide planks catching the last light.
  woodGradient(ctx, 0, 470, VIEW_W, 250, '#5d4028', '#3d2817');
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
  for (let y = 510; y < VIEW_H; y += 46) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(VIEW_W, y);
    ctx.stroke();
  }
  // Warm light pool from the window.
  const pool = ctx.createLinearGradient(900, 470, 1280, 720);
  pool.addColorStop(0, 'rgba(247, 169, 75, 0.10)');
  pool.addColorStop(1, 'rgba(247, 169, 75, 0)');
  ctx.fillStyle = pool;
  ctx.fillRect(880, 470, 400, 250);

  // Rug where the cat sleeps, left of the inventory strip so the cat is never
  // hidden behind it.
  ctx.fillStyle = '#7a3d4e';
  ctx.beginPath();
  ctx.ellipse(400, 660, 150, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(400, 660, 132, 22, 0, 0, Math.PI * 2);
  ctx.stroke();

  drawTableAndLantern(ctx, now, lit);
  drawChest(ctx, state.chestOpen);

  // When the lantern burns, the whole hut glows a little warmer.
  if (lit) {
    const warm = ctx.createRadialGradient(305, 380, 20, 305, 380, 560);
    warm.addColorStop(0, 'rgba(255, 190, 90, 0.12)');
    warm.addColorStop(1, 'rgba(255, 190, 90, 0)');
    ctx.fillStyle = warm;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }
}
