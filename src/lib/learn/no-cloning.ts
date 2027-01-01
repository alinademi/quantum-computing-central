// "How good can a bad copy be?": score one copy of a qubit made by two machines. No DOM.
// Inputs lie on one circle: angle θ from 0 (top) through + (90°) to 1 (180°). Score F = ⟨ψ|ρ_copy|ψ⟩.
export type Machine = 'read' | 'all';
export const STEP = 15;
export const START = { machine: 'read' as Machine, theta: 0, beta: 0 };

const rad = (deg: number): number => (deg * Math.PI) / 180;
/** Read along β and remake: F = P+² + P−² = (1 + cos²(θ − β)) / 2. The best machine for every qubit: 5/6. */
export const score = (m: Machine, theta: number, beta: number): number => (m === 'all' ? 5 / 6 : (1 + Math.cos(rad(theta - beta)) ** 2) / 2);
/** The worst score on the circle. */
export const worst = (m: Machine, beta: number): number => Math.min(...Array.from({ length: 360 }, (_, theta) => score(m, theta, beta)));
/** The copy's arrow (on average), length at most 1, as [right, up]. */
export function copyArrow(m: Machine, theta: number, beta: number): [number, number] {
  const [length, at] = m === 'all' ? [2 / 3, theta] : [Math.cos(rad(theta - beta)), beta];
  return [length * Math.sin(rad(at)), length * Math.cos(rad(at))];
}
/** A point of the drawing: `r` from the middle at angle θ, y down. */
export const point = (theta: number, r: number): [number, number] => [r * Math.sin(rad(theta)), -r * Math.cos(rad(theta))];
/** The score ring as SVG points, radius `full` at score 1. */
export const ring = (m: Machine, beta: number, full: number): string =>
  Array.from({ length: 120 }, (_, i) => point(i * 3, full * score(m, i * 3, beta)).map((v) => v.toFixed(1)).join(',')).join(' ');

export const pc = (f: number): string => `${Math.round(f * 100)}%`;
/** `tried`: how many different reading directions the reader has set. */
export function report(m: Machine, theta: number, beta: number, tried: number): string {
  const here = `This input: each copy scores ${pc(score(m, theta, beta))}.`;
  if (m === 'all') return `${here} So does every other input on the ring, but never 100%. No machine can do better for all qubits at once, also those off this circle. One made only for this circle could reach 85%.`;
  const low = `The worst input here scores ${pc(worst(m, beta))}.`;
  return `${here} ${low} ${tried >= 3 ? 'Turning only moves the good spots: some input always stays at 50%.' : 'Turn the reading direction. Can you raise the worst score?'}`;
}
export const label = (m: Machine, theta: number, beta: number): string =>
  `Input arrow at ${theta}°. Copy arrow, on average: ${Math.round(Math.hypot(...copyArrow(m, theta, beta)) * 100)}% as long. Score ring: ${m === 'all' ? 'a circle at 83%' : `between 50% and 100%, best at ${beta}° and opposite`}.`;
/** The longest report of each kind, for the room the lab keeps. */
export const reports = (): string[] => [report('all', 0, 0, 0), report('read', 0, 0, 1), report('read', 0, 0, 3)];
