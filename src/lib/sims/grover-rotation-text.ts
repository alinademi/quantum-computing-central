// The texts and points the good/bad arrow lab prints, apart from the page code so that tests can read them.
import { probs } from '../quantum.ts';
import type { Step, Values } from './gate-lab.ts';

export type Mode = 'grover' | 'amplitude-amplification';
export type Point = { bad: number; good: number };
/** One point per completed round. The Grover lab lists the oracle and the diffusion as separate steps, with the marked items first. */
export const points = (mode: Mode, v: Values, steps: Step[]): Point[] => mode === 'grover'
  ? steps.filter((_, i) => i % 2 === 0).map(s => {
      const m = +v.marked, a = s.state!, n = a.length, sum = (x: typeof a) => x.reduce((t, z) => t + z.re, 0);
      return { bad: sum(a.slice(m)) / Math.sqrt(Math.max(1, n - m)), good: sum(a.slice(0, m)) / Math.sqrt(Math.max(1, m)) };
    })
  : steps.map(s => ({ bad: s.state![0].re, good: s.state![1].re }));
/** Success probability of every completed round. */
export const chances = (mode: Mode, v: Values, steps: Step[]): number[] => mode === 'grover'
  ? steps.filter((_, i) => i % 2 === 0).map(s => probs(s.state!).slice(0, +v.marked).reduce((t, p) => t + p, 0))
  : steps.map(s => probs(s.state!)[1]);
/** Five digits after the point, a half rounded up. "≈ " marks a rounded value; anything closer than 1e-12 to the shown number is that number. */
export const shown = (x: number) => {
  const size = Math.abs(x), r = Math.round((size + 1e-12) * 1e5) / 1e5;
  return (Math.abs(r - size) < 1e-12 ? '' : '≈ ') + (x < 0 && r ? '−' : '') + r;
};
export const status = (mode: Mode, v: Values, steps: Step[]) => {
  const p = points(mode, v, steps), last = p.at(-1)!, c = chances(mode, v, steps);
  return (mode === 'grover' ? 'Start: equal amplitudes for ' + 2 ** +v.n + ' items, ' + v.marked + ' marked. '
    : 'Start: success probability ' + v.p + '. ')
    + 'After round ' + (p.length - 1) + ': good amplitude ' + shown(last.good) + ', bad amplitude ' + shown(last.bad) + ', success probability ' + shown(c.at(-1)!) + '.';
};
export const table = (mode: Mode, v: Values, steps: Step[]) => chances(mode, v, steps).map((c, j) => ({ label: j ? 'After round ' + j : 'Start', value: shown(c) }));
