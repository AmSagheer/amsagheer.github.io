// Bouc–Wen model in normalised form: displacement in multiples of yield
// displacement, force in multiples of yield force. Illustrative, not test data.
const HARDENING = 0.045;
const STEP = 0.05;
export const LIMIT = 7;

export class Brace {
  x = 0;
  z = 0;
  energy = 0;
  get force() {
    return HARDENING * this.x + (1 - HARDENING) * this.z;
  }
  /** Move to a displacement in small steps, returning every [x, force] on the way. */
  moveTo(target: number): [number, number][] {
    const n = Math.max(1, Math.ceil(Math.abs(target - this.x) / STEP));
    const dx = (target - this.x) / n;
    const out: [number, number][] = [];
    for (let i = 0; i < n; i++) {
      const before = this.force;
      const loading = dx * this.z > 0 ? 1 : 0;
      this.z += dx * (1 - this.z * this.z * loading);
      this.x += dx;
      this.energy += ((before + this.force) / 2) * dx;
      out.push([this.x, this.force]);
    }
    return out;
  }
}

export const PROTOCOL = [1, -1, 2, -2, 3.5, -3.5, 5, -5, 6.5, -6.5, 0];

export const W = 640;
export const H = 440;
export const toX = (x: number) => W / 2 + (x / (LIMIT + 1.2)) * (W / 2);
export const toY = (f: number) => H / 2 - (f / 1.45) * (H / 2);
export const toPath = (pts: [number, number][]) =>
  'M' + pts.map(([x, f]) => `${toX(x).toFixed(1)} ${toY(f).toFixed(1)}`).join('L');
