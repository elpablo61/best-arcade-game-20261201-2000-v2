// Nova Harvest: game state — score, lives, wave, combo, and why each death happens.
import {
  CATCHES_PER_WAVE, COLORS, COMBO_MAX, COMBO_WINDOW, CRYSTAL_POINTS,
  DASH_COOLDOWN, DASH_SPEED, DASH_TIME, GAME_HEIGHT, GAME_WIDTH, GROUND_Y,
  MAX_LIVES, NEAR_MISS_DIST, NEAR_MISS_POINTS, PLAYER_RADIUS, PLAYER_SPEED,
  PLAYER_Y, SHARD_POINTS, START_LIVES, waveSpawnInterval,
} from './config.js';
import { circleHit, spawnOne, updateFalling } from './entities.js';
import { Particles } from './particles.js';

export class World {
  constructor(sound) {
    this.sound = sound;
    this.particles = new Particles();
    this.state = 'title';
    this.score = 0;
    this.best = 0;
    this.lives = START_LIVES;
    this.wave = 1;
    this.combo = 1;
    this.comboTimer = 0;
    this.catches = 0;
    this.time = 0;
    this.spawnTimer = 0.6;
    this.entities = [];
    this.deathReason = '';
    this.shake = 0;
    this.flash = 0;
    this.player = { x: GAME_WIDTH / 2, y: PLAYER_Y, vx: 0, dashTimer: 0, dashCooldown: 0, invuln: 0 };
    this.stars = [];
    for (let i = 0; i < 90; i++) {
      this.stars.push({ x: Math.random() * GAME_WIDTH, y: Math.random() * GAME_HEIGHT, s: 0.5 + Math.random() * 1.8, tw: Math.random() * Math.PI * 2 });
    }
    this.frozen = false;
    this.demoNote = '';
  }

  start() {
    this.state = 'playing';
    this.score = 0;
    this.lives = START_LIVES;
    this.wave = 1;
    this.combo = 1;
    this.comboTimer = 0;
    this.catches = 0;
    this.time = 0;
    this.spawnTimer = 0.5;
    this.entities = [];
    this.deathReason = '';
    this.demoNote = '';
    this.player.x = GAME_WIDTH / 2;
    this.player.y = PLAYER_Y;
    this.player.dashTimer = 0;
    this.player.dashCooldown = 0;
    this.player.invuln = 1;
    this.particles.clear();
    this.sound.ensure();
    this.sound.click();
  }

  addScore(points, x, y, label) {
    this.score += points;
    if (label) this.particles.burst(x, y, COLORS.gold, 6, 120);
    void label;
  }

  onCatch(e) {
    const gained = e.kind === 'crystal' ? CRYSTAL_POINTS * this.combo : SHARD_POINTS * this.combo;
    this.score += gained;
    this.catches += 1;
    this.comboTimer = COMBO_WINDOW;
    if (e.kind === 'crystal') {
      this.sound.crystal();
      this.particles.burst(e.x, e.y, COLORS.crystal, 22, 240);
      if (this.lives < MAX_LIVES && this.catches % 10 === 0) this.lives += 1;
    } else {
      this.sound.catchShard(this.combo);
      this.particles.burst(e.x, e.y, COLORS.shard, 12, 180);
      if (this.combo < COMBO_MAX) this.combo += 1;
    }
    if (this.catches % CATCHES_PER_WAVE === 0) {
      this.wave += 1;
      this.sound.waveUp();
      this.demoNote = `WAVE ${this.wave} — FASTER!`;
    }
  }

  onMeteorHit(e) {
    this.lives -= 1;
    this.combo = 1;
    this.comboTimer = 0;
    this.shake = 14;
    this.flash = 0.35;
    this.player.invuln = 1.6;
    this.sound.meteorHit();
    this.particles.burst(e.x, e.y, COLORS.meteor, 30, 320);
    if (this.lives <= 0) {
      this.deathReason = 'Hull breached — a meteor smashed the drone.';
      this.gameOver();
    } else {
      this.deathReason = 'Meteor hit! One hull lost — dash through the next one.';
    }
  }

