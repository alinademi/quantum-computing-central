// A toy signature key, worked out from the states; nothing is sampled. It is not the Gottesman-Chuang scheme.
// One bit is signed with M keys. Each key is one of |0⟩, |1⟩, |+⟩, |−⟩ picked at random. The recipient holds a copy of each,
// and later measures it against the key that the signer declares. A mismatch is a "miss".
import { makeGuess } from '../guess.ts';
import { abs2, inner, ket0, ket1, plus, minus, tensor, add, scale, type State } from '../quantum.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const KEY_LENGTHS = [20, 100, 400] as const;
export type Rule = 'gap' | 'none';
export type Copies = 0 | 1 | 'many';

const KEYS = [ket0(), ket1(), plus(), minus()];
const BASES = [[KEYS[0], KEYS[1]], [KEYS[2], KEYS[3]]];
const miss = (declared: State, real: State) => 1 - abs2(inner(declared, real));
const mean = (list: number[]) => list.reduce((t, x) => t + x, 0) / list.length;
const tidy = (x: number) => Math.round(x * 1e12) / 1e12 + 0; // + 0 turns -0 into 0

/**
 * Chance that one declared key misses the recipient's copy, averaged over the four keys.
 * No copy: a random guess. One copy: measure it in a random basis and declare what was seen (the best there is).
 * Many copies: the key can be read off, so no miss.
 */
export const MISMATCH: Record<Copies, number> = {
  0: tidy(mean(KEYS.flatMap((real) => KEYS.map((declared) => miss(declared, real))))),
  1: tidy(mean(KEYS.map((real) => mean(BASES.map((basis) => basis.reduce((t, seen) => t + abs2(inner(seen, real)) * miss(seen, real), 0)))))),
  many: tidy(mean(KEYS.map((real) => miss(real, real)))),
};

/** The most misses that still accept, and the fewest that reject. With no gap the two lines touch: accept at 10% or fewer, reject above. */
export function lines(m: number, rule: Rule): { accept: number; reject: number } {
  return rule === 'gap' ? { accept: m * 5 / 100, reject: m * 15 / 100 } : { accept: m * 10 / 100, reject: m * 10 / 100 + 1 };
}

/** Chance of at most `a` misses among n keys that each miss with chance p. */
export function tail(n: number, p: number, a: number): number {
  if (a < 0) return 0;
  if (a >= n || p === 0) return 1;
  let term = (1 - p) ** n, sum = 0;
  for (let k = 0; k <= a; k++) {
    sum += term;
    term *= (n - k) / (k + 1) * p / (1 - p);
  }
  return Math.min(1, sum);
}

// Alice's split key: she gives Bob and Charlie the entangled pair (|01⟩ + |10⟩)/√2 and will declare the key |0⟩.
// It passes a swap test for sure, and on measuring exactly one of the two misses. Bob is the first qubit.
const SPLIT = tensor(ket0(), ket1()).map((z, i) => scale(add(z, tensor(ket1(), ket0())[i]), Math.SQRT1_2));
/** Chance that Bob is the one who misses a split key. */
export const splitChance = (): number => tidy(abs2(SPLIT[2]));

/** Chance that Bob accepts and Charlie rejects when Alice splits r keys and leaves the others right. */
export function repudiate(r: number, { accept, reject }: { accept: number; reject: number }): number {
  const p = splitChance();
  return Math.max(0, tail(r, p, Math.min(accept, r - reject)));
}

/** Her best number of split keys, among these attacks only. Ties go to the smaller number. */
export function best(m: number, rule: { accept: number; reject: number }): { split: number; chance: number } {
  let out = { split: 0, chance: repudiate(0, rule) };
  for (let r = 1; r <= m; r++) {
    const chance = repudiate(r, rule);
    if (chance > out.chance * (1 + 1e-9)) out = { split: r, chance };
  }
  return out;
}

// ---- The lab

const raised = (n: number) => String(n).split('').map((ch) => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(ch)]).join('');
function percent(x: number): string {
  const p = 100 * x;
  if (p === 0 || p >= 0.01) return Number(p.toPrecision(3)) + '%';
  const [digits, power] = p.toExponential(1).split('e');
  return digits + ' × 10' + raised(Number(power)) + '%';
}

export const mathLab: MathLab = {
  controls: [
    { key: 'cheat', label: 'Who cheats', initial: 'forger', options: [
      { value: 'forger', label: 'A forger signs in Alice’s name' }, { value: 'alice', label: 'Alice signs, so that only one recipient accepts' }] },
    { key: 'length', label: 'Keys used for the one bit', initial: '100', options: KEY_LENGTHS.map((m) => ({ value: String(m), label: String(m) })) },
    { key: 'rule', label: 'Accept and reject lines', initial: 'gap', options: [
      { value: 'gap', label: 'A gap: accept up to 5% misses, reject from 15%' }, { value: 'none', label: 'No gap: accept up to 10% misses, reject above' }] },
    { key: 'copies', label: 'Forger only: copies of each key that the forger had', initial: '1', options: [
      { value: '0', label: 'None' }, { value: '1', label: 'One' }, { value: 'many', label: 'So many that the key can be read off' }] },
    { key: 'split', label: 'Alice only: share of the keys that she splits', initial: '20', options: ['10', '20', '50'].map((v) => ({ value: v, label: v + '%' })) },
  ],
  run: ({ cheat, length, rule, copies, split }) => {
    const m = Number(length), line = lines(m, rule as Rule);
    const shown = { label: 'The lines', value: 'accept with ' + line.accept + (line.accept === 1 ? ' miss' : ' misses') + ' or fewer; reject with ' + line.reject + ' or more' };
    const exact = { label: 'Precision', value: 'Ideal values, no shots. Percent rounded to three digits, two below 0.01%.' };
    if (cheat === 'forger') {
      const p = MISMATCH[copies === 'many' ? 'many' : copies === '1' ? 1 : 0];
      return [
        { label: 'Chance that one declared key misses', value: percent(p) },
        shown,
        { label: 'Chance that the recipient accepts, and trusts it to pass on', value: percent(tail(m, p, line.accept)) },
        { label: 'Chance that the recipient does not reject', value: percent(tail(m, p, line.reject - 1)) },
        exact,
      ];
    }
    const r = m * Number(split) / 100, top = best(m, line);
    return [
      shown,
      { label: 'Keys that Alice splits; one recipient misses each, at random', value: String(r) },
      { label: 'Chance that Bob accepts and Charlie rejects', value: percent(repudiate(r, line)) },
      { label: 'Alice’s best among these splitting attacks', value: top.split + ' split keys, chance ' + percent(top.chance) },
      exact,
    ];
  },
};

const noGap = KEY_LENGTHS.map((m) => best(m, lines(m, 'none')).chance);
const choices = ['Falls towards 0', 'Stays at one half', 'Rises towards 1'] as const;
export const guess = makeGuess({
  question: 'Alice tries to sign so that Bob accepts and Charlie rejects. With no gap between the two lines, what happens to her best chance as the key gets longer?',
  choices,
  answer: noGap.every((x) => Math.abs(x - 0.5) < 1e-9) ? 1 : noGap[2] < noGap[0] ? 0 : 2,
  why: 'Choose "Alice signs" and "No gap". Her best chance reads 50% with 20, 100 and 400 keys. With the gap it falls fast.',
});
