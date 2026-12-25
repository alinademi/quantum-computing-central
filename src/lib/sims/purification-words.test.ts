import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { branches, fromPercent, turnRad, turned } from './purification.ts';
import { batchText, branchLine, chance, describe, guess, ket, purityText, turnValueText } from './purification-words.ts';

const real = (...a: number[]): q.State => a.map((x) => q.c(x));

test('a chance: exact tenths plain, others with about, a real chance never 0% or 100%', () => {
  assert.deepEqual([0, 1, 0.8, 0.505, 0.495, 0.29, 2 / 3, 0.70004, 0.0004, 0.0006, 0.9996, 0.9994].map(chance),
    ['0%', '100%', '80%', '50.5%', '49.5%', '29%', 'about 66.7%', 'about 70.0%', 'under 0.1%', 'about 0.1%', 'over 99.9%', 'about 99.9%']);
});

test('a ket: an exact basis state has no number, a rounded one says about, a tiny term is named', () => {
  assert.equal(ket(real(1, 0)), '|0⟩'); assert.equal(ket(real(0, -1)), '−|1⟩'); assert.equal(ket(real(0, 1, 0, 0)), '|01⟩');
  assert.equal(ket(real(Math.sqrt(0.8), 0, 0, Math.sqrt(0.2))), 'about 0.89|00⟩ + 0.45|11⟩');
  assert.equal(ket(real(-0.6, -0.8)), 'about −0.60|0⟩ − 0.80|1⟩');
  assert.equal(ket(real(0.99999, -0.0049)), 'about 1.00|0⟩, with under 0.005 on |1⟩');
  assert.equal(ket(real(0.00001, 1)), 'about 1.00|1⟩, with under 0.005 on |0⟩');
  assert.equal(ket(real(0.005, 0.99999)), 'about 0.01|0⟩ + 1.00|1⟩');
  assert.equal(ket(real(1e-17, 1)), '|1⟩');
});

test('purity is exact: p^2 + (1 - p)^2 for p in whole percents', () => {
  for (let n = 50; n <= 100; n++) assert.equal(Math.round(Number(purityText(n * n / 1e4 + (1 - n / 100) ** 2)) * 1e6), 100 * (n * n + (100 - n) ** 2));
  assert.equal(purityText(0.68), '0.68'); assert.equal(purityText(0.5002), '0.5002'); assert.equal(purityText(1), '1');
});

test('slider text', () => {
  assert.equal(turnValueText(0), 'No gate on the partner'); assert.equal(turnValueText(45), '45 degrees');
  assert.equal(turnValueText(180), "180 degrees. This leaves A as with no gate, with the partner's results swapped");
});

test('whole readouts, to the last word', () => {
  const rho = (a: number) => `A alone reads 0 with chance ${a}% and 1 with chance ${100 - a}%, the same for every gate on the partner.`;
  const end = 'Weighted by those chances, A’s two states give back A’s own ρ.';
  assert.equal(describe(80, 0), `Started as the pair about 0.89|00⟩ + 0.45|11⟩. No gate on the partner. ${rho(80)} The partner reads 0 with chance 80%, and then A is |0⟩. The partner reads 1 with chance 20%, and then A is |1⟩. ${end}`);
  assert.equal(describe(80, 90, { n: 40, a0: 33, r0: 19 }), `Started as the pair about 0.89|00⟩ + 0.45|11⟩. Then a gate turns the partner by 90°, and the pair is about 0.63|00⟩ + 0.63|01⟩ − 0.32|10⟩ + 0.32|11⟩. ${rho(80)} The partner reads 0 with chance 50%, and then A is about 0.89|0⟩ − 0.45|1⟩. The partner reads 1 with chance 50%, and then A is about 0.89|0⟩ + 0.45|1⟩. ${end} Of 40 new pairs, A alone read 0 in 33 (ideal chance 80%) and the partner read 0 in 19 (ideal chance 50%).`);
  assert.equal(describe(80, 180), `Started as the pair about 0.89|00⟩ + 0.45|11⟩. Then a gate turns the partner by 180°, and the pair is about 0.89|01⟩ − 0.45|10⟩. ${rho(80)} The partner reads 0 with chance 20%, and then A is |1⟩. The partner reads 1 with chance 80%, and then A is |0⟩. ${end}`);
  assert.equal(describe(100, 0), 'Started as the pair |00⟩. No gate on the partner. A alone is |0⟩ here, and the partner is not linked to it: A stays |0⟩ whatever the partner reads.');
  // Turn 60 at 51%: 1/2 + (0.51 - 1/2) cos 60 = 0.505.
  assert.ok(describe(51, 60).includes('The partner reads 0 with chance 50.5%,') && describe(51, 60).includes('The partner reads 1 with chance 49.5%,'));
});

test('every setting: the text gives the chance 1/2 + (p - 1/2) cos(turn), the two chances add to 100, and 0% or 100% stands only for a sure result', () => {
  for (let n = 50; n <= 100; n++) for (let d = 0; d <= 180; d++) {
    const want = 50 + (n - 50) * Math.cos((d * Math.PI) / 180), lines = branches(turned(fromPercent(n), turnRad(d))).map(branchLine);
    const seen = lines.map((x) => (x === 'never' ? 0 : Number(x.match(/^(?:about )?([\d.]+)%, then A is /)?.[1] ?? NaN)));
    [want, 100 - want].forEach((w, k) => {
      if (Number.isNaN(seen[k])) assert.ok(/^under 0\.1%/.test(lines[k]) ? w > 0 && w < 0.05 : /^over 99\.9%/.test(lines[k]) && w > 99.95 && w < 100, `${n} ${d} ${lines[k]}`);
      else assert.ok(Math.abs(seen[k] - w) < 0.0500001, `${n} ${d} ${lines[k]}`);
      if (seen[k] === 0) assert.ok(w < 1e-9);
      if (seen[k] === 100) assert.ok(w > 100 - 1e-9);
    });
    if (seen.every((x) => !Number.isNaN(x))) assert.ok(Math.abs(seen[0] + seen[1] - 100) < 1e-9, lines.join(' | '));
  }
});

test('one batch: counts and the two ideal chances', () => {
  assert.equal(batchText({ n: 40, a0: 21, r0: 7 }, 60, 45), 'Of 40 new pairs, A alone read 0 in 21 (ideal chance 60%) and the partner read 0 in 7 (ideal chance about 57.1%).');
});

test('Guess: with sqrt(.8)|00> + sqrt(.2)|11>, the partner turned by 90 and read as 0 leaves sqrt(.8)|0> - sqrt(.2)|1>', () => {
  // <0|R_Y(90) = (<0| - <1|)/sqrt 2, so A is left with sqrt(.8), -sqrt(.2): 0.894, -0.447.
  assert.equal(guess.choices[guess.answer], 'About 0.89|0⟩ − 0.45|1⟩, a superposition');
  assert.deepEqual(guess.choices, ['|0⟩, as with no gate', 'About 0.89|0⟩ − 0.45|1⟩, a superposition', 'Still the 80/20 mix of |0⟩ and |1⟩']);
  assert.equal(guess.question, 'Keep A at 80% for 0 and turn the partner by 90°. The partner then reads 0. What state is A left in?');
  assert.equal(guess.why, 'Set “Gate on the partner: turn” to 90° and read the line “Partner reads 0”. Without the partner\'s result, A alone is still the 80/20 mix: “A alone, ρ” does not change.');
});
