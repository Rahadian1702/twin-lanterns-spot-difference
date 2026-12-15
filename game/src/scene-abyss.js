// Scene 4 — Abyssal Vents. Fourteen differences in the black-smoker dark,
// lit only by the submersible beam and things that glow.
import { rng, circle, ellipse, poly, line } from './paint.js';
import { water, motes, bubbles, rock, fish, sub, glowDot, urchin } from './paint-reef.js';

export const abyss = {
  name: 'Abyssal Vents',
  time: 270,
  diffs: [
    { id: 'angler-lure', x: 457, y: 109, r: 40, label: 'The anglerfish lure went dark' },
    { id: 'sub-porthole', x: 150, y: 150, r: 42, label: 'A submersible porthole vanished' },
    { id: 'vent-plume', x: 330, y: 210, r: 44, label: 'A vent plume stopped smoking' },
    { id: 'crab-hue', x: 240, y: 438, r: 38, label: 'A vent crab turned white' },
    { id: 'worm-cluster', x: 430, y: 428, r: 40, label: 'A tube-worm cluster vanished' },
    { id: 'glowfish', x: 586, y: 262, r: 38, label: 'A glowing fish swam away' },
    { id: 'crystal-hue', x: 86, y: 404, r: 40, label: 'A crystal cluster changed colour' },
    { id: 'eel-gone', x: 372, y: 330, r: 42, label: 'The gulper eel vanished' },
    { id: 'sparkle-row', x: 200, y: 286, r: 38, label: 'A row of plankton lights went out' },
    { id: 'urchin-hue', x: 540, y: 450, r: 36, label: 'The urchin turned red' },
    { id: 'clam-pearl', x: 322, y: 452, r: 38, label: 'The giant clam lost its pearl' },
    { id: 'jelly-hue', x: 376, y: 70, r: 40, label: 'The deep jelly changed colour' },
    { id: 'crack-glow', x: 140, y: 466, r: 38, label: 'A lava crack cooled dark' },
    { id: 'shrimp-gone', x: 606, y: 372, r: 36, label: 'A vent shrimp vanished' },
  ],
  draw(ctx, twin) {
    water(ctx, [[0, '#0a1230'], [0.5, '#060b22'], [1, '#02040f']]);
    motes(ctx, 131, 130, '150,220,255');
    bubbles(ctx, 242, 14);
    // distant vent silhouettes
    for (const [x, h] of [[60, 190], [210, 140], [470, 170], [610, 210]]) {
      poly(ctx, [[x - 34, 480], [x - 12, 480 - h], [x + 14, 480 - h], [x + 36, 480]],
        'rgba(16,24,52,0.9)');
    }
    // hero submersible with its beam sweeping the vents
    sub(ctx, 150, 150, 1.0, '#f2b63c', true, twin.has('sub-porthole') ? 2 : 3);
    angler(ctx, 528, 168, 1.05, twin.has('angler-lure'));
    deepJelly(ctx, 376, 70, twin.has('jelly-hue'));
    if (!twin.has('glowfish')) {
      fish(ctx, 586, 262, 0.8, '#2ed3ff', '#0e7fa8', -1);
      glowDot(ctx, 586, 262, 5, 'rgba(80,220,255,0.65)');
    }
    fish(ctx, 300, 96, 0.62, '#8a7bb8', '#4a3a72', 1);
    glowDot(ctx, 286, 92, 3, 'rgba(180,160,255,0.7)');
    if (!twin.has('eel-gone')) eel(ctx, 372, 330);
    if (!twin.has('sparkle-row')) {
      for (let i = 0; i < 6; i++) {
        glowDot(ctx, 158 + i * 17, 286 + Math.sin(i * 1.4) * 8, 3.2,
          'rgba(94,255,210,0.85)');
      }
    }
    // black-smoker chimneys with smoke plumes
    chimney(ctx, 330, 470, 210, !twin.has('vent-plume'));
    chimney(ctx, 96, 480, 150, true);
    chimney(ctx, 566, 480, 180, true);
    // basalt floor
    poly(ctx, [[0, 480], [0, 428], [120, 444], [260, 430], [420, 448],
      [540, 434], [640, 446], [640, 480]], '#141c36');
    rock(ctx, 220, 470, 170, 44, '#1c2747', '#2c3a63');
    rock(ctx, 480, 474, 190, 40, '#182240', '#28355c');
    // glowing lava cracks
    crack(ctx, 430, 464, '#ff7b2e');
    if (!twin.has('crack-glow')) crack(ctx, 140, 466, '#ff9f43');
    else crack(ctx, 140, 466, '#3a2a20');
    crystal(ctx, 86, 424, twin.has('crystal-hue') ? '#ff5d8f' : '#2ed3ff');
    crystal(ctx, 604, 440, '#8a5cff');
    if (!twin.has('worm-cluster')) worms(ctx, 430, 448);
    worms(ctx, 268, 458);
    ventCrab(ctx, 240, 444, 1.0, twin.has('crab-hue') ? '#f4ead8' : '#ff8a3c');
    ventCrab(ctx, 500, 462, 0.7, '#ffb84d');
    clam(ctx, 322, 458, twin.has('clam-pearl'));
    urchin(ctx, 540, 450, 0.95, twin.has('urchin-hue') ? '#c0392b' : '#4a3a72');
    if (!twin.has('shrimp-gone')) shrimp(ctx, 606, 372);
    shrimp(ctx, 360, 392);
  },
};

