import test from 'node:test';
import assert from 'node:assert/strict';
import { iterative, lab, guess } from './iterative-qpe.ts';
import { sample } from '../quantum.ts';
import { shownRow } from './gate-lab-text.ts';

/** One probe and a real target amplitude, evolved gate by gate: |+⟩, controlled power, feedback phase, H, readout. No squared sine anywhere. */
function branches(t: number, phi: number, turnBack = true) {
  let list = [{ digits: '', p: 1 }];
  const rounds = [];
  for (let power = 2 ** (t - 1); power >= 1; power /= 2) {
    list = list.flatMap(({ digits, p }) => {
      const known = turnBack ? parseInt('0' + digits, 2) / 2 ** (digits.length + 1) : 0; // the digits after "0.0"
      const turn = 2 * Math.PI * ((power * phi) % 1 - known), re = Math.cos(turn), im = Math.sin(turn);
      return [0, 1].map(bit => ({ digits: bit + digits, p: p * (((bit ? 1 - re : 1 + re) / 2) ** 2 + (im / 2) ** 2) }));
    });
    rounds.push(Object.fromEntries(list.map(x => [x.digits, x.p])));
  }
  return rounds;
}
const phases = ['0.25', '0.375', '0.7', '0.95', '0'];

test('Given every setting, then each round has the odds of the gate by gate run and the texts name the power and the turn back', () => {
  assert.deepEqual(lab.controls.map(c => [c.key, c.label, c.options.map(o => o.value)]), [['n', 'Output bits', ['2', '3', '4', '5']], ['phi', 'Eigenphase', phases]]);
  for (const n of [2, 3, 4, 5]) for (const phi of phases) {
    const steps = lab.run({ n: String(n), phi }), expected = branches(n, +phi);
    assert.equal(steps.length, n);
    steps.forEach((s, i) => {
      const d = s.distribution!;
      assert.equal(d.labels.length, 2 ** (i + 1));
      d.labels.forEach((name, j) => assert.ok(Math.abs(d.p[j] - expected[i][name]) < 1e-12, `${n} ${phi} ${name}`));
      assert.equal(s.title, ['After 1 round', 'After 2 rounds', 'After 3 rounds', 'After 4 rounds', 'After 5 rounds'][i]);
      assert.equal(s.start, `reusable |+⟩ probe and eigenstate at phase ${phi} turns`);
      assert.equal(s.note, i === 0 ? 'The last digit of the phase, read with one probe.'
        : `The last ${i + 1} digits of the phase, read with one probe. Each round used the results of the rounds before it. These odds count every possible row of earlier results.`);
      assert.deepEqual(s.rows!.map(r => [r.label, shownRow(r.value)]), [
        ['Controlled power used', ({ 2: ['2', '1'], 3: ['4', '2', '1'], 4: ['8', '4', '2', '1'], 5: ['16', '8', '4', '2', '1'] } as Record<number, string[]>)[n][i]],
        ['Turned back before the last H', ['nothing, no bit is known yet', 'm/4 of a turn, where m is the bit read before', 'm/8 of a turn, where m is the 2 bits read before, as one binary number',
          'm/16 of a turn, where m is the 3 bits read before, as one binary number', 'm/32 of a turn, where m is the 4 bits read before, as one binary number'][i]],
        ['Actual phase', phi],
        ['Output resolution', { 2: '0.25', 3: '0.125', 4: '0.0625', 5: '0.03125' }[n]],
      ]);
    });
  }
});

test('Given phase 0.375 and three bits, then 1, 1, 0 are read for sure, and without turning back they are not', () => {
  assert.deepEqual(iterative(3, .375), [[1], [0, 1], [0, 0, 0, 1], [0, 0, 0, 1, 0, 0, 0, 0]]);
  const none = branches(3, .375, false).at(-1)!;
  assert.ok(Math.abs(none['011'] - .0732233) < 1e-6 && Math.abs(none['111'] - .4267767) < 1e-6);
});

test('Given phase 0.95 and three bits, then the best result is 0, across the full turn', () => {
  const p = iterative(3, .95).at(-1)!;
  assert.equal(p.indexOf(Math.max(...p)), 0);
  assert.ok(Math.abs(p[0] - .577521) < 1e-6);
});

test('Given edge draws, then a shot never gives a result that cannot happen', () => {
  for (const n of ['2', '3', '4', '5']) for (const phi of phases) for (const s of lab.run({ n, phi })) for (const u of [0, .5, 1 - 2 ** -53]) {
    const got = sample(s.distribution!.p, 1, () => u);
    assert.equal(got.reduce((a, b) => a + b, 0), 1);
    assert.ok(s.distribution!.p[got.indexOf(1)] > 0);
  }
});

test('Given a register size or phase out of range, then the function refuses it', () => {
  for (const [n, phi] of [[0, .5], [1.5, .5], [17, .5], [3, NaN], [3, Infinity]]) assert.throws(() => iterative(n, phi), /invalid iterative register/);
  assert.deepEqual(iterative(1, .5), [[1], [0, 1]]);
  assert.equal(iterative(16, 0).length, 17);
});

test('Guess: 0.25 is 0.01000 with five digits, so the first round reads 0', () => {
  assert.equal((.25).toString(2).split('.')[1].padEnd(5, '0').at(-1), '0');
  assert.deepEqual([guess.question, guess.choices, guess.answer, guess.why], [
    'The phase is 0.25 and you ask for five bits. What does the first round read?', ['1 for sure', '0 for sure', '0 or 1, half each'], 1,
    'With five digits, 0.25 is 0.01000 in binary. The first round uses the largest power and reads the last digit, which is 0. Set Output bits to 5 and Eigenphase to 0.25 and look at step 1.']);
});
