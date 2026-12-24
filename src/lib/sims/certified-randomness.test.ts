import test from 'node:test';
import assert from 'node:assert/strict';
import { circuit, outputOdds, habit, mathLab, guess } from './certified-randomness.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// An independent state-vector simulation of the listed gates. Wire 0 is the most significant bit.
function odds(n: number, seed: number): number[] {
  const size = 2 ** n;
  let re = new Array<number>(size).fill(0), im = new Array<number>(size).fill(0);
  re[0] = 1;
  for (const g of circuit(n, seed)) {
    if (g.kind === 'cz') {
      for (let i = 0; i < size; i++)
        if ((i >> (n - 1 - g.wire)) & 1 && (i >> (n - 2 - g.wire)) & 1) { re[i] = -re[i]; im[i] = -im[i]; }
      continue;
    }
    // e^(-i c Z/2) e^(-i b Y/2) e^(-i a Z/2): a turns first.
    const { a, b, c } = g, bit = 1 << (n - 1 - g.wire);
    const phase = (x: number, i: number, turn: number) => [Math.cos(turn) * x - Math.sin(turn) * i, Math.sin(turn) * x + Math.cos(turn) * i];
    for (let i = 0; i < size; i++) if (!(i & bit)) {
      const j = i | bit;
      const [p, q] = phase(re[i], im[i], -a / 2), [r, s] = phase(re[j], im[j], a / 2);
      const cos = Math.cos(b / 2), sin = Math.sin(b / 2);
      [re[i], im[i]] = phase(cos * p - sin * r, cos * q - sin * s, -c / 2);
      [re[j], im[j]] = phase(sin * p + cos * r, sin * q + cos * s, c / 2);
    }
  }
  return re.map((x, i) => x * x + im[i] * im[i]);
}
const close = (a: number, b: number, tolerance = 1e-10) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not ${b}`);

test('Given a seed and size, then the odds match a separate simulation and sum to 1', () => {
  for (const n of [4, 7, 10])
    for (const seed of [1, 42, 999]) {
      const p = outputOdds(n, seed), q = odds(n, seed);
      p.forEach((x, i) => close(x, q[i]));
      close(p.reduce((s, x) => s + x, 0), 1);
    }
});

test('Given deep enough circuits, then an honest server scores about 1 on average', () => {
  // Porter-Thomas odds give an expected score of (N - 1)/(N + 1).
  let total = 0;
  for (let seed = 1; seed <= 40; seed++) total += habit(odds(8, seed), 'honest').score;
  close(total / 40, 255 / 257, 0.1);
});

test('Given any circuit, then the likeliest string scores at least as high as honest sampling and has no entropy', () => {
  for (let n = 4; n <= 10; n++)
    for (const seed of [1, 2, 3, 500]) {
      const p = odds(n, seed), size = 2 ** n, top = Math.max(...p);
      const cheat = habit(p, 'likeliest'), honest = habit(p, 'honest');
      close(cheat.score, size * top - 1, 1e-9);
      close(honest.score, size * p.reduce((s, x) => s + x * x, 0) - 1, 1e-9);
      assert.ok(cheat.score >= honest.score);
      assert.equal(cheat.entropy, 0);
      close(honest.entropy, -Math.log2(top), 1e-9);
    }
});

test('Given uniform strings, then the score is 0 and the entropy is one bit per qubit', () => {
  for (const n of [4, 10]) {
    const result = habit(odds(n, 7), 'uniform');
    close(result.score, 0, 1e-9);
    assert.equal(result.entropy, n);
  }
});

const text = (qubits: string, seed: string, server: string) => runMathLab(mathLab, { qubits, seed, server }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given the start setting, then the lab shows score, entropy and the work done', () => {
  assert.deepEqual(defaults(mathLab), { qubits: '8', seed: '1', server: 'honest' });
  const out = text('8', '1', 'likeliest');
  assert.ok(out.includes((256 * Math.max(...odds(8, 1)) - 1).toFixed(2)), out);
  assert.ok(out.includes('all 256'), out);
  assert.ok(out.includes('0.00 bits'), out);
  assert.ok(text('8', '1', 'honest').includes('none'));
});

test('Given a bad setting, then the lab refuses it', () => {
  for (const seed of ['', '0', '1000', '1.5', 'x']) assert.throws(() => text('8', seed, 'honest'), InputError, seed);
  assert.throws(() => text('11', '1', 'honest'), InputError);
  assert.throws(() => text('8', '1', 'clever'), InputError);
});

test('Given the Guess, then the likeliest string scores higher', () => {
  assert.equal(guess.choices[guess.answer], 'Higher');
  assert.ok(256 * Math.max(...odds(8, 1)) - 1 > 2 * habit(odds(8, 1), 'honest').score);
});
