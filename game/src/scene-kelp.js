// Scene 2 — Kelp Forest. Twelve differences hidden among the swaying fronds.
import { rng, circle, ellipse, line } from './paint.js';
import { water, rays, motes, bubbles, seabed, rock, coral, anemone, kelp,
  fish, school, jelly, starfish, shell, urchin } from './paint-reef.js';

export const kelpForest = {
  name: 'Kelp Forest',
  time: 210,
  diffs: [
    { id: 'jelly-gone', x: 120, y: 96, r: 42, label: 'A jellyfish drifted away' },
    { id: 'seahorse-hue', x: 300, y: 150, r: 38, label: 'The seahorse turned pink' },
    { id: 'garibaldi', x: 500, y: 120, r: 42, label: 'The orange fish changed colour' },
    { id: 'octopus-eye', x: 452, y: 330, r: 44, label: 'The octopus closed an eye' },
    { id: 'crab-claw', x: 168, y: 436, r: 40, label: 'The crab lost a claw' },
    { id: 'kelp-bulb', x: 72, y: 250, r: 36, label: 'A kelp bulb vanished' },
    { id: 'kelp-bulb2', x: 576, y: 300, r: 36, label: 'Another kelp bulb vanished' },
    { id: 'urchin-gone', x: 356, y: 448, r: 36, label: 'A sea urchin is missing' },
    { id: 'anemone-hue', x: 540, y: 428, r: 40, label: 'The anemone turned orange' },
    { id: 'fish-stripe', x: 210, y: 250, r: 40, label: 'A striped fish lost a stripe' },
    { id: 'shell-hue', x: 262, y: 452, r: 36, label: 'The shell turned teal' },
    { id: 'star-gone', x: 612, y: 452, r: 36, label: 'A starfish vanished' },
  ],
  draw(ctx, twin) {
    water(ctx, [[0, '#3fae8a'], [0.4, '#177a6b'], [0.8, '#0b4f57'], [1, '#07333d']]);
    rays(ctx, 111, 0.12);
    // far kelp silhouettes
    for (const [x, h] of [[40, 380], [110, 330], [210, 400], [330, 350], [450, 390], [560, 340], [620, 400]]) {
      kelp(ctx, x, 470, h, 'rgba(8,70,58,0.65)', 18);
    }
    school(ctx, 222, 320, 70, 26, 'rgba(10,80,70,0.8)', 240);
    motes(ctx, 333, 80, '200,255,220');
    bubbles(ctx, 444, 22);
    if (!twin.has('jelly-gone')) jelly(ctx, 120, 96, 0.85, '#ffb3d9', 'rgba(255,150,205,0.4)');
    jelly(ctx, 556, 74, 0.62, '#a8e6ff', 'rgba(140,220,255,0.4)');
    seahorse(ctx, 300, 150, 1.1, twin.has('seahorse-hue') ? '#ff6fa5' : '#ffd23c');
    seahorse(ctx, 352, 196, 0.75, '#ffb84d');
    fish(ctx, 500, 120, 1.1, twin.has('garibaldi') ? '#3c8dff' : '#ff7b2e',
      twin.has('garibaldi') ? '#1b4fa8' : '#d95d04', -1);
    fish(ctx, 210, 250, 1.0, '#e8f4f8', '#33566b', 1,
      twin.has('fish-stripe') ? 2 : 3, '#173f5f');
    fish(ctx, 140, 316, 0.8, '#ffd23c', '#e8a81e', 1, 1, '#173f5f');
    fish(ctx, 404, 238, 0.85, '#ff5d8f', '#c2185b', -1, 2, '#ffffff');
    fish(ctx, 96, 180, 0.7, '#4dd0e1', '#00838f', 1);
    seabed(ctx, 555, 416, '#9db98a', '#5d7a52');
    rock(ctx, 452, 452, 200, 70, '#33504e', '#4d7370');
    rock(ctx, 130, 458, 190, 58, '#2c4a4c', '#466e6c');
    // near kelp, framing the scene
    kelp(ctx, 56, 472, 420, '#12a150', 16);
    kelp(ctx, 96, 472, 340, '#0e8a5f', -14);
    kelp(ctx, 258, 472, 380, '#12a150', 15);
    kelp(ctx, 592, 472, 430, '#0e8a5f', -16);
    kelp(ctx, 548, 472, 310, '#17b06b', 12);
    kelp(ctx, 392, 472, 300, '#0e8a5f', -12);
    if (!twin.has('kelp-bulb')) { circle(ctx, 72, 250, 13, '#ffd23c'); circle(ctx, 68, 246, 4, '#fff3b0'); }
    if (!twin.has('kelp-bulb2')) { circle(ctx, 576, 300, 13, '#ffd23c'); circle(ctx, 572, 296, 4, '#fff3b0'); }
    circle(ctx, 262, 180, 11, '#ffd23c'); circle(ctx, 396, 300, 11, '#ffd23c');
    coral(ctx, 316, 448, 0.8, '#ff8a5c', '#ffe3b3');
    anemone(ctx, 540, 440, 0.95, twin.has('anemone-hue') ? '#ff9f43' : '#c56cf0',
      twin.has('anemone-hue') ? '#ffe3b3' : '#ecd7ff');
    octopus(ctx, 452, 336, 1.05, twin.has('octopus-eye'));
    crab(ctx, 168, 442, 1.0, twin.has('crab-claw'));
    crab(ctx, 486, 458, 0.65, false);
    if (!twin.has('urchin-gone')) urchin(ctx, 356, 448, 1.0);
    urchin(ctx, 84, 458, 0.8);
    shell(ctx, 262, 454, 0.95, twin.has('shell-hue') ? '#2ed3b7' : '#ffb3c7');
    starfish(ctx, 214, 462, 0.75, '#ff8a3c');
    if (!twin.has('star-gone')) starfish(ctx, 612, 452, 0.85, '#ffd23c');
  },
};

