// Scene 2 — Rainy Night Market. Twelve differences hidden in a busy street:
// awnings, jars, lanterns, signs and one very patient dog.
import { W, H, rng, sky, circle, ellipse, rect, poly, line, lantern, windowLit } from './paint.js';

export const market = {
  name: 'Rainy Night Market',
  time: 210,
  diffs: [
    { id: 'awning-stripe', x: 118, y: 196, r: 42, label: 'A stripe vanished from the awning' },
    { id: 'sign-star', x: 320, y: 92, r: 34, label: 'The sign lost its star' },
    { id: 'jar', x: 210, y: 330, r: 34, label: 'One spice jar changed colour' },
    { id: 'umbrella', x: 452, y: 268, r: 44, label: 'An umbrella changed colour' },
    { id: 'lantern-count', x: 548, y: 150, r: 38, label: 'A hanging lantern is missing' },
    { id: 'cat-window', x: 84, y: 104, r: 34, label: 'The cat left the window' },
    { id: 'fruit', x: 368, y: 356, r: 36, label: 'The oranges became apples' },
    { id: 'clock', x: 512, y: 84, r: 36, label: 'The clock hands moved' },
    { id: 'dog-collar', x: 268, y: 428, r: 38, label: "The dog's collar changed colour" },
    { id: 'puddle-boat', x: 140, y: 446, r: 38, label: 'A paper boat sailed away' },
    { id: 'bunting', x: 414, y: 168, r: 40, label: 'A bunting flag changed colour' },
    { id: 'steam', x: 578, y: 322, r: 36, label: 'The noodle steam stopped' },
  ],
  draw(ctx, twin) {
    const rand = rng(4207);
    sky(ctx, [[0, '#10182e'], [0.6, '#1d2a4a'], [1, '#2a3a5e']]);
    // rooftops and lit windows behind the stalls
    building(ctx, 0, 60, 150, 260, '#232c48', twin);
    building(ctx, 150, 34, 170, 286, '#1c2440', twin);
    building(ctx, 470, 48, 170, 272, '#232c48', twin);
    // clock tower (hands are a difference)
    rect(ctx, 492, 60, 44, 150, '#2c3554');
    poly(ctx, [[486, 62], [542, 62], [514, 30]], '#3a2a4a');
    circle(ctx, 514, 84, 19, '#f4ead8');
    circle(ctx, 514, 84, 19, 'rgba(0,0,0,0)');
    ctx.strokeStyle = '#33272e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(514, 84, 19, 0, Math.PI * 2); ctx.stroke();
    const hourA = twin.has('clock') ? 2.4 : -0.9;
    line(ctx, 514, 84, 514 + Math.cos(hourA) * 10, 84 + Math.sin(hourA) * 10, '#33272e', 3.4);
    line(ctx, 514, 84, 514 + 3, 84 - 14, '#33272e', 2.4);
    // market sign (star is a difference)
    rect(ctx, 252, 66, 136, 46, '#5a2e22');
    rect(ctx, 258, 72, 124, 34, '#7a4030');
    ctx.fillStyle = '#ffd98a';
    ctx.font = 'bold 19px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('NIGHT MARKET', 320, 97);
    if (!twin.has('sign-star')) drawStar(ctx, 320, 60, 9);
    // string lights across the street
    stringLights(ctx, -10, 128, 330, 168, rand);
    stringLights(ctx, 330, 168, 650, 118, rand);
    // hanging lanterns (one is a difference)
    lantern(ctx, 70, 168, 15, '#ff8a5c');
    lantern(ctx, 196, 150, 13, '#ffb84d');
    lantern(ctx, 452, 140, 14, '#ff6b8a');
    if (!twin.has('lantern-count')) lantern(ctx, 548, 150, 15, '#5ee0c0');
    // bunting (one flag colour is a difference)
    bunting(ctx, twin);
    // left stall: spice jars (one jar colour + awning stripe are differences)
    stall(ctx, 36, 210, 196, '#c0392b', '#f4ead8', twin.has('awning-stripe'));
    const jarColors = ['#e67e22', '#c0392b', '#f2c14e', '#27ae60', '#8e44ad', '#d35400'];
    jarColors.forEach((c, i) => {
      const x = 62 + i * 28;
      const color = i === 4 && twin.has('jar') ? '#16a085' : c;
      jar(ctx, x, 322, color);
    });
    rect(ctx, 48, 338, 172, 10, '#5a3410');
    crates(ctx, 56, 392);
    // middle stall: fruit (oranges/apples is a difference)
    stall(ctx, 286, 226, 176, '#2471a3', '#f4ead8', false);
    fruitPile(ctx, 330, 352, twin.has('fruit') ? '#c0392b' : '#e67e22');
    fruitPile(ctx, 402, 352, '#f2c14e');
    rect(ctx, 298, 366, 152, 10, '#5a3410');
    // right stall: noodles (steam is a difference)
    stall(ctx, 492, 216, 140, '#7d3c98', '#f4ead8', false);
    rect(ctx, 508, 330, 108, 14, '#5a3410');
    ellipse(ctx, 562, 326, 34, 12, '#e8e0d0');
    ellipse(ctx, 562, 322, 28, 9, '#f2c14e');
    if (!twin.has('steam')) {
      ctx.strokeStyle = 'rgba(240,240,255,0.75)';
      ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      for (const dx of [-16, 0, 16]) {
        ctx.beginPath();
        ctx.moveTo(562 + dx, 310);
        ctx.bezierCurveTo(552 + dx, 296, 574 + dx, 288, 562 + dx, 272);
        ctx.stroke();
      }
    }
    lantern(ctx, 578, 268, 12, '#ffb84d');
    // shopper with umbrella (colour is a difference)
    person(ctx, 452, 356, twin.has('umbrella') ? '#e74c3c' : '#2471a3');
    person(ctx, 256, 368, null, '#7d3c98');
    // wet street with reflections
    rect(ctx, 0, 404, W, H - 404, '#1a2440');
    for (let i = 0; i < 70; i++) {
      const x = rand() * W, y = 410 + rand() * 62;
      rect(ctx, x, y, 10 + rand() * 30, 2.2, `rgba(255,200,130,${0.08 + rand() * 0.22})`);
    }
    // puddle with a paper boat (boat is a difference)
    ellipse(ctx, 140, 448, 62, 13, '#2e4470');
    ellipse(ctx, 140, 446, 62, 13, 'rgba(140,180,255,0.18)');
    if (!twin.has('puddle-boat')) {
      poly(ctx, [[122, 448], [158, 448], [148, 458], [132, 458]], '#f4ead8');
      poly(ctx, [[140, 448], [140, 432], [154, 448]], '#e8d8b4');
    }
    ellipse(ctx, 480, 458, 74, 12, 'rgba(140,180,255,0.14)');
    // dog (collar colour is a difference)
    dog(ctx, 268, 436, twin.has('dog-collar') ? '#5ee0c0' : '#e74c3c');
    // rain
    ctx.strokeStyle = 'rgba(180,205,255,0.4)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i < 130; i++) {
      const x = rand() * (W + 40) - 20, y = rand() * H;
      ctx.moveTo(x, y);
      ctx.lineTo(x - 5, y + 15);
    }
    ctx.stroke();
  },
};

