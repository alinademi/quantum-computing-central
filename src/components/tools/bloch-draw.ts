// The Bloch sphere drawing, used by the Bloch sphere lesson's lab and by the home page, which draws its own globe of dots.
import { NAMED, pointOf, point, camera, project, spherePoints, wrap, type Vec } from '../../lib/sims/bloch.ts';
import { token, dot, type palette } from '../../lib/draw.ts';

/** The state (angles θ and φ) and the view (turn and tilt) that both places start with. */
export const START = { theta: 60, phi: 90, yaw: 30, tilt: 20 };

export type BlochColors = Omit<ReturnType<typeof palette>, 'paper'>;

// Drawing only: these dots draw the sphere, its equator and axes. They are not states or shots.
const SURFACE = spherePoints(640);
const EQUATOR = Array.from({ length: 120 }, (_, k) => point(90, k * 3));
const AXES: Vec[] = [];
for (let k = 0; k < 3; k++) for (let i = -20; i <= 20; i++) { const v: Vec = [0, 0, 0]; v[k] = i / 20; AXES.push(v); }
const times = (v: Vec, k: number): Vec => [v[0] * k, v[1] * k, v[2] * k];

type Item = { d: number; x: number; y: number; r: number; color: string; a: number; halo?: boolean };

/** Draws the sphere, its labels and the state on a canvas w wide and h tall. The sphere takes the top w by w. */
export function drawSphere(
  g: CanvasRenderingContext2D, { w, h }: { w: number; h: number }, { theta, phi }: { theta: number; phi: number },
  { yaw, tilt }: { yaw: number; tilt: number }, col: BlochColors, globe?: typeof drawGlobe,
) {
  const cx = w / 2, cy = w / 2, R = w / 2 - (14 + 0.07 * w), u = R / 100;
  const cam = camera(yaw, tilt), items: Item[] = [];
  const put = (p: Vec, r: number, color: string, a = 1, lift = 0, halo = false) => {
    const s = project(p, cam);
    items.push({ d: s.depth + lift, x: cx + R * s.x, y: cy - R * s.y, r, color, a, halo });
  };
  const shade = (p: Vec, back: number, front: number) => { const d = project(p, cam).depth; return back + ((front - back) * (d + 1)) / 2; };
  const line = (a: Vec, b: Vec, r: number, color: string, a0 = 0.9) => {
    const n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) * 24));
    for (let i = 0; i <= n; i++) { const f = i / n; put([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f], r, color, a0, 0.001); }
  };
  g.clearRect(0, 0, w, h);

  // The sphere: an outline, surface dots (fainter at the back), the equator and the three axes.
  if (globe) globe(g, cx, cy, R, cam, col.signal);
  else for (let k = 0; k < 144; k++) dot(g, cx + R * Math.cos((k * Math.PI) / 72), cy + R * Math.sin((k * Math.PI) / 72), Math.max(0.6, u * 0.6), col.rule);
  if (!globe) for (const p of SURFACE) put(p, Math.max(0.6, u * 0.85), col.ink2, shade(p, 0.12, 0.42));
  for (const p of EQUATOR) put(p, Math.max(0.7, u * 0.95), col.ink2, shade(p, 0.3, 0.85));
  for (const p of AXES) put(p, Math.max(0.7, u * 0.9), col.ink2, shade(p, 0.3, 0.85));

  // The state, from its amplitudes, and the guides that show its two angles.
  const v = pointOf(theta, phi), side = theta > 0 && theta < 180;
  line([0, 0, 0], v, Math.max(1, u * 1.4), col.signal, 1);
  if (side) {
    const foot: Vec = [v[0], v[1], 0];
    line([0, 0, 0], foot, Math.max(0.7, u * 0.8), col.ink, 0.7);
    if (Math.abs(v[2]) > 0.04) line(foot, v, Math.max(0.7, u * 0.8), col.ink, 0.7);
    for (let t = 0; t < phi; t += 4) put(times(point(90, t), 0.22), Math.max(0.8, u * 1.15), col.hot, 1, 0.002);
  }
  for (let t = 0; t < theta; t += 3) put(times(point(t, phi), 0.36), Math.max(0.8, u * 1.15), col.hot, 1, 0.002);
  put(v, Math.max(4, u * 5.5), col.signal, 1, 0.05, true);

  if (globe) { // a soft light round the state
    const s = project(v, cam), x = cx + R * s.x, y = cy - R * s.y, halo = g.createRadialGradient(x, y, 0, x, y, R * 0.2);
    halo.addColorStop(0, col.signal + '8c'); halo.addColorStop(1, col.signal + '00'); // a hex color and its see-through part
    g.fillStyle = halo; g.fillRect(x - R * 0.2, y - R * 0.2, R * 0.4, R * 0.4);
  }
  items.sort((a, b) => a.d - b.d);
  for (const it of items) {
    g.globalAlpha = it.a;
    if (it.halo) dot(g, it.x, it.y, it.r + 2, col.plate);
    dot(g, it.x, it.y, it.r, it.color);
  }
  g.globalAlpha = 1;

  // Labels: the six named states at the axis ends, then θ and φ beside their arcs.
  const fs = Math.round(Math.min(14, Math.max(11, R * 0.11)));
  const sv = project(v, cam), sx = cx + R * sv.x, sy = cy - R * sv.y, clear = Math.max(4, u * 5.5) + 4;
  const label = (p: Vec, text: string, color: string, font: string) => {
    const s = project(p, cam);
    g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
    const half = g.measureText(text).width / 2 + 2;
    // A label never covers the state: slide it outward from the center until it clears the large dot.
    let lx = cx + R * s.x, ly = cy - R * s.y;
    const k = Math.hypot(lx - cx, ly - cy) || 1, ux = (lx - cx) / k || 0, uy = (ly - cy) / k || -1;
    for (let i = 0; i < 24 && Math.abs(lx - sx) < half + clear && Math.abs(ly - sy) < fs / 2 + clear; i++) { lx += ux * 3; ly += uy * 3; }
    const x = Math.min(w - half, Math.max(half, lx)), y = Math.min(w - fs, Math.max(fs, ly));
    g.lineWidth = 4; g.lineJoin = 'round'; g.strokeStyle = col.plate; g.strokeText(text, x, y);
    g.fillStyle = color; g.fillText(text, x, y);
  };
  const mono = `500 ${fs}px ${token('--mono')}`, sans = `italic 600 ${fs + 2}px ${token('--sans')}`;
  for (const n of NAMED) label(times(point(n.theta, n.phi), 1.2), n.name, col.ink, mono);
  if (theta >= 16) label(times(point(theta / 2, phi), 0.5), 'θ', col.hot, sans);
  if (side && phi >= 24) label(times(point(90, phi / 2), 0.38), 'φ', col.hot, sans);
}

