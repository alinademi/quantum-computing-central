// The NV ground-state spin in a steady field: H/h = D Sz^2 + gamma B (Sz cos a + Sx sin a).
// Barry et al., arXiv:1903.08176v2, eq. (2), p. 4. No strain, temperature or nuclear spins.
import { makeGuess } from '../guess.ts';
import { parseDecimal, type MathLab } from './math-lab.ts';

export const D = 2870; // MHz
export const GAMMA = 2.003 * 13.996245; // MHz per mT: g times the Bohr magneton over h

// The three levels in MHz, lowest first: the roots of
// x^3 - 2D x^2 + (D^2 - w^2) x + D w^2 sin^2(a) = 0, where w = gamma B.
export function levels(mT: number, degrees: number): number[] {
  const w = GAMMA * mT, s = Math.sin((degrees * Math.PI) / 180);
  const a2 = -2 * D, a1 = D * D - w * w, a0 = D * w * w * s * s;
  const p = a1 - (a2 * a2) / 3, q = (2 * a2 ** 3) / 27 - (a2 * a1) / 3 + a0;
  const r = 2 * Math.sqrt(-p / 3);
  const angle = Math.acos(Math.min(1, Math.max(-1, (3 * q) / (p * r)))) / 3;
  return [0, 1, 2].map((k) => r * Math.cos(angle - (2 * Math.PI * k) / 3) - a2 / 3).sort((x, y) => x - y);
}

// The two microwave frequencies from the lowest level (fields well below D / gamma, about 100 mT).
export function dips(mT: number, degrees: number) {
  const [e0, e1, e2] = levels(mT, degrees);
  const low = e1 - e0, high = e2 - e0;
  return { low, high, gap: high - low };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'field', label: 'Field strength (mT)', initial: '1', hint: 'From 0 to 20.' },
    { key: 'angle', label: 'Angle between the field and the NV axis (degrees)', initial: '0', hint: 'From 0 to 90.' },
  ],
  run: (values) => {
    const field = parseDecimal(values.field, 'Field strength', 0, 20);
    const angle = parseDecimal(values.angle, 'Angle', 0, 90);
    const d = dips(field, angle);
    const along = d.gap / (2 * GAMMA);
    return [
      { label: 'Lower dip', value: `${(d.low / 1000).toFixed(4)} GHz` },
      { label: 'Upper dip', value: `${(d.high / 1000).toFixed(4)} GHz` },
      { label: 'Gap between the dips', value: `${d.gap.toFixed(2)} MHz` },
      { label: 'Field this gap would mean, if the field lay along the axis', value: `${along.toFixed(3)} mT` },
      { label: 'Left out', value: 'Strain, temperature and nuclear spins, which all move or split real dips.' },
    ];
  },
};

const along = dips(1, 0).gap, across = dips(1, 90).gap;
const choices = ['It stays the same', 'It nearly closes', 'It doubles'];
export const guess = makeGuess({
  question: 'A 1 mT field is turned from along the NV axis to across it. What happens to the gap between the two dips?',
  choices,
  answer: across < along / 10 ? 1 : across > along * 1.5 ? 2 : 0,
  why: `Along the axis the gap is about ${along.toFixed(0)} MHz. Across it, only about ${across.toFixed(2)} MHz. One center mainly feels the part of a weak field that lies along its own axis.`,
});
