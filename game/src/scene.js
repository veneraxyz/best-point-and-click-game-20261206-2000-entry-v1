// scene.js — paints the clockmaker's attic workshop on the canvas.
// Every brush stroke is drawn here in code: wood, moonlight, brass and cloth.
// The picture changes with the game state: the owl clock ticks once it is
// oiled, the drawer swings open once it is unlocked, the lantern burns
// brighter once the morning returns.

export function drawScene(ctx, state, t) {
  const W = 1280, H = 720;
  ctx.clearRect(0, 0, W, H);

  drawWall(ctx, W, H);
  drawWindow(ctx, state);
  drawShelf(ctx, state, t);
  drawOwlClock(ctx, state, t);
  drawWorkbench(ctx, state);
  drawMara(ctx, state, t);
  drawFloor(ctx, W, H);
  drawVignette(ctx, W, H);
  // Once the owl wakes, the whole room warms: morning light, not just the clock.
  if (state.clockOiled) {
    const warm = ctx.createRadialGradient(640, 300, 100, 640, 360, 850);
    warm.addColorStop(0, 'rgba(255, 206, 110, 0.12)');
    warm.addColorStop(1, 'rgba(255, 206, 110, 0)');
    ctx.fillStyle = warm;
    ctx.fillRect(0, 0, W, H);
    drawChimeRings(ctx, state);
  }
}

// --- the chime: golden rings that roll out of the clock when it wakes ------

function drawChimeRings(ctx, state) {
  if (!state.clockChimeAt) return;
  const age = Date.now() - state.clockChimeAt;
  if (age > 2600) return;
  for (let i = 0; i < 3; i++) {
    const start = i * 450;
    if (age < start) continue;
    const p = (age - start) / 2200;
    if (p > 1) continue;
    ctx.strokeStyle = `rgba(255, 214, 120, ${0.75 * (1 - p)})`;
    ctx.lineWidth = 4 * (1 - p) + 1;
    ctx.beginPath();
    ctx.arc(640, 250, 130 + p * 260, 0, Math.PI * 2);
    ctx.stroke();
  }
}

// --- the room ---------------------------------------------------------------

function drawWall(ctx, W, H) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#4a3220');
  g.addColorStop(0.55, '#5d4128');
  g.addColorStop(1, '#3c2817');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // Wooden planks.
  ctx.strokeStyle = 'rgba(20, 10, 4, 0.45)';
  ctx.lineWidth = 3;
  for (let y = 64; y < H; y += 86) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  // Plank seams and grain.
  ctx.strokeStyle = 'rgba(255, 210, 140, 0.06)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 40; i++) {
    const y = 30 + ((i * 173) % 660);
    const x = (i * 311) % 1200;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + 60, y + 4, x + 140, y - 4, x + 220, y + 2); ctx.stroke();
  }
  // Warm lamplight wash from the right.
  const wash = ctx.createRadialGradient(1080, 300, 40, 1080, 300, 700);
  wash.addColorStop(0, 'rgba(255, 196, 110, 0.20)');
  wash.addColorStop(1, 'rgba(255, 196, 110, 0)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, W, H);
}

