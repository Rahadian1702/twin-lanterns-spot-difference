// Scene 4 — Lantern Festival. Fourteen differences in a crowded street:
// strings of lanterns, food stalls, a ferris wheel and a dragon dance.
import { W, H, rng, sky, circle, ellipse, rect, poly, line, lantern, star, cloud, cat } from './paint.js';

export const festival = {
  name: 'Lantern Festival',
  time: 270,
  diffs: [
    { id: 'wheel-cabin', x: 562, y: 72, r: 38, label: 'A ferris cabin changed colour' },
    { id: 'string-lantern', x: 185, y: 120, r: 34, label: 'One string lantern went out' },
    { id: 'dragon-eye', x: 330, y: 330, r: 36, label: 'The dragon winked' },
    { id: 'banner', x: 96, y: 210, r: 38, label: 'The stall banner lost a stripe' },
    { id: 'steam', x: 452, y: 268, r: 36, label: 'The dumpling steam curled away' },
    { id: 'drum', x: 150, y: 392, r: 38, label: 'The festival drum lost its ring' },
    { id: 'firework', x: 392, y: 64, r: 42, label: 'A firework burst vanished' },
    { id: 'mask', x: 252, y: 428, r: 34, label: 'A dancer mask changed colour' },
    { id: 'sign-star', x: 566, y: 238, r: 32, label: 'The inn sign lost its star' },
    { id: 'balloon', x: 64, y: 120, r: 34, label: 'A balloon slipped its string' },
    { id: 'umbrella', x: 478, y: 398, r: 38, label: 'The paper umbrella flipped' },
    { id: 'cat-lantern', x: 84, y: 446, r: 34, label: 'The cat batted its lantern away' },
    { id: 'window-row', x: 312, y: 291, r: 34, label: 'A tea-house window went dark' },
    { id: 'sparklers', x: 580, y: 442, r: 34, label: 'The sparklers burned out' },
  ],
  draw(ctx, twin) {
    const rand = rng(4242);
    sky(ctx, [[0, '#160f33'], [0.6, '#33205e'], [1, '#5e2a5e']]);
    for (let i = 0; i < 90; i++) {
      circle(ctx, rand() * W, rand() * 180, rand() * 1.5 + 0.4,
        `rgba(255,246,216,${0.3 + rand() * 0.6})`);
    }
    cloud(ctx, 120, 52, 0.7, 'rgba(52,36,84,0.8)');
    // firework burst (a difference)
    if (!twin.has('firework')) {
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        line(ctx, 392 + Math.cos(a) * 10, 64 + Math.sin(a) * 10,
          392 + Math.cos(a) * 34, 64 + Math.sin(a) * 34,
          i % 2 ? '#ffd98a' : '#ff8ab0', 2.6);
        circle(ctx, 392 + Math.cos(a) * 38, 64 + Math.sin(a) * 38, 3,
          i % 2 ? '#fff6d8' : '#ffb3c8');
      }
      circle(ctx, 392, 64, 5, '#fff6d8');
    }
    // ferris wheel, top right (one cabin is a difference)
    const wx = 528, wy = 150, wr = 86;
    ctx.strokeStyle = 'rgba(200,190,255,0.75)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(wx, wy, wr, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(wx, wy, wr * 0.62, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      const cx = wx + Math.cos(a) * wr, cy = wy + Math.sin(a) * wr;
      line(ctx, wx, wy, cx, cy, 'rgba(200,190,255,0.5)', 2);
      const cabin = i === 6
        ? (twin.has('wheel-cabin') ? '#5ee0c0' : '#ff6b6b')
        : ['#ffb84d', '#ff8ab0', '#8ab6ff', '#b0e57c'][i % 4];
      rect(ctx, cx - 11, cy - 4, 22, 17, cabin);
      poly(ctx, [[cx - 13, cy - 4], [cx + 13, cy - 4], [cx, cy - 14]], '#3a2a5e');
      circle(ctx, cx, cy + 5, 3.4, '#fff6d8');
    }
    circle(ctx, wx, wy, 9, '#ffd98a');
    line(ctx, wx, wy, wx - 46, 300, '#4a3a72', 6);
    line(ctx, wx, wy, wx + 46, 300, '#4a3a72', 6);
    // rooftops behind the street
    poly(ctx, [[0, 250], [90, 214], [190, 250], [190, 330], [0, 330]], '#241840');
    poly(ctx, [[170, 262], [300, 222], [430, 262], [430, 340], [170, 340]], '#2c1e4c');
    poly(ctx, [[410, 256], [540, 220], [640, 256], [640, 340], [410, 340]], '#241840');
    // tea-house windows (one is a difference)
    for (let i = 0; i < 5; i++) {
      const x = 216 + i * 42;
      const dark = i === 2 && twin.has('window-row');
      rect(ctx, x, 276, 24, 30, dark ? '#1a1430' : '#ffd98a');
      line(ctx, x + 12, 276, x + 12, 306, '#4a3418', 2.4);
    }
    // street
    rect(ctx, 0, 340, W, H - 340, '#2e2148');
    for (let i = 0; i < 60; i++) {
      ellipse(ctx, rand() * W, 352 + rand() * 118, 10 + rand() * 22, 3.4,
        `rgba(255,190,120,${0.05 + rand() * 0.12})`);
    }
    // strings of lanterns across the street (one is a difference)
    stringRow(ctx, 40, 30, 330, 96, 7, twin, 'string-lantern', 3);
    stringRow(ctx, 300, 44, 610, 108, 7, twin, null, -1);
    stringRow(ctx, 20, 150, 300, 196, 6, twin, null, -1);
    // balloon (a difference)
    if (!twin.has('balloon')) {
      ellipse(ctx, 64, 104, 17, 21, '#ff6b6b');
      poly(ctx, [[60, 124], [68, 124], [64, 132]], '#c0392b');
      ctx.strokeStyle = 'rgba(244,234,216,0.7)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(64, 132);
      ctx.quadraticCurveTo(54, 152, 64, 172); ctx.stroke();
    }
    // left food stall with striped banner (a stripe is a difference)
    stall(ctx, 40, 356, '#8a3b2e');
    for (let i = 0; i < 6; i++) {
      if (i === 3 && twin.has('banner')) continue;
      rect(ctx, 52 + i * 17, 196, 11, 34, i % 2 ? '#ffd98a' : '#ff6b6b');
    }
    // right dumpling stall (steam is a difference)
    stall(ctx, 500, 356, '#31506e');
    ellipse(ctx, 452, 300, 30, 10, '#c9b896');
    for (const dx of [-16, 0, 16]) ellipse(ctx, 452 + dx, 294, 11, 7, '#f4ead8');
    if (!twin.has('steam')) {
      ctx.strokeStyle = 'rgba(244,234,216,0.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      for (const dx of [-14, 2, 16]) {
        ctx.beginPath(); ctx.moveTo(452 + dx, 282);
        ctx.quadraticCurveTo(444 + dx, 266, 454 + dx, 252); ctx.stroke();
      }
    }
    // inn sign with star (the star is a difference)
    rect(ctx, 548, 214, 38, 52, '#4a2a3a');
    rect(ctx, 552, 218, 30, 44, '#ffd98a');
    if (!twin.has('sign-star')) star(ctx, 566, 238, 11, '#c0392b');
    // dragon dance across the middle (the eye is a difference)
    dragon(ctx, twin);
    // festival drum (its ring is a difference)
    ellipse(ctx, 150, 400, 34, 26, '#c0392b');
    ellipse(ctx, 150, 392, 34, 13, '#f4ead8');
    if (!twin.has('drum')) {
      ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(150, 400, 26, 19, 0, 0, Math.PI * 2); ctx.stroke();
    }
    line(ctx, 118, 368, 140, 388, '#8a5a2a', 5);
    line(ctx, 182, 368, 160, 388, '#8a5a2a', 5);
    // dancer masks on a stand (one colour is a difference)
    line(ctx, 252, 470, 252, 408, '#4a3418', 5);
    mask(ctx, 228, 428, '#ffb84d');
    mask(ctx, 252, 428, twin.has('mask') ? '#5ee0c0' : '#ff8ab0');
    mask(ctx, 276, 428, '#8ab6ff');
    // paper umbrella (flipped is a difference)
    const up = !twin.has('umbrella');
    ctx.fillStyle = '#ff8a5c';
    ctx.beginPath();
    if (up) ctx.arc(478, 398, 40, Math.PI, 0);
    else ctx.arc(478, 372, 40, 0, Math.PI);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(90,40,10,0.5)'; ctx.lineWidth = 2;
    for (const f of [-0.7, -0.35, 0, 0.35, 0.7]) {
      line(ctx, 478, up ? 398 : 372, 478 + f * 52, up ? 372 : 398, 'rgba(90,40,10,0.5)', 2);
    }
    line(ctx, 478, up ? 398 : 372, 478, 446, '#4a3418', 4);
    // cat with its lantern (the lantern is a difference)
    cat(ctx, 96, 452, 0.9, '#241c26', true);
    if (!twin.has('cat-lantern')) lantern(ctx, 58, 446, 11, '#ffb84d');
    // sparklers (a difference)
    if (!twin.has('sparklers')) {
      for (const [sx, sy] of [[566, 432], [592, 448]]) {
        line(ctx, sx, sy + 26, sx, sy, '#c9b896', 2.4);
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + sx;
          line(ctx, sx, sy, sx + Math.cos(a) * 13, sy + Math.sin(a) * 13, '#ffd98a', 2);
        }
        circle(ctx, sx, sy, 3.4, '#fff6d8');
      }
    }
    // crowd silhouettes along the bottom
    for (let i = 0; i < 9; i++) {
      const x = 36 + i * 72 + (i % 3) * 8;
      circle(ctx, x, 468, 11, '#1a1230');
      ellipse(ctx, x, 492, 17, 16, '#1a1230');
    }
  },
};

