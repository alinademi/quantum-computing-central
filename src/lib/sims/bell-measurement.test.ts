import test from 'node:test';
import assert from 'node:assert/strict';
import { STATES, SETUPS, afterSplitter, patterns, named, success, mathLab, guess } from './bell-measurement.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number) => assert.ok(Math.abs(a - b) <= 1e-12, `${a} is not ${b}`);

// Independent check: two labelled particles, the state made symmetric, and the splitter applied to each.
// Mode order: aH aV bH bV in, cH cV dH dV out.
function labelled(state: string): Record<string, number> {
  const [i, j] = state.startsWith('phi') ? [[0, 0], [1, 1]] : [[0, 1], [1, 0]], sign = state.endsWith('+') ? 1 : -1, h = Math.SQRT1_2;
  const before = Array.from({ length: 16 }, () => 0);
  for (const [[p, q], w] of [[i, h], [j, sign * h]] as [number[], number][])
    for (const [x, y] of [[p, 2 + q], [2 + q, p]]) before[4 * x + y] += w * h;
  const U = [[h, 0, h, 0], [0, h, 0, h], [h, 0, -h, 0], [0, h, 0, -h]];
  const out: Record<string, number> = {}, names = ['cH', 'cV', 'dH', 'dV'];
  for (let x = 0; x < 4; x++)
    for (let y = 0; y < 4; y++) {
      let amp = 0;
      for (let m = 0; m < 4; m++) for (let n = 0; n < 4; n++) amp += U[x][m] * U[y][n] * before[4 * m + n];
      const key = [x, y].sort((a, b) => a - b).map((k) => names[k]).join(' ');
      out[key] = (out[key] ?? 0) + amp * amp;
    }
  return out;
}

test('Given any Bell state, then the output chances match the two-particle calculation and add to 1', () => {
  assert.deepEqual(STATES, ['phi+', 'phi-', 'psi+', 'psi-']);
  for (const state of STATES) {
    const got = afterSplitter(state), want = labelled(state);
    for (const key of Object.keys(want)) close((got[key] ?? 0) ** 2, want[key]);
    close(Object.values(got).reduce((s, a) => s + a * a, 0), 1);
    for (const setup of SETUPS) for (const counting of [true, false]) close(patterns(state, setup, counting).reduce((s, x) => s + x.p, 0), 1);
  }
});

const list = (state: string, setup: 'two' | 'four', counting: boolean) => Object.fromEntries(patterns(state, setup, counting).map((x) => [x.text, Number(x.p.toFixed(12))]));

test('Given two detectors, then only the minus Psi state puts one photon on each side', () => {
  assert.deepEqual(list('psi-', 'two', true), { 'One photon each at c and d': 1 });
  for (const state of ['phi+', 'phi-', 'psi+']) assert.deepEqual(list(state, 'two', true), { 'Two photons at c': 0.5, 'Two photons at d': 0.5 });
  assert.deepEqual(named('two', true), ['psi-']);
  close(success('two', true), 0.25);
});

test('Given four detectors, then both Psi states have their own patterns and the Phi states share theirs', () => {
  assert.deepEqual(list('psi-', 'four', true), { 'One photon each at cH and dV': 0.5, 'One photon each at cV and dH': 0.5 });
  assert.deepEqual(list('psi+', 'four', true), { 'One photon each at cH and cV': 0.5, 'One photon each at dH and dV': 0.5 });
  const both = { 'Two photons at cH': 0.25, 'Two photons at cV': 0.25, 'Two photons at dH': 0.25, 'Two photons at dV': 0.25 };
  assert.deepEqual(list('phi+', 'four', true), both);
  assert.deepEqual(list('phi-', 'four', true), both);
  assert.deepEqual(named('four', true), ['psi+', 'psi-']);
  close(success('four', true), 0.5);
});

test('Given detectors that cannot count, then two photons in one look like a single photon', () => {
  assert.deepEqual(list('phi+', 'four', false), { 'One click at cH': 0.25, 'One click at cV': 0.25, 'One click at dH': 0.25, 'One click at dV': 0.25 });
  assert.deepEqual(list('psi+', 'two', false), { 'One click at c': 0.5, 'One click at d': 0.5 });
  for (const setup of SETUPS) { assert.deepEqual(named(setup, false), named(setup, true)); close(success(setup, false), success(setup, true)); }
});

const text = (state: string, setup: string, counting: string) => runMathLab(mathLab, { state, setup, counting }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given every lab setting, then the rows say which states a pattern can come from', () => {
  assert.deepEqual(defaults(mathLab), { state: 'psi-', setup: 'two', counting: 'yes' });
  assert.ok(text('psi-', 'two', 'yes').includes('One photon each at c and d: chance 0.50') === false);
  assert.ok(text('psi-', 'two', 'yes').includes('One photon each at c and d: chance 1.00, only Ψ− gives it'));
  assert.ok(text('phi+', 'four', 'yes').includes('Two photons at cH: chance 0.25, also from Φ−'));
  assert.ok(text('psi+', 'two', 'yes').includes('Two photons at c: chance 0.50, also from Φ+ and Φ−'));
  assert.ok(text('phi+', 'four', 'no').includes('a lost photon looks the same'));
  assert.ok(text('psi+', 'four', 'no').includes('Success over the four states, each equally likely: 0.50'));
  assert.ok(text('psi+', 'two', 'no').includes('Bell states this setup can name: 1 of 4'));
  for (const state of STATES) for (const setup of SETUPS) for (const counting of ['yes', 'no']) assert.doesNotThrow(() => text(state, setup, counting));
});

test('Given a choice that is not listed, then the lab refuses it', () => {
  for (const bad of [['x', 'two', 'yes'], ['psi-', 'six', 'yes'], ['psi-', 'two', 'maybe']]) assert.throws(() => text(bad[0], bad[1], bad[2]), InputError);
});

test('Given the Guess, then two detectors name one state', () => {
  assert.equal(guess.choices[guess.answer], 'One');
  assert.deepEqual(guess.choices, ['One', 'Two', 'All four']);
});
