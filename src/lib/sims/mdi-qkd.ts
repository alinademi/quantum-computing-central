// Measurement-device-independent QKD with ideal single photons. The protocol, the bit flips and the key rate
// are those of Lo, Curty and Qi (arXiv:1109.1473v2, Table I and eq. 1), here with one photon per pulse and
// error correction at its ideal cost. The station is played by the Born rule: it either measures the two
// photons as it should, or does one of three other things and still announces results that look normal.
import { ket0, ket1, plus, minus, tensor, inner, abs2, c, type State } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { parseDecimal, type MathLab } from './math-lab.ts';

/** STATES[basis][bit]: basis 0 is 0/1, basis 1 is +/-. */
export const STATES: State[][] = [[ket0(), ket1()], [plus(), minus()]];
const half = Math.SQRT1_2;
/** The two Bell states linear optics can name: Psi+ then Psi-. */
export const NAMED: State[] = [[c(0), c(half), c(half), c(0)], [c(0), c(half), c(-half), c(0)]];
export type Station = 'honest' | 'read01' | 'readAny' | 'guess';
const chance = (a: State, b: State) => abs2(inner(a, b));

/** The chance that the station announces Psi+, and Psi-, when the two photons are a and b. */
export function announce(station: Station, a: State, b: State): [number, number] {
  if (station === 'honest') return [chance(NAMED[0], tensor(a, b)), chance(NAMED[1], tensor(a, b))];
  if (station === 'guess') return [0.25, 0.25];
  if (station === 'readAny') {
    const z = announce('read01', a, b), x = readIn(1, a, b);
    return [(z[0] + x[0]) / 2, (z[1] + x[1]) / 2];
  }
  return readIn(0, a, b);
}

/** She measures both photons in one basis, then picks what to say so that it fits what she saw. */
function readIn(basis: 0 | 1, a: State, b: State): [number, number] {
  const out: [number, number] = [0, 0];
  for (const x of [0, 1]) for (const y of [0, 1]) {
    const p = chance(STATES[basis][x], a) * chance(STATES[basis][y], b);
    // In 0/1 only unlike bits can give Psi+ or Psi-. In +/- like bits give Psi+ and unlike bits Psi-,
    // and she stays silent half the time so that rounds are announced as often as usual.
    if (basis === 0) { if (x !== y) { out[0] += p / 2; out[1] += p / 2; } }
    else out[x === y ? 0 : 1] += p / 2;
  }
  return out;
}

/** Bob flips his bit, except in a +/- round where the station said Psi+ (Lo, Curty, Qi, Table I). */
export const flips = (basis: number, said: number) => !(basis === 1 && said === 0);

/** Over all rounds of one basis, when the station does `station` in a share `share` of them. */
export function rounds(station: Station, share: number, basis: number) {
  let announced = 0, wrong = 0;
  for (const x of [0, 1]) for (const y of [0, 1]) {
    const a = STATES[basis][x], b = STATES[basis][y], own = announce('honest', a, b), other = announce(station, a, b);
    for (const said of [0, 1]) {
      const p = ((1 - share) * own[said] + share * other[said]) / 4;
      announced += p;
      if ((flips(basis, said) ? 1 - y : y) !== x) wrong += p;
    }
  }
  return { announced, error: wrong / announced };
}

const h = (p: number) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));
/** Key bits per announced 0/1 round, runs of unlimited length: the errors of both bases are paid for. */
export function key(station: Station, share: number) {
  const z = rounds(station, share, 0), x = rounds(station, share, 1);
  return { announced: (z.announced + x.announced) / 2, eZ: z.error, eX: x.error, bits: Math.max(0, 1 - h(z.error) - h(x.error)) };
}

const percent = (x: number) => Number((100 * x).toFixed(1)) + '%';
export const mathLab: MathLab = {
  controls: [
    {
      key: 'station', label: 'What the station does', initial: 'honest',
      options: [
        { value: 'honest', label: 'Its job' },
        { value: 'read01', label: 'Reads both photons in 0/1' },
        { value: 'readAny', label: 'Reads both photons in a basis it picks at random' },
        { value: 'guess', label: 'Measures nothing and announces at random' },
      ],
    },
    { key: 'share', label: 'Share of rounds where it does that (%)', initial: '100', hint: '0 to 100' },
  ],
  run: ({ station, share }) => {
    const r = key(station as Station, parseDecimal(share, 'Share', 0, 100) / 100);
    return [
      { label: 'Rounds the station announces', value: percent(r.announced) },
      { label: 'Wrong bits in 0/1 rounds (these become the key)', value: percent(r.eZ) },
      { label: 'Wrong bits in +/− rounds (these check the station)', value: percent(r.eX) },
      { label: 'Key bits per announced 0/1 round', value: r.bits > 1e-9 ? r.bits.toFixed(3) : 'none promised' },
    ];
  },
};

const peek = key('read01', 1);
const choices = ['No, none at all', 'Yes, in the 0/1 rounds', 'Yes, but only in the +/− rounds'] as const;
export const guess = makeGuess({
  question: 'The station secretly measures both photons in 0/1, then announces results that fit what it saw. Do Alice and Bob get wrong bits?',
  choices,
  answer: peek.eZ > 1e-9 ? 1 : peek.eX > 1e-9 ? 2 : 0,
  why: 'Measuring in 0/1 destroys the link between the two photons that the +/− rounds rely on. Choose that station in the lab and compare the two error rates.',
});
