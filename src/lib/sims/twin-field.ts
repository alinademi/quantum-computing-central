// Where the square root in twin-field QKD comes from, in a toy that is not a protocol: one ideal photon
// shared by both senders. Also the chance it takes the wrong detector when the two halves are out of step.
// The scaling is that of Lucamarini and others (arXiv:1811.06826v1, p. 1). No security and no key rate here.
import { c, expi, add, scale, abs2 } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { parseDecimal, type MathLab } from './math-lab.ts';

export const LOSS = 0.2; // dB per km
export const transmission = (km: number) => 10 ** ((-LOSS * km) / 10);

/** Chances of a click at the two ports, for a photon shared by sides with transmissions ta and tb. */
export function ports(ta: number, tb: number, offset: number): [number, number] {
  const a = c(Math.sqrt(ta / 2)), b = scale(expi(offset), Math.sqrt(tb / 2)), half = Math.SQRT1_2;
  return [abs2(scale(add(a, b), half)), abs2(scale(add(a, scale(b, -1)), half))];
}

/** The chances per try over `km` of fiber: one photon the whole way, one from each side, one shared. */
export function chances(km: number) {
  const whole = transmission(km), side = transmission(km / 2), [same, other] = ports(side, side, 0);
  return { direct: whole, pair: side * side, shared: same + other };
}

/** The share of clicks in the wrong detector when the sides are out of step by `offset` radians. */
export function wrong(offset: number, ta = 1, tb = 1) {
  const [same, other] = ports(ta, tb, offset);
  return other / (same + other);
}

const chance = (x: number) => {
  if (x >= 0.001) return String(Number(x.toPrecision(3)));
  const [digits, power] = x.toExponential(2).split('e-');
  return `${digits} × 10^−${power}`;
};
export const mathLab: MathLab = {
  controls: [
    { key: 'km', label: 'Fiber length from end to end (km)', initial: '100', hint: '0 to 1000' },
    { key: 'offset', label: 'How far the two sides are out of step (radians)', initial: '0.2', hint: '0 to 3.14' },
  ],
  run: ({ km, offset }) => {
    const length = parseDecimal(km, 'Fiber length', 0, 1000), angle = parseDecimal(offset, 'Offset', 0, 3.14);
    const r = chances(length);
    return [
      { label: 'One photon sent the whole way arrives (one photon used per try)', value: chance(r.direct) },
      { label: 'One photon from each side, and both reach the middle (two used per try)', value: chance(r.pair) },
      { label: 'One shared photon reaches the middle (one photon used per try)', value: chance(r.shared) },
      { label: 'Shared photon clicks in the wrong detector', value: Number((100 * wrong(angle)).toFixed(1)) + '%' },
    ];
  },
};

const before = chances(100), after = chances(200);
const [direct, pair, shared] = [before.direct / after.direct, before.pair / after.pair, before.shared / after.shared].map(Math.round);
const choices = ['All three fall 100 times', 'The first two fall 100 times, the shared photon 10 times', 'All three fall 10 times'] as const;
export const guess = makeGuess({
  question: 'Add 100 km to 100 km of fiber that loses 0.2 dB per km. By what factor does each of the three chances fall?',
  choices,
  answer: direct === 100 && pair === 100 && shared === 10 ? 1 : shared === 100 ? 0 : 2,
  why: 'The shared photon only ever travels one half of the line. Change the length in the lab from 100 to 200 km and compare.',
});
