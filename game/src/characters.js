// characters.js — draws the two living things in the hut: Pak Bahar, the old keeper,
// readable by silhouette (cap, grey beard, long blue coat), and his orange cat,
// curled on the rug with a tail that flicks when talked to.

function drawBahar(ctx, x, feetY, now, talking) {
  // Soft shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(x, feetY + 4, 52, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Long coat, deep sea-blue.
  ctx.fillStyle = '#2e4a6a';
  ctx.beginPath();
  ctx.moveTo(x - 44, feetY);
  ctx.lineTo(x - 30, feetY - 150);
  ctx.quadraticCurveTo(x, feetY - 168, x + 30, feetY - 150);
  ctx.lineTo(x + 44, feetY);
  ctx.closePath();
  ctx.fill();
  // Coat hem, waist belt and brass buttons.
  ctx.fillStyle = '#24384f';
  ctx.fillRect(x - 44, feetY - 14, 88, 14);
  ctx.fillStyle = '#1c2a3a';
  ctx.fillRect(x - 38, feetY - 96, 76, 10);
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(x - 6, feetY - 97, 12, 12);
  ctx.fillStyle = '#c9a227';
  for (const dy of [120, 96, 72]) {
    ctx.beginPath();
    ctx.arc(x, feetY - dy, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Arms: one rests on a walking stick.
  ctx.strokeStyle = '#2e4a6a';
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 26, feetY - 140);
  ctx.lineTo(x - 46, feetY - 84);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 26, feetY - 140);
  ctx.lineTo(x + 48, feetY - 92);
  ctx.stroke();
  // Walking stick.
  ctx.strokeStyle = '#6a4526';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x + 52, feetY - 96);
  ctx.lineTo(x + 56, feetY);
  ctx.stroke();
  ctx.fillStyle = '#b08a2e';
  ctx.beginPath();
  ctx.arc(x + 52, feetY - 98, 6, 0, Math.PI * 2);
  ctx.fill();
  // Hands.
  ctx.fillStyle = '#d8a878';
  ctx.beginPath();
  ctx.arc(x - 47, feetY - 82, 8, 0, Math.PI * 2);
  ctx.arc(x + 49, feetY - 90, 8, 0, Math.PI * 2);
  ctx.fill();

  // Head: weathered face, grey beard, kind eyes.
  ctx.fillStyle = '#d8a878';
  ctx.beginPath();
  ctx.arc(x, feetY - 182, 26, 0, Math.PI * 2);
  ctx.fill();
  // Grey beard.
  ctx.fillStyle = '#d8d8d8';
  ctx.beginPath();
  ctx.moveTo(x - 22, feetY - 176);
  ctx.quadraticCurveTo(x - 20, feetY - 138, x, feetY - 134);
  ctx.quadraticCurveTo(x + 20, feetY - 138, x + 22, feetY - 176);
  ctx.quadraticCurveTo(x, feetY - 162, x - 22, feetY - 176);
  ctx.closePath();
  ctx.fill();
  // Eyes and a talking mouth.
  ctx.fillStyle = '#241a30';
  ctx.beginPath();
  ctx.arc(x - 9, feetY - 186, 2.6, 0, Math.PI * 2);
  ctx.arc(x + 9, feetY - 186, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a5a3a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 14, feetY - 194);
  ctx.quadraticCurveTo(x - 9, feetY - 197, x - 4, feetY - 194);
  ctx.moveTo(x + 4, feetY - 194);
  ctx.quadraticCurveTo(x + 9, feetY - 197, x + 14, feetY - 194);
  ctx.stroke();
  const mouthOpen = talking ? 3 + Math.sin(now / 90) * 2 : 1.5;
  ctx.fillStyle = '#7a3a2a';
  ctx.beginPath();
  ctx.ellipse(x, feetY - 168, 5, Math.max(1.5, mouthOpen), 0, 0, Math.PI * 2);
  ctx.fill();
  // Keeper's cap.
  ctx.fillStyle = '#1f3247';
  ctx.beginPath();
  ctx.arc(x, feetY - 198, 27, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 27, feetY - 200, 54, 8);
  ctx.beginPath();
  ctx.ellipse(x, feetY - 196, 34, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(x, feetY - 206, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawCat(ctx, x, y, now, meows) {
  // Tail flicks for a while after being talked to.
  const flick = meows > 0 ? Math.sin(now / 90) * 14 : Math.sin(now / 700) * 4;
  // Tail.
  ctx.strokeStyle = '#c96a2e';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 38, y - 2);
  ctx.quadraticCurveTo(x - 62, y - 26, x - 52 + flick, y - 48);
  ctx.stroke();
  // Curled body.
  ctx.fillStyle = '#d8762f';
  ctx.beginPath();
  ctx.ellipse(x, y, 42, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  // Stripes.
  ctx.strokeStyle = '#a8541f';
  ctx.lineWidth = 3;
  for (const dx of [-24, -8, 8, 24]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y - 16);
    ctx.lineTo(x + dx + 4, y + 12);
    ctx.stroke();
  }
  // Head, tucked against the body.
  ctx.fillStyle = '#d8762f';
  ctx.beginPath();
  ctx.arc(x + 34, y - 12, 16, 0, Math.PI * 2);
  ctx.fill();
  // Ears.
  ctx.beginPath();
  ctx.moveTo(x + 22, y - 24);
  ctx.lineTo(x + 26, y - 36);
  ctx.lineTo(x + 32, y - 24);
  ctx.closePath();
  ctx.moveTo(x + 38, y - 26);
  ctx.lineTo(x + 44, y - 36);
  ctx.lineTo(x + 48, y - 24);
  ctx.closePath();
  ctx.fill();
  // Closed, sleeping eyes and a pink nose.
  ctx.strokeStyle = '#5a2a12';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 42, y - 14);
  ctx.lineTo(x + 47, y - 14);
  ctx.moveTo(x + 28, y - 16);
  ctx.lineTo(x + 33, y - 16);
  ctx.stroke();
  ctx.fillStyle = '#c65b7c';
  ctx.beginPath();
  ctx.moveTo(x + 48, y - 8);
  ctx.lineTo(x + 53, y - 8);
  ctx.lineTo(x + 50, y - 4);
  ctx.closePath();
  ctx.fill();
}

export function drawCharacters(ctx, state, now) {
  const talking = state.dialogue !== null && state.dialogue.speaker === 'Pak Bahar';
  // Bahar stands with his feet at y 560, so his head and shoulders stay visible
  // above the dialogue box when he speaks.
  drawBahar(ctx, 648, 560, now, talking);
  drawCat(ctx, 400, 668, now, state.catMeows);
}
