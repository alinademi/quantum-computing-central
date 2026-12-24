import test from 'node:test';
import assert from 'node:assert/strict';
import { slice, mul, error, meanError, gradient, optimize, plainError, speedLimit, worst, design, mathLab, guess, START, SPREAD, SLICES, type Pulse, type Quat } from './optimal-control.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (got: number, want: number, within: number) => assert.ok(Math.abs(got - want) < within, got + ' against ' + want);

/** exp(−i (ux X + uy Y + o Z) dt / 2) by its power series, as the four numbers of the lesson. A second method. */
function series(ux: number, uy: number, o: number, dt: number): Quat {
  let term: Quat = [1, 0, 0, 0];
  const sum: Quat = [1, 0, 0, 0], step: Quat = [0, (ux * dt) / 2, (uy * dt) / 2, (o * dt) / 2];
  for (let n = 1; n < 30; n++) {
    term = mul(step, term).map((x) => x / n) as Quat;
    for (let j = 0; j < 4; j++) sum[j] += term[j];
  }
  return sum;
}

test('Given one slice, then the closed form matches the power series of the exponential', () => {
  for (const [x, y, o] of [[0.6, 0.4, 0.2], [-1, 0, 0], [0, 0, -0.3], [0.3, -0.9, 0.1]]) {
    slice(x, y, o, 0.9).u.forEach((v, j) => close(v, series(x, y, o, 0.9)[j], 1e-12));
  }
  assert.deepEqual(slice(0, 0, 0, 0.9).u, [1, 0, 0, 0]);
});

test('Given the plain full-strength flip on an offset qubit, then its error is 1 − sin²(πw/2)/w²', () => {
  for (const o of [-0.2, 0, 0.05, 0.2]) {
    const w = Math.sqrt(1 + o * o);
    close(plainError(o), 1 - Math.sin((Math.PI * w) / 2) ** 2 / (w * w), 1e-12);
  }
});

test('Given the slope of the error, then it matches small changes of every slice', () => {
  const time = 3 * Math.PI, got = gradient(START, SPREAD, time), h = 1e-6;
  for (let i = 0; i < SLICES; i++) for (const k of [0, 1]) {
    const moved = (sign: number) => meanError(START.map((p, j) => (j === i ? [p[0] + (k ? 0 : sign * h), p[1] + (k ? sign * h : 0)] : p)) as Pulse, SPREAD, time);
    close(got[i][k], (moved(1) - moved(-1)) / (2 * h), 1e-7);
  }
});

test('Given any pulse shorter than a full flip allows, then no offset beats the speed limit', () => {
  let seed = 1;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  for (let n = 0; n < 2000; n++) {
    const length = 0.1 + 0.85 * random(), offset = random() - 0.5;
    const pulse: Pulse = Array.from({ length: SLICES }, () => {
      const angle = 2 * Math.PI * random(), strength = n % 2 ? 1 : random();
      return [strength * Math.cos(angle), strength * Math.sin(angle)];
    });
    assert.ok(error(pulse, offset, length * Math.PI) >= speedLimit(length) - 1e-12);
  }
  // A constant full-strength drive of that length reaches it.
  close(error([[1, 0]], 0, Math.PI / 2), 0.5, 1e-12);
  assert.equal(speedLimit(1), 0);
});

test('Given a search, then the error never rises, no slice is too strong and the run repeats exactly', () => {
  const time = 2 * Math.PI;
  let last = meanError(START, SPREAD, time);
  for (const most of [1, 5, 50, 300]) {
    const found = optimize(START, SPREAD, time, most);
    assert.ok(found.value <= last);
    assert.ok(found.steps <= most);
    assert.ok(found.pulse.every(([x, y]) => Math.hypot(x, y) <= 1 + 1e-12));
    last = found.value;
  }
  assert.deepEqual(design(2, 'spread'), design(2, 'spread'));
});

test('Given the values the lesson states, then the search gives them', () => {
  const run = (length: number, goal: 'one' | 'spread') => {
    const found = design(length, goal);
    return (o: number) => error(found.pulse, o, length * Math.PI);
  };
  close(worst(plainError), 0.039, 0.0005);
  close(run(0.5, 'one')(0), 0.5, 1e-6);
  assert.ok(run(1, 'one')(0) < 1e-5);
  close(worst(run(1, 'one')), 0.039, 0.0005);
  assert.ok(run(3, 'one')(0) < 1e-9);
  close(worst(run(3, 'one')), 0.41, 0.005);
  close(worst(run(3, 'spread')), 0.002, 0.00005);
  // At the shortest flip time the search for five offsets gains almost nothing over the plain pulse.
  const plain = SPREAD.reduce((sum, o) => sum + plainError(o), 0) / SPREAD.length;
  close(design(1, 'spread').value / plain, 1, 0.05);
});

test('Given another start at the same settings, then the search ends somewhere better, so the lab result is not the best', () => {
  const other: Pulse = Array.from({ length: SLICES }, (_, i) => [0.6 * Math.cos(0.3 * i), 0.4 * Math.sin(0.5 * i + 0.3)]);
  const lab = design(3, 'spread').value, found = optimize(other, SPREAD, 3 * Math.PI).value;
  close(lab, 0.00138, 0.00001);
  close(found, 0.00115, 0.00001);
});

test('Given the lab, then it shows the found pulse beside the plain one and rejects unlisted values', () => {
  const start = defaults(mathLab);
  assert.deepEqual(start, { length: '3', goal: 'one', offset: '0.2' });
  const row = (values: Record<string, string>, label: string) => runMathLab(mathLab, values).find((r) => r.label.startsWith(label))!.value;
  assert.equal(row(start, 'Error with no offset'), 'under 0.000001');
  assert.equal(row(start, 'Error at the test offset, computer'), '0.41');
  assert.equal(row(start, 'Error at the test offset, plain'), '0.039');
  assert.equal(row(start, 'Speed limit'), '0: there is time for a full flip');
  assert.equal(row({ ...start, length: '0.5' }, 'Speed limit'), '0.5');
  assert.equal(row(start, 'Computer pulse, X drive').split(', ').length, SLICES);
  assert.throws(() => runMathLab(mathLab, { ...start, offset: '0.3' }), InputError);
  assert.throws(() => runMathLab(mathLab, { ...start, length: '4' }), InputError);
});

test('Given the Guess, then the answer is much worse', () => {
  assert.equal(guess.choices[guess.answer], 'Much worse');
  assert.ok(guess.why.includes('0.41') && guess.why.includes('0.039'));
});
