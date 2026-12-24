import test from 'node:test';
import assert from 'node:assert/strict';
import { ALICE, BOB, pairKind, correlation, chsh, keyError, spyGuess, mathLab, guess } from './e91.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, what = '') => assert.ok(Math.abs(a - b) < 1e-9, `${what} ${a} ${b}`);
const rad = (d: number) => (d * Math.PI) / 180;
const angles = [0, 22.5, 45, 67.5, 90, 135, 200];
const rows = (values: Record<string, string> = {}) => Object.fromEntries(
  runMathLab(mathLab, { ...defaults(mathLab), ...values }).map((r) => [r.label.split(' (')[0], r.value]));

test("Given Ekert's nine setting pairs, then 2 make key, 4 make the test and 3 are unused", () => {
  assert.deepEqual([ALICE, BOB], [[0, 45, 90], [45, 90, 135]]);
  const kinds = ALICE.flatMap((a) => BOB.map((b) => pairKind(a, b)));
  assert.deepEqual(['key', 'test', 'unused'].map((k) => kinds.filter((x) => x === k).length), [2, 4, 3]);
});

test('Given clean pairs, then E is minus cos(a minus b), S is −2√2 and no key bit differs', () => {
  for (const a of ALICE) for (const b of BOB) near(correlation(a, b), -Math.cos(rad(a - b)), `${a} ${b}`);
  near(chsh(), -2 * Math.SQRT2);
  near(keyError(), 0);
  near(spyGuess(), 0.5);
});

test('Given noise v, then S is −2√2 v, the key error is (1 − v)/2 and |S| passes 2 exactly while the error is below about 14.6%', () => {
  for (const noise of [0, 0.5, 0.7, 0.8, 0.9, 1]) {
    near(chsh({ noise }), -2 * Math.SQRT2 * noise);
    near(keyError({ noise }), (1 - noise) / 2);
  }
  const edge = Math.SQRT1_2;
  near(Math.abs(chsh({ noise: edge })), 2);
  near(keyError({ noise: edge }), (1 - 1 / Math.SQRT2) / 2);
  assert.ok(keyError({ noise: edge }) > 0.146 && keyError({ noise: edge }) < 0.147);
});

test('Given a spy on every pair at any angle, then |S| is √2 while her error and her knowledge depend on the angle', () => {
  for (const angle of angles) {
    near(chsh({ spied: 1, angle }), -Math.SQRT2, `${angle}`);
    near(keyError({ spied: 1, angle }), (Math.sin(rad(45 - angle)) ** 2 + Math.sin(rad(90 - angle)) ** 2) / 4, `${angle}`);
    near(spyGuess({ spied: 1, angle }), (2 + Math.abs(Math.cos(rad(45 - angle))) + Math.abs(Math.cos(rad(90 - angle)))) / 4, `${angle}`);
  }
  const table = [0, 45, 67.5].map((angle) => [(100 * keyError({ spied: 1, angle })).toFixed(1), (100 * spyGuess({ spied: 1, angle })).toFixed(1)]);
  assert.deepEqual(table, [['37.5', '67.7'], ['12.5', '92.7'], ['7.3', '96.2']]);
});

test('Given a spy on a share f of pairs, then |S| is √2(2 − f), still above 2 for f below 2 − √2', () => {
  for (const spied of [0, 0.25, 0.5, 0.75, 1]) near(chsh({ spied }), -Math.SQRT2 * (2 - spied), `${spied}`);
  near(Math.abs(chsh({ spied: 2 - Math.SQRT2 })), 2);
  assert.equal((100 * (2 - Math.SQRT2)).toFixed(1), '58.6');
  near(spyGuess({ spied: 0.5, angle: 45 }), 0.25 + spyGuess({ spied: 1, angle: 45 }) / 2);
});

test("Given the worked example, then the four terms with a spy at 0° are −0.707, +0.707, 0 and 0", () => {
  const terms = (spied: number) => [correlation(0, 45, { spied }), correlation(0, 135, { spied }), correlation(90, 45, { spied }), correlation(90, 135, { spied })].map((e) => (Math.abs(e) < 5e-4 ? '0' : e.toFixed(3)));
  assert.deepEqual(terms(0), ['-0.707', '0.707', '-0.707', '-0.707']);
  assert.deepEqual(terms(1), ['-0.707', '0.707', '0', '0']);
});

test("Given the later proof's rate 1 − h(Q) − h((1 + √((S/2)² − 1))/2), then it reaches zero near a 7.1% error", () => {
  const h = (p: number) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));
  const rate = (noise: number) => 1 - h(keyError({ noise })) - h((1 + Math.sqrt((chsh({ noise }) / 2) ** 2 - 1)) / 2);
  assert.ok(rate((1 - 2 * 0.071)) > 0 && rate(1 - 2 * 0.072) < 0);
});

test('Given the lab, then it shows the four terms, S, the pass mark, the key error, the spy and the pair shares', () => {
  const clean = rows();
  assert.equal(clean['S, from those four'], '−2.828');
  assert.equal(clean['Is |S| above 2?'], 'Yes');
  assert.equal(clean['Key pairs where the bits differ'], '0.0%');
  assert.equal(clean['Spy’s chance to guess a key bit'], '50.0%');
  assert.match(clean['The four test correlations'], /Alice 0°, Bob 45°: −0\.707\nAlice 0°, Bob 135°: 0\.707/);
  assert.equal(clean['Where the setting pairs go'], 'Key: 2 of 9\nTest: 4 of 9\nNot used: 3 of 9');
  const half = rows({ spied: '0.5' });
  assert.deepEqual([half['S, from those four'], half['Is |S| above 2?']], ['−2.121', 'Yes']);
  assert.equal(rows({ spied: '0.75' })['Is |S| above 2?'], 'No');
  assert.equal(rows({ noise: '0.7' })['Is |S| above 2?'], 'No');
});

test('Given a value that is not in a menu, then the lab refuses it', () => {
  const refused: Record<string, string>[] = [{ noise: '1.1' }, { spied: '2' }, { angle: '10' }, { noise: '' }];
  for (const bad of refused)
    assert.throws(() => mathLab.run({ ...defaults(mathLab), ...bad }), InputError);
});

test('Given the guess, then its answer comes from the model', () => {
  assert.equal(guess.choices[guess.answer], 'Yes, about 2.12');
});