function seahorse(ctx, x, y, s, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(0, -34);
  ctx.bezierCurveTo(18, -18, 16, 8, 2, 24);
  ctx.bezierCurveTo(-10, 38, 8, 50, 16, 40); ctx.stroke();
  ellipse(ctx, 4, -40, 13, 10, color);                    // head
  line(ctx, 14, -40, 34, -36, color, 6);                  // snout
  polyFin(ctx, color);
  circle(ctx, 6, -44, 2.6, '#173f2e');
  ctx.strokeStyle = 'rgba(120,70,10,0.5)'; ctx.lineWidth = 2.4;
  for (const yy of [-22, -8, 6, 18]) {
    ctx.beginPath(); ctx.arc(6, yy, 10, -0.6, 1.4); ctx.stroke();
  }
  ctx.restore();
}
function polyFin(ctx, color) {
  ctx.fillStyle = color; ctx.globalAlpha = 0.75;
  ctx.beginPath(); ctx.moveTo(-8, -16); ctx.lineTo(-30, -28);
  ctx.lineTo(-24, -2); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function octopus(ctx, x, y, s, eyeClosed) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#e85d8a'; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const dx = -34 + i * 14;
    ctx.lineWidth = 11;
    ctx.beginPath(); ctx.moveTo(dx, 26);
    ctx.quadraticCurveTo(dx + (i % 2 ? 16 : -16), 52, dx + (i % 2 ? 26 : -26), 62);
    ctx.stroke();
    circle(ctx, dx + (i % 2 ? 26 : -26), 62, 5, '#ffb3c7');
  }
  ellipse(ctx, 0, 0, 42, 38, '#f06a96');
  ellipse(ctx, -12, -16, 18, 12, 'rgba(255,255,255,0.35)');
  for (const [dx, dy] of [[-24, -6], [18, -22], [28, 6], [-6, 14]]) {
    circle(ctx, dx, dy, 5, '#c2185b');
  }
  circle(ctx, -14, 2, 7, '#ffffff'); circle(ctx, 14, 2, 7, '#ffffff');
  if (eyeClosed) line(ctx, 8, 2, 20, 2, '#5c1030', 3.4);
  else circle(ctx, 14, 2, 3.6, '#2a0a18');
  circle(ctx, -14, 2, 3.6, '#2a0a18');
  ctx.strokeStyle = '#8a1c44'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 14, 9, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
}

function crab(ctx, x, y, s, clawGone) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#d95d39'; ctx.lineCap = 'round'; ctx.lineWidth = 5;
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(side * 22, 4 + i * 4);
      ctx.lineTo(side * (40 + i * 4), 14 + i * 5); ctx.stroke();
    }
  }
  ellipse(ctx, 0, 0, 30, 18, '#ff7b4d');
  ellipse(ctx, 0, -5, 22, 11, '#ff9a6b');
  for (const side of [-1, 1]) {
    if (clawGone && side === 1) continue;
    line(ctx, side * 24, -8, side * 42, -24, '#d95d39', 7);
    circle(ctx, side * 47, -28, 12, '#ff7b4d');
    polyClaw(ctx, side);
  }
  line(ctx, -8, -16, -10, -28, '#d95d39', 4);
  line(ctx, 8, -16, 10, -28, '#d95d39', 4);
  circle(ctx, -10, -30, 4.5, '#ffffff'); circle(ctx, 10, -30, 4.5, '#ffffff');
  circle(ctx, -10, -30, 2.2, '#2a1408'); circle(ctx, 10, -30, 2.2, '#2a1408');
  ctx.restore();
}
function polyClaw(ctx, side) {
  ctx.fillStyle = '#ffb08a';
  ctx.beginPath();
  ctx.moveTo(side * 47, -38); ctx.lineTo(side * 60, -44); ctx.lineTo(side * 52, -30);
  ctx.closePath(); ctx.fill();
}
