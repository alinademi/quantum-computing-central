// The nonlinear sign gate of Knill, Laflamme and Milburn: three modes, one helper photon, two detectors.
// Mode 0 is the signal, mode 1 holds the helper photon and goes to detector 1, mode 2 starts empty and goes to
// detector 2. Each amplitude is a matrix permanent divided by the square roots of the photon-count factorials.
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

const r = Math.SQRT2;
const a = Math.sqrt(3 / r - 2);
export const U = [
  [1 - r, 2 ** -0.25, a],
  [2 ** -0.25, 0.5, 0.5 - 1 / r],
  [a, 0.5 - 1 / r, r - 0.5],
];
export const INPUTS = [0, 1, 2] as const;
export const KEPT = ['10', '01', 'click'] as const;
type Kept = typeof KEPT[number];

const factorial = (n: number): number => (n < 2 ? 1 : n * factorial(n - 1));
function permanent(M: number[][]): number {
  if (M.length === 0) return 1;
  return M[0].reduce((sum, x, j) => sum + x * permanent(M.slice(1).map((row) => row.filter((_, c) => c !== j))), 0);
}
const modes = (counts: readonly number[]) => counts.flatMap((n, mode) => Array<number>(n).fill(mode));

/** Amplitude to go from input photon counts to output photon counts. */
export function amplitude(input: readonly number[], output: readonly number[]): number {
  const columns = modes(input), rows = modes(output);
  if (rows.length !== columns.length) return 0;
  const norm = Math.sqrt([...input, ...output].reduce((p, n) => p * factorial(n), 1));
  return permanent(rows.map((i) => columns.map((j) => U[i][j]))) / norm;
}

/** Every way the k + 1 photons can leave, with signal count, the two detector counts and the chance. */
export function outcomes(k: number) {
  const all: { signal: number; one: number; two: number; chance: number }[] = [];
  for (let one = 0; one <= k + 1; one++) for (let two = 0; one + two <= k + 1; two++) {
    const signal = k + 1 - one - two;
    all.push({ signal, one, two, chance: amplitude([k, 1, 0], [signal, one, two]) ** 2 });
  }
  return all;
}

const keeps: Record<Kept, (one: number, two: number) => boolean> = {
  '10': (one, two) => one === 1 && two === 0,
  '01': (one, two) => one === 0 && two === 1,
  click: (one, two) => one > 0 && two === 0,
};
const keptChance = (k: number, kept: Kept) => outcomes(k).filter((o) => keeps[kept](o.one, o.two)).reduce((s, o) => s + o.chance, 0);
/** Of the kept runs, the share that leaves the signal with the k photons it came in with. */
const right = (k: number, kept: Kept) =>
  outcomes(k).filter((o) => keeps[kept](o.one, o.two) && o.signal === k).reduce((s, o) => s + o.chance, 0) / keptChance(k, kept);

const signed = (x: number) => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(3);
const verdicts: Record<Kept, string> = {
  '10': 'A gate: every input is kept equally often, and only the two-photon part changes sign.',
  '01': 'Not a gate: how often a run is kept depends on the input, so keeping it changes the state.',
  click: 'Not a gate: some kept runs leave the signal with the wrong number of photons.',
};

export const mathLab: MathLab = {
  controls: [
    { key: 'photons', label: 'Photons in the signal', initial: '2', options: INPUTS.map((k) => ({ value: String(k), label: String(k) })) },
    { key: 'kept', label: 'Keep the run when', initial: '10', options: [
      { value: '10', label: 'Detector 1 counts 1, detector 2 counts 0' },
      { value: '01', label: 'Detector 1 counts 0, detector 2 counts 1' },
      { value: 'click', label: 'Detector 1 clicks, detector 2 stays silent (no counting)' }] },
  ],
  run: ({ photons, kept }) => {
    const k = Number(photons), rule = kept as Kept;
    return [
      { label: 'Chance of each detector count (detector 1, detector 2) for this input', value:
        outcomes(k).reduce((list, o) => {
          const name = '(' + o.one + ', ' + o.two + ')';
          if (o.chance > 1e-12) list.push(name + ' ' + o.chance.toFixed(3));
          return list;
        }, [] as string[]).join('; ') },
      { label: 'Chance this input is kept', value: keptChance(k, rule).toFixed(3) },
      { label: 'Of the kept runs, share with the right number of signal photons', value: right(k, rule).toFixed(3) },
      { label: 'Kept chance with 0, 1, 2 photons in', value: INPUTS.map((n) => keptChance(n, rule).toFixed(3)).join(', ') },
      { label: 'Factor on the 0, 1, 2 photon parts in kept runs', value: rule === 'click'
        ? 'No single factor: kept runs differ' : INPUTS.map((n) => signed(amplitude([n, 1, 0], rule === '10' ? [n, 1, 0] : [n, 0, 1]))).join(', ') },
      { label: 'Verdict', value: verdicts[rule] },
    ];
  },
};

// The answer is computed: the chance of the kept result for each input.
const chances = INPUTS.map((k) => keptChance(k, '10'));
const same = chances.every((c) => Math.abs(c - chances[0]) < 1e-12);
const choices = ['With 2 photons', 'With 0 photons', 'The same for all three: 1 run in ' + Math.round(1 / chances[0])];
export const guess = makeGuess({
  question: 'A run is kept only when detector 1 counts one photon and detector 2 counts none. With how many photons in the signal does that happen most often?',
  choices,
  answer: same ? 2 : 0,
  why: 'Each input is kept 1 time in 4. If the chance depended on the input, keeping a run would change the state. Choose 0, 1 and 2 photons in the lab to check.',
});
