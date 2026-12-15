// Scene 1 — Coral Shallows. Ten differences, generous radii: the warm-up dive.
import { rng, circle, ellipse, poly } from './paint.js';
import { water, rays, motes, bubbles, seabed, rock, coral, seaFan, anemone,
  kelp, fish, school, turtle, starfish, shell, urchin } from './paint-reef.js';

export const shallows = {
  name: 'Coral Shallows',
  time: 180,
  diffs: [
    { id: 'angel-color', x: 148, y: 148, r: 44, label: 'The angelfish changed colour' },
    { id: 'tang-gone', x: 522, y: 208, r: 40, label: 'A yellow tang swam away' },
    { id: 'bubble-ring', x: 424, y: 78, r: 38, label: 'A ring of bubbles vanished' },
    { id: 'turtle-spot', x: 468, y: 116, r: 46, label: 'The turtle lost a shell spot' },
    { id: 'clown-stripes', x: 330, y: 326, r: 40, label: 'The clownfish lost a stripe' },
    { id: 'anemone-hue', x: 248, y: 414, r: 42, label: 'The anemone turned violet' },
    { id: 'coral-sprout', x: 76, y: 386, r: 40, label: 'A coral sprout is missing' },
    { id: 'fan-hue', x: 592, y: 366, r: 42, label: 'The sea fan changed colour' },
    { id: 'starfish-hue', x: 122, y: 440, r: 38, label: 'The starfish turned blue' },
    { id: 'shell-gone', x: 540, y: 444, r: 38, label: 'A scallop shell vanished' },
  ],
  draw(ctx, twin) {
    water(ctx, [[0, '#7fe3d8'], [0.35, '#2fb3c9'], [0.75, '#14708f'], [1, '#0b4a68']]);
    rays(ctx, 101, 0.16);
    // distant reef silhouettes for depth
    const rand = rng(202);
    ctx.fillStyle = 'rgba(10,80,105,0.55)';
    ctx.beginPath(); ctx.moveTo(0, 400);
    for (let x = 0; x <= 640; x += 40) ctx.lineTo(x, 330 + rand() * 70);
    ctx.lineTo(640, 480); ctx.lineTo(0, 480); ctx.closePath(); ctx.fill();
    school(ctx, 303, 330, 92, 22, 'rgba(16,90,120,0.75)', 210);
    motes(ctx, 404, 70);
    bubbles(ctx, 505, 18);
    // hero creatures
    fish(ctx, 148, 148, 1.25, twin.has('angel-color') ? '#ff5d8f' : '#ffd23c',
      twin.has('angel-color') ? '#c2185b' : '#f08c1e', 1, 2, '#173f5f');
    fish(ctx, 226, 196, 0.8, '#3ec6e0', '#1b7fa8', -1, 1, '#ffffff');
    if (!twin.has('tang-gone')) fish(ctx, 522, 208, 1.05, '#ffe93c', '#e8b81e', -1);
    fish(ctx, 566, 150, 0.7, '#ff8a5c', '#d95d39', -1, 2, '#fff3d6');
    fish(ctx, 84, 252, 0.85, '#7c5cff', '#4a2fb8', 1, 1, '#ffd23c');
    turtle(ctx, 468, 116, 1.05);
    if (!twin.has('turtle-spot')) circle(ctx, 452, 104, 8, '#ffd98a');
    if (!twin.has('bubble-ring')) {
      ctx.strokeStyle = 'rgba(240,255,255,0.9)'; ctx.lineWidth = 2.4;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(424 + Math.cos(a) * 24, 78 + Math.sin(a) * 24, 6, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    seabed(ctx, 606, 402, '#e8cf96', '#b08b4e');
    rock(ctx, 120, 446, 210, 74, '#4a6b7a', '#6b8f9e');
    rock(ctx, 520, 452, 230, 84, '#425f73', '#628296');
    rock(ctx, 330, 462, 190, 56, '#52707e', '#7496a4');
    coral(ctx, 150, 424, 1.15, '#ff6b81', '#ffd1dc');
    coral(ctx, 470, 430, 1.0, '#ff9f43', '#ffe3b3');
    coral(ctx, 356, 446, 0.8, '#c56cf0', '#ecd7ff');
    if (!twin.has('coral-sprout')) coral(ctx, 76, 404, 0.62, '#2ed3b7', '#c8fff2');
    seaFan(ctx, 592, 448, 0.95, twin.has('fan-hue') ? '#2ed3b7' : '#ff5d8f');
    seaFan(ctx, 210, 452, 0.7, '#ffb84d');
    anemone(ctx, 248, 428, 1.05, twin.has('anemone-hue') ? '#8a5cff' : '#ff7bac',
      twin.has('anemone-hue') ? '#d7c8ff' : '#ffe3ee');
    anemone(ctx, 424, 444, 0.8, '#2ed3b7', '#d2fff4');
    kelp(ctx, 36, 452, 150, '#1e9e7a', 12);
    kelp(ctx, 616, 456, 120, '#178a68', -10);
    fish(ctx, 330, 326, 1.0, '#ff7b2e', '#e85d04', 1,
      twin.has('clown-stripes') ? 2 : 3, '#ffffff');
    fish(ctx, 282, 356, 0.62, '#ff7b2e', '#e85d04', -1, 3, '#ffffff');
    fish(ctx, 402, 292, 0.78, '#4dd0e1', '#00838f', -1, 2, '#083b4c');
    starfish(ctx, 122, 440, 1.0, twin.has('starfish-hue') ? '#3c8dff' : '#ff8a3c');
    starfish(ctx, 452, 458, 0.7, '#c56cf0');
    if (!twin.has('shell-gone')) shell(ctx, 540, 448, 1.0, '#ffb3c7');
    shell(ctx, 196, 458, 0.75, '#ffd9a0');
    urchin(ctx, 306, 456, 0.9);
    ellipse(ctx, 320, 470, 300, 10, 'rgba(6,50,70,0.18)');
    poly(ctx, [[0, 480], [640, 480], [640, 466], [0, 474]], 'rgba(8,60,84,0.25)');
  },
};
