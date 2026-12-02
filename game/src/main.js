// Nova Harvest: the game loop — same-frame input, fixed-step-ish updates, instant restart.
import { SoundBank } from './audio.js';
import { Input } from './input.js';
import { World } from './world.js';
import { drawWorld } from './render.js';
import { applyShot } from './shots.js';

// Largest frame delta the loop accepts: after a tab switch or a long
// frame, clamping to 50 ms keeps the drone from teleporting across the
// screen in a single update.
const MAX_FRAME_DT = 0.05;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const sound = new SoundBank();
const input = new Input(canvas);
const world = new World(sound);

applyShot(world, window.location.search);

let last = performance.now();

function frame(now) {
  const dt = Math.min(MAX_FRAME_DT, (now - last) / 1000);
  last = now;
  if (!world.frozen) world.update(dt, input);
  drawWorld(ctx, world);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
