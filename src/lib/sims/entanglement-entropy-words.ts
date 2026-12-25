// What the HalfEntropy tool says, and the Guess. No DOM.
// Apart from entanglement-entropy.ts, because many other lessons use that file too.
import { makeGuess } from '../guess.ts';
import type { State } from '../quantum.ts';
import { deg, entropyA, fromPercent, pairState, percent, reducedA, schmidtWeights, shotsText, spread, startText } from './entanglement-entropy.ts';

/** Below this a gap is float dust: the smallest real gap in the lab is about 2e-6 bits. */
const DUST = 1e-11;

/** An entropy as shown: "0" and "1" only for exact values, else two decimals. */
export function bits(x: number): string {
  if (Math.abs(x) < DUST) return '0';
  if (Math.abs(1 - x) < DUST) return '1';
  const t = x.toFixed(2);
  return t === '0.00' ? 'under 0.01' : t === '1.00' ? 'over 0.99' : t;
}
/** The same in a sentence: "0 bits", "1 bit", "about 0.47 bits", "over 0.99 bits". */
export function bitsWord(x: number): string {
  const b = bits(x);
  return `${b.includes('.') && /^\d/.test(b) ? 'about ' : ''}${b} ${b === '1' ? 'bit' : 'bits'}`;
}

/** An amplitude: "0", "1", two decimals, or three where two would read 0.00 or 1.00. */
export function amp(x: number): string {
  const a = Math.abs(x), minus = x < 0 ? '−' : '';
  if (a < DUST) return '0';
  if (Math.abs(1 - a) < DUST) return `${minus}1`;
  const t = a.toFixed(2);
  return minus + (t === '0.00' || t === '1.00' ? a.toFixed(3) : t);
}

/** The pair as a line: "|ψ⟩ = |00⟩", "|ψ⟩ = (|00⟩ + |11⟩)/√2", "|ψ⟩ = 0.60|00⟩ + 0.80|11⟩" or "|ψ⟩ ≈ 0.95|00⟩ + 0.32|11⟩". */
export function ketLine(p: number, alpha: number): string {
  const parts = pairState(p, alpha).map((a, i) => ({ x: a.re, n: `|${i >> 1}${i & 1}⟩` })).filter((t) => Math.abs(t.x) > DUST);
  const sum = (one: (x: number) => string) => parts.map((t, i) => `${i ? (t.x < 0 ? ' − ' : ' + ') : t.x < 0 ? '−' : ''}${one(Math.abs(t.x))}${t.n}`).join('');
  if (parts.length === 1) return `|ψ⟩ = ${sum(() => '')}`;
  if (parts.length === 2 && parts.every((t) => Math.abs(Math.abs(t.x) - Math.SQRT1_2) < DUST)) return `|ψ⟩ = (${sum(() => '')})/√2`;
  return `|ψ⟩ ${parts.every((t) => Math.abs(t.x * 100 - Math.round(t.x * 100)) < DUST) ? '=' : '≈'} ${sum(amp)}`;
}

/** What the two weights say about A alone. */
export function weightsText(s: State): string {
  const [w1, w2] = schmidtWeights(s);
  if (w2 < DUST) return 'One weight is 100%, so the pair is a product: A is in a pure state, and the entanglement entropy is 0.';
  if (w1 - w2 < DUST) return 'The two weights are 50% and 50%, so the entanglement entropy is 1 bit, one ebit, the most that two qubits can have.';
  return `The two Schmidt weights are ${percent(w1)} and ${percent(w2)}, so the entanglement entropy is ${bitsWord(entropyA(s))}.`;
}

/** Says how the surprise H at one angle compares with the entanglement entropy E. */
const above = (H: number, E: number): string => (bits(H) === bits(E) ? ' by less than the rounded numbers show' : '');
/** The words under the surprise at the chosen angle. */
export const surpriseNote = (H: number, E: number): string => (H - E < DUST ? 'bits, equal to S(A)' : `bits, above S(A)${above(H, E)}`);

/** The whole readout: names the start state, gives E, then what this measuring angle gives. */
export function readout(p: number, alpha: number, phi: number, n0: number, n1: number): string {
  const s = pairState(p, alpha), E = entropyA(s), H = spread(reducedA(s), phi), [w1, w2] = schmidtWeights(s), at = `At ${Math.round(deg(phi))}° A's results give`;
  const here = w1 - w2 < DUST
    ? `${at} 1 bit of average surprise per shot, as at every angle: A alone is in the fully mixed state I/2, a fair coin in every basis.`
    : H - E < DUST
      ? `${at} ${bitsWord(H)} of average surprise per shot, equal to the entanglement entropy: this is the basis of A's Schmidt terms.`
      : `${at} ${bitsWord(H)} of average surprise per shot, above the entanglement entropy${above(H, E)}. No angle goes below it.`;
  return `${startText(p, alpha)} ${weightsText(s)} B alone has the same entropy, and the pair as a whole, a pure state, has 0. ${here} ${shotsText(n0, n1)}`;
}

const change = entropyA(pairState(fromPercent(90))) - entropyA(pairState(fromPercent(10)));
export const guess = makeGuess({
  question: 'The lab starts with p at 10%. Set p to 90%. What happens to the entanglement entropy?',
  choices: ['It goes up', 'It stays the same', 'It goes down'],
  answer: Math.abs(change) < DUST ? 1 : change > 0 ? 0 : 2,
  why: 'Set “p, the weight on 11 before the turn” to 90%: the weights are again 90% and 10%, now with the larger one on 11. The order makes no difference, so the entropy is again about 0.47 bits.',
});
