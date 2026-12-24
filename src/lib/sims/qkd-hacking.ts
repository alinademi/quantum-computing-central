// A noiseless toy model of BB84 with a spy, for comparing what Alice and Bob can see with what the spy
// learns. Every case is counted out exactly. It describes no real device.
import { makeGuess } from '../guess.ts';
import { InputError, parseDecimal, type MathLab } from './math-lab.ts';

export type Attack = 'none' | 'resend' | 'steered';
export type Result = { errors: number; learned: number; clicks: number; zeros: number };

/**
 * Count all cases of Alice's bit and basis, the spy's basis and Bob's basis. Only rounds where Alice's
 * and Bob's bases match are kept. `clicks` is Bob's click chance next to a run with no spy, on a line
 * with no loss; `learned` is the share of kept bits the spy knows once the bases are announced.
 */
export function count(attack: Attack): Result {
  let kept = 0, wrong = 0, known = 0, zeros = 0, rounds = 0;
  for (const bit of [0, 1]) for (const alice of [0, 1]) for (const spy of [0, 1]) for (const bob of [0, 1]) {
    if (alice !== bob) continue;
    // The spy's result: the bit if her basis matches, else either bit with chance one half.
    for (const got of spy === alice ? [bit] : [0, 1]) {
      const weight = (spy === alice ? 1 : 0.5) / 2; // 1/2 for the spy's basis, times the chance of this result
      rounds += weight;
      if (attack === 'steered' && bob !== spy) continue; // no click
      const outcomes: [number, number][] = attack === 'none' ? [[bit, 1]]
        : attack === 'steered' ? [[got, 1]]
        : bob === spy ? [[got, 1]] : [[0, 0.5], [1, 0.5]];
      for (const [b, chance] of outcomes) {
        kept += weight * chance;
        if (b !== bit) wrong += weight * chance;
        if (b === 0) zeros += weight * chance;
        if (attack !== 'none' && spy === alice) known += weight * chance;
      }
    }
  }
  return { errors: wrong / kept, learned: known / kept, clicks: kept / rounds, zeros: zeros / kept };
}

const h = (x: number) => (x <= 0 || x >= 1 ? 0 : -x * Math.log2(x) - (1 - x) * Math.log2(1 - x));

/**
 * Two detectors of unequal efficiency at the time the spy picks: 1 and r. She picks, with equal chance,
 * the time where detector 0 is the weak one or the time where detector 1 is, and remembers which.
 */
export function unequal(r: number): Result {
  let clicks = 0, zeros = 0, learned = 0;
  for (const [zero, one] of [[1, r], [r, 1]]) {
    const click = (zero + one) / 2; // Alice's bit is 0 or 1 with equal chance
    const share = zero / (zero + one); // chance the bit is 0, given a click at this time
    clicks += click / 2;
    zeros += (click / 2) * share;
    learned += (click / 2) * (1 - h(share));
  }
  return { errors: 0, learned: learned / clicks, clicks, zeros: zeros / clicks };
}

const percent = (x: number) => Number((100 * x).toPrecision(3)) + '%';

export const mathLab: MathLab = {
  controls: [
    { key: 'attack', label: 'What the spy does', initial: 'steered', options: [
      { value: 'none', label: 'Nothing' },
      { value: 'resend', label: 'Measures and sends on' },
      { value: 'steered', label: 'Steers Bob\'s detectors' },
      { value: 'unequal', label: 'Uses unequal detectors (time shift)' },
    ] },
    { key: 'weak', label: 'Weaker detector as a share of the stronger (%), for the time shift', initial: '10', hint: '0 to 100; used by the time shift only' },
  ],
  run: (v) => {
    let r: Result;
    if (v.attack === 'unequal') r = unequal(parseDecimal(v.weak, 'Weaker detector', 0, 100) / 100);
    else if (v.attack === 'none' || v.attack === 'resend' || v.attack === 'steered') r = count(v.attack);
    else throw new InputError('Choose what the spy does from the menu.');
    return [
      { label: 'Wrong bits among the kept bits', value: percent(r.errors) },
      { label: 'What the spy learns of each kept bit (bits)', value: String(Number(r.learned.toPrecision(3))) },
      { label: 'Bob\'s clicks, next to a run with no spy', value: percent(r.clicks) },
      { label: 'Share of Bob\'s kept bits that are 0', value: percent(r.zeros) },
    ];
  },
};

const rates = [0, 25, 50];
export const guess = makeGuess({
  question: 'In the toy model the spy steers Bob\'s detectors: a detector clicks only if Bob picks her basis, and then shows her result. What share of the bits Alice and Bob keep are wrong?',
  choices: rates.map((x) => x + '%'),
  answer: rates.indexOf(Math.round(100 * count('steered').errors)),
  why: 'Bob clicks only when his basis is the spy\'s, and Alice and Bob keep a bit only when their bases match. So the spy had the right basis for every kept bit, and no kept bit is wrong.',
});
