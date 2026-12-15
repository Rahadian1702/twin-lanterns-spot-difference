// Abyssal Reef — a spot-the-difference dive in five hand-painted scenes.
// Click a difference on either panel; markers ring it on both. Wrong clicks
// cost oxygen (time), hints are scarce, and each depth hides its
// differences better than the last.
import { W, H } from './paint.js';
import { shallows } from './scene-shallows.js';
import { kelpForest } from './scene-kelp.js';
import { wreck } from './scene-wreck.js';
import { abyss } from './scene-abyss.js';
import { glowReef } from './scene-glowreef.js';
import { sound } from './audio.js';

const SCENES = [shallows, kelpForest, wreck, abyss, glowReef];
const DIFFICULTY = ['Warm-up dive', 'Busy fronds', 'Sneaky wreck', 'Black dark', 'Finale glow'];
const $ = (id) => document.getElementById(id);
const panels = [$('left'), $('right')];
const offscreens = [document.createElement('canvas'), document.createElement('canvas')];
offscreens.forEach((c) => { c.width = W; c.height = H; });

const state = {
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  streak: 0,
  mistakes: 0,
  hints: 3,
  timeLeft: 0,
  playing: false,
  paused: false,
  hintUntil: 0,
  hintTarget: null,
  ripples: [],
  particles: [],
  floaters: [],
  crosshair: { x: W / 2, y: H / 2, panel: 1, visible: false },
  lastTick: 0,
};

const scene = () => SCENES[state.sceneIndex];
const remaining = () => scene().diffs.length - state.found.size;

function paintPanels() {
  const twin = new Set(scene().diffs.map((d) => d.id));
  scene().draw(offscreens[0].getContext('2d'), new Set());
  scene().draw(offscreens[1].getContext('2d'), twin);
}