function chimney(ctx, x, base, h, smoking) {
  poly(ctx, [[x - 30, base], [x - 13, base - h], [x + 15, base - h], [x + 32, base]], '#232c47');
  poly(ctx, [[x - 13, base - h], [x + 15, base - h], [x + 6, base - h * 0.55],
    [x - 8, base - h * 0.6]], '#39466b');
  ellipse(ctx, x + 1, base - h, 15, 6, '#0c1122');
  glowDot(ctx, x + 1, base - h, 4, 'rgba(255,140,60,0.8)');
  if (smoking) {
    const rand = rng(x * 7 + h);
    for (let i = 0; i < 16; i++) {
      const t = i / 16;
      const px = x + Math.sin(t * 5 + x) * 16 * t + (rand() - 0.5) * 12;
      const py = base - h - 12 - t * 130;
      circle(ctx, px, py, 7 + t * 20, `rgba(70,80,110,${0.4 - t * 0.26})`);
    }
  }
}

function angler(ctx, x, y, s, lureDark) {
  ctx.save(); ctx.translate(x, y); ctx.scale(-s, s); // faces left, toward the sub
  ellipse(ctx, 0, 0, 52, 40, '#2c3550');
  ellipse(ctx, 8, 10, 38, 26, '#39466b');
  poly(ctx, [[-46, 0], [-78, -26], [-70, 0], [-78, 26]], '#232c47'); // tail
  poly(ctx, [[-6, -36], [18, -54], [28, -32]], '#232c47');           // dorsal
  // huge toothy jaw
  ctx.fillStyle = '#141c30';
  ctx.beginPath(); ctx.ellipse(34, 12, 26, 17, 0.25, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8f4f8';
  for (let i = 0; i < 7; i++) {
    const tx = 16 + i * 7;
    poly(ctx, [[tx, 0], [tx + 5, 0], [tx + 2.5, 11]], '#e8f4f8');
    poly(ctx, [[tx, 26], [tx + 5, 26], [tx + 2.5, 16]], '#e8f4f8');
  }
  circle(ctx, 22, -16, 6, '#ffd98a'); circle(ctx, 22, -16, 3, '#141c30');
  // lure stalk + glowing bulb (the difference)
  ctx.strokeStyle = '#39466b'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(16, -36);
  ctx.quadraticCurveTo(44, -72, 66, -58); ctx.stroke();
  if (lureDark) circle(ctx, 68, -56, 7, '#3a4666');
  else glowDot(ctx, 68, -56, 7, 'rgba(140,255,230,0.95)');
  ctx.restore();
}

function deepJelly(ctx, x, y, violet) {
  const c = violet ? '#b388ff' : '#ff6fa5';
  const g = ctx.createRadialGradient(x, y, 2, x, y, 66);
  g.addColorStop(0, violet ? 'rgba(160,110,255,0.45)' : 'rgba(255,110,170,0.45)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(x - 66, y - 66, 132, 150);
  ctx.fillStyle = c; ctx.globalAlpha = 0.85;
  ctx.beginPath(); ctx.arc(x, y, 27, Math.PI, 0);
  ctx.quadraticCurveTo(x + 14, y + 11, x, y + 7);
  ctx.quadraticCurveTo(x - 14, y + 11, x - 27, y); ctx.fill(); ctx.globalAlpha = 1;
  ellipse(ctx, x - 8, y - 15, 10, 6, 'rgba(255,255,255,0.6)');
  ctx.strokeStyle = c; ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) {
    ctx.lineWidth = i === 0 ? 4.6 : 2.8;
    ctx.beginPath(); ctx.moveTo(x + i * 7, y + 6);
    ctx.bezierCurveTo(x + i * 9, y + 32, x + i * 4, y + 50, x + i * 8, y + 76);
    ctx.stroke();
  }
}

function eel(ctx, x, y) {
  ctx.strokeStyle = '#5a7fa8'; ctx.lineCap = 'round'; ctx.lineWidth = 15;
  ctx.beginPath(); ctx.moveTo(x - 78, y + 22);
  ctx.bezierCurveTo(x - 30, y - 26, x + 34, y + 30, x + 72, y - 8); ctx.stroke();
  ctx.strokeStyle = '#8ab4d9'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x - 78, y + 18);
  ctx.bezierCurveTo(x - 30, y - 30, x + 34, y + 26, x + 72, y - 12); ctx.stroke();
  ellipse(ctx, x + 80, y - 10, 17, 12, '#5a7fa8');
  circle(ctx, x + 86, y - 14, 3, '#ffd98a');
  for (let i = 0; i < 7; i++) {
    glowDot(ctx, x - 60 + i * 20, y + 16 - Math.sin(i * 1.1) * 18, 2.4,
      'rgba(120,220,255,0.8)');
  }
}