function stringRow(ctx, x1, y1, x2, y2, n, twin, diffId, diffIndex) {
  ctx.strokeStyle = 'rgba(20,14,40,0.9)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 44, x2, y2);
  ctx.stroke();
  const colors = ['#ff6b6b', '#ffb84d', '#ff8ab0', '#ffd98a', '#ff8a5c'];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 44) + t * t * y2;
    if (diffId && i === diffIndex && twin.has(diffId)) {
      lantern(ctx, x, y + 18, 13, '#4a4266', 'rgba(120,110,160,0.12)');
    } else {
      lantern(ctx, x, y + 18, 13, colors[i % colors.length]);
    }
  }
}

function stall(ctx, x, base, roofColor) {
  rect(ctx, x, base - 92, 110, 92, '#3a2a4c');
  poly(ctx, [[x - 12, base - 92], [x + 122, base - 92], [x + 96, base - 126], [x + 14, base - 126]], roofColor);
  rect(ctx, x + 8, base - 58, 94, 10, '#6b4a2a');
  for (let i = 0; i < 4; i++) {
    lantern(ctx, x + 22 + i * 24, base - 76, 9, i % 2 ? '#ffb84d' : '#ff8ab0');
  }
  for (let i = 0; i < 5; i++) {
    circle(ctx, x + 20 + i * 19, base - 40, 8, ['#ffd98a', '#ff8a5c', '#b0e57c'][i % 3]);
  }
}

