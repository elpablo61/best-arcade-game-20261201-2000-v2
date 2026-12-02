// Nova Harvest: keyboard + mouse input, read fresh every frame.
export class Input {
  constructor(canvas) {
    this.keys = new Set();
    this.mouseX = null;
    this.mouseY = null;
    this.mouseActive = false;
    this.dashQueued = false;
    this.startQueued = false;
    this.canvas = canvas;

    window.addEventListener('keydown', (e) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault();
      if (e.repeat) return;
      this.keys.add(e.key.toLowerCase());
      if (e.key === ' ' || e.key.toLowerCase() === 'shift') this.dashQueued = true;
      if (e.key === 'Enter') this.startQueued = true;
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.key.toLowerCase()));
    canvas.addEventListener('mousemove', (e) => {
      const r = canvas.getBoundingClientRect();
      this.mouseX = ((e.clientX - r.left) / r.width) * 960;
      this.mouseY = ((e.clientY - r.top) / r.height) * 540;
      this.mouseActive = true;
    });
    canvas.addEventListener('mousedown', (e) => {
      if (e.button === 0) this.dashQueued = true;
      this.startQueued = true;
    });
    window.addEventListener('blur', () => this.keys.clear());
  }

  get left() {
    return this.keys.has('arrowleft') || this.keys.has('a');
  }

  get right() {
    return this.keys.has('arrowright') || this.keys.has('d');
  }

  get up() {
    return this.keys.has('arrowup') || this.keys.has('w');
  }

  get down() {
    return this.keys.has('arrowdown') || this.keys.has('s');
  }

  takeDash() {
    const d = this.dashQueued;
    this.dashQueued = false;
    return d;
  }

  takeStart() {
    const s = this.startQueued || this.keys.has('enter') || this.keys.has(' ');
    this.startQueued = false;
    return s;
  }
}