function crack(ctx, x, y, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.shadowColor = color; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.moveTo(x - 44, y);
  ctx.lineTo(x - 18, y - 6); ctx.lineTo(x + 4, y + 2);
  ctx.lineTo(x + 26, y - 5); ctx.lineTo(x + 48, y); ctx.stroke();
  ctx.shadowBlur = 0;
}

function crystal(ctx, x, y, color) {
  const g = ctx.createRadialGradient(x, y - 16, 2, x, y - 16, 58);
  g.addColorStop(0, 'rgba(120,220,255,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(x - 58, y - 74, 116, 116);
  for (const [dx, h, w] of [[-20, 34, 11], [0, 52, 14], [20, 38, 11], [34, 24, 8]]) {
    poly(ctx, [[x + dx - w, y], [x + dx, y - h], [x + dx + w, y]], color);
    poly(ctx, [[x + dx, y - h], [x + dx + w, y], [x + dx + 2, y]], 'rgba(255,255,255,0.4)');
  }
}

function worms(ctx, x, y) {
  for (let i = 0; i < 9; i++) {
    const dx = -30 + i * 8, h = 30 + (i % 3) * 9;
    line(ctx, x + dx, y, x + dx + (i % 2 ? 4 : -4), y - h, '#e8e0d0', 5);
    circle(ctx, x + dx + (i % 2 ? 4 : -4), y - h - 3, 5.5, '#e63946');
  }
}

function ventCrab(ctx, x, y, s, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineWidth = 4.5;
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(side * 18, 2 + i * 4);
      ctx.lineTo(side * (34 + i * 4), 12 + i * 4); ctx.stroke();
    }
    circle(ctx, side * 30, -16, 9, color);
  }
  ellipse(ctx, 0, 0, 25, 15, color);
  circle(ctx, -7, -14, 3.4, '#141c30'); circle(ctx, 7, -14, 3.4, '#141c30');
  ctx.restore();
}

function clam(ctx, x, y, pearlGone) {
  ctx.fillStyle = '#5a6c8c';
  ctx.beginPath(); ctx.ellipse(x, y, 34, 15, 0, 0, Math.PI); ctx.fill();
  ctx.save(); ctx.translate(x - 32, y - 2); ctx.rotate(-0.5);
  ctx.fillStyle = '#7488a8';
  ctx.beginPath(); ctx.ellipse(32, 0, 34, 15, 0, Math.PI, 0); ctx.fill();
  ctx.restore();
  ellipse(ctx, x, y - 4, 24, 8, '#c9b8d9');
  if (!pearlGone) {
    glowDot(ctx, x, y - 10, 7, 'rgba(255,240,250,0.95)');
    circle(ctx, x, y - 10, 7, '#fff5fa');
    circle(ctx, x - 2, y - 13, 2.4, '#ffffff');
  }
}

function shrimp(ctx, x, y) {
  ctx.strokeStyle = '#ffd9c9'; ctx.lineCap = 'round'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(x, y, 14, Math.PI * 0.9, Math.PI * 2.05); ctx.stroke();
  line(ctx, x + 12, y - 8, x + 34, y - 22, '#ffd9c9', 2.4);
  line(ctx, x + 12, y - 6, x + 36, y - 12, '#ffd9c9', 2.4);
  circle(ctx, x + 13, y - 7, 3, '#2a1408');
}
