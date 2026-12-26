import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './grover.ts';
import { points, chances, shown, status, table } from './grover-rotation-text.ts';
import { fiveDigits, rounds } from './grover-checks.ts';

test('Grover lab, all 72 settings: arrow, chances and every text against whole-number rounds', () => {
  assert.deepEqual(lab.controls.map(c => [c.key, c.label, c.options.map(o => o.value).join()]),
    [['n', 'Input bits', '3,4,5'], ['marked', 'Marked items', '1,2,4,0'], ['rounds', 'Rounds', '2,0,1,3,4,5']]);
  let count = 0;
  for (const n of [3, 4, 5]) for (const M of [0, 1, 2, 4]) for (const J of [0, 1, 2, 3, 4, 5]) {
    count++;
    const v = { n: String(n), marked: String(M), rounds: String(J) }, N = 2 ** n, steps = lab.run(v), ref = rounds(N, M, J);
    assert.equal(steps.length, 2 * J + 1);
    const p = points('grover', v, steps), c = chances('grover', v, steps), rows = table('grover', v, steps);
    assert.equal(p.length, J + 1); assert.equal(c.length, J + 1); assert.equal(rows.length, J + 1);
    ref.forEach(({ u, w, d }, j) => {
      const good = Number(u) / Number(d) * Math.sqrt(M / N), bad = Number(w) / Number(d) * Math.sqrt((N - M) / N);
      assert.ok(Math.abs(p[j].good - good) < 1e-12); assert.ok(Math.abs(p[j].bad - bad) < 1e-12); assert.ok(Math.abs(c[j] - good * good) < 1e-12);
      assert.equal(steps[2 * j].state!.length, N);
      assert.deepEqual(rows[j], { label: j ? 'After round ' + j : 'Start', value: fiveDigits(BigInt(M) * u * u, BigInt(N) * d * d, false) });
      assert.notEqual(rows[j].value, '≈ 0');
    });
    const { u, w, d } = ref[J], den = BigInt(N) * d * d;
    assert.equal(status('grover', v, steps), 'Start: equal amplitudes for ' + N + ' items, ' + M + ' marked. After round ' + J + ': good amplitude '
      + fiveDigits(BigInt(M) * u * u, den, true, u < 0n) + ', bad amplitude ' + fiveDigits(BigInt(N - M) * w * w, den, true, w < 0n)
      + ', success probability ' + fiveDigits(BigInt(M) * u * u, den, false) + '.');
  }
  assert.equal(count, 72);
});

test('numbers in the lesson: 25/32, 121/128, 169/512, and a quarter or a half marked', () => {
  const p = (N: number, M: number, j: number) => { const { u, d } = rounds(N, M, j)[j]; return [BigInt(M) * u * u, BigInt(N) * d * d] as const; };
  const is = (N: number, M: number, j: number, a: bigint, b: bigint) => { const [x, y] = p(N, M, j); assert.equal(x * b, y * a); };
  is(8, 1, 1, 25n, 32n); is(8, 1, 2, 121n, 128n); is(8, 1, 3, 169n, 512n);
  is(8, 2, 1, 1n, 1n); is(16, 4, 1, 1n, 1n); for (const j of [0, 1, 2, 3]) is(8, 4, j, 1n, 2n);
  const last = (v: Record<string, string>) => status('grover', v, lab.run(v));
  assert.equal(last({ n: '3', marked: '1', rounds: '2' }), 'Start: equal amplitudes for 8 items, 1 marked. After round 2: good amplitude ≈ 0.97227, bad amplitude ≈ −0.23385, success probability ≈ 0.94531.');
  assert.equal(last({ n: '3', marked: '1', rounds: '1' }), 'Start: equal amplitudes for 8 items, 1 marked. After round 1: good amplitude ≈ 0.88388, bad amplitude ≈ 0.46771, success probability 0.78125.');
});

test('a value within 1e-12 of a five-digit number is shown as that number, and zero has no sign', () => {
  assert.deepEqual([-1e-13, .1 + 5e-13, .1 + 2e-12, .000005, -.25, -.000001].map(shown), ['0', '0.1', '≈ 0.1', '≈ 0.00001', '−0.25', '≈ 0']);
});

test('Grover guess: a quarter marked, the second round undoes the first', () => {
  const { u, d } = rounds(8, 2, 2)[2];
  assert.equal(2n * u * u * 4n, 8n * d * d);
  assert.equal(guess.choices[guess.answer], '25%');
  assert.deepEqual(guess, { question: 'Two of eight items are marked. What is the success probability after two rounds?', choices: ['Still 100%', '50%', '25%'], answer: 2,
    why: 'Choose Input bits 3, Marked items 2 and Rounds 2. The start angle is 30°. One round turns the arrow to 90°, a certain success. The second round turns it on to 150°, and the chance falls to 25%.' });
});

test('given a value that is not in the menus, when the Grover lab runs, then it refuses', () => {
  const v = { n: '3', marked: '1', rounds: '2' };
  for (const bad of [{ n: '6' }, { n: '' }, { n: '3.0' }, { marked: '3' }, { marked: '' }, { marked: '01' }, { rounds: '6' }, { rounds: '' }, { rounds: '1e0' }]) assert.throws(() => lab.run({ ...v, ...bad }), /^Error: invalid Grover setting$/);
});