function dragon(ctx, twin) {
  // segmented body weaving across the street
  const pts = [[210, 366], [262, 336], [318, 362], [372, 334], [420, 360]];
  ctx.lineCap = 'round';
  for (let i = 0; i < pts.length - 1; i++) {
    ctx.strokeStyle = i % 2 ? '#2e9e6b' : '#37b878';
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.moveTo(pts[i][0], pts[i][1]);
    ctx.quadraticCurveTo((pts[i][0] + pts[i + 1][0]) / 2,
      Math.min(pts[i][1], pts[i + 1][1]) - 26, pts[i + 1][0], pts[i + 1][1]);
    ctx.stroke();
  }
  for (const [x, y] of pts) {
    circle(ctx, x, y - 18, 7, '#ffd98a');
    line(ctx, x, y + 12, x - 4, y + 34, '#c9b896', 4);
  }
  // head with horns, whiskers and the winking eye
  const hx = 330, hy = 318;
  ellipse(ctx, hx, hy, 34, 26, '#37b878');
  ellipse(ctx, hx + 26, hy + 8, 20, 13, '#2e9e6b');
  poly(ctx, [[hx - 18, hy - 20], [hx - 30, hy - 44], [hx - 4, hy - 26]], '#ffd98a');
  poly(ctx, [[hx + 6, hy - 24], [hx + 2, hy - 48], [hx + 20, hy - 28]], '#ffd98a');
  circle(ctx, hx - 8, hy - 6, 10, '#ffffff');
  if (twin.has('dragon-eye')) {
    line(ctx, hx - 16, hy - 6, hx, hy - 6, '#241c26', 3.4);
  } else {
    circle(ctx, hx - 8, hy - 6, 5, '#241c26');
  }
  circle(ctx, hx + 30, hy + 2, 3.4, '#241c26');
  ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(hx + 40, hy + 12);
  ctx.quadraticCurveTo(hx + 62, hy + 4, hx + 66, hy - 12); ctx.stroke();
  for (let i = 0; i < 4; i++) {
    poly(ctx, [[hx + 8 + i * 10, hy + 18], [hx + 14 + i * 10, hy + 18],
      [hx + 11 + i * 10, hy + 27]], '#ffffff');
  }
}

function mask(ctx, x, y, color) {
  ellipse(ctx, x, y, 13, 17, color);
  circle(ctx, x - 5, y - 4, 2.6, '#241c26');
  circle(ctx, x + 5, y - 4, 2.6, '#241c26');
  ctx.strokeStyle = '#241c26'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y + 5, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
}