function drawWindow(ctx, state) {
  const cx = 150, cy = 150, r = 105;
  // Frame.
  ctx.fillStyle = '#2a1a0c';
  ctx.beginPath(); ctx.arc(cx, cy, r + 14, 0, Math.PI * 2); ctx.fill();
  // Night sky.
  const sky = ctx.createRadialGradient(cx - 30, cy - 40, 10, cx, cy, r);
  sky.addColorStop(0, '#1c2f55');
  sky.addColorStop(0.7, '#0e1a33');
  sky.addColorStop(1, '#070d1d');
  ctx.fillStyle = sky;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  // Stars.
  ctx.fillStyle = 'rgba(255, 255, 220, 0.9)';
  const stars = [[95, 95], [130, 80], [180, 105], [210, 150], [105, 180], [165, 200], [200, 90], [80, 140]];
  for (const [x, y] of stars) {
    ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
  }
  // The moon.
  ctx.fillStyle = '#f4e8c0';
  ctx.beginPath(); ctx.arc(cx + 28, cy - 28, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(200, 180, 130, 0.5)';
  ctx.beginPath(); ctx.arc(cx + 18, cy - 34, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + 38, cy - 16, 5, 0, Math.PI * 2); ctx.fill();
  // Morning glow once the clock wakes.
  if (state.clockOiled) {
    const dawn = ctx.createRadialGradient(cx, cy, 10, cx, cy, r + 40);
    dawn.addColorStop(0, 'rgba(255, 214, 130, 0.55)');
    dawn.addColorStop(1, 'rgba(255, 214, 130, 0)');
    ctx.fillStyle = dawn;
    ctx.beginPath(); ctx.arc(cx, cy, r + 40, 0, Math.PI * 2); ctx.fill();
  }
  // Crossbars.
  ctx.strokeStyle = '#2a1a0c';
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
}

function drawShelf(ctx, state, t) {
  // High shelf on the right wall, holding jars and a lantern.
  ctx.fillStyle = '#33200f';
  ctx.fillRect(930, 300, 320, 16);
  ctx.fillStyle = '#241608';
  ctx.fillRect(940, 316, 12, 22);
  ctx.fillRect(1220, 316, 12, 22);
  // Little jars and spare clock parts.
  drawJar(ctx, 965, 300, '#7fae8a');
  drawJar(ctx, 1010, 300, '#c98a7a');
  drawGear(ctx, 1065, 282, 16, 0.4 + (state.clockOiled ? t * 0.001 : 0), '#c9a227');
  drawGear(ctx, 1095, 288, 11, -0.9, '#a8873a');
  // The brass lantern, the third hotspot.
  drawLantern(ctx, 1160, 300, state, t);
}

function drawJar(ctx, x, baseY, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, baseY - 34); ctx.lineTo(x + 26, baseY - 34);
  ctx.lineTo(x + 30, baseY); ctx.lineTo(x - 4, baseY); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillRect(x + 4, baseY - 30, 5, 24);
  ctx.fillStyle = '#5a3a1a';
  ctx.fillRect(x - 1, baseY - 40, 28, 7);
}