  onMiss(e) {
    if (e.kind === 'shard' || e.kind === 'crystal') {
      if (this.combo > 1) this.demoNote = 'Combo lost — a shard hit the ground.';
      this.combo = 1;
      this.comboTimer = 0;
    }
  }

  gameOver() {
    this.state = 'over';
    if (this.score > this.best) this.best = this.score;
    this.sound.gameOver();
  }

  update(dt, input) {
    if (this.state === 'title') {
      this.time += dt;
      if (input.takeStart()) this.start();
      return;
    }
    if (this.state === 'over') {
      this.time += dt;
      this.particles.update(dt);
      if (input.takeStart()) this.start();
      return;
    }
    // playing
    this.time += dt;
    if (this.shake > 0) this.shake = Math.max(0, this.shake - dt * 40);
    if (this.flash > 0) this.flash = Math.max(0, this.flash - dt);
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.combo = 1;
    }
    const p = this.player;
    if (p.dashCooldown > 0) p.dashCooldown -= dt;
    if (p.invuln > 0) p.invuln -= dt;
    if (p.dashTimer > 0) p.dashTimer -= dt;

    let dir = 0;
    if (input.left) dir -= 1;
    if (input.right) dir += 1;
    if (input.mouseActive && input.mouseX !== null && Math.abs(input.mouseX - p.x) > 6 && !input.left && !input.right) {
      dir = input.mouseX > p.x ? 1 : -1;
      const step = PLAYER_SPEED * dt;
      p.x += Math.sign(input.mouseX - p.x) * Math.min(step, Math.abs(input.mouseX - p.x));
    } else {
      p.x += dir * PLAYER_SPEED * dt;
    }
    if (input.up) p.y = Math.max(PLAYER_Y - 90, p.y - PLAYER_SPEED * 0.7 * dt);
    if (input.down) p.y = Math.min(PLAYER_Y + 20, p.y + PLAYER_SPEED * 0.7 * dt);
    if (input.takeDash() && p.dashCooldown <= 0) {
      p.dashTimer = DASH_TIME;
      p.dashCooldown = DASH_COOLDOWN;
      p.invuln = Math.max(p.invuln, DASH_TIME + 0.1);
      this.sound.dash();
      this.particles.burst(p.x, p.y, COLORS.player, 10, 200);
    }
    if (p.dashTimer > 0) p.x += (dir !== 0 ? dir : 1) * DASH_SPEED * dt * 0.5;
    p.x = Math.max(PLAYER_RADIUS, Math.min(GAME_WIDTH - PLAYER_RADIUS, p.x));

    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.entities.push(spawnOne(this.wave));
      this.spawnTimer = waveSpawnInterval(this.wave) * (0.7 + Math.random() * 0.6);
    }
    updateFalling(this.entities, dt);

    const keep = [];
    for (const e of this.entities) {
      if (circleHit(p.x, p.y, PLAYER_RADIUS, e.x, e.y, e.r)) {
        if (e.kind === 'meteor') {
          if (p.invuln <= 0) this.onMeteorHit(e);
          else this.particles.burst(e.x, e.y, COLORS.player, 8, 160);
        } else {
          this.onCatch(e);
        }
        continue;
      }
      if (e.y - e.r > GROUND_Y) {
        if (e.kind === 'meteor') {
          const dx = Math.abs(e.x - p.x);
          if (dx < NEAR_MISS_DIST && dx > PLAYER_RADIUS) {
            this.score += NEAR_MISS_POINTS;
            this.sound.nearMiss();
            this.demoNote = `NEAR MISS +${NEAR_MISS_POINTS}`;
          }
        } else {
          this.onMiss(e);
        }
        continue;
      }
      keep.push(e);
    }
    this.entities = keep;
    this.particles.update(dt);
  }
}
