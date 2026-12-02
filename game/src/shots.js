// Nova Harvest: deterministic screenshot states. Real renders of the game code,
// driven by ?shot=start | ?shot=play | ?shot=end — no mockups, no borrowed images.
export function applyShot(world, search) {
  const shot = new URLSearchParams(search).get('shot');
  if (!shot) return false;
  if (shot === 'start') {
    world.state = 'title';
    world.time = 0.5;
    world.frozen = true;
    return true;
  }
  if (shot === 'play') {
    world.start();
    world.score = 1250;
    world.best = 2840;
    world.wave = 3;
    world.combo = 4;
    world.comboTimer = 4.5;
    world.lives = 3;
    world.catches = 34;
    world.time = 12.5;
    world.player.x = 470;
    world.player.invuln = 0;
    world.demoNote = 'COMBO x4 — KEEP IT ALIVE!';
    world.entities = [
      { kind: 'shard', x: 300, y: 150, vy: 200, r: 13, spin: 0.6, vr: 3.0 },
      { kind: 'shard', x: 600, y: 170, vy: 200, r: 13, spin: 1.2, vr: 3.0 },
      { kind: 'crystal', x: 700, y: 210, vy: 180, r: 15, spin: 0.4, vr: 2.2 },
      { kind: 'shard', x: 180, y: 260, vy: 200, r: 13, spin: 2.0, vr: 3.0 },
      { kind: 'meteor', x: 680, y: 110, vy: 240, r: 24, spin: 0.9, vr: 1.4 },
      { kind: 'meteor', x: 120, y: 120, vy: 240, r: 20, spin: 1.8, vr: 1.4 },
      { kind: 'shard', x: 830, y: 300, vy: 200, r: 13, spin: 0.3, vr: 3.0 },
    ];
    world.particles.burst(470, 430, '#ffd23f', 14, 180);
    world.frozen = true;
    return true;
  }
  if (shot === 'end') {
    world.start();
    world.score = 2840;
    world.best = 2840;
    world.wave = 5;
    world.combo = 1;
    world.lives = 0;
    world.catches = 87;
    world.time = 47.9;
    world.deathReason = 'Hull breached — a meteor smashed the drone.';
    world.entities = [
      { kind: 'meteor', x: 300, y: 140, vy: 0, r: 24, spin: 0.6, vr: 0 },
      { kind: 'meteor', x: 660, y: 90, vy: 0, r: 20, spin: 1.4, vr: 0 },
      { kind: 'shard', x: 520, y: 200, vy: 0, r: 13, spin: 0.9, vr: 0 },
    ];
    world.particles.burst(470, 468, '#ff5a3c', 26, 300);
    world.state = 'over';
    world.frozen = true;
    return true;
  }
  return false;
}
