// Nova Harvest: every pixel the player sees — starfield, drone, shards, HUD, screens.
import { COLORS, GAME_HEIGHT, GAME_WIDTH, GROUND_Y, PLAYER_RADIUS, PLAYER_Y } from './config.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawBackground(ctx, world) {
  const g = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
  g.addColorStop(0, COLORS.bgTop);
  g.addColorStop(1, COLORS.bgBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  for (const s of world.stars) {
    const a = 0.35 + 0.65 * Math.abs(Math.sin(world.time * 0.8 + s.tw));
    ctx.globalAlpha = a;
    ctx.fillStyle = COLORS.star;
    ctx.fillRect(s.x, s.y, s.s, s.s);
  }
  ctx.globalAlpha = 1;
  // distant planet
  ctx.fillStyle = '#1b2a52';
  ctx.beginPath();
  ctx.arc(830, 92, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#27396e';
  ctx.beginPath();
  ctx.arc(818, 82, 34, 0, Math.PI * 2);
  ctx.fill();
  // ground
  ctx.fillStyle = '#0d1526';
  ctx.fillRect(0, GROUND_Y, GAME_WIDTH, GAME_HEIGHT - GROUND_Y);
  ctx.fillStyle = '#233a5e';
  ctx.fillRect(0, GROUND_Y, GAME_WIDTH, 3);
}

export function drawShard(ctx, e) {
  ctx.save();
  ctx.translate(e.x, e.y);
  ctx.rotate(e.spin);
  if (e.kind === 'meteor') {
    ctx.fillStyle = COLORS.meteor;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const r = e.r * (0.8 + (i % 2) * 0.25);
      ctx[i === 0 ? 'moveTo' : 'lineTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = COLORS.meteorCore;
    ctx.beginPath();
    ctx.arc(-e.r * 0.25, -e.r * 0.2, e.r * 0.35, 0, Math.PI * 2);
    ctx.fill();
  } else if (e.kind === 'crystal') {
    ctx.fillStyle = COLORS.crystal;
    ctx.beginPath();
    ctx.moveTo(0, -e.r);
    ctx.lineTo(e.r * 0.7, 0);
    ctx.lineTo(0, e.r);
    ctx.lineTo(-e.r * 0.7, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e8fbff';
    ctx.beginPath();
    ctx.moveTo(0, -e.r * 0.55);
    ctx.lineTo(e.r * 0.35, 0);
    ctx.lineTo(0, e.r * 0.55);
    ctx.lineTo(-e.r * 0.35, 0);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = COLORS.shard;
    ctx.beginPath();
    ctx.moveTo(0, -e.r);
    ctx.lineTo(e.r * 0.8, -e.r * 0.25);
    ctx.lineTo(e.r * 0.55, e.r * 0.8);
    ctx.lineTo(-e.r * 0.55, e.r * 0.8);
    ctx.lineTo(-e.r * 0.8, -e.r * 0.25);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = COLORS.shardCore;
    ctx.beginPath();
    ctx.moveTo(0, -e.r * 0.55);
    ctx.lineTo(e.r * 0.4, 0);
    ctx.lineTo(0, e.r * 0.5);
    ctx.lineTo(-e.r * 0.4, 0);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function drawPlayer(ctx, world) {
  const p = world.player;
  ctx.save();
  ctx.translate(p.x, p.y);
  if (p.invuln > 0 && world.state === 'playing') ctx.globalAlpha = 0.55 + 0.45 * Math.sin(world.time * 30);
  // thruster flame
  const flame = 14 + Math.sin(world.time * 40) * 5;
  ctx.fillStyle = '#ff9a3c';
  ctx.beginPath();
  ctx.moveTo(-8, 16);
  ctx.lineTo(0, 16 + flame);
  ctx.lineTo(8, 16);
  ctx.closePath();
  ctx.fill();
  // drone body
  ctx.fillStyle = COLORS.player;
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(18, 10);
  ctx.lineTo(10, 16);
  ctx.lineTo(-10, 16);
  ctx.lineTo(-18, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = COLORS.playerTrim;
  ctx.beginPath();
  ctx.arc(0, -2, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0b3d1e';
  ctx.beginPath();
  ctx.arc(0, -2, 3, 0, Math.PI * 2);
  ctx.fill();
  // dash cooldown ring
  if (p.dashCooldown > 0) {
    ctx.globalAlpha = 0.8;
    ctx.strokeStyle = COLORS.hudDim;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, PLAYER_RADIUS + 8, -Math.PI / 2, -Math.PI / 2 + (1 - p.dashCooldown / 2.0) * Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawHUD(ctx, world) {
  ctx.textBaseline = 'top';
  // top bar
  ctx.fillStyle = 'rgba(5, 8, 20, 0.55)';
  ctx.fillRect(0, 0, GAME_WIDTH, 56);
  // lives top-left
  ctx.font = 'bold 26px monospace';
  ctx.fillStyle = COLORS.danger;
  let hearts = '';
  for (let i = 0; i < world.lives; i++) hearts += '♥';
  ctx.fillText(hearts || '—', 18, 14);
  ctx.font = 'bold 13px monospace';
  ctx.fillStyle = COLORS.hudDim;
  ctx.fillText('HULL', 18, 44);
  // score top-center
  ctx.font = 'bold 30px monospace';
  ctx.fillStyle = COLORS.hud;
  ctx.textAlign = 'center';
  ctx.fillText(`SCORE ${String(world.score).padStart(6, '0')}`, GAME_WIDTH / 2, 10);
  ctx.font = 'bold 13px monospace';
  ctx.fillStyle = world.combo > 1 ? COLORS.gold : COLORS.hudDim;
  ctx.fillText(world.combo > 1 ? `COMBO x${world.combo}` : 'CATCH SHARDS — BUILD COMBO', GAME_WIDTH / 2, 42);
  ctx.textAlign = 'left';
  // wave top-right
  ctx.font = 'bold 26px monospace';
  ctx.fillStyle = COLORS.hud;
  ctx.textAlign = 'right';
  ctx.fillText(`WAVE ${world.wave}`, GAME_WIDTH - 18, 14);
  ctx.font = 'bold 13px monospace';
  ctx.fillStyle = COLORS.hudDim;
  ctx.fillText(`BEST ${world.best}`, GAME_WIDTH - 18, 44);
  ctx.textAlign = 'left';
  // dash hint bottom-right
  if (world.state === 'playing') {
    ctx.font = '13px monospace';
    ctx.fillStyle = COLORS.hudDim;
    ctx.fillText(world.player.dashCooldown > 0 ? 'DASH recharging…' : 'SPACE / CLICK — DASH', 18, GAME_HEIGHT - 24);
  }
  if (world.demoNote) {
    ctx.font = 'bold 18px monospace';
    ctx.fillStyle = COLORS.gold;
    ctx.textAlign = 'center';
    ctx.fillText(world.demoNote, GAME_WIDTH / 2, 72);
    ctx.textAlign = 'left';
  }
}

export function drawTitle(ctx, world) {
  ctx.fillStyle = 'rgba(4, 6, 16, 0.62)';
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.gold;
  ctx.font = 'bold 64px monospace';
  ctx.fillText('NOVA HARVEST', GAME_WIDTH / 2, 120);
  ctx.fillStyle = COLORS.hud;
  ctx.font = 'bold 22px monospace';
  ctx.fillText('Catch falling star shards. Dodge the meteors.', GAME_WIDTH / 2, 200);
  ctx.fillStyle = COLORS.crystal;
  ctx.font = '18px monospace';
  ctx.fillText('Gold shard +10 × combo  •  Crystal +50  •  Near miss +25', GAME_WIDTH / 2, 240);
  ctx.fillText('Meteor hit = lose 1 hull  •  Dropped shard = combo resets', GAME_WIDTH / 2, 268);
  ctx.fillStyle = COLORS.hud;
  ctx.font = 'bold 20px monospace';
  ctx.fillText('← → / A D or MOUSE to fly   •   SPACE / CLICK to DASH', GAME_WIDTH / 2, 320);
  ctx.fillStyle = COLORS.player;
  ctx.font = 'bold 24px monospace';
  const blink = Math.sin(world.time * 4) > -0.2;
  if (blink) ctx.fillText('PRESS ENTER OR CLICK TO LAUNCH', GAME_WIDTH / 2, 380);
  ctx.font = '14px monospace';
  ctx.fillStyle = COLORS.hudDim;
  ctx.fillText('3 hulls. Waves get faster. How long can you harvest?', GAME_WIDTH / 2, 430);
  ctx.textAlign = 'left';
}

export function drawGameOver(ctx, world) {
  ctx.fillStyle = 'rgba(10, 4, 10, 0.72)';
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.danger;
  ctx.font = 'bold 56px monospace';
  ctx.fillText('GAME OVER', GAME_WIDTH / 2, 110);
  ctx.fillStyle = COLORS.hud;
  ctx.font = '20px monospace';
  ctx.fillText(world.deathReason || 'The harvest is over.', GAME_WIDTH / 2, 185);
  ctx.fillStyle = COLORS.gold;
  ctx.font = 'bold 40px monospace';
  ctx.fillText(`FINAL SCORE  ${world.score}`, GAME_WIDTH / 2, 240);
  ctx.fillStyle = COLORS.hud;
  ctx.font = 'bold 22px monospace';
  ctx.fillText(`WAVE REACHED  ${world.wave}    •    BEST  ${world.best}`, GAME_WIDTH / 2, 300);
  ctx.fillStyle = COLORS.player;
  ctx.font = 'bold 22px monospace';
  const blink = Math.sin(world.time * 4) > -0.2;
  if (blink) ctx.fillText('PRESS ENTER OR CLICK TO FLY AGAIN', GAME_WIDTH / 2, 360);
  ctx.textAlign = 'left';
}

export function drawWorld(ctx, world) {
  ctx.save();
  if (world.shake > 0) ctx.translate((Math.random() - 0.5) * world.shake, (Math.random() - 0.5) * world.shake);
  drawBackground(ctx, world);
  for (const e of world.entities) drawShard(ctx, e);
  if (world.state !== 'title') drawPlayer(ctx, world);
  world.particles.draw(ctx);
  if (world.state !== 'title') drawHUD(ctx, world);
  if (world.state === 'title') drawTitle(ctx, world);
  if (world.state === 'over') drawGameOver(ctx, world);
  ctx.restore();
  if (world.flash > 0) {
    ctx.fillStyle = `rgba(255, 59, 92, ${world.flash * 0.5})`;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  }
  void PLAYER_Y;
}
