// Scene 3 — Sunken Wreck. Thirteen differences aboard a treasure galleon.
import { circle, ellipse, rect, poly, line } from './paint.js';
import { water, rays, motes, bubbles, seabed, rock, coral, seaFan, anemone,
  fish, school, starfish, shell, glowDot } from './paint-reef.js';

export const wreck = {
  name: 'Sunken Wreck',
  time: 240,
  diffs: [
    { id: 'flag-hue', x: 322, y: 66, r: 38, label: 'The tattered flag changed colour' },
    { id: 'porthole-dark', x: 452, y: 300, r: 36, label: 'A porthole went dark' },
    { id: 'chest-shut', x: 150, y: 420, r: 44, label: 'The treasure chest slammed shut' },
    { id: 'anchor-gone', x: 556, y: 408, r: 42, label: 'The anchor vanished' },
    { id: 'wheel-spoke', x: 322, y: 240, r: 40, label: 'The ship wheel lost a spoke' },
    { id: 'barrel-gone', x: 86, y: 356, r: 38, label: 'A barrel rolled away' },
    { id: 'cannonball', x: 500, y: 446, r: 36, label: 'A cannonball is missing' },
    { id: 'sail-patch', x: 282, y: 146, r: 40, label: 'A sail patch changed colour' },
    { id: 'fish-hue', x: 104, y: 170, r: 40, label: 'A reef fish changed colour' },
    { id: 'coral-hue', x: 386, y: 392, r: 40, label: 'Coral on the hull turned teal' },
    { id: 'coin-pile', x: 226, y: 452, r: 36, label: 'A pile of gold coins vanished' },
    { id: 'rope-cut', x: 452, y: 150, r: 38, label: 'A rigging rope was cut' },
    { id: 'star-hue', x: 610, y: 458, r: 34, label: 'The starfish turned violet' },
  ],
  draw(ctx, twin) {
    water(ctx, [[0, '#2e8fb8'], [0.45, '#14608a'], [0.8, '#0a3d5e'], [1, '#062a44']]);
    rays(ctx, 121, 0.1);
    school(ctx, 232, 320, 56, 24, 'rgba(8,60,90,0.85)', 250);
    motes(ctx, 343, 80, '190,235,255');
    bubbles(ctx, 454, 20);
    // --- the galleon, tilted on the sand ---
    ctx.save(); ctx.translate(320, 330); ctx.rotate(-0.045); ctx.translate(-320, -330);
    // masts + rigging
    line(ctx, 322, 330, 322, 52, '#4a3220', 9);
    line(ctx, 452, 330, 452, 108, '#4a3220', 7);
    line(ctx, 196, 330, 196, 118, '#4a3220', 7);
    if (!twin.has('rope-cut')) line(ctx, 452, 112, 322, 60, 'rgba(230,220,190,0.75)', 2.4);
    line(ctx, 196, 122, 322, 60, 'rgba(230,220,190,0.75)', 2.4);
    line(ctx, 322, 60, 560, 300, 'rgba(230,220,190,0.55)', 2.2);
    line(ctx, 322, 60, 92, 300, 'rgba(230,220,190,0.55)', 2.2);
    // tattered sails
    sail(ctx, 322, 92, 150, 118, twin.has('sail-patch'));
    sail(ctx, 452, 138, 104, 92, null);
    sail(ctx, 196, 146, 96, 84, null);
    // flag (difference)
    poly(ctx, [[322, 52], [322, 82], [366, 66]],
      twin.has('flag-hue') ? '#2ed3b7' : '#e63946');
    circle(ctx, 322, 50, 6, '#ffd23c');
    // hull
    poly(ctx, [[84, 300], [556, 300], [512, 404], [150, 404]], '#6b4226');
    poly(ctx, [[84, 300], [556, 300], [544, 330], [96, 330]], '#8a5a34');
    for (let i = 0; i < 4; i++) rect(ctx, 104 + i * 6, 338 + i * 17, 432 - i * 12, 5, 'rgba(40,22,10,0.55)');
    rect(ctx, 76, 288, 488, 16, '#54331c');
    // stern castle + bow sprit
    rect(ctx, 470, 236, 84, 56, '#7a4d2a');
    poly(ctx, [[462, 236], [562, 236], [512, 208]], '#54331c');
    line(ctx, 92, 296, 26, 238, '#4a3220', 7);
    // portholes, one dark in the twin
    for (let i = 0; i < 6; i++) {
      const px = 152 + i * 60;
      const dark = twin.has('porthole-dark') && px === 452;
      circle(ctx, px, 302, 15, '#3a2412');
      circle(ctx, px, 302, 11, dark ? '#12222e' : '#ffd98a');
      if (!dark) glowDot(ctx, px, 302, 3, 'rgba(255,205,110,0.55)');
    }
    // ship wheel on deck
    wheel(ctx, 322, 240, 34, twin.has('wheel-spoke'));
    rect(ctx, 316, 268, 12, 24, '#54331c');
    // cannon poking from the hull
    rect(ctx, 492, 352, 58, 15, '#2c2c34');
    circle(ctx, 552, 359, 10, '#1c1c22');
    ctx.restore();
    fish(ctx, 104, 170, 1.0, twin.has('fish-hue') ? '#ffd23c' : '#ff5d8f',
      twin.has('fish-hue') ? '#e8a81e' : '#c2185b', 1, 2, '#ffffff');
    fish(ctx, 540, 196, 0.85, '#3ec6e0', '#1b7fa8', -1, 1, '#ffffff');
    fish(ctx, 420, 452, 0.7, '#ff9f43', '#d97706', -1, 2, '#5c2e04');
    seabed(ctx, 565, 404, '#cbb27e', '#8a6f42');
    rock(ctx, 70, 462, 150, 52, '#3d4a63', '#5a6c8c');
    rock(ctx, 600, 466, 130, 46, '#3d4a63', '#5a6c8c');
    coral(ctx, 386, 420, 0.95, twin.has('coral-hue') ? '#2ed3b7' : '#ff6b81',
      twin.has('coral-hue') ? '#c8fff2' : '#ffd1dc');
    coral(ctx, 120, 446, 0.7, '#c56cf0', '#ecd7ff');
    seaFan(ctx, 300, 460, 0.72, '#ff9f43');
    anemone(ctx, 472, 452, 0.8, '#ff7bac', '#ffe3ee');
    // treasure chest (open vs shut)
    chest(ctx, 150, 428, twin.has('chest-shut'));
    if (!twin.has('coin-pile')) {
      for (const [dx, dy] of [[-16, 0], [0, -7], [16, 0], [-8, -13], [9, -13], [0, -19]]) {
        circle(ctx, 226 + dx, 458 + dy, 9, '#ffd23c');
        circle(ctx, 226 + dx, 458 + dy, 5.5, '#f2b63c');
      }
      glowDot(ctx, 226, 446, 4, 'rgba(255,215,90,0.7)');
    }
    if (!twin.has('barrel-gone')) barrel(ctx, 86, 368);
    barrel(ctx, 128, 384);
    if (!twin.has('anchor-gone')) anchor(ctx, 556, 416);
    // cannonballs
    circle(ctx, 472, 458, 13, '#26262e'); circle(ctx, 468, 453, 4, '#6b6b7a');
    if (!twin.has('cannonball')) { circle(ctx, 500, 446, 13, '#26262e'); circle(ctx, 496, 441, 4, '#6b6b7a'); }
    circle(ctx, 486, 432, 12, '#26262e'); circle(ctx, 482, 427, 3.6, '#6b6b7a');
    starfish(ctx, 610, 458, 0.85, twin.has('star-hue') ? '#8a5cff' : '#ff8a3c');
    shell(ctx, 340, 464, 0.8, '#ffb3c7');
  },
};

