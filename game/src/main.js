// Nova Harvest: the game loop — same-frame input, fixed-step-ish updates, instant restart.
import { GAME_HEIGHT, GAME_WIDTH } from './config.js';
import { SoundBank } from './audio.js';
import { Input } from './input.js';
import { World } from './world.js';
import { drawWorld } from './render.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const sound = new SoundBank();
const input = new Input(canvas);
const world = new World(sound);

applyShot(world, window.location.search);

let last = performance.now();

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!world.frozen) world.update(dt, input);
  drawWorld(ctx, world);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
void GAME_WIDTH;
void GAME_HEIGHT;
