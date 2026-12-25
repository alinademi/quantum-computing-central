// Two atoms under one drive with constant strength Ω for the time of a half turn (Ω·t = π), no detuning.
// The interaction is V = C6 / d^6 with the C6 of the Braket local simulator. Exact: the start is symmetric
// in the two atoms, so three states are enough (none, one of the two, both excited).
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const C6 = 5.42e-24; // rad/s · m^6
export const OMEGA = 15_708_000; // rad/s

/** Eigenvalues and eigenvectors of a small real symmetric matrix (Jacobi rotations). */
export function eigen(m: number[][]): { values: number[]; vectors: number[][] } {
  const a = m.map((r) => [...r]), n = a.length, v: number[][] = a.map((_, i) => a.map((_, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 60; sweep++)
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(a[p][q]) < 1e-15) continue;
      const theta = 0.5 * Math.atan2(2 * a[p][q], a[q][q] - a[p][p]), c = Math.cos(theta), s = Math.sin(theta);
      for (let k = 0; k < n; k++) {
        const x = a[k][p], y = a[k][q]; a[k][p] = c * x - s * y; a[k][q] = s * x + c * y;
        const z = v[k][p], w = v[k][q]; v[k][p] = c * z - s * w; v[k][q] = s * z + c * w;
      }
      for (let k = 0; k < n; k++) {
        const x = a[p][k], y = a[q][k]; a[p][k] = c * x - s * y; a[q][k] = s * x + c * y;
      }
    }
  return { values: a.map((r, i) => r[i]), vectors: v };
}

/** Chances of none, exactly one and both atoms excited after the pulse, for a gap in micrometers. */
export function twoAtoms(gap: number) {
  const v = C6 / (gap * 1e-6) ** 6 / OMEGA, k = Math.SQRT1_2;
  const { values, vectors } = eigen([[0, k, 0], [k, 0, k], [0, k, v]]);
  const [none, one, both] = [0, 1, 2].map((out) => {
    let re = 0, im = 0;
    values.forEach((e, i) => { const w = vectors[out][i] * vectors[0][i]; re += w * Math.cos(Math.PI * e); im -= w * Math.sin(Math.PI * e); });
    return re * re + im * im;
  });
  return { v, none, one, both };
}

const GAPS = ['5', '7', '8.4', '10', '15', '50'];
const percent = (x: number) => (x < 0.0005 ? 'less than 0.1%' : (100 * x).toFixed(1) + '%');

export const mathLab: MathLab = {
  controls: [{ key: 'gap', label: 'Distance between the two atoms, in micrometers', initial: '5', options: GAPS.map((value) => ({ value, label: value + ' µm' })) }],
  run: ({ gap }) => {
    if (!GAPS.includes(gap)) throw new InputError('Distance: choose one of the listed values.');
    const r = twoAtoms(Number(gap));
    return [
      { label: 'Interaction as a multiple of the drive strength (V/Ω, with ħ = 1)', value: r.v < 0.001 ? 'less than 0.001' : String(Number(r.v.toPrecision(3))) },
      { label: 'Both atoms excited', value: percent(r.both) },
      { label: 'Exactly one excited', value: percent(r.one) },
      { label: 'Neither excited', value: percent(r.none) },
    ];
  },
};

const near = twoAtoms(5).both;
export const guess = makeGuess({
  question: 'This pulse would surely excite one atom on its own. Two atoms sit 5 µm apart. How often are both excited at the end?',
  choices: ['Almost always', 'About a quarter of the time', 'Almost never'],
  answer: near > 0.9 ? 0 : near > 0.1 ? 1 : 2,
  why: 'At 5 µm the interaction is about 22 times the drive strength, so the state with both excited is far out of reach. This is the Rydberg blockade.',
});
