// Scene 1 — Harbor at Dusk. Ten differences, generous click radii: the warm-up.
import { W, H, rng, sky, circle, ellipse, rect, poly, line, lantern, star, bird, cloud, windowLit, cat } from './paint.js';

export const harbor = {
  name: 'Harbor at Dusk',
  time: 180,
  diffs: [
    { id: 'moon-crater', x: 548, y: 74, r: 40, label: 'A crater vanished from the moon' },
    { id: 'beam', x: 96, y: 128, r: 52, label: 'The lighthouse beam went dark' },
    { id: 'sail', x: 300, y: 300, r: 48, label: 'The big sail changed colour' },
    { id: 'bird', x: 428, y: 96, r: 36, label: 'One gull flew away' },
    { id: 'window', x: 168, y: 262, r: 34, label: 'A cottage window went dark' },
    { id: 'flag', x: 486, y: 322, r: 36, label: 'The little boat flies a different flag' },
    { id: 'pier-lantern', x: 566, y: 392, r: 38, label: 'A pier lantern is missing' },
    { id: 'cloud-puff', x: 238, y: 70, r: 48, label: 'A cloud grew an extra puff' },
    { id: 'buoy', x: 96, y: 420, r: 36, label: 'The buoy changed colour' },
    { id: 'cat-tail', x: 392, y: 424, r: 42, label: "The pier cat lowered its tail" },
  ],
  draw(ctx, twin) {
    const rand = rng(7101);
    sky(ctx, [[0, '#241b4d'], [0.45, '#6b3560'], [0.72, '#d96f4e'], [1, '#f2a65a']]);
    // stars in the upper sky
    for (let i = 0; i < 70; i++) {
      const x = rand() * W, y = rand() * 190;
      circle(ctx, x, y, rand() * 1.6 + 0.5, `rgba(255,246,216,${0.35 + rand() * 0.6})`);
    }
    star(ctx, 330, 52, 7);
    // moon with craters (one crater is a difference)
    circle(ctx, 548, 74, 34, '#f7ead0');
    circle(ctx, 536, 62, 7, '#e3d2ae');
    circle(ctx, 560, 88, 5, '#e3d2ae');
    if (!twin.has('moon-crater')) circle(ctx, 548, 74, 6, '#e8d8b4');
    cloud(ctx, 238, 70, 1, 'rgba(84,52,96,0.85)');
    if (twin.has('cloud-puff')) ellipse(ctx, 282, 58, 26, 15, 'rgba(84,52,96,0.85)');
    cloud(ctx, 96, 44, 0.7, 'rgba(70,44,88,0.8)');
    cloud(ctx, 430, 130, 0.8, 'rgba(96,58,96,0.75)');
    // gulls (one is a difference)
    bird(ctx, 368, 84, 15); bird(ctx, 398, 112, 12); bird(ctx, 462, 70, 13);
    if (!twin.has('bird')) bird(ctx, 428, 96, 14);
    // distant headland
    poly(ctx, [[0, 300], [150, 238], [300, 292], [470, 252], [640, 300], [640, 340], [0, 340]], '#3d2a55');
    // sea
    const sea = ctx.createLinearGradient(0, 330, 0, H);
    sea.addColorStop(0, '#7a4468'); sea.addColorStop(1, '#2c2350');
    ctx.fillStyle = sea; ctx.fillRect(0, 330, W, H - 330);
    for (let i = 0; i < 90; i++) {
      const x = rand() * W, y = 338 + rand() * 132, w = 8 + rand() * 26;
      rect(ctx, x, y, w, 2.4, `rgba(255,190,120,${0.12 + rand() * 0.3})`);
    }
    // moon path on the water
    for (let i = 0; i < 26; i++) {
      const y = 340 + i * 5.4, w = 14 + rand() * 34;
      rect(ctx, 548 - w / 2 + (rand() - 0.5) * 16, y, w, 2.6, 'rgba(247,234,208,0.4)');
    }
    // lighthouse on the left rocks
    poly(ctx, [[30, 348], [118, 348], [100, 322], [48, 322]], '#2a1e40');
    for (let i = 0; i < 4; i++) {
      const y = 322 - i * 34, wdt = 34 - i * 3;
      rect(ctx, 74 - wdt / 2, y - 34, wdt, 34, i % 2 ? '#e8e0d0' : '#c0392b');
    }
    rect(ctx, 58, 168, 32, 20, '#33272e');
    circle(ctx, 74, 178, 7, '#ffe9a8');
    poly(ctx, [[54, 168], [94, 168], [74, 148]], '#33272e');
    if (!twin.has('beam')) {
      const beam = ctx.createLinearGradient(84, 178, 300, 120);
      beam.addColorStop(0, 'rgba(255,233,168,0.55)');
      beam.addColorStop(1, 'rgba(255,233,168,0)');
      ctx.fillStyle = beam;
      poly(ctx, [[84, 172], [310, 96], [310, 150], [84, 186]], beam);
    }
    // cottages
    cottage(ctx, 128, 330, '#7a4a3a', '#4a2a3a', twin);
    cottage(ctx, 196, 336, '#8a5a40', '#54304a', twin, true);
    // big sailboat (sail colour is a difference)
    boat(ctx, 300, 372, 1.25, twin.has('sail') ? '#5ee0c0' : '#f4ead8', '#8a3b2e');
    // little boat (flag colour is a difference)
    boat(ctx, 486, 398, 0.72, '#e8d8b4', '#31506e');
    line(ctx, 486, 398 - 66, 486, 398 - 88, '#33272e', 3);
    poly(ctx, [[486, 310], [486, 326], [508, 318]], twin.has('flag') ? '#5ee0c0' : '#e74c3c');
    // pier
    rect(ctx, 340, 438, 300, 12, '#4a2f1d');
    for (let x = 356; x < 640; x += 42) rect(ctx, x, 450, 9, 30, '#3a2415');
    for (let x = 366; x < 640; x += 68) line(ctx, x, 438, x + 30, 438, '#6b4a2a', 3);
    // pier lanterns (one is a difference)
    for (const x of [372, 468]) {
      line(ctx, x, 438, x, 398, '#33272e', 4);
      lantern(ctx, x, 388, 13, '#ffb84d');
    }
    if (!twin.has('pier-lantern')) {
      line(ctx, 566, 438, 566, 402, '#33272e', 4);
      lantern(ctx, 566, 392, 13, '#ff8a5c');
    } else {
      line(ctx, 566, 438, 566, 402, '#33272e', 4);
    }
    // cat on the pier (tail is a difference)
    cat(ctx, 404, 428, 1, '#241c26', !twin.has('cat-tail'));
    // buoy (colour is a difference)
    const buoy = twin.has('buoy') ? '#f2c14e' : '#e74c3c';
    poly(ctx, [[82, 436], [110, 436], [102, 408], [90, 408]], buoy);
    rect(ctx, 84, 420, 24, 6, '#f4ead8');
    circle(ctx, 96, 404, 5, '#ffe9a8');
    ellipse(ctx, 96, 440, 26, 5, 'rgba(255,220,170,0.35)');
  },
};

