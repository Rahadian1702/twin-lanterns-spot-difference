// Scene 5 — Dawn Garden. Fourteen small differences at sunrise: a koi pond,
// an arched bridge, a tea pavilion and beds of flowers. The sneakiest scene.
import { W, H, rng, sky, circle, ellipse, rect, poly, line, lantern, star, bird, cloud, pineTree, roundTree, cat } from './paint.js';

export const garden = {
  name: 'Dawn Garden',
  time: 300,
  diffs: [
    { id: 'koi', x: 150, y: 398, r: 34, label: 'A koi changed colour' },
    { id: 'lily', x: 252, y: 438, r: 30, label: 'A lily pad lost its flower' },
    { id: 'bridge-lantern', x: 398, y: 322, r: 30, label: 'A bridge lantern is missing' },
    { id: 'sun-ray', x: 552, y: 158, r: 40, label: 'The sun lost a ray' },
    { id: 'butterfly', x: 330, y: 210, r: 30, label: 'A butterfly changed wings' },
    { id: 'teapot', x: 540, y: 286, r: 30, label: 'The teapot lost its steam' },
    { id: 'stones', x: 84, y: 322, r: 32, label: 'A stepping stone sank' },
    { id: 'pine-cone', x: 452, y: 180, r: 30, label: 'A pine cone fell' },
    { id: 'frog', x: 196, y: 352, r: 30, label: 'The frog hopped away' },
    { id: 'windsock', x: 88, y: 146, r: 46, label: 'The carp windsock flipped' },
    { id: 'flower-bed', x: 556, y: 428, r: 34, label: 'A flower bed changed colour' },
    { id: 'cat-bell', x: 330, y: 446, r: 30, label: 'The garden cat lost its bell' },
    { id: 'dragonfly', x: 428, y: 392, r: 30, label: 'A dragonfly vanished' },
    { id: 'pagoda-tier', x: 228, y: 233, r: 34, label: 'The pagoda lost a tier light' },
  ],
  draw(ctx, twin) {
    const rand = rng(777);
    sky(ctx, [[0, '#3a4a8a'], [0.45, '#c96a7a'], [0.75, '#f2a65a'], [1, '#ffd98a']]);
    // rising sun with rays (one ray is a difference)
    for (let i = 0; i < 12; i++) {
      if (i === 2 && twin.has('sun-ray')) continue;
      const a = (i / 12) * Math.PI * 2;
      line(ctx, 516 + Math.cos(a) * 52, 108 + Math.sin(a) * 52,
        516 + Math.cos(a) * 78, 108 + Math.sin(a) * 78,
        'rgba(255,217,138,0.8)', 5);
    }
    circle(ctx, 516, 108, 44, '#ffe9a8');
    circle(ctx, 516, 108, 36, '#ffd98a');
    cloud(ctx, 150, 66, 0.9, 'rgba(255,205,190,0.75)');
    cloud(ctx, 360, 44, 0.65, 'rgba(255,190,190,0.65)');
    bird(ctx, 270, 96, 12, '#4a3455'); bird(ctx, 306, 122, 10, '#4a3455');
    // distant hills
    poly(ctx, [[0, 300], [140, 232], [300, 288], [460, 240], [640, 296], [640, 350], [0, 350]], '#4a5e6e');
    poly(ctx, [[0, 330], [180, 282], [380, 326], [640, 300], [640, 380], [0, 380]], '#3a6e52');
    // pagoda on the left hill (a tier light is a difference)
    pagoda(ctx, 228, 292, twin);
    // carp windsock on a pole (flipped is a difference)
    line(ctx, 84, 300, 84, 128, '#4a3418', 5);
    const dir = twin.has('windsock') ? -1 : 1;
    ellipse(ctx, 84 + dir * 34, 142, 34, 13, '#ff8a5c');
    poly(ctx, [[84 + dir * 64, 142], [84 + dir * 88, 128], [84 + dir * 88, 156]], '#e74c3c');
    circle(ctx, 84 + dir * 12, 138, 4, '#ffffff');
    circle(ctx, 84 + dir * 12, 138, 2, '#241c26');
    for (const f of [0.35, 0.55, 0.75]) {
      ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(84 + dir * 68 * f, 142, 7, 12, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    lantern(ctx, 84, 176, 11, '#ffb84d');
    // pine and round trees (a cone is a difference)
    pineTree(ctx, 452, 300, 1.5, '#4a2f1d', '#24543e');
    pineTree(ctx, 60, 330, 1.1);
    roundTree(ctx, 330, 320, 1.05, '#3a7d4e');
    roundTree(ctx, 604, 330, 0.95, '#2e6b46');
    if (!twin.has('pine-cone')) {
      ellipse(ctx, 452, 196, 8, 13, '#8a5a2a');
      for (let i = 0; i < 3; i++) line(ctx, 446, 190 + i * 7, 458, 190 + i * 7, '#5a3410', 2);
    }
    // tea pavilion, right (teapot steam is a difference)
    pavilion(ctx, 540, 330);
    ellipse(ctx, 540, 292, 15, 11, '#31506e');
    poly(ctx, [[526, 288], [512, 280], [524, 296]], '#31506e');
    ctx.strokeStyle = '#31506e'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(556, 290, 9, -1.1, 1.1); ctx.stroke();
    circle(ctx, 540, 280, 4, '#ffd98a');
    if (!twin.has('teapot')) {
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(540, 272);
      ctx.quadraticCurveTo(532, 258, 542, 246); ctx.stroke();
    }
    // lawn
    rect(ctx, 0, 348, W, H - 348, '#2e6b46');
    for (let i = 0; i < 130; i++) {
      const x = rand() * W, y = 356 + rand() * 116;
      line(ctx, x, y, x + 2, y - 7 - rand() * 6, `rgba(120,220,150,${0.25 + rand() * 0.4})`, 1.8);
    }
    // koi pond, lower left
    ellipse(ctx, 180, 416, 168, 58, '#2c5e7a');
    ellipse(ctx, 180, 410, 156, 50, '#35708e');
    for (let i = 0; i < 26; i++) {
      const x = 60 + rand() * 240, y = 380 + rand() * 62;
      ellipse(ctx, x, y, 12 + rand() * 20, 2.6, `rgba(255,220,170,${0.1 + rand() * 0.25})`);
    }
    koi(ctx, 150, 398, 1, twin.has('koi') ? '#5ee0c0' : '#ff8a5c');
    koi(ctx, 96, 432, 0.8, '#f4ead8');
    koi(ctx, 238, 392, 0.7, '#ffd98a');
    // lily pads (one flower is a difference)
    lilyPad(ctx, 252, 438, !twin.has('lily'));
    lilyPad(ctx, 120, 372, true);
    lilyPad(ctx, 300, 420, false);
    // frog on a rock (a difference)
    ellipse(ctx, 196, 362, 26, 10, '#6e7a72');
    if (!twin.has('frog')) {
      ellipse(ctx, 196, 350, 15, 11, '#4caf50');
      circle(ctx, 188, 340, 5, '#4caf50'); circle(ctx, 204, 340, 5, '#4caf50');
      circle(ctx, 188, 339, 2.2, '#241c26'); circle(ctx, 204, 339, 2.2, '#241c26');
      ellipse(ctx, 196, 356, 9, 6, '#c8e6c9');
    }
    // stepping stones (one sank: a difference)
    const stones = [[56, 330], [84, 322], [112, 332]];
    stones.forEach(([x, y], i) => {
      if (i === 1 && twin.has('stones')) {
        ellipse(ctx, x, y + 8, 17, 5, 'rgba(53,112,142,0.8)');
      } else {
        ellipse(ctx, x, y, 18, 8, '#8a958e');
        ellipse(ctx, x - 4, y - 3, 11, 4, '#a8b3ac');
      }
    });
    // arched bridge over the pond's right arm (a lantern is a difference)
    bridge(ctx, twin);
    // butterfly (wing colour is a difference)
    butterfly(ctx, 330, 210, twin.has('butterfly') ? '#8ab6ff' : '#ff8ab0');
    butterfly(ctx, 150, 240, '#ffd98a');
    // dragonfly over the water (a difference)
    if (!twin.has('dragonfly')) {
      ellipse(ctx, 428, 392, 16, 3.4, '#5ee0c0');
      ellipse(ctx, 422, 382, 13, 4.4, 'rgba(220,245,255,0.75)');
      ellipse(ctx, 422, 402, 13, 4.4, 'rgba(220,245,255,0.75)');
      circle(ctx, 444, 392, 4, '#2c7a6e');
    }
    // flower beds (one colour is a difference)
    flowerBed(ctx, 556, 436, twin.has('flower-bed') ? '#8ab6ff' : '#ff8ab0', rand);
    flowerBed(ctx, 452, 458, '#ffd98a', rand);
    flowerBed(ctx, 66, 462, '#ff8a5c', rand);
    // garden cat with bell (the bell is a difference)
    cat(ctx, 330, 452, 1, '#3a2e35', true);
    if (!twin.has('cat-bell')) {
      circle(ctx, 346, 452, 5.5, '#ffd98a');
      circle(ctx, 346, 454, 1.8, '#8a5a12');
    }
    // scattered petals
    for (let i = 0; i < 40; i++) {
      ellipse(ctx, rand() * W, 360 + rand() * 112, 4, 2.2,
        `rgba(255,184,208,${0.35 + rand() * 0.4})`);
    }
    star(ctx, 420, 60, 6, 'rgba(255,246,216,0.8)');
  },
};

function pagoda(ctx, x, base, twin) {
  const tiers = [
    { w: 74, y: base - 34 }, { w: 60, y: base - 76 }, { w: 46, y: base - 114 },
  ];
  tiers.forEach((t, i) => {
    rect(ctx, x - t.w / 2 + 8, t.y, t.w - 16, 34, '#6e3a3a');
    poly(ctx, [[x - t.w / 2 - 8, t.y], [x + t.w / 2 + 8, t.y], [x, t.y - 24]], '#33272e');
    const dark = i === 1 && twin.has('pagoda-tier');
    rect(ctx, x - 8, t.y + 8, 16, 18, dark ? '#2c2438' : '#ffd98a');
  });
  line(ctx, x, base - 138, x, base - 162, '#ffd98a', 3.4);
  circle(ctx, x, base - 166, 5, '#ffd98a');
}

function pavilion(ctx, x, base) {
  for (const dx of [-52, 52]) rect(ctx, x + dx - 5, base - 84, 10, 84, '#5a3410');
  rect(ctx, x - 64, base - 8, 128, 8, '#6b4a2a');
  poly(ctx, [[x - 78, base - 84], [x + 78, base - 84], [x + 44, base - 122], [x - 44, base - 122]], '#8a3b2e');
  rect(ctx, x - 34, base - 44, 68, 8, '#4a3418');
  lantern(ctx, x - 52, base - 66, 10, '#ffb84d');
  lantern(ctx, x + 52, base - 66, 10, '#ff8ab0');
}

function bridge(ctx, twin) {
  ctx.strokeStyle = '#a8432e';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(330, 404);
  ctx.quadraticCurveTo(420, 336, 510, 404);
  ctx.stroke();
  ctx.strokeStyle = '#c65a3a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(330, 388);
  ctx.quadraticCurveTo(420, 320, 510, 388);
  ctx.stroke();
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    const x = (1 - t) * (1 - t) * 330 + 2 * (1 - t) * t * 420 + t * t * 510;
    const y = (1 - t) * (1 - t) * 396 + 2 * (1 - t) * t * 328 + t * t * 396;
    line(ctx, x, y, x, y - 20, '#8a3b2e', 4.4);
  }
  lantern(ctx, 344, 366, 11, '#ffb84d');
  if (!twin.has('bridge-lantern')) lantern(ctx, 398, 330, 11, '#ff8ab0');
  lantern(ctx, 496, 366, 11, '#ffd98a');
}

function koi(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 24 * s, 9 * s, color);
  poly(ctx, [[x - 22 * s, y], [x - 38 * s, y - 11 * s], [x - 38 * s, y + 11 * s]], color);
  circle(ctx, x + 14 * s, y - 2 * s, 2.6 * s, '#241c26');
  ellipse(ctx, x + 2 * s, y, 8 * s, 5 * s, 'rgba(255,255,255,0.55)');
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y, 34 * s, 13 * s, 0, 0, Math.PI * 2); ctx.stroke();
}