// The home page's sphere: rows of very small dots, brighter at the rim and near the viewer, teal at the top and blue at the bottom.
// Built on first use: a lesson page loads this file and never draws the globe.
let LATTICE: Vec[] | undefined;
const lattice = () => (LATTICE ??= Array.from({ length: 71 }, (_, k) => (k + 1) * 2.5).flatMap((t) => {
  const n = Math.max(6, Math.round(140 * Math.sin((t * Math.PI) / 180)));
  return Array.from({ length: n }, (_, i) => point(t, (i * 360) / n));
}));
export function drawGlobe(g: CanvasRenderingContext2D, cx: number, cy: number, R: number, cam: ReturnType<typeof camera>, tint: string) {
  const glow = g.createRadialGradient(cx, cy, R * 0.2, cx, cy, R);
  glow.addColorStop(0, tint + '05'); glow.addColorStop(1, tint + '21');
  g.fillStyle = glow; g.beginPath(); g.arc(cx, cy, R, 0, 2 * Math.PI); g.fill();
  const r = Math.max(1, R / 150);
  // Dots that look the same are filled together: thousands of single fills made turning slow on a phone.
  const groups = new Map<number, number[]>();
  for (const p of lattice()) {
    const s = project(p, cam), up = (s.y + 1) / 2, rim = 1 - Math.abs(s.depth);
    const key = Math.round(up * 8) * 100 + Math.round(((s.depth < 0 ? 0.16 : 0.42) + 0.55 * rim * rim) * 20);
    let at = groups.get(key);
    if (!at) groups.set(key, (at = []));
    at.push(cx + R * s.x - r / 2, cy - R * s.y - r / 2);
  }
  // Not tokens: the dots blend between two teals with height, and the midnight top is the same in both themes.
  for (const [key, at] of groups) {
    const up = Math.floor(key / 100) / 8;
    g.globalAlpha = (key % 100) / 20;
    g.fillStyle = `rgb(${84 + 24 * up} ${165 + 80 * up} ${205 + 35 * up})`;
    g.beginPath();
    for (let i = 0; i < at.length; i += 2) g.rect(at[i], at[i + 1], r, r);
    g.fill();
  }
  g.globalAlpha = 0.75; g.strokeStyle = 'rgb(120 230 232)'; g.lineWidth = 1;
  g.beginPath(); g.arc(cx, cy, R, 0, 2 * Math.PI); g.stroke();
  g.globalAlpha = 1;
}

/** A drag turns the view: sideways turns it, up and down tilts it. */
export function onDrag(canvas: HTMLCanvasElement, view: () => { yaw: number; tilt: number }, turn: (yaw: number, tilt: number) => void) {
  let drag: { x: number; y: number } | null = null;
  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    let { yaw, tilt } = view();
    yaw = wrap(yaw - (e.clientX - drag.x) * 0.6);
    // On touch, up and down scrolls the page, so only a mouse or pen tilts.
    if (e.pointerType !== 'touch') tilt = Math.max(-90, Math.min(90, tilt + (e.clientY - drag.y) * 0.6));
    drag = { x: e.clientX, y: e.clientY };
    turn(yaw, tilt);
  });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(t, () => { drag = null; });
}