function sail(ctx, x, y, w, h, patchTeal) {
  ctx.fillStyle = 'rgba(238,230,210,0.92)';
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y);
  ctx.quadraticCurveTo(x + w * 0.32, y + h * 0.6, x + w * 0.4, y + h);
  ctx.lineTo(x - w * 0.42, y + h * 0.92);
  ctx.quadraticCurveTo(x - w * 0.3, y + h * 0.5, x - w / 2, y);
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,100,70,0.5)'; ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(x - w / 2 + 4, y + (h / 4) * i);
    ctx.lineTo(x + w / 2 - 6, y + (h / 4) * i); ctx.stroke();
  }
  // stitched patch (only the main sail carries one; it is a difference)
  if (patchTeal !== null) {
    rect(ctx, x - 58, y + 40, 32, 28, patchTeal ? '#2ed3b7' : '#e63946');
    ctx.strokeStyle = 'rgba(60,40,20,0.7)'; ctx.setLineDash([4, 4]);
    ctx.strokeRect(x - 58, y + 40, 32, 28); ctx.setLineDash([]);
  }
  line(ctx, x - w / 2 - 8, y, x + w / 2 + 8, y, '#4a3220', 5);
}

function wheel(ctx, x, y, r, spokeGone) {
  ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 4.5; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    if (spokeGone && i === 1) continue;
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6);
    ctx.lineTo(x + Math.cos(a) * (r + 11), y + Math.sin(a) * (r + 11));
    ctx.stroke();
    circle(ctx, x + Math.cos(a) * (r + 13), y + Math.sin(a) * (r + 13), 4.5, '#a56d3d');
  }
  circle(ctx, x, y, 9, '#54331c'); circle(ctx, x, y, 4, '#ffd23c');
}