function drawGear(ctx, x, y, r, rot, color) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = color;
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-3, -r - 5, 6, 10);
  }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#241a08';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawLantern(ctx, x, baseY, state, t) {
  const lit = state.clockOiled;
  const flick = lit ? 0.85 + Math.sin(t * 0.012) * 0.15 : 0.55;
  if (lit) {
    const glow = ctx.createRadialGradient(x + 15, baseY - 45, 4, x + 15, baseY - 45, 90);
    glow.addColorStop(0, `rgba(255, 200, 90, ${0.55 * flick})`);
    glow.addColorStop(1, 'rgba(255, 200, 90, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(x + 15, baseY - 45, 90, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#8a6d1f';
  ctx.fillRect(x, baseY - 78, 30, 8);            // cap
  ctx.fillRect(x + 12, baseY - 88, 6, 12);       // handle
  ctx.fillStyle = lit ? `rgba(255, 214, 120, ${flick})` : 'rgba(120, 110, 90, 0.8)';
  ctx.fillRect(x + 4, baseY - 70, 22, 46);       // glass
  ctx.fillStyle = '#3a2a12';
  ctx.fillRect(x, baseY - 70, 4, 46);            // frame sides
  ctx.fillRect(x + 26, baseY - 70, 4, 46);
  ctx.fillStyle = '#8a6d1f';
  ctx.fillRect(x - 2, baseY - 24, 34, 8);        // base
}

// --- the owl clock: the room's focal point ----------------------------------

function drawOwlClock(ctx, state, t) {
  const cx = 640, cy = 250, r = 118;
  // Wooden case.
  ctx.fillStyle = '#2e1c0d';
  ctx.beginPath(); ctx.arc(cx, cy, r + 26, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(cx, cy, r + 26, 0, Math.PI * 2); ctx.stroke();
  // Owl ears.
  ctx.fillStyle = '#2e1c0d';
  ctx.beginPath(); ctx.moveTo(cx - 92, cy - 88); ctx.lineTo(cx - 118, cy - 158); ctx.lineTo(cx - 48, cy - 108); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx + 92, cy - 88); ctx.lineTo(cx + 118, cy - 158); ctx.lineTo(cx + 48, cy - 108); ctx.closePath(); ctx.fill();
  // Face.
  const face = ctx.createRadialGradient(cx - 30, cy - 40, 10, cx, cy, r);
  face.addColorStop(0, '#f7ecd0');
  face.addColorStop(1, '#d9c08a');
  ctx.fillStyle = face;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  // Hour marks.
  ctx.fillStyle = '#3a2a12';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const x = cx + Math.sin(a) * (r - 16);
    const y = cy - Math.cos(a) * (r - 16);
    ctx.beginPath(); ctx.arc(x, y, i % 3 === 0 ? 6 : 3.5, 0, Math.PI * 2); ctx.fill();
  }
  // Gears peeking through the face's lower half.
  drawGear(ctx, cx - 42, cy + 52, 22, state.clockOiled ? t * 0.0012 : 0.2, '#b08d2e');
  drawGear(ctx, cx + 44, cy + 56, 16, state.clockOiled ? -t * 0.0018 : -0.5, '#8a6d1f');
  // Owl eyes: dark and sleepy, golden and awake once oiled.
  const blink = (t % 5200) < 180 ? 0.25 : 1; // a slow blink
  const eyeColor = state.clockOiled ? '#ffcf4d' : '#4a3a22';
  for (const ex of [cx - 42, cx + 42]) {
    ctx.fillStyle = '#fff8e0';
    ctx.beginPath(); ctx.ellipse(ex, cy - 28, 26, 26 * blink, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = eyeColor;
    ctx.beginPath(); ctx.arc(ex, cy - 28, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1a1206';
    ctx.beginPath(); ctx.arc(ex, cy - 28, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath(); ctx.arc(ex - 3, cy - 32, 2.5, 0, Math.PI * 2); ctx.fill();
  }
  if (state.clockOiled) {
    const glow = ctx.createRadialGradient(cx, cy - 28, 10, cx, cy - 28, 130);
    glow.addColorStop(0, 'rgba(255, 207, 77, 0.30)');
    glow.addColorStop(1, 'rgba(255, 207, 77, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(cx, cy - 28, 130, 0, Math.PI * 2); ctx.fill();
  }
  // Beak.
  ctx.fillStyle = '#c97b2e';
  ctx.beginPath(); ctx.moveTo(cx - 14, cy + 2); ctx.lineTo(cx + 14, cy + 2); ctx.lineTo(cx, cy + 22); ctx.closePath(); ctx.fill();
  // Hands: stopped at midnight until oiled, then ticking on.
  const minuteAngle = state.clockOiled ? ((t * 0.00006) % 1) * Math.PI * 2 : 0;
  const hourAngle = state.clockOiled ? (((t * 0.000005) % 1) * Math.PI * 2) - Math.PI / 2 : -Math.PI / 2;
  drawHand(ctx, cx, cy, hourAngle, 52, 7, '#3a2a12');
  drawHand(ctx, cx, cy, minuteAngle - Math.PI / 2, 82, 5, '#3a2a12');
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.fill();
  // Pendulum below the face.
  const swing = state.clockOiled ? Math.sin(t * 0.0022) * 0.5 : 0;
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx, cy + r + 8);
  ctx.lineTo(cx + Math.sin(swing) * 62, cy + r + 92);
  ctx.stroke();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(cx + Math.sin(swing) * 62, cy + r + 104, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a6d1f';
  ctx.beginPath();
  ctx.arc(cx + Math.sin(swing) * 62, cy + r + 104, 10, 0, Math.PI * 2);
  ctx.fill();
}

function drawHand(ctx, cx, cy, angle, len, width, color) {
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(angle);
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, -len); ctx.stroke();
  ctx.restore();
}

// --- the workbench and its locked drawer ------------------------------------

function drawWorkbench(ctx, state) {
  // Bench top.
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(880, 470, 360, 22);
  ctx.fillStyle = '#54341a';
  ctx.fillRect(880, 492, 360, 10);
  // Bench legs.
  ctx.fillStyle = '#4a2e15';
  ctx.fillRect(900, 502, 18, 120);
  ctx.fillRect(1202, 502, 18, 120);
  // The drawer front: shut and locked, or open with the golden gear inside.
  const dx = 960, dy = 502, dw = 200, dh = 78;
  ctx.fillStyle = '#7a4e28';
  ctx.fillRect(dx, dy, dw, dh);
  ctx.strokeStyle = '#3c2812';
  ctx.lineWidth = 3;
  ctx.strokeRect(dx + 4, dy + 4, dw - 8, dh - 8);
  if (state.drawerOpen) {
    // Drawer pulled out, golden gear glowing inside.
    ctx.fillStyle = '#8a5c30';
    ctx.fillRect(dx - 6, dy + 8, dw + 12, dh + 26);
    ctx.strokeStyle = '#3c2812';
    ctx.strokeRect(dx - 6, dy + 8, dw + 12, dh + 26);
    const glow = ctx.createRadialGradient(dx + 100, dy + 46, 4, dx + 100, dy + 46, 90);
    glow.addColorStop(0, 'rgba(255, 214, 110, 0.9)');
    glow.addColorStop(1, 'rgba(255, 214, 110, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(dx + 100, dy + 46, 90, 0, Math.PI * 2); ctx.fill();
    drawGear(ctx, dx + 100, dy + 46, 26, 0.6, '#ffd24d');
    drawGear(ctx, dx + 52, dy + 58, 13, -0.4, '#e0b93a');
  } else {
    // Brass lock and keyhole.
    ctx.fillStyle = '#c9a227';
    ctx.fillRect(dx + 88, dy + 18, 24, 30);
    ctx.beginPath(); ctx.arc(dx + 100, dy + 18, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#241a08';
    ctx.beginPath(); ctx.arc(dx + 100, dy + 30, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(dx + 97, dy + 30, 6, 14);
    ctx.fillStyle = '#e8d9a8';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('M. K.', dx + 130, dy + 58);
  }
  // Tools resting on the bench: a screwdriver and a small hammer.
  ctx.save();
  ctx.translate(1120, 462); ctx.rotate(-0.12);
  ctx.fillStyle = '#8a2f24'; ctx.fillRect(0, 0, 26, 8);
  ctx.fillStyle = '#c9ccd2'; ctx.fillRect(26, 2, 34, 4);
  ctx.restore();
  ctx.save();
  ctx.translate(900, 460); ctx.rotate(0.2);
  ctx.fillStyle = '#5a3a1a'; ctx.fillRect(0, 0, 8, 34);
  ctx.fillStyle = '#7a7d84'; ctx.fillRect(-8, -8, 24, 12);
  ctx.restore();
}

// --- Mara, the clockmaker ----------------------------------------------------

function drawMara(ctx, state, t) {
  const x = 800, groundY = 622;
  const bob = Math.sin(t * 0.0016) * 1.5;
  ctx.save();
  ctx.translate(x, groundY + bob);
  // Shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath(); ctx.ellipse(0, 4, 62, 10, 0, 0, Math.PI * 2); ctx.fill();
  // Skirt: deep teal, flared, readable at a glance.
  ctx.fillStyle = '#2f6f6a';
  ctx.beginPath();
  ctx.moveTo(-14, -118); ctx.lineTo(14, -118);
  ctx.lineTo(46, 0); ctx.lineTo(-46, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.beginPath(); ctx.moveTo(-14, -118); ctx.lineTo(-6, -118); ctx.lineTo(-22, 0); ctx.lineTo(-30, 0); ctx.closePath(); ctx.fill();
  // Apron.
  ctx.fillStyle = '#f0e2c0';
  ctx.beginPath();
  ctx.moveTo(-24, -112); ctx.lineTo(24, -112);
  ctx.lineTo(30, -34); ctx.lineTo(-30, -34); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(-30, -40, 60, 6);
  // Bodice and arms.
  ctx.fillStyle = '#2f6f6a';
  ctx.beginPath();
  ctx.moveTo(-20, -170); ctx.lineTo(20, -170); ctx.lineTo(14, -112); ctx.lineTo(-14, -112); ctx.closePath(); ctx.fill();
  // Left arm resting, right arm raised holding the oil can when it is chosen.
  ctx.strokeStyle = '#e8b98a';
  ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-18, -164); ctx.lineTo(-34, -118); ctx.stroke();
  if (state.selected === 'oil') {
    ctx.beginPath(); ctx.moveTo(18, -164); ctx.lineTo(52, -150); ctx.stroke();
    drawOilCan(ctx, 58, -158);
  } else {
    ctx.beginPath(); ctx.moveTo(18, -164); ctx.lineTo(36, -122); ctx.stroke();
  }
  // Head and hair bun.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(0, -196, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a2c14';
  ctx.beginPath(); ctx.arc(0, -204, 25, Math.PI, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -226, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(0, -226, 3, 0, Math.PI * 2); ctx.fill();
  // Face: two eyes and a smile that widens when the clock wakes.
  ctx.fillStyle = '#241a08';
  ctx.beginPath(); ctx.arc(-9, -196, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(9, -196, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a4a2a'; ctx.lineWidth = 2;
  ctx.beginPath();
  if (state.clockOiled) ctx.arc(0, -190, 8, 0.15 * Math.PI, 0.85 * Math.PI);
  else ctx.arc(0, -188, 5, 0.25 * Math.PI, 0.75 * Math.PI);
  ctx.stroke();
  // A brass pocket watch on her belt.
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(-2, -96, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f7ecd0';
  ctx.beginPath(); ctx.arc(-2, -96, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawOilCan(ctx, x, y) {
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(x, y, 26, 20);
  ctx.beginPath(); ctx.moveTo(x + 26, y + 4); ctx.lineTo(x + 38, y - 4); ctx.lineTo(x + 38, y + 2); ctx.lineTo(x + 26, y + 10); ctx.closePath(); ctx.fill();
  ctx.fillRect(x + 8, y - 8, 10, 8);
}

// --- floor, rug and vignette -------------------------------------------------

function drawFloor(ctx, W, H) {
  const g = ctx.createLinearGradient(0, 600, 0, H);
  g.addColorStop(0, '#5a3d22');
  g.addColorStop(1, '#2e1d0e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 600, W, H - 600);
  ctx.strokeStyle = 'rgba(20, 10, 4, 0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 600); ctx.lineTo(W, 600); ctx.stroke();
  // A round rug under Mara and the bench.
  ctx.fillStyle = '#7a2e2e';
  ctx.beginPath(); ctx.ellipse(880, 668, 220, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(880, 668, 190, 26, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(880, 668, 120, 16, 0, 0, Math.PI * 2); ctx.stroke();
}

function drawVignette(ctx, W, H) {
  const v = ctx.createRadialGradient(640, 340, 260, 640, 360, 900);
  v.addColorStop(0, 'rgba(0, 0, 0, 0)');
  v.addColorStop(1, 'rgba(0, 0, 0, 0.42)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}
