// Device-independent QKD: what the users can count, for an honest pair and for boxes that only pretend. The
// protocol and the key rate are those of Pironio and others (arXiv:0903.4460v1, eq. 12, collective attacks,
// very long runs). The honest pair is played by the Born rule with a share 1 - v of white noise. The other
// boxes hold answers fixed in advance and click only when they are asked the question they prepared for.
import { c, tensor, inner, abs2, type State } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { parseDecimal, type MathLab } from './math-lab.ts';

/** Measurement directions in degrees: Alice's key setting then her two test settings, and Bob's two. */
export const ALICE = [0, 45, -45], BOB = [0, 90];
export const OUTCOMES = [1, -1] as const;
/** joint[i][j] is the chance of Alice saying OUTCOMES[i] and Bob OUTCOMES[j], for settings x and y. */
export type Boxes = (x: number, y: number) => { joint: number[][]; kept: number };

const S2 = Math.SQRT1_2;
const pair: State = [c(S2), c(0), c(0), c(S2)];
const along = (degrees: number, outcome: number): State => {
  const half = (degrees * Math.PI) / 360;
  return outcome === 1 ? [c(Math.cos(half)), c(Math.sin(half))] : [c(-Math.sin(half)), c(Math.cos(half))];
};

/**
 * An honest pair with visibility v and detectors that each click with chance eta. With `report`, a missing
 * click is reported as +1. Without it the users throw the round away, which keeps the clicked rounds only.
 */
export function honest(v: number, eta: number, report: boolean): Boxes {
  return (x, y) => {
    const true_ = OUTCOMES.map((a) => OUTCOMES.map((b) => v * abs2(inner(tensor(along(ALICE[x], a), along(BOB[y], b)), pair)) + (1 - v) / 4));
    if (!report) return { joint: true_, kept: eta * eta };
    const alice = [eta, 1 - eta], joint = [[0, 0], [0, 0]];
    for (const i of [0, 1]) for (const j of [0, 1]) for (const [clickA, pa] of alice.entries()) for (const [clickB, pb] of alice.entries()) {
      joint[clickA ? 0 : i][clickB ? 0 : j] += true_[i][j] * pa * pb;
    }
    return { joint, kept: 1 };
  };
}

/**
 * Boxes with no entanglement. Before each round their maker picks Alice's setting x0 and her answer a. Bob
 * always answers: a, except -a when x0 is her second test setting and he is asked his second question. With
 * chance 1 - w he answers a coin toss in the test rounds (1 - v in the key rounds), also known to the maker.
 * Alice's box clicks only when x equals x0.
 */
export function skipping(w: number, v: number, report: boolean): Boxes {
  return (x, y) => {
    const joint = [[0, 0], [0, 0]];
    for (const x0 of [0, 1, 2]) for (const [i, a] of OUTCOMES.entries()) {
      const clicks = x === x0;
      if (!clicks && !report) continue;
      const b = x0 === 2 && y === 1 ? -a : a, right = x0 === 0 ? v : w;
      for (const [j, out] of OUTCOMES.entries()) joint[clicks ? i : 0][j] += (right * Number(out === b) + (1 - right) / 2) / 6;
    }
    const total = joint.flat().reduce((s, p) => s + p, 0);
    return { joint: joint.map((row) => row.map((p) => p / total)), kept: total };
  };
}

const correlation = (boxes: Boxes, x: number, y: number) =>
  boxes(x, y).joint.reduce((s, row, i) => s + row.reduce((t, p, j) => t + OUTCOMES[i] * OUTCOMES[j] * p, 0), 0);
/** The CHSH value from the two test settings of each side. */
export const chsh = (boxes: Boxes) => correlation(boxes, 1, 0) + correlation(boxes, 1, 1) + correlation(boxes, 2, 0) - correlation(boxes, 2, 1);
/** Share of key rounds (Alice's first setting, Bob's first) where the two answers differ. */
export const keyError = (boxes: Boxes) => (1 - correlation(boxes, 0, 0)) / 2;

const h = (p: number) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));
/** Pironio and others, eq. 12. No value of S above 2 sqrt 2 is possible with quantum boxes, so none is given. */
export function rate(S: number, Q: number) {
  if (S <= 2 || S > 2 * Math.SQRT2 + 1e-9) return 0;
  return Math.max(0, 1 - h(Q) - h((1 + Math.sqrt(Math.min(1, (S / 2) ** 2 - 1))) / 2));
}

const percent = (x: number) => Number((100 * x).toFixed(2)) + '%';
export const mathLab: MathLab = {
  controls: [
    { key: 'boxes', label: 'Inside the boxes', initial: 'pair', options: [{ value: 'pair', label: 'An honest entangled pair' }, { value: 'skip', label: 'Answers fixed in advance, and Alice’s box may stay silent' }] },
    { key: 'lost', label: 'A round with no click', initial: 'report', options: [{ value: 'report', label: 'is reported as +1' }, { value: 'drop', label: 'is thrown away' }] },
    { key: 'v', label: 'Quality of the pair (%)', initial: '100', hint: '0 to 100. The other boxes copy it.' },
    { key: 'eta', label: 'Chance that an honest detector clicks (%)', initial: '95', hint: '0 to 100. Not used by the other boxes.' },
  ],
  run: ({ boxes, lost, v, eta }) => {
    const q = parseDecimal(v, 'Quality', 0, 100) / 100, click = parseDecimal(eta, 'Click chance', 0, 100) / 100;
    const report = lost !== 'drop', skip = boxes === 'skip';
    if (!report && !skip && click === 0) return [{ label: 'Rounds kept', value: 'none' }];
    const made = skip ? skipping(q * Math.SQRT1_2, q, report) : honest(q, click, report);
    const S = chsh(made), Q = keyError(made), r = rate(S, Q);
    return [
      { label: 'CHSH value S', value: S.toFixed(3) },
      { label: 'Wrong bits in key rounds', value: percent(Q) },
      { label: 'Key bits per kept key round that this formula promises', value: r > 1e-9 ? r.toFixed(3) : 'none' },
      { label: 'Rounds where Alice’s box really clicks', value: skip ? '33.3%' : percent(click) },
      { label: 'Key bits the maker of the boxes already knows', value: skip ? 'all of them' : 'none' },
    ];
  },
};

const fooled = chsh(skipping(Math.SQRT1_2, 1, false));
const choices = ['No, fixed answers never pass 2', 'Yes, they can look just like a perfect quantum pair', 'Only if the two boxes can signal each other'] as const;
export const guess = makeGuess({
  question: 'The users throw away rounds with no click. Can boxes whose answers were all fixed in advance pass the Bell test?',
  choices,
  answer: fooled > 2 ? 1 : 0,
  why: 'A box that chooses when to click also chooses which questions get counted. Pick those boxes in the lab and throw the lost rounds away.',
});