function lilyPad(ctx, x, y, flower) {
  ctx.fillStyle = '#2e8b57';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.ellipse(x, y, 24, 10, 0, 0.35, Math.PI * 2 - 0.35);
  ctx.closePath(); ctx.fill();
  if (flower) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ellipse(ctx, x + Math.cos(a) * 7, y - 6 + Math.sin(a) * 4, 6, 4, '#ffb3c8');
    }
    circle(ctx, x, y - 6, 4, '#ffd98a');
  }
}

function butterfly(ctx, x, y, color) {
  ellipse(ctx, x - 11, y - 6, 11, 7, color);
  ellipse(ctx, x + 11, y - 6, 11, 7, color);
  ellipse(ctx, x - 9, y + 7, 8, 5.4, color);
  ellipse(ctx, x + 9, y + 7, 8, 5.4, color);
  ellipse(ctx, x, y, 3, 11, '#33272e');
  ctx.strokeStyle = '#33272e'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y - 10); ctx.quadraticCurveTo(x - 8, y - 20, x - 13, y - 21); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 10); ctx.quadraticCurveTo(x + 8, y - 20, x + 13, y - 21); ctx.stroke();
  circle(ctx, x - 11, y - 6, 3, 'rgba(255,255,255,0.8)');
  circle(ctx, x + 11, y - 6, 3, 'rgba(255,255,255,0.8)');
}

function flowerBed(ctx, x, y, color, rand) {
  ellipse(ctx, x, y + 12, 56, 15, '#24543e');
  for (let i = 0; i < 16; i++) {
    const fx = x - 48 + rand() * 96, fy = y - 4 + rand() * 22;
    line(ctx, fx, fy + 10, fx, fy, '#2e8b57', 2.2);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(ctx, fx + Math.cos(a) * 4.6, fy + Math.sin(a) * 4.6, 3.6, color);
    }
    circle(ctx, fx, fy, 2.8, '#fff6d8');
  }
}
