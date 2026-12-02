// Nova Harvest: every tunable number lives here, so balance is one file.
export const GAME_WIDTH = 960;
export const GAME_HEIGHT = 540;
export const GROUND_Y = 512;
export const PLAYER_Y = 468;
export const PLAYER_SPEED = 540;
export const PLAYER_RADIUS = 22;
export const START_LIVES = 3;
export const MAX_LIVES = 5;
export const DASH_COOLDOWN = 2.0;
export const DASH_TIME = 0.35;
export const DASH_SPEED = 980;
export const COMBO_MAX = 8;
export const COMBO_WINDOW = 6.0;
export const CATCHES_PER_WAVE = 15;
export const SHARD_POINTS = 10;
export const CRYSTAL_POINTS = 50;
export const NEAR_MISS_POINTS = 25;
export const NEAR_MISS_DIST = 64;

export const COLORS = {
  bgTop: '#070a1e',
  bgBottom: '#12082e',
  star: '#cfe6ff',
  shard: '#ffd23f',
  shardCore: '#fff3b0',
  crystal: '#37e6ff',
  meteor: '#ff5a3c',
  meteorCore: '#ff9a3c',
  player: '#4dff88',
  playerTrim: '#b8ffce',
  danger: '#ff3b5c',
  hud: '#eaf6ff',
  hudDim: '#8fa8c8',
  gold: '#ffd23f',
};

export function waveSpeed(wave) {
  return 120 + wave * 22;
}

export function waveSpawnInterval(wave) {
  return Math.max(0.34, 0.95 - wave * 0.07);
}

export function meteorChance(wave) {
  return Math.min(0.42, 0.14 + wave * 0.03);
}