function draw(now) {
  panels.forEach((canvas, i) => {
    const ctx = canvas.getContext('2d');
    ctx.drawImage(offscreens[i], 0, 0);
    // markers on every difference found so far, mirrored on both panels
    for (const d of scene().diffs) {
      if (!state.found.has(d.id)) continue;
      marker(ctx, d.x, d.y, d.r * 0.82, now);
    }
    // expanding ripple where the last find landed
    for (const r of state.ripples) {
      const t = (now - r.at) / 650;
      if (t > 1) continue;
      ctx.strokeStyle = `rgba(94,224,192,${0.85 * (1 - t)})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(r.x, r.y, 14 + t * 56, 0, Math.PI * 2);
      ctx.stroke();
    }
    // hint pulse around one unfound difference
    if (state.hintTarget && now < state.hintUntil) {
      const d = state.hintTarget;
      const pulse = 1 + Math.sin(now / 160) * 0.16;
      ctx.strokeStyle = 'rgba(255,184,77,0.95)';
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.arc(d.x, d.y, (d.r + 16) * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    // keyboard crosshair
    if (state.crosshair.visible && state.crosshair.panel === i && state.playing) {
      const { x, y } = state.crosshair;
      ctx.strokeStyle = '#ffb84d';
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(x, y, 18, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - 28, y); ctx.lineTo(x - 8, y);
      ctx.moveTo(x + 8, y); ctx.lineTo(x + 28, y);
      ctx.moveTo(x, y - 28); ctx.lineTo(x, y - 8);
      ctx.moveTo(x, y + 8); ctx.lineTo(x, y + 28);
      ctx.stroke();
    }
  });
  state.ripples = state.ripples.filter((r) => now - r.at < 700);
  // confetti sparks bursting from each find, mirrored on both panels
  for (const canvas of panels) {
    const ctx = canvas.getContext('2d');
    for (const p of state.particles) {
      const t = (now - p.at) / 900;
      if (t > 1) continue;
      const x = p.x + p.vx * t * 90;
      const y = p.y + p.vy * t * 90 + t * t * 70;
      ctx.globalAlpha = 1 - t;
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(x, y, 3.4 * (1 - t * 0.5), 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // floating score text rising from the find
    for (const f of state.floaters) {
      const t = (now - f.at) / 1100;
      if (t > 1) continue;
      ctx.globalAlpha = 1 - t * t;
      ctx.font = 'bold 26px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(20,14,40,0.85)';
      ctx.strokeText(f.text, f.x, f.y - 34 - t * 46);
      ctx.fillStyle = '#5ee0c0';
      ctx.fillText(f.text, f.x, f.y - 34 - t * 46);
    }
    ctx.globalAlpha = 1;
  }
  state.particles = state.particles.filter((p) => now - p.at < 950);
  state.floaters = state.floaters.filter((f) => now - f.at < 1150);
}

function marker(ctx, x, y, r, now) {
  ctx.strokeStyle = '#ff4757';
  ctx.lineWidth = 4.5;
  ctx.shadowColor = 'rgba(255,71,87,0.8)';
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y, r + 4, 0, Math.PI * 2);
  ctx.stroke();
  // a small tick badge at the top of the ring
  const bx = x + r * 0.72, by = y - r * 0.72;
  ctx.fillStyle = '#2ecc71';
  ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 5, by);
  ctx.lineTo(bx - 1, by + 4);
  ctx.lineTo(bx + 6, by - 4);
  ctx.stroke();
}

function refreshHud() {
  $('scene-name').textContent =
    `Scene ${state.sceneIndex + 1} of ${SCENES.length} · ${scene().name} · ${DIFFICULTY[state.sceneIndex]}`;
  $('counter').textContent = remaining();
  $('pips').innerHTML = scene().diffs
    .map((d) => `<i class="${state.found.has(d.id) ? 'found' : ''}"></i>`).join('');
  const t = Math.max(0, Math.ceil(state.timeLeft));
  $('timer').textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  $('timer').classList.toggle('low', state.playing && state.timeLeft <= 30);
  $('timefill').style.width = `${(state.timeLeft / scene().time) * 100}%`;
  $('score').textContent = state.score;
  $('streak').textContent = state.streak >= 3 ? `Streak x${state.streak}` : '';
  $('hints-left').textContent = `(${state.hints})`;
  $('hint-btn').disabled = !state.playing || state.hints === 0 || remaining() === 0;
  $('mistakes').textContent = state.mistakes ? `Wrong clicks: ${state.mistakes}` : '';
  $('level-dots').innerHTML = SCENES
    .map((_, i) => `<i class="${i < state.sceneIndex ? 'done' : ''}"></i>`).join('');
}

function say(text) { $('message').textContent = text; }

let toastTimer = 0;
function toast(text) {
  const el = $('toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1900);
}

function loadScene(index, keepScore = true) {
  state.sceneIndex = index;
  state.found = new Set();
  state.streak = 0;
  state.mistakes = 0;
  state.hints = 3;
  state.timeLeft = scene().time;
  state.hintTarget = null;
  state.ripples = [];
  state.particles = [];
  state.floaters = [];
  if (!keepScore) state.score = 0;
  paintPanels();
  refreshHud();
  draw(performance.now());
}

function startGame() {
  loadScene(0, false);
  state.playing = true;
  state.paused = false;
  $('overlay').classList.add('hidden');
  say('Click a difference on either picture.');
  refreshHud();
}

function endScene(won) {
  state.playing = false;
  const last = state.sceneIndex === SCENES.length - 1;
  if (won) {
    const bonus = Math.ceil(state.timeLeft) * 5;
    state.score += bonus;
    sound.win();
    $('overlay-title').textContent = last ? 'The whole reef mapped. You win!' : `${scene().name} — cleared!`;
    $('overlay-text').textContent = last
      ? `All five depths solved, 64 differences in all. Final score ${state.score}, including a ${bonus}-point oxygen bonus. The twin reef has no secrets left.`
      : `All ${scene().diffs.length} differences found with ${Math.ceil(state.timeLeft)}s of oxygen to spare (+${bonus} bonus). Score ${state.score}. The next depth hides its differences better.`;
    $('start-btn').textContent = last ? 'Play again' : 'Next scene';
  } else {
    sound.lose();
    $('overlay-title').textContent = 'Out of oxygen…';
    $('overlay-text').textContent =
      `${remaining()} difference${remaining() === 1 ? '' : 's'} stayed hidden in ${scene().name}. ` +
      `Score so far ${state.score}. Study the glowing corners first, and spend hints late.`;
    $('start-btn').textContent = 'Retry this scene';
  }
  $('overlay').classList.remove('hidden');
  refreshHud();
  draw(performance.now());
}

function findDifference(d, x, y) {
  state.found.add(d.id);
  state.streak += 1;
  const points = 100 + (state.streak - 1) * 25;
  state.score += points;
  state.ripples.push({ x: d.x, y: d.y, at: performance.now() });
  const sparkColors = ['#5ee0c0', '#ffb84d', '#ff8ab0', '#ffd98a', '#ffffff'];
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 0.35 + Math.random() * 0.85;
    state.particles.push({
      x: d.x, y: d.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.55,
      at: performance.now(), color: sparkColors[i % sparkColors.length],
    });
  }
  state.floaters.push({ x: d.x, y: d.y, at: performance.now(), text: `+${points}` });
  if (state.hintTarget === d) state.hintTarget = null;
  sound.found(state.streak);
  toast(`${d.label}  +${points}`);
  say(remaining() === 0 ? 'That was the last one!' :
    `${remaining()} to go — keep comparing.`);
  refreshHud();
  draw(performance.now());
  if (remaining() === 0) setTimeout(() => endScene(true), 750);
}

function guess(x, y, panelIndex) {
  if (!state.playing || state.paused) return;
  const hit = scene().diffs.find((d) =>
    !state.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r);
  if (hit) { findDifference(hit, x, y); return; }
  const already = scene().diffs.some((d) =>
    state.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r);
  if (already) { say('Already ringed — that one is found.'); return; }
  state.mistakes += 1;
  state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.score = Math.max(0, state.score - 30);
  sound.wrong();
  const fig = panels[panelIndex].closest('.panel');
  fig.classList.remove('shake');
  void fig.offsetWidth;
  fig.classList.add('shake');
  toast('Not a difference — minus 5 seconds');
  say('No difference there. Compare the same spot on the other panel.');
  refreshHud();
  if (state.timeLeft <= 0) endScene(false);
}

function useHint() {
  if (!state.playing || state.paused || state.hints === 0) return;
  const open = scene().diffs.filter((d) => !state.found.has(d.id));
  if (!open.length) return;
  state.hints -= 1;
  state.score = Math.max(0, state.score - 50);
  state.hintTarget = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = performance.now() + 2600;
  sound.hint();
  say('Sonar pings near one hidden difference…');
  refreshHud();
}

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  $('pause-btn').textContent = state.paused ? 'Resume' : 'Pause';
  say(state.paused ? 'Paused. The reef waits.' : 'Click a difference on either picture.');
}

panels.forEach((canvas, i) => {
  canvas.addEventListener('click', (event) => {
    const box = canvas.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * W;
    const y = ((event.clientY - box.top) / box.height) * H;
    state.crosshair = { x, y, panel: i, visible: false };
    guess(x, y, i);
  });
});

$('start-btn').addEventListener('click', () => {
  if (!state.playing && state.found.size === scene().diffs.length &&
      state.sceneIndex < SCENES.length - 1 && state.timeLeft > 0) {
    loadScene(state.sceneIndex + 1);
    state.playing = true;
    state.paused = false;
    $('overlay').classList.add('hidden');
    say('Click a difference on either picture.');
    refreshHud();
  } else if (!state.playing && state.timeLeft <= 0 && state.found.size < scene().diffs.length) {
    loadScene(state.sceneIndex);
    state.playing = true;
    $('overlay').classList.add('hidden');
    refreshHud();
  } else {
    startGame();
  }
});
$('hint-btn').addEventListener('click', useHint);
$('pause-btn').addEventListener('click', togglePause);
$('restart-btn').addEventListener('click', () => {
  if (state.playing || state.found.size) {
    loadScene(state.sceneIndex);
    state.playing = true;
    state.paused = false;
    $('overlay').classList.add('hidden');
    refreshHud();
  }
});
$('sound-btn').addEventListener('click', (event) => {
  const on = sound.toggle();
  event.currentTarget.textContent = on ? 'Sound on' : 'Sound off';
  event.currentTarget.setAttribute('aria-pressed', String(on));
});

window.addEventListener('keydown', (event) => {
  const c = state.crosshair;
  const step = event.shiftKey ? 6 : 22;
  if (event.key === 'h' || event.key === 'H') useHint();
  else if (event.key === 'p' || event.key === 'P') togglePause();
  else if (event.key.startsWith('Arrow')) {
    c.visible = true;
    if (event.key === 'ArrowLeft') c.x = Math.max(0, c.x - step);
    if (event.key === 'ArrowRight') c.x = Math.min(W, c.x + step);
    if (event.key === 'ArrowUp') c.y = Math.max(0, c.y - step);
    if (event.key === 'ArrowDown') c.y = Math.min(H, c.y + step);
    event.preventDefault();
  } else if (event.key === 'Tab') {
    c.panel = 1 - c.panel;
    c.visible = true;
    event.preventDefault();
  } else if (event.key === 'Enter' && c.visible) {
    guess(c.x, c.y, c.panel);
  }
  draw(performance.now());
});

function loop(now) {
  if (state.playing && !state.paused) {
    const dt = Math.min(0.1, (now - state.lastTick) / 1000 || 0);
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      refreshHud();
      endScene(false);
    } else if (Math.ceil(state.timeLeft) !== Math.ceil(state.timeLeft + dt)) {
      refreshHud();
    }
  }
  state.lastTick = now;
  draw(now);
  requestAnimationFrame(loop);
}

// Screenshot staging (?shot=...): drives the real game into a mid-hunt state
// so the entry screenshots show markers, the counter and unfound differences.
function stageShot(kind) {
  const plan = {
    cover: { scene: 4, found: 6, time: 187, score: 6930 },
    wreck: { scene: 2, found: 5, time: 164, score: 2980 },
    hint: { scene: 3, found: 6, time: 142, score: 5140 },
    kelp: { scene: 1, found: 5, time: 121, score: 1760 },
    shallows: { scene: 0, found: 4, time: 132, score: 1150 },
  }[kind];
  if (!plan) return false;
  loadScene(plan.scene, false);
  state.score = plan.score;
  state.timeLeft = plan.time;
  state.playing = true;
  $('overlay').classList.add('hidden');
  scene().diffs.slice(0, plan.found).forEach((d, i) => {
    state.found.add(d.id);
    state.streak = i + 1;
  });
  if (kind === 'hint') {
    state.hints = 2;
    state.hintTarget = scene().diffs[plan.found];
    state.hintUntil = performance.now() + 60000;
    say('Sonar pings near one hidden difference…');
  } else {
    say(`${remaining()} to go — keep comparing.`);
  }
  refreshHud();
  draw(performance.now());
  return true;
}

loadScene(0, false);
const shot = new URLSearchParams(location.search).get('shot');
if (!stageShot(shot)) {
  state.playing = false;
  refreshHud();
  draw(performance.now());
}
requestAnimationFrame(loop);