function cottage(ctx, x, base, wall, roof, twin, small = false) {
  const w = small ? 52 : 66, h = small ? 48 : 62;
  rect(ctx, x, base - h, w, h, wall);
  poly(ctx, [[x - 8, base - h], [x + w + 8, base - h], [x + w / 2, base - h - 30]], roof);
  rect(ctx, x + w - 16, base - h - 24, 10, 20, '#5a4030');
  windowLit(ctx, x + 8, base - h + 14, 15, 18, true);
  const dark = !small && twin.has('window');
  windowLit(ctx, x + w - 26, base - h + 14, 15, 18, !dark);
  rect(ctx, x + w / 2 - 8, base - 30, 16, 30, '#3a2415');
  circle(ctx, x + w / 2 + 4, base - 15, 2, '#ffd98a');
}

function boat(ctx, x, y, s, sail, hull) {
  poly(ctx, [[x - 44 * s, y], [x + 44 * s, y], [x + 30 * s, y + 20 * s], [x - 30 * s, y + 20 * s]], hull);
  rect(ctx, x - 44 * s, y - 5 * s, 88 * s, 6 * s, '#5a3410');
  line(ctx, x, y - 4 * s, x, y - 92 * s, '#33272e', 4 * s);
  poly(ctx, [[x + 4 * s, y - 90 * s], [x + 4 * s, y - 10 * s], [x + 40 * s, y - 10 * s]], sail);
  poly(ctx, [[x - 4 * s, y - 84 * s], [x - 4 * s, y - 10 * s], [x - 32 * s, y - 10 * s]], '#e8d8b4');
  ellipse(ctx, x, y + 26 * s, 46 * s, 5 * s, 'rgba(255,220,170,0.3)');
}