function drawStar(ctx, x, y, r) {
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}

function building(ctx, x, y, w, h, color, twin) {
  rect(ctx, x, y, w, h, color);
  poly(ctx, [[x - 6, y], [x + w + 6, y], [x + w / 2, y - 26]], '#171f38');
  const rand = rng(x * 13 + 7);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < Math.floor(w / 42); col++) {
      const wx = x + 16 + col * 42, wy = y + 22 + row * 62;
      if (wx > 480 && wx < 548 && wy < 150) continue; // clock tower stands here
      windowLit(ctx, wx, wy, 22, 30, rand() > 0.35);
    }
  }
  // cat silhouette in one window (a difference)
  if (x === 0 && !twin.has('cat-window')) {
    circle(ctx, 84, 104, 10, '#141021');
    poly(ctx, [[76, 98], [78, 88], [84, 96]], '#141021');
    poly(ctx, [[86, 96], [92, 88], [94, 98]], '#141021');
    ellipse(ctx, 84, 118, 13, 8, '#141021');
  }
}

function stringLights(ctx, x1, y1, x2, y2, rand) {
  ctx.strokeStyle = 'rgba(20,16,32,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 44, x2, y2);
  ctx.stroke();
  const colors = ['#ffb84d', '#ff8a5c', '#5ee0c0', '#ff6b8a', '#ffd98a'];
  for (let i = 1; i < 12; i++) {
    const t = i / 12;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 44) + t * t * y2;
    circle(ctx, x, y + 6, 4.6, colors[i % colors.length]);
    circle(ctx, x, y + 6, 9, 'rgba(255,200,120,0.16)');
  }
}

function bunting(ctx, twin) {
  const colors = ['#e74c3c', '#f2c14e', '#27ae60', '#2471a3', '#e67e22', '#8e44ad', '#ff6b8a'];
  ctx.strokeStyle = 'rgba(20,16,32,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(300, 132); ctx.quadraticCurveTo(414, 196, 528, 128); ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const x = (1 - t) * (1 - t) * 300 + 2 * (1 - t) * t * 414 + t * t * 528;
    const y = (1 - t) * (1 - t) * 132 + 2 * (1 - t) * t * 196 + t * t * 128;
    const color = i === 4 && twin.has('bunting') ? '#f4ead8' : colors[i % colors.length];
    poly(ctx, [[x - 11, y], [x + 11, y], [x, y + 24]], color);
  }
}

