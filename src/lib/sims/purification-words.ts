// What the HiddenPartner tool says, and the Guess. No DOM.
// Apart from purification.ts, because the bit-commitment lesson uses that file too.
import { makeGuess } from '../guess.ts';
import type { State } from '../quantum.ts';
import { ODDS, branches, fromPercent, partnerChances, purify, turnRad, turned, type Branch, type Tally } from './purification.ts';

/** Below this an amplitude is float dust. */
const DUST = 1e-9;

/** A chance: "80%", "50.5%", "about 66.7%". A real chance never shows as 0% or 100%. */
export function chance(p: number): string {
  const v = p * 100, tenth = Math.round(v * 10) / 10;
  if (Math.abs(v - tenth) < 1e-9) return `${tenth}%`;
  if (tenth === 0) return 'under 0.1%';
  if (tenth === 100) return 'over 99.9%';
  return `about ${v.toFixed(1)}%`;
}

/** A real state: "|0⟩", "about 0.89|00⟩ + 0.45|11⟩". A real amplitude too small for two decimals is named after the sum. */
export function ket(s: State): string {
  const terms = s.map((a, i) => ({ x: a.re, name: `|${i.toString(2).padStart(Math.log2(s.length), '0')}⟩` })).filter((t) => Math.abs(t.x) > DUST);
  if (terms.length === 1) return `${terms[0].x < 0 ? '−' : ''}${terms[0].name}`;
  const big = terms.filter((t) => Math.abs(t.x) >= 0.005), small = terms.filter((t) => Math.abs(t.x) < 0.005);
  const sum = big.map((t, i) => `${i ? (t.x < 0 ? ' − ' : ' + ') : t.x < 0 ? '−' : ''}${Math.abs(t.x).toFixed(2)}${t.name}`).join('');
  return `about ${sum}${small.map((t) => `, with under 0.005 on ${t.name}`).join('')}`;
}

/** A purity from whole percents has at most four decimals, so it shows exactly: "0.68", "0.5002", "1". */
export const purityText = (x: number): string => String(Number(x.toFixed(4)));

export const turnValueText = (deg: number): string =>
  deg === 0 ? 'No gate on the partner' : `${deg} degrees${deg === 180 ? '. This leaves A as with no gate, with the partner\'s results swapped' : ''}`;

/** One line for a partner result: its chance and the state A is left in. */
export const branchLine = (b: Branch): string => (b.state ? `${chance(b.p)}, then A is ${ket(b.state)}` : 'never');

/** The result of one batch, in words. */
export function batchText(t: Tally, odds: number, deg: number): string {
  const l0 = fromPercent(odds), [p0] = partnerChances(turned(l0, turnRad(deg)));
  return `Of ${t.n} new pairs, A alone read 0 in ${t.a0} (ideal chance ${chance(l0)}) and the partner read 0 in ${t.r0} (ideal chance ${chance(p0)}).`;
}

/** What the tool speaks: start state, what A alone does, what the partner's result leaves A in. */
export function describe(odds: number, deg: number, t?: Tally): string {
  const l0 = fromPercent(odds), psi = turned(l0, turnRad(deg));
  const parts = [`Started as the pair ${ket(purify(l0))}.`,
    deg === 0 ? 'No gate on the partner.' : `Then a gate turns the partner by ${deg}°, and the pair is ${ket(psi)}.`];
  if (l0 === 1) parts.push('A alone is |0⟩ here, and the partner is not linked to it: A stays |0⟩ whatever the partner reads.');
  else {
    parts.push(`A alone reads 0 with chance ${chance(l0)} and 1 with chance ${chance(1 - l0)}, the same for every gate on the partner.`);
    for (const b of branches(psi)) parts.push(`The partner reads ${b.k} with chance ${chance(b.p)}, and then A is ${ket(b.state!)}.`);
    parts.push('Weighted by those chances, A’s two states give back A’s own ρ.');
  }
  if (t) parts.push(batchText(t, odds, deg));
  return parts.join(' ');
}

const l0 = fromPercent(ODDS.start), left = branches(turned(l0, turnRad(90)))[0].state!;
/** The states behind the first two choices; the third is no pure state. */
const options = [[1, 0], [Math.sqrt(l0), -Math.sqrt(1 - l0)]];
export const guess = makeGuess({
  question: 'Keep A at 80% for 0 and turn the partner by 90°. The partner then reads 0. What state is A left in?',
  choices: ['|0⟩, as with no gate', 'About 0.89|0⟩ − 0.45|1⟩, a superposition', 'Still the 80/20 mix of |0⟩ and |1⟩'],
  answer: options.findIndex(([a, b]) => Math.abs(Math.abs(a * left[0].re + b * left[1].re) - 1) < 1e-12),
  why: 'Set “Gate on the partner: turn” to 90° and read the line “Partner reads 0”. Without the partner\'s result, A alone is still the 80/20 mix: “A alone, ρ” does not change.',
});
