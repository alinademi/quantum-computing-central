import test from 'node:test';
import assert from 'node:assert/strict';
import { U, INPUTS, KEPT, amplitude, outcomes, mathLab, guess } from './linear-optics.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance = 1e-12) => assert.ok(Math.abs(a - b) <= tolerance, a + ' is not ' + b);

// Independent of the sim's permanents: write each input photon as a sum of output creation operators,
// multiply the sums out term by term, and read the state off the coefficients.
const factorial = (n: number): number => (n < 2 ? 1 : n * factorial(n - 1));
function expand(input: readonly number[]): Map<string, number> {
  let terms = new Map([['0,0,0', 1]]);
  input.forEach((photons, mode) => {
    for (let n = 0; n < photons; n++) {
      const next = new Map<string, number>();
      for (const [key, c] of terms) for (let out = 0; out < 3; out++) {
        const counts = key.split(',').map(Number);
        counts[out]++;
        next.set(String(counts), (next.get(String(counts)) ?? 0) + c * U[out][mode]);
      }
      terms = next;
    }
  });
  const norm = Math.sqrt(input.reduce((a, n) => a * factorial(n), 1));
  return new Map([...terms].map(([key, c]) => [key, (c * Math.sqrt(key.split(',').reduce((a, n) => a * factorial(Number(n)), 1))) / norm]));
}
const value = (photons: string, kept: string, start: string) =>
  runMathLab(mathLab, { photons, kept }).find((r) => r.label.startsWith(start))!.value;

test('Given the matrix of the gate, then it is unitary', () => {
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) near(U.reduce((sum, row) => sum + row[i] * row[j], 0), i === j ? 1 : 0);
});

test('Given each input, then every amplitude matches the multiplied-out operators and the chances add to 1', () => {
  for (const k of INPUTS) {
    const terms = expand([k, 1, 0]);
    let total = 0;
    for (const [key, c] of terms) {
      near(amplitude([k, 1, 0], key.split(',').map(Number)), c);
      total += c * c;
    }
    near(total, 1);
    near(outcomes(k).reduce((sum, o) => sum + o.chance, 0), 1);
  }
});

test('Given the kept result (1, 0), then the factors are the closed forms of the paper: 1/2, 1/2, -1/2', () => {
  const [a, b, c, d] = [U[0][0], U[0][1], U[1][0], U[1][1]];
  const closed = [d, a * d + b * c, a * (a * d + 2 * b * c)];
  for (const k of INPUTS) near(amplitude([k, 1, 0], [k, 1, 0]), closed[k]);
  [0.5, 0.5, -0.5].forEach((expected, k) => near(closed[k], expected));
});

test('Given the kept result (0, 1), then the chance depends on the input, so it is not a gate', () => {
  const chances = INPUTS.map((k) => amplitude([k, 1, 0], [k, 0, 1]) ** 2);
  near(chances[0], 0.04289321881345, 1e-12);
  assert.ok(chances[1] > 3 * chances[0] && chances[2] > chances[0] && chances[2] < chances[1]);
  assert.match(value('1', '01', 'Verdict'), /^Not a gate/);
});

test('Given detectors that only click, then kept runs can leave the wrong number of photons', () => {
  // With one input photon, "detector 1 clicks, detector 2 does not" covers one or two photons at detector 1.
  const one = expand([1, 1, 0]);
  near(one.get('1,1,0')! ** 2, 0.25);
  near(one.get('1,1,0')! ** 2 + one.get('0,2,0')! ** 2, 0.25 + 0.3535533905932738);
  assert.equal(value('1', 'click', 'Chance this input is kept'), '0.604');
  assert.equal(value('1', 'click', 'Of the kept runs'), '0.414');
  assert.match(value('1', 'click', 'Verdict'), /^Not a gate/);
});

test('Given the starting settings, then the kept runs are 1 in 4 for every input and only two photons flip sign', () => {
  assert.deepEqual(defaults(mathLab), { photons: '2', kept: '10' });
  for (const photons of ['0', '1', '2']) {
    assert.equal(value(photons, '10', 'Chance this input is kept'), '0.250');
    assert.equal(value(photons, '10', 'Of the kept runs'), '1.000');
    assert.equal(value(photons, '10', 'Kept chance with 0, 1, 2'), '0.250, 0.250, 0.250');
    assert.equal(value(photons, '10', 'Factor'), '+0.500, +0.500, −0.500');
    assert.match(value(photons, '10', 'Verdict'), /^A gate/);
  }
});

test('Given every setting, then the lab gives rows, and an unlisted setting is refused', () => {
  for (const k of INPUTS) for (const kept of KEPT) assert.equal(runMathLab(mathLab, { photons: String(k), kept }).length, 6);
  assert.throws(() => runMathLab(mathLab, { photons: '3', kept: '10' }), InputError);
  assert.throws(() => runMathLab(mathLab, { photons: '2', kept: '11' }), InputError);
});

test('Given the Guess, then the answer is that all three inputs are kept equally often', () => {
  assert.equal(guess.choices[guess.answer], 'The same for all three: 1 run in 4');
  for (const k of INPUTS) near(expand([k, 1, 0]).get(k + ',1,0')! ** 2, 0.25);
});