function chest(ctx, x, y, shut) {
  if (!shut) {
    // open lid leaning back, gold spilling out
    ctx.save(); ctx.translate(x - 34, y - 22); ctx.rotate(-0.85);
    rect(ctx, 0, -20, 72, 22, '#7a4d2a'); rect(ctx, 0, -20, 72, 7, '#54331c');
    ctx.restore();
    for (const [dx, dy] of [[-22, -26], [-6, -32], [12, -28], [26, -22], [2, -22]]) {
      circle(ctx, x + dx, y + dy, 10, '#ffd23c');
    }
    glowDot(ctx, x, y - 34, 5, 'rgba(255,215,90,0.8)');
    circle(ctx, x - 14, y - 30, 5, '#ff5d8f'); circle(ctx, x + 18, y - 26, 5, '#2ed3b7');
  } else {
    ctx.fillStyle = '#7a4d2a';
    ctx.beginPath(); ctx.arc(x, y - 20, 37, Math.PI, 0); ctx.fill();
    rect(ctx, x - 37, y - 22, 74, 8, '#54331c');
  }
  rect(ctx, x - 38, y - 20, 76, 42, '#8a5a34');
  rect(ctx, x - 38, y - 20, 76, 8, '#6b4226');
  rect(ctx, x - 6, y - 20, 12, 42, '#c9a227');
  circle(ctx, x, y + 2, 8, '#ffd23c'); circle(ctx, x, y + 2, 3.4, '#7a5a08');
}

function barrel(ctx, x, y) {
  ellipse(ctx, x, y, 24, 30, '#7a4d2a');
  ellipse(ctx, x, y - 28, 20, 7, '#96683c');
  for (const dy of [-16, 0, 16]) {
    ctx.strokeStyle = '#3a2412'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(x, y + dy, 24 - Math.abs(dy) * 0.22, 7, 0, 0, Math.PI); ctx.stroke();
  }
}

function anchor(ctx, x, y) {
  ctx.strokeStyle = '#39424f'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y - 52); ctx.lineTo(x, y + 26); ctx.stroke();
  line(ctx, x - 26, y - 38, x + 26, y - 38, '#39424f', 8);
  ctx.beginPath(); ctx.arc(x, y - 4, 34, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke();
  poly(ctx, [[x - 40, y + 8], [x - 22, y + 22], [x - 44, y + 30]], '#39424f');
  poly(ctx, [[x + 40, y + 8], [x + 22, y + 22], [x + 44, y + 30]], '#39424f');
  ctx.strokeStyle = '#5a6c7e'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x, y - 64, 11, 0, Math.PI * 2); ctx.stroke();
}
