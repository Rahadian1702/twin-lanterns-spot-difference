// Reef painting helpers for Abyssal Reef. Every creature and prop is drawn
// in code; a seeded stream keeps both panels identical except differences.
import { W, H, rng, circle, ellipse, rect, poly, line } from './paint.js';

export function water(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, c] of stops) g.addColorStop(at, c);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

// Slanted god-rays from the surface.
export function rays(ctx, seed, alpha = 0.13) {
  const rand = rng(seed);
  for (let i = 0; i < 7; i++) {
    const x = 30 + rand() * 560, w = 26 + rand() * 60;
    const g = ctx.createLinearGradient(x, 0, x + 130, H);
    g.addColorStop(0, `rgba(190,255,240,${alpha})`);
    g.addColorStop(1, 'rgba(190,255,240,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x, 0); ctx.lineTo(x + w, 0);
    ctx.lineTo(x + w + 150, H); ctx.lineTo(x + 150, H);
    ctx.closePath(); ctx.fill();
  }
}

// Drifting plankton motes + rising bubbles (seeded, same on both panels).
export function motes(ctx, seed, n = 90, glow = '190,255,235') {
  const rand = rng(seed);
  for (let i = 0; i < n; i++) {
    circle(ctx, rand() * W, rand() * H, 0.6 + rand() * 1.9,
      `rgba(${glow},${0.15 + rand() * 0.55})`);
  }
}
export function bubbles(ctx, seed, n = 26) {
  const rand = rng(seed);
  ctx.lineWidth = 1.4;
  for (let i = 0; i < n; i++) {
    const x = rand() * W, y = rand() * H, r = 2 + rand() * 6;
    ctx.strokeStyle = `rgba(220,255,250,${0.25 + rand() * 0.4})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,0.75)');
  }
}

// Sandy / rocky seabed with ripples and pebbles.
export function seabed(ctx, seed, top = 408, sand = '#c9a86a', dark = '#8a6b3e') {
  const g = ctx.createLinearGradient(0, top, 0, H);
  g.addColorStop(0, sand); g.addColorStop(1, dark);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, top + 14);
  for (let x = 0; x <= W; x += 64) ctx.quadraticCurveTo(x + 32, top - 8, x + 64, top + 12);
  ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  const rand = rng(seed);
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const x = rand() * W, y = top + 22 + rand() * (H - top - 30);
    ctx.strokeStyle = `rgba(90,64,30,${0.18 + rand() * 0.2})`;
    ctx.beginPath(); ctx.arc(x, y, 12 + rand() * 22, Math.PI * 1.08, Math.PI * 1.72); ctx.stroke();
  }
  for (let i = 0; i < 40; i++) {
    ellipse(ctx, rand() * W, top + 16 + rand() * (H - top - 20),
      2 + rand() * 5, 1.5 + rand() * 3, `rgba(70,50,28,${0.25 + rand() * 0.3})`);
  }
}

export function rock(ctx, x, y, w, h, color = '#3d4a63', hi = '#5a6c8c') {
  poly(ctx, [[x - w / 2, y], [x - w * 0.34, y - h * 0.72], [x - w * 0.08, y - h],
    [x + w * 0.26, y - h * 0.82], [x + w / 2, y]], color);
  poly(ctx, [[x - w * 0.34, y - h * 0.72], [x - w * 0.08, y - h],
    [x + w * 0.1, y - h * 0.4], [x - w * 0.14, y - h * 0.3]], hi);
}

// Branching staghorn coral.
export function coral(ctx, x, y, s, color, tip) {
  ctx.strokeStyle = color; ctx.lineCap = 'round';
  const branch = (bx, by, ang, len, wdt, depth) => {
    const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
    ctx.lineWidth = wdt;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
    circle(ctx, ex, ey, wdt * 0.62, tip);
    if (depth === 0) return;
    branch(ex, ey, ang - 0.5, len * 0.72, wdt * 0.72, depth - 1);
    branch(ex, ey, ang + 0.42, len * 0.78, wdt * 0.72, depth - 1);
  };
  branch(x, y, -Math.PI / 2, 34 * s, 9 * s, 3);
  branch(x - 12 * s, y, -Math.PI / 2 - 0.4, 26 * s, 7 * s, 2);
  branch(x + 13 * s, y, -Math.PI / 2 + 0.38, 28 * s, 7 * s, 2);
}

// Sea fan: translucent lattice fan.
export function seaFan(ctx, x, y, s, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = color; ctx.globalAlpha = 0.34;
  ctx.beginPath(); ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-52, -34, -44, -84);
  ctx.quadraticCurveTo(0, -108, 44, -84);
  ctx.quadraticCurveTo(52, -34, 0, 0); ctx.fill();
  ctx.globalAlpha = 0.85; ctx.strokeStyle = color; ctx.lineWidth = 2;
  for (let i = -4; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(i * 9, -50, i * 11, -88 + Math.abs(i) * 4); ctx.stroke();
  }
  for (const r of [26, 48, 70]) {
    ctx.beginPath(); ctx.arc(0, 0, r, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
  }
  ctx.restore(); ctx.globalAlpha = 1;
}

// Anemone: cushion + waving tentacles with glowing tips.
export function anemone(ctx, x, y, s, body, tip) {
  ellipse(ctx, x, y, 26 * s, 12 * s, body);
  ctx.lineCap = 'round';
  for (let i = 0; i < 15; i++) {
    const a = Math.PI + (i / 14) * Math.PI;
    const ex = x + Math.cos(a) * 30 * s, ey = y + Math.sin(a) * 30 * s - 6 * s;
    ctx.strokeStyle = body; ctx.lineWidth = 4.4 * s;
    ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 12 * s, y - 4 * s);
    ctx.quadraticCurveTo(x + Math.cos(a) * 24 * s, y + Math.sin(a) * 22 * s, ex, ey);
    ctx.stroke();
    circle(ctx, ex, ey, 3.2 * s, tip);
  }
}

export function kelp(ctx, x, y, h, color, sway = 14) {
  ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.bezierCurveTo(x + sway, y - h * 0.35, x - sway, y - h * 0.65, x + sway * 0.6, y - h);
  ctx.stroke();
  for (let i = 1; i <= 5; i++) {
    const t = i / 6, ly = y - h * t;
    const lx = x + Math.sin(t * 5.2) * sway * 0.8;
    ellipse(ctx, lx + (i % 2 ? 13 : -13), ly, 15, 5.5, color);
  }
}

// A fish facing right (flip < 0 faces left). stripes = count of body bands.
export function fish(ctx, x, y, s, body, fin, flip = 1, stripes = 0, stripeColor = '#ffffff') {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip * s, s);
  poly(ctx, [[-20, 0], [-38, -15], [-34, 0], [-38, 15]], fin);          // tail
  ellipse(ctx, 0, 0, 27, 15, body);                                     // body
  poly(ctx, [[-8, -12], [8, -22], [14, -10]], fin);                    // dorsal
  ellipse(ctx, 4, 7, 10, 5, fin);                                       // pectoral
  if (stripes) {
    ctx.save();
    ctx.beginPath(); ctx.ellipse(0, 0, 27, 15, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = stripeColor;
    for (let i = 0; i < stripes; i++) ctx.fillRect(-14 + i * 13, -16, 6.5, 32);
    ctx.restore();
  }
  circle(ctx, 16, -4, 3.6, '#ffffff');
  circle(ctx, 17, -4, 2, '#14202e');
  ctx.strokeStyle = 'rgba(10,30,40,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(8, 0, 9, -0.9, 0.9); ctx.stroke();          // gill
  ctx.restore();
}

// School of small silhouettes.
export function school(ctx, seed, cx, cy, n, color, spread = 130) {
  const rand = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = cx + (rand() - 0.5) * spread * 2;
    const y = cy + (rand() - 0.5) * 74 + Math.abs(x - cx) * 0.16;
    fish(ctx, x, y, 0.34 + rand() * 0.2, color, color, 1);
  }
}

export function jelly(ctx, x, y, s, color, glow) {
  const g = ctx.createRadialGradient(x, y - 8 * s, 2, x, y, 62 * s);
  g.addColorStop(0, glow); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(x - 62 * s, y - 70 * s, 124 * s, 150 * s);
  ctx.fillStyle = color; ctx.globalAlpha = 0.82;
  ctx.beginPath(); ctx.arc(x, y, 26 * s, Math.PI, 0);
  ctx.quadraticCurveTo(x + 14 * s, y + 10 * s, x, y + 6 * s);
  ctx.quadraticCurveTo(x - 14 * s, y + 10 * s, x - 26 * s, y);
  ctx.fill(); ctx.globalAlpha = 1;
  ellipse(ctx, x - 8 * s, y - 15 * s, 10 * s, 6 * s, 'rgba(255,255,255,0.55)');
  ctx.strokeStyle = color; ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) {
    ctx.lineWidth = (i === 0 ? 4.6 : 2.8) * s;
    ctx.beginPath(); ctx.moveTo(x + i * 7 * s, y + 6 * s);
    ctx.bezierCurveTo(x + i * 9 * s, y + 30 * s, x + i * 4 * s, y + 48 * s,
      x + i * 8 * s, y + 72 * s);
    ctx.stroke();
  }
}

export function turtle(ctx, x, y, s, shell = '#2e7d5b', skin = '#57a773') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, -30, 16, 17, 7, skin); ellipse(ctx, 26, 17, 18, 7, skin); // flippers
  ellipse(ctx, 0, 0, 46, 30, shell);
  ellipse(ctx, 0, -3, 38, 23, '#3c9970');
  ctx.strokeStyle = 'rgba(16,60,40,0.65)'; ctx.lineWidth = 2.4;
  for (const dx of [-24, 0, 24]) {
    ctx.beginPath(); ctx.ellipse(dx, -3, 13, 17, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(0, -3, 38, 23, 0, 0, Math.PI * 2); ctx.stroke();
  circle(ctx, 56, -8, 12, skin);                                        // head
  circle(ctx, 60, -11, 2.6, '#10241a');
  ctx.restore();
}

export function starfish(ctx, x, y, s, color, dot = '#ffe9c9') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(0.4);
  ctx.fillStyle = color; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = (i % 2 === 0 ? 21 : 9.5) * s;
    const px = Math.cos(a) * r, py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    circle(ctx, Math.cos(a) * 12 * s, Math.sin(a) * 12 * s, 2.2 * s, dot);
  }
  circle(ctx, 0, 0, 3 * s, dot);
  ctx.restore();
}

export function shell(ctx, x, y, s, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(0, 8);
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    ctx.lineTo(Math.cos(a) * 24, 8 + Math.sin(a) * 24);
  }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,40,60,0.45)'; ctx.lineWidth = 2;
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    ctx.beginPath(); ctx.moveTo(0, 8);
    ctx.lineTo(Math.cos(a) * 24, 8 + Math.sin(a) * 24); ctx.stroke();
  }
  ctx.restore();
}

export function urchin(ctx, x, y, s, color = '#2a2138') {
  ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineWidth = 2.6 * s;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * 19 * s, y + Math.sin(a) * 19 * s); ctx.stroke();
  }
  circle(ctx, x, y, 8.5 * s, color);
  circle(ctx, x - 2 * s, y - 2 * s, 2 * s, '#8a7bb8');
}

// The little research submersible, headlight beam to the right.
export function sub(ctx, x, y, s, hull = '#f2b63c', beam = true, portholes = 3) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (beam) {
    const g = ctx.createLinearGradient(58, 0, 300, 0);
    g.addColorStop(0, 'rgba(255,244,190,0.5)');
    g.addColorStop(1, 'rgba(255,244,190,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(56, -8); ctx.lineTo(310, -86);
    ctx.lineTo(310, 96); ctx.lineTo(56, 14); ctx.closePath(); ctx.fill();
  }
  poly(ctx, [[-58, -6], [-86, -30], [-84, 2], [-86, 30], [-58, 8]], '#d98e2b'); // tail fin
  ellipse(ctx, 0, 0, 64, 34, hull);
  ellipse(ctx, 6, -12, 52, 20, 'rgba(255,255,255,0.28)');
  rect(ctx, -18, -52, 44, 24, hull);                                     // conning tower
  ellipse(ctx, 4, -52, 22, 8, '#d98e2b');
  line(ctx, 16, -58, 16, -78, '#8a5a12', 5);                             // periscope
  rect(ctx, 16, -82, 16, 8, '#8a5a12');
  for (let i = 0; i < portholes; i++) {
    const px = -34 + i * 34;
    circle(ctx, px, 2, 13, '#7a4d0e');
    circle(ctx, px, 2, 10, '#bfefff');
    circle(ctx, px - 3, -2, 3.4, '#ffffff');
  }
  circle(ctx, 60, 4, 7, '#fff3b0');                                      // headlight
  rect(ctx, -46, 30, 92, 7, '#b87a1e');                                  // keel stripe
  ctx.restore();
}

export function glowDot(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.4);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r * 3.4, y - r * 3.4, r * 6.8, r * 6.8);
  circle(ctx, x, y, r, '#ffffff');
}
