// Nova Harvest: the falling things — star shards to catch, meteors to dodge.
import { GAME_WIDTH, meteorChance, waveSpeed } from './config.js';

export function randomX(margin) {
  return margin + Math.random() * (GAME_WIDTH - margin * 2);
}

export function makeShard(wave, kind) {
  const speed = waveSpeed(wave) * (0.85 + Math.random() * 0.5);
  if (kind === 'crystal') {
    return { kind: 'crystal', x: randomX(30), y: -24, vy: speed * 0.9, r: 15, spin: Math.random() * Math.PI, vr: 2.2, scored: false };
  }
  if (kind === 'meteor') {
    return { kind: 'meteor', x: randomX(40), y: -30, vy: speed * 1.15, r: 20 + Math.random() * 10, spin: Math.random() * Math.PI, vr: 1.4, scored: false };
  }
  return { kind: 'shard', x: randomX(26), y: -20, vy: speed, r: 13, spin: Math.random() * Math.PI, vr: 3.0, scored: false };
}

export function pickSpawnKind(wave) {
  const roll = Math.random();
  if (roll < 0.05) return 'crystal';
  if (roll < 0.05 + meteorChance(wave)) return 'meteor';
  return 'shard';
}

export function spawnOne(wave) {
  return makeShard(wave, pickSpawnKind(wave));
}

export function updateFalling(list, dt) {
  for (const e of list) {
    e.y += e.vy * dt;
    e.spin += e.vr * dt;
  }
}

export function circleHit(ax, ay, ar, bx, by, br) {
  const dx = ax - bx;
  const dy = ay - by;
  const d = ar + br;
  return dx * dx + dy * dy < d * d;
}
