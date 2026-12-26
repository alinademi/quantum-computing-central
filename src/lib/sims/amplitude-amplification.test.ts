import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './amplitude-amplification.ts';
import { points, chances, status, table } from './grover-rotation-text.ts';
import { fiveDigits, rounds } from './grover-checks.ts';

// A start chance M/N behaves like M marked items among N, so whole-number rounds give every value.
const starts: Record<string, [number, number]> = { '0.1': [1, 10], '0.01': [1, 100], '0.25': [1, 4], '0.5': [1, 2], '0': [0, 1], '1': [1, 1] };

test('amplification lab, all 42 settings: arrow, chances, rows and every text against whole-number rounds', () => {
  assert.deepEqual(lab.controls.map(c => [c.key, c.label, c.options.map(o => o.value).join()]),
    [['p', 'Initial good probability', '0.1,0.01,0.25,0.5,0,1'], ['rounds', 'Rounds', '2,0,1,3,4,5,8']]);
  let count = 0;
  for (const [text, [M, N]] of Object.entries(starts)) for (const J of [0, 1, 2, 3, 4, 5, 8]) {
    count++;
    const v = { p: text, rounds: String(J) }, steps = lab.run(v), ref = rounds(N, M, J), p = points('amplitude-amplification', v, steps);
    const c = chances('amplitude-amplification', v, steps), rows = table('amplitude-amplification', v, steps);
    assert.equal(steps.length, J + 1); assert.equal(rows.length, J + 1);
    ref.forEach(({ u, w, d }, j) => {
      const good = Number(u) / Number(d) * Math.sqrt(M / N), bad = Number(w) / Number(d) * Math.sqrt((N - M) / N);
      assert.ok(Math.abs(p[j].good - good) < 1e-12); assert.ok(Math.abs(p[j].bad - bad) < 1e-12); assert.ok(Math.abs(c[j] - good * good) < 1e-12);
      assert.deepEqual(rows[j], { label: j ? 'After round ' + j : 'Start', value: fiveDigits(BigInt(M) * u * u, BigInt(N) * d * d, false) });
      assert.notEqual(rows[j].value, '≈ 0');
      for (const r of steps[j].rows!) assert.ok(Math.abs(Number(r.value) - good * good) < 1e-6);
      assert.deepEqual(steps[j].rows!.map(r => r.label), j ? ['Good probability', 'Rotation prediction'] : ['Good probability']);
      assert.equal(steps[j].note, j ? 'Two reflections rotate the state in the bad/good plane.' : 'Basis label 0 means bad, 1 means good.');
      assert.equal(steps[j].title, j ? 'Amplification ' + j : 'Start: bad and good sectors');
    });
    assert.equal(steps[0].start, 'Prepared bad/good state');
    const { u, w, d } = ref[J], den = BigInt(N) * d * d;
    assert.equal(status('amplitude-amplification', v, steps), 'Start: success probability ' + text + '. After round ' + J + ': good amplitude '
      + fiveDigits(BigInt(M) * u * u, den, true, u < 0n) + ', bad amplitude ' + fiveDigits(BigInt(N - M) * w * w, den, true, w < 0n)
      + ', success probability ' + fiveDigits(BigInt(M) * u * u, den, false) + '.');
  }
  assert.equal(count, 42);
  for (const v of [{ p: '0.3', rounds: '1' }, { p: 'toString', rounds: '1' }, { p: '0.1', rounds: '6' }]) assert.throws(() => lab.run(v), /^Error: invalid amplification setting$/);
});

test('numbers in the lesson: 1/4 after one round, 1/10 after two, 1/100 after seven', () => {
  const chance = (M: number, N: number, j: number) => { const { u, d } = rounds(N, M, j)[j]; return M * Number(u) ** 2 / (N * Number(d) ** 2); };
  assert.equal(chance(1, 4, 1), 1);
  assert.ok(Math.abs(chance(1, 10, 2) - 0.99856) < 1e-9);
  assert.ok(Math.abs(chance(1, 100, 7) - 0.99534) < 1e-5);
});

test('amplification guess: about 80%, not one more chance per round', () => {
  const { u, d } = rounds(100, 1, 5)[5];
  assert.ok(Math.abs(Number(u) ** 2 / (100 * Number(d) ** 2) - 0.7957) < 1e-4);
  assert.deepEqual(guess, { question: 'The good probability starts at 1/100. What is it after five rounds?', choices: ['About 6%', 'About 80%', 'About 100%'], answer: 1,
    why: 'Choose Initial good probability 0.01 and Rounds 5. The start angle is about 5.7°. Five rounds turn it to 11 times that, about 63°. The square of the sine is about 0.8.' });
});
