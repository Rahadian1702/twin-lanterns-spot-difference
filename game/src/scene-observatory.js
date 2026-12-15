// Scene 3 — Observatory Hill. Twelve small, sneaky differences: the finale.
import { W, H, rng, sky, circle, ellipse, rect, poly, line, lantern, star, pineTree, roundTree, windowLit, cat } from './paint.js';

export const observatory = {
  name: 'Observatory Hill',
  time: 240,
  diffs: [
    { id: 'telescope-angle', x: 452, y: 150, r: 46, label: 'The telescope tilted' },
    { id: 'dome-slit', x: 392, y: 196, r: 36, label: 'The dome slit closed' },
    { id: 'constellation', x: 150, y: 92, r: 44, label: 'A constellation lost a star' },
    { id: 'shooting-star', x: 556, y: 66, r: 42, label: 'A shooting star appeared' },
    { id: 'owl-eyes', x: 96, y: 300, r: 34, label: 'The owl closed its eyes' },
    { id: 'mushrooms', x: 212, y: 438, r: 36, label: 'A mushroom went missing' },
    { id: 'path-lantern', x: 322, y: 402, r: 34, label: 'A path lantern changed colour' },
    { id: 'window-shape', x: 430, y: 286, r: 34, label: 'A round window became square' },
    { id: 'flag-moon', x: 300, y: 168, r: 34, label: 'The tower flag lost its moon' },
    { id: 'fox', x: 540, y: 430, r: 42, label: 'The fox slipped away' },
    { id: 'fireflies', x: 150, y: 372, r: 44, label: 'The fireflies scattered' },
    { id: 'chimney-smoke', x: 262, y: 238, r: 38, label: 'The chimney smoke curled the other way' },
  ],
  draw(ctx, twin) {
    const rand = rng(9911);
    sky(ctx, [[0, '#0b1026'], [0.55, '#1a2450'], [1, '#2c3a6e']]);
    for (let i = 0; i < 160; i++) {
      const x = rand() * W, y = rand() * 300;
      circle(ctx, x, y, rand() * 1.7 + 0.4, `rgba(255,250,230,${0.3 + rand() * 0.7})`);
    }
    // constellation (one star is a difference)
    const cons = [[96, 118], [128, 84], [162, 104], [188, 70], [216, 96]];
    ctx.strokeStyle = 'rgba(180,205,255,0.55)'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    cons.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
    cons.forEach(([x, y], i) => {
      if (i === 2 && twin.has('constellation')) return;
      star(ctx, x, y, i === 2 ? 8 : 6);
    });
    // crescent moon
    circle(ctx, 66, 62, 26, '#f7ead0');
    circle(ctx, 80, 54, 23, '#101736');
    // shooting star (only in the twin)
    if (twin.has('shooting-star')) {
      const g = ctx.createLinearGradient(520, 92, 596, 44);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(1, '#ffffff');
      ctx.strokeStyle = g; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(516, 94); ctx.lineTo(592, 46); ctx.stroke();
      star(ctx, 596, 44, 7);
    }
    // hills
    poly(ctx, [[0, 340], [180, 286], [380, 330], [640, 296], [640, H], [0, H]], '#1c2c46');
    poly(ctx, [[0, 400], [220, 356], [460, 392], [640, 366], [640, H], [0, H]], '#14243a');
    // winding path up the hill
    ctx.strokeStyle = '#3d4a6e'; ctx.lineWidth = 26; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(250, H);
    ctx.bezierCurveTo(300, 420, 268, 396, 330, 368);
    ctx.bezierCurveTo(380, 346, 372, 330, 404, 322);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(244,234,216,0.25)'; ctx.lineWidth = 2;
    ctx.setLineDash([8, 10]);
    ctx.beginPath();
    ctx.moveTo(250, H);
    ctx.bezierCurveTo(300, 420, 268, 396, 330, 368);
    ctx.bezierCurveTo(380, 346, 372, 330, 404, 322);
    ctx.stroke();
    ctx.setLineDash([]);
    // observatory: tower + dome (slit and window shape are differences)
    rect(ctx, 356, 238, 116, 96, '#39466e');
    rect(ctx, 356, 238, 116, 10, '#2c3860');
    for (let x = 364; x < 466; x += 18) line(ctx, x, 248, x, 334, 'rgba(20,28,52,0.5)', 2);
    ctx.fillStyle = '#5a6ea8';
    ctx.beginPath(); ctx.arc(414, 238, 62, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(20,28,52,0.45)'; ctx.lineWidth = 2;
    for (const a of [0.5, 1.0, 1.57, 2.1, 2.65]) {
      ctx.beginPath();
      ctx.moveTo(414, 238);
      ctx.lineTo(414 + Math.cos(Math.PI + a) * 62, 238 + Math.sin(Math.PI + a) * 62);
      ctx.stroke();
    }
    if (!twin.has('dome-slit')) {
      poly(ctx, [[404, 238], [424, 238], [420, 182], [408, 182]], '#0e1430');
    }
    // telescope poking from the dome (angle is a difference)
    ctx.save();
    ctx.translate(414, 196);
    ctx.rotate(twin.has('telescope-angle') ? -0.28 : -0.62);
    rect(ctx, 0, -9, 92, 18, '#c8a24a');
    rect(ctx, 78, -12, 16, 24, '#8a6a2a');
    rect(ctx, -14, -6, 16, 12, '#8a6a2a');
    circle(ctx, 94, 0, 8, '#bfe8ff');
    ctx.restore();
    // round window (shape is a difference) + door
    if (twin.has('window-shape')) {
      windowLit(ctx, 418, 274, 24, 24, true, '#2c3860');
    } else {
      circle(ctx, 430, 286, 15, '#2c3860');
      circle(ctx, 430, 286, 12, '#ffd98a');
      line(ctx, 418, 286, 442, 286, '#2c3860', 2.4);
      line(ctx, 430, 274, 430, 298, '#2c3860', 2.4);
    }
    windowLit(ctx, 372, 278, 18, 24, true, '#2c3860');
    poly(ctx, [[398, 334], [398, 306], [414, 296], [430, 306], [430, 334]], '#4a2f1d');
    circle(ctx, 424, 318, 2.4, '#ffd98a');
    // cottage with chimney (smoke curl is a difference) and flag tower
    rect(ctx, 216, 282, 92, 58, '#4a3a5e');
    poly(ctx, [[206, 284], [318, 284], [262, 248]], '#33244a');
    rect(ctx, 252, 238, 18, 26, '#5a4a6e');
    ctx.strokeStyle = 'rgba(230,235,255,0.65)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(261, 234);
    if (twin.has('chimney-smoke')) ctx.bezierCurveTo(238, 220, 252, 204, 230, 192);
    else ctx.bezierCurveTo(284, 220, 270, 204, 292, 192);
    ctx.stroke();
    windowLit(ctx, 230, 298, 18, 22, true, '#33244a');
    windowLit(ctx, 276, 298, 18, 22, false, '#33244a');
    // flag pole on the cottage roof (moon emblem is a difference)
    line(ctx, 300, 262, 300, 150, '#8a93b8', 3.4);
    poly(ctx, [[300, 152], [300, 182], [338, 167]], '#7d3c98');
    if (!twin.has('flag-moon')) {
      circle(ctx, 312, 167, 7, '#f7ead0');
      circle(ctx, 316, 164, 6, '#7d3c98');
    }
    // trees
    pineTree(ctx, 60, 392, 1.15); pineTree(ctx, 118, 404, 0.9);
    pineTree(ctx, 540, 384, 1.05); pineTree(ctx, 596, 398, 1.25);
    roundTree(ctx, 176, 388, 0.95, '#1e4d3a');
    roundTree(ctx, 500, 356, 0.8, '#24543e');
    // owl on a branch (eyes are a difference)
    line(ctx, 62, 322, 132, 312, '#4a2f1d', 7);
    ellipse(ctx, 96, 300, 17, 21, '#7a5a3c');
    ellipse(ctx, 96, 306, 11, 14, '#c8a878');
    circle(ctx, 96, 284, 13, '#8a6a4a');
    poly(ctx, [[84, 276], [86, 264], [94, 274]], '#7a5a3c');
    poly(ctx, [[98, 274], [106, 264], [108, 276]], '#7a5a3c');
    if (twin.has('owl-eyes')) {
      line(ctx, 86, 284, 94, 284, '#241c26', 2.6);
      line(ctx, 98, 284, 106, 284, '#241c26', 2.6);
    } else {
      circle(ctx, 90, 284, 4.6, '#ffd98a'); circle(ctx, 102, 284, 4.6, '#ffd98a');
      circle(ctx, 90, 284, 2, '#141021'); circle(ctx, 102, 284, 2, '#141021');
    }
    poly(ctx, [[92, 290], [100, 290], [96, 296]], '#e67e22');
    // fireflies (cluster position is a difference)
    const ff = rng(515);
    const cx = twin.has('fireflies') ? 150 : 150;
    const cy = twin.has('fireflies') ? 330 : 372;
    for (let i = 0; i < 16; i++) {
      const x = cx + (ff() - 0.5) * 110, y = cy + (ff() - 0.5) * 54;
      circle(ctx, x, y, 6, 'rgba(255,240,160,0.18)');
      circle(ctx, x, y, 2.2, '#fff0a0');
    }
    // path lanterns (one colour is a difference)
    for (const [x, y] of [[286, 440], [322, 402], [368, 356]]) {
      line(ctx, x, y + 26, x, y + 6, '#33272e', 3.6);
      const color = x === 322 && twin.has('path-lantern') ? '#5ee0c0' : '#ffb84d';
      lantern(ctx, x, y, 11, color);
    }
    // mushrooms (one is a difference)
    mushroom(ctx, 196, 446, 1); mushroom(ctx, 228, 450, 0.8);
    if (!twin.has('mushrooms')) mushroom(ctx, 212, 438, 1.15);
    // fox (presence is a difference)
    if (!twin.has('fox')) fox(ctx, 540, 436);
    // grass tufts and flowers
    const gr = rng(808);
    for (let i = 0; i < 60; i++) {
      const x = gr() * W, y = 380 + gr() * 94;
      line(ctx, x, y, x - 3, y - 9, '#2e6b46', 2);
      line(ctx, x, y, x + 3, y - 10, '#2e6b46', 2);
      if (gr() > 0.7) circle(ctx, x, y - 11, 2.6, ['#ff6b8a', '#ffd98a', '#c39bd3'][i % 3]);
    }
    // cat asleep by the door, same in both — a decoy with personality
    cat(ctx, 452, 336, 0.8, '#241c26', false);
  },
};

function mushroom(ctx, x, y, s) {
  rect(ctx, x - 4 * s, y - 12 * s, 8 * s, 12 * s, '#e8dcc4');
  ctx.fillStyle = '#c0392b';
  ctx.beginPath(); ctx.arc(x, y - 12 * s, 13 * s, Math.PI, 0); ctx.closePath(); ctx.fill();
  circle(ctx, x - 5 * s, y - 17 * s, 2.4 * s, '#f4ead8');
  circle(ctx, x + 4 * s, y - 20 * s, 2 * s, '#f4ead8');
  circle(ctx, x + 1 * s, y - 14 * s, 1.8 * s, '#f4ead8');
}

function fox(ctx, x, y) {
  ellipse(ctx, x, y, 30, 15, '#d35400');
  poly(ctx, [[x + 22, y - 18], [x + 48, y - 6], [x + 24, y + 4]], '#e67e22');
  poly(ctx, [[x + 24, y - 18], [x + 28, y - 34], [x + 36, y - 20]], '#d35400');
  poly(ctx, [[x + 34, y - 20], [x + 40, y - 34], [x + 44, y - 18]], '#d35400');
  circle(ctx, x + 36, y - 12, 2.6, '#141021');
  circle(ctx, x + 47, y - 7, 3, '#141021');
  ellipse(ctx, x - 38, y - 4, 20, 10, '#e67e22');
  ellipse(ctx, x - 52, y - 4, 8, 6, '#f4ead8');
  for (const dx of [-18, -6, 14, 22]) rect(ctx, x + dx, y + 10, 6, 18, '#a04000');
}
