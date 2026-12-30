import { angleDetails, approx } from './sims/trigonometry.ts';

const RADIUS = 100;
const at = (t: number, r: number) => [+(r * Math.cos(t)).toFixed(2), +(-r * Math.sin(t)).toFixed(2)] as const;

/** Where each part of the unit circle picture goes, for one typed angle. Screen y grows downward. */
export function unitCircle(value: string, unit: string) {
  const { theta, degrees, cos, sin } = angleDetails(value, unit);
  const [x, y] = [+(RADIUS * cos).toFixed(2), +(-RADIUS * sin).toFixed(2)];
  const turn = Math.sign(theta);
  // The arc moves outward as it goes, so a second turn does not hide the first.
  const radius = (t: number) => 24 + 8 * Math.abs(t) / (2 * Math.PI);
  const steps = Math.max(1, Math.ceil(Math.abs(degrees) / 3));
  const arc = Array.from({ length: steps + 1 }, (_, i) => at(theta * i / steps, radius(theta * i / steps)).join(',')).join(' ');
  let head = '';
  if (Math.abs(theta) > 0.25) {
    const end = radius(theta), back = theta - turn * 8 / end;
    head = `M${at(theta, end)}L${at(back, end + 4)}L${at(back, end - 4)}Z`;
  }
  let half = theta / 2;
  if (Math.min(Math.abs(Math.cos(half)), Math.abs(Math.sin(half))) < 0.25) half += 0.35;
  const [tx, ty] = at(half, 48);
  // The side label of sin θ stays inside the circle near the x axis, and outside its leg otherwise.
  const after = cos >= 0 ? cos <= 0.7 : cos < -0.7;
  const labels = [
    { key: 'theta', text: Math.abs(theta) > 0.35 ? 'θ' : '', x: tx, y: ty + 5, anchor: 'middle' },
    { key: 'cos', text: 'cos θ', x: Math.abs(cos) < 0.45 ? (cos < -1e-9 ? -26 : 26) : x / 2, y: sin < -0.15 ? -8 : 18, anchor: 'middle' },
    { key: 'sin', text: 'sin θ', x: x + (after ? 8 : -8), y: Math.abs(sin) < 0.15 ? -8 : y * 0.7 + 5, anchor: after ? 'start' : 'end' },
  ];
  return { x, y, arc, head, labels, name: `Unit circle. Angle ${approx(degrees)}°, cosine ${approx(cos)}, sine ${approx(sin)}.` };
}
