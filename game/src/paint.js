// Small canvas painting helpers shared by every scene. All art is drawn in
// code (no image files), and a seeded generator keeps both panels identical
// except where a difference deliberately changes the twin.

export const W = 640;
export const H = 480;

// Deterministic pseudo-random stream so the original and the twin agree.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

// A soft glowing lantern: halo, body, cap and tassel.
export function lantern(ctx, x, y, r, body, glow = 'rgba(255,190,90,0.35)') {
  const g = ctx.createRadialGradient(x, y, 2, x, y, r * 3.2);
  g.addColorStop(0, glow);
  g.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
  ellipse(ctx, x, y, r, r * 0.82, body);
  ctx.strokeStyle = 'rgba(90,40,10,0.45)';
  ctx.lineWidth = 1.4;
  for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * r + 1.5, r * 0.82, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rect(ctx, x - r * 0.42, y - r * 0.98, r * 0.84, r * 0.2, '#5a3410');
  rect(ctx, x - r * 0.42, y + r * 0.8, r * 0.84, r * 0.18, '#5a3410');
  line(ctx, x, y + r * 0.98, x, y + r * 1.45, '#c0392b', 2.4);
}

export function star(ctx, x, y, r, color = '#fff6d8') {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function bird(ctx, x, y, s, color = '#2c2440') {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - s * 0.55, y, s * 0.55, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + s * 0.55, y, s * 0.55, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 46 * s, 17 * s, color);
  ellipse(ctx, x - 30 * s, y + 5 * s, 30 * s, 13 * s, color);
  ellipse(ctx, x + 32 * s, y + 5 * s, 32 * s, 14 * s, color);
  ellipse(ctx, x + 2 * s, y - 11 * s, 28 * s, 15 * s, color);
}

export function pineTree(ctx, x, y, s, trunk = '#4a2f1d', leaf = '#1e4d3a') {
  rect(ctx, x - 3 * s, y - 16 * s, 6 * s, 16 * s, trunk);
  for (let i = 0; i < 3; i++) {
    const w = (34 - i * 8) * s;
    const top = y - (78 - i * 20) * s;
    poly(ctx, [[x - w / 2, top + 34 * s], [x + w / 2, top + 34 * s], [x, top]], leaf);
  }
}

export function roundTree(ctx, x, y, s, leaf = '#2e6b46') {
  rect(ctx, x - 4 * s, y - 34 * s, 8 * s, 34 * s, '#4a2f1d');
  circle(ctx, x, y - 58 * s, 30 * s, leaf);
  circle(ctx, x - 24 * s, y - 42 * s, 20 * s, leaf);
  circle(ctx, x + 24 * s, y - 42 * s, 20 * s, leaf);
}

export function windowLit(ctx, x, y, w, h, lit, frame = '#3a2a18') {
  rect(ctx, x - 2, y - 2, w + 4, h + 4, frame);
  rect(ctx, x, y, w, h, lit ? '#ffd98a' : '#31405e');
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2);
}

export function cat(ctx, x, y, s, color = '#33272e', tailUp = true) {
  ellipse(ctx, x, y, 17 * s, 11 * s, color);               // body
  circle(ctx, x + 15 * s, y - 9 * s, 9 * s, color);        // head
  poly(ctx, [[x + 8 * s, y - 15 * s], [x + 11 * s, y - 24 * s], [x + 15 * s, y - 16 * s]], color);
  poly(ctx, [[x + 16 * s, y - 16 * s], [x + 21 * s, y - 24 * s], [x + 23 * s, y - 14 * s]], color);
  ctx.strokeStyle = color;
  ctx.lineWidth = 4.5 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 15 * s, y - 2 * s);
  if (tailUp) ctx.quadraticCurveTo(x - 30 * s, y - 16 * s, x - 26 * s, y - 32 * s);
  else ctx.quadraticCurveTo(x - 32 * s, y + 4 * s, x - 40 * s, y + 2 * s);
  ctx.stroke();
  circle(ctx, x + 18 * s, y - 10 * s, 1.6 * s, '#ffd98a'); // eye
}