function stall(ctx, x, y, w, stripeA, stripeB, stripeMissing) {
  rect(ctx, x + 6, y + 40, 8, 170, '#4a2f1d');
  rect(ctx, x + w - 14, y + 40, 8, 170, '#4a2f1d');
  rect(ctx, x + 14, y + 44, w - 28, 150, 'rgba(30,22,48,0.55)');
  // striped awning with scalloped edge
  const stripes = 8, sw = (w + 24) / stripes;
  for (let i = 0; i < stripes; i++) {
    const color = i % 2 === 0 ? stripeA : stripeB;
    const painted = stripeMissing && i === 3 ? stripeA : color;
    poly(ctx, [
      [x - 12 + i * sw, y + 44], [x - 12 + (i + 1) * sw, y + 44],
      [x - 2 + (i + 1) * sw, y], [x - 2 + i * sw, y],
    ], painted);
    ctx.fillStyle = painted;
    ctx.beginPath();
    ctx.arc(x - 12 + (i + 0.5) * sw, y + 44, sw / 2, 0, Math.PI);
    ctx.fill();
  }
}

function jar(ctx, x, y, color) {
  poly(ctx, [[x - 11, y + 16], [x + 11, y + 16], [x + 8, y - 8], [x - 8, y - 8]], '#3a2f28');
  ellipse(ctx, x, y - 8, 9, 5, color);
  circle(ctx, x - 3, y - 12, 4, color);
  circle(ctx, x + 4, y - 13, 4.4, color);
}

function crates(ctx, x, y) {
  for (const [dx, dy] of [[0, 0], [44, 0], [22, -30]]) {
    rect(ctx, x + dx, y + dy, 42, 30, '#6b4a2a');
    line(ctx, x + dx, y + dy, x + dx + 42, y + dy + 30, '#4a2f1d', 3);
    line(ctx, x + dx + 42, y + dy, x + dx, y + dy + 30, '#4a2f1d', 3);
  }
}

function fruitPile(ctx, x, y, color) {
  const spots = [[-24, 0], [0, 0], [24, 0], [-12, -16], [12, -16], [0, -30]];
  for (const [dx, dy] of spots) {
    circle(ctx, x + dx, y + dy, 13, color);
    circle(ctx, x + dx - 4, y + dy - 4, 4, 'rgba(255,255,255,0.35)');
    line(ctx, x + dx, y + dy - 12, x + dx + 3, y + dy - 17, '#2e6b46', 2.4);
  }
}

function person(ctx, x, y, umbrellaColor, coat = '#c0392b') {
  poly(ctx, [[x - 16, y + 52], [x + 16, y + 52], [x + 10, y - 6], [x - 10, y - 6]], coat);
  circle(ctx, x, y - 18, 11, '#e8b48c');
  poly(ctx, [[x - 12, y - 24], [x + 12, y - 24], [x, y - 38]], '#33272e');
  if (umbrellaColor) {
    ctx.fillStyle = umbrellaColor;
    ctx.beginPath();
    ctx.arc(x, y - 34, 52, Math.PI, 0);
    ctx.closePath(); ctx.fill();
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.arc(x + i * 21, y - 34, 11, Math.PI, 0, true);
      ctx.fillStyle = umbrellaColor; ctx.fill();
    }
    line(ctx, x, y - 86, x, y - 30, '#33272e', 3);
    line(ctx, x, y - 30, x + 10, y + 14, '#33272e', 3);
  }
}

function dog(ctx, x, y, collar) {
  ellipse(ctx, x, y, 30, 16, '#8a6a4a');
  circle(ctx, x + 30, y - 12, 14, '#96754f');
  ellipse(ctx, x + 22, y - 22, 6, 12, '#6b4a2a');       // floppy ear
  circle(ctx, x + 36, y - 14, 2.4, '#141021');          // eye
  ellipse(ctx, x + 43, y - 6, 7, 5, '#a8835c');         // muzzle
  circle(ctx, x + 49, y - 8, 3, '#141021');             // nose
  ctx.strokeStyle = collar; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(x + 22, y - 6, 11, 0.4, 2.4); ctx.stroke();
  for (const dx of [-20, -8, 14, 24]) rect(ctx, x + dx, y + 10, 7, 20, '#7a5a3c');
  ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 28, y - 6);
  ctx.quadraticCurveTo(x - 44, y - 22, x - 38, y - 34); ctx.stroke();
}
