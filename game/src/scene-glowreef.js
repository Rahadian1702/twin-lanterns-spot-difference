// Scene 5 — Bioluminescent Reef, the finale. Fifteen differences, the
// smallest radii, everything glowing violet, teal and rose.
import { rng, circle, ellipse, poly } from './paint.js';
import { water, motes, bubbles, seabed, rock, coral, seaFan, anemone, kelp,
  fish, school, jelly, turtle, starfish, shell, urchin, sub, glowDot } from './paint-reef.js';

export const glowReef = {
  name: 'Bioluminescent Reef',
  time: 300,
  diffs: [
    { id: 'sub-beam', x: 250, y: 128, r: 46, label: 'The submersible beam went dark' },
    { id: 'jelly-gone', x: 520, y: 92, r: 40, label: 'A glowing jellyfish vanished' },
    { id: 'turtle-glow', x: 428, y: 196, r: 42, label: 'The turtle lost its glowing spots' },
    { id: 'coral-hue', x: 118, y: 398, r: 40, label: 'The great coral turned rose' },
    { id: 'fan-gone', x: 586, y: 380, r: 40, label: 'A sea fan vanished' },
    { id: 'anemone-hue', x: 300, y: 430, r: 38, label: 'The anemone turned teal' },
    { id: 'fish-stripes', x: 196, y: 262, r: 38, label: 'A neon fish lost a stripe' },
    { id: 'fish-gone', x: 556, y: 220, r: 36, label: 'A violet fish swam away' },
    { id: 'star-hue', x: 84, y: 452, r: 36, label: 'The starfish turned gold' },
    { id: 'shell-gone', x: 462, y: 456, r: 36, label: 'A glowing shell vanished' },
    { id: 'urchin-gone', x: 368, y: 458, r: 34, label: 'A violet urchin is missing' },
    { id: 'orb-row', x: 330, y: 84, r: 38, label: 'A row of light orbs went out' },
    { id: 'kelp-glow', x: 40, y: 300, r: 36, label: 'Glowing kelp bulbs vanished' },
    { id: 'manta-spot', x: 150, y: 84, r: 42, label: 'The manta ray lost a spot' },
    { id: 'crystal-hue', x: 640 - 60, y: 446, r: 38, label: 'The crystal cluster turned rose' },
  ],
  draw(ctx, twin) {
    water(ctx, [[0, '#1b2a6b'], [0.4, '#123a6e'], [0.75, '#0a2a52'], [1, '#061a38']]);
    // violet aurora glow behind the reef
    for (const [x, y, r, c] of [[150, 120, 220, 'rgba(138,92,255,0.32)'],
      [500, 90, 200, 'rgba(46,211,183,0.26)'], [340, 300, 260, 'rgba(255,93,143,0.18)']]) {
      const g = ctx.createRadialGradient(x, y, 10, x, y, r);
      g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    school(ctx, 141, 340, 140, 30, 'rgba(20,40,90,0.85)', 260);
    motes(ctx, 252, 150, '170,255,240');
    bubbles(ctx, 363, 24);
    manta(ctx, 150, 84, 1.0, twin.has('manta-spot'));
    if (!twin.has('orb-row')) {
      for (let i = 0; i < 5; i++) {
        glowDot(ctx, 292 + i * 19, 84 + Math.sin(i * 1.2) * 9, 3.6,
          'rgba(255,215,120,0.95)');
      }
    }
    sub(ctx, 180, 150, 0.92, '#f2b63c', !twin.has('sub-beam'), 3);
    if (!twin.has('jelly-gone')) jelly(ctx, 520, 92, 0.95, '#ff9fd0', 'rgba(255,140,200,0.5)');
    jelly(ctx, 612, 150, 0.6, '#8ae6ff', 'rgba(120,220,255,0.45)');
    jelly(ctx, 84, 196, 0.55, '#c8a8ff', 'rgba(180,140,255,0.45)');
    turtle(ctx, 428, 196, 1.18, '#1e5c46', '#2e8a66');
    if (!twin.has('turtle-glow')) {
      for (const [dx, dy] of [[-24, -12], [0, -18], [24, -10], [-8, 4], [16, 6]]) {
        glowDot(ctx, 428 + dx, 196 + dy, 3.4, 'rgba(94,255,210,0.95)');
      }
    }
    fish(ctx, 196, 262, 1.0, '#2ed3ff', '#0e7fa8', 1,
      twin.has('fish-stripes') ? 2 : 3, '#083b4c');
    if (!twin.has('fish-gone')) fish(ctx, 556, 220, 0.9, '#b388ff', '#6a3fd4', -1, 1, '#ffffff');
    fish(ctx, 330, 300, 0.8, '#ff5d8f', '#c2185b', -1, 2, '#ffffff');
    fish(ctx, 96, 320, 0.72, '#ffd23c', '#e8a81e', 1, 1, '#5c2e04');
    fish(ctx, 268, 356, 0.66, '#2ee6c8', '#0e8a6b', 1, 1, '#083b4c');
    fish(ctx, 470, 330, 0.7, '#ffd23c', '#e8a81e', -1, 2, '#5c2e04');
    fish(ctx, 150, 368, 0.58, '#ff9fd0', '#c2185b', 1);
    school(ctx, 696, 320, 238, 16, 'rgba(94,200,255,0.55)', 200);
    seabed(ctx, 474, 410, '#4a5a8a', '#2a3560');
    rock(ctx, 140, 452, 240, 76, '#2c3a63', '#42548a');
    rock(ctx, 520, 456, 240, 70, '#28355c', '#3c4e80');
    rock(ctx, 340, 466, 200, 52, '#31406b', '#485c94');
    // glowing coral garden
    coral(ctx, 118, 428, 1.3, twin.has('coral-hue') ? '#ff5d8f' : '#2ed3b7',
      twin.has('coral-hue') ? '#ffd1dc' : '#c8fff2');
    coral(ctx, 478, 436, 1.05, '#ff9f43', '#ffe3b3');
    coral(ctx, 246, 448, 0.85, '#b388ff', '#e6d9ff');
    coral(ctx, 392, 452, 0.75, '#ff6b81', '#ffd1dc');
    if (!twin.has('fan-gone')) seaFan(ctx, 586, 446, 1.0, '#ff5d8f');
    seaFan(ctx, 196, 458, 0.78, '#2ed3ff');
    anemone(ctx, 300, 444, 1.0, twin.has('anemone-hue') ? '#2ed3b7' : '#ff7bac',
      twin.has('anemone-hue') ? '#c8fff2' : '#ffe3ee');
    anemone(ctx, 540, 452, 0.8, '#b388ff', '#e6d9ff');
    kelp(ctx, 36, 470, 300, '#0e7a5f', 14);
    kelp(ctx, 618, 470, 260, '#0e7a5f', -12);
    if (!twin.has('kelp-glow')) {
      for (const [x, y] of [[40, 300], [30, 356], [50, 246]]) {
        glowDot(ctx, x, y, 4.4, 'rgba(94,255,210,0.95)');
      }
    }
    glowDot(ctx, 618, 320, 4.4, 'rgba(255,170,220,0.95)');
    glowDot(ctx, 606, 262, 4, 'rgba(255,170,220,0.9)');
    crystalCluster(ctx, 580, 462, twin.has('crystal-hue') ? '#ff5d8f' : '#2ed3ff');
    starfish(ctx, 84, 452, 0.95, twin.has('star-hue') ? '#ffd23c' : '#2ed3ff');
    starfish(ctx, 428, 464, 0.7, '#ff8a3c');
    if (!twin.has('shell-gone')) {
      shell(ctx, 462, 460, 0.95, '#ffb3d9');
      glowDot(ctx, 462, 450, 3.6, 'rgba(255,180,220,0.9)');
    }
    if (!twin.has('urchin-gone')) urchin(ctx, 368, 458, 0.9, '#6a3fd4');
    // firefly plankton sparkles over the sand
    const rand = rng(585);
    for (let i = 0; i < 34; i++) {
      glowDot(ctx, rand() * 640, 360 + rand() * 110, 1.8,
        `rgba(150,255,230,${0.4 + rand() * 0.5})`);
    }
  },
};

function manta(ctx, x, y, s, spotGone) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#3d5a8a';
  ctx.beginPath();
  ctx.moveTo(-78, 6);
  ctx.quadraticCurveTo(-30, -26, 6, -14);
  ctx.quadraticCurveTo(44, -24, 80, 2);
  ctx.quadraticCurveTo(40, 20, 4, 16);
  ctx.quadraticCurveTo(-38, 22, -78, 6);
  ctx.fill();
  ctx.fillStyle = '#5a7ab0';
  ctx.beginPath();
  ctx.moveTo(-78, 6); ctx.quadraticCurveTo(-30, -26, 6, -14);
  ctx.quadraticCurveTo(-20, 2, -78, 6); ctx.fill();
  ellipse(ctx, 66, -2, 14, 9, '#3d5a8a');               // head
  circle(ctx, 72, -5, 2.6, '#bfefff');
  ctx.strokeStyle = '#3d5a8a'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-70, 8);
  ctx.quadraticCurveTo(-104, 20, -122, 40); ctx.stroke(); // tail
  for (const [dx, dy] of [[-40, -4], [-12, -10], [18, -6], [40, 2], [-24, 6]]) {
    circle(ctx, dx, dy, 4.4, 'rgba(190,240,255,0.9)');
  }
  if (!spotGone) circle(ctx, 2, 2, 5.2, 'rgba(190,240,255,0.95)');
  ctx.restore();
}

function crystalCluster(ctx, x, y, color) {
  const g = ctx.createRadialGradient(x, y - 18, 2, x, y - 18, 56);
  g.addColorStop(0, 'rgba(140,220,255,0.4)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(x - 56, y - 74, 112, 112);
  for (const [dx, h, w] of [[-18, 32, 10], [0, 50, 13], [18, 36, 10]]) {
    poly(ctx, [[x + dx - w, y], [x + dx, y - h], [x + dx + w, y]], color);
    poly(ctx, [[x + dx, y - h], [x + dx + w, y], [x + dx + 2, y]], 'rgba(255,255,255,0.45)');
  }
}
