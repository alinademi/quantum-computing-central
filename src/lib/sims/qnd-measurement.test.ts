import test from 'node:test';
import assert from 'node:assert/strict';
import { right, xLeft, zSame, majority, mathLab, guess } from './qnd-measurement.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number) => assert.ok(Math.abs(a - b) <= 1e-12, `${a} != ${b}`);
/** A real qubit density matrix [[p0, c], [c, p1]] as [p0, c, p1]. */
type Rho = [number, number, number];
const trace = (r: Rho) => r[0] + r[2];
/** K rho K for the look result "0" (plus = true) or "1", with K = diag(a, b). */
function look([p0, c, p1]: Rho, g: number, plus: boolean): Rho {
  const a = Math.sqrt((1 + (plus ? g : -g)) / 2), b = Math.sqrt((1 - (plus ? g : -g)) / 2);
  return [a * a * p0, a * b * c, b * b * p1];
}
const add = (x: Rho, y: Rho, wx = 1, wy = 1): Rho => [wx * x[0] + wy * y[0], wx * x[1] + wy * y[1], wx * x[2] + wy * y[2]];
const flipped = ([p0, c, p1]: Rho): Rho => [p1, c, p0];
const unread = (r: Rho, g: number) => add(look(r, g, true), look(r, g, false));
const gs = [0, 0.2, 0.6, 0.8, 1];

test('Given the two look operators, then their results add up to 1 and a look is right with chance (1 + g)/2', () => {
  for (const g of gs) {
    for (const r of [[1, 0, 0], [0, 0, 1], [0.5, 0.5, 0.5]] as Rho[]) near(trace(unread(r, g)), 1);
    near(trace(look([1, 0, 0], g, true)), right(g));
    near(trace(look([0, 0, 1], g, false)), right(g));
  }
});

test('Given a state with a sure Z answer, then a look does not change it, read or not', () => {
  for (const g of gs) for (const plus of [true, false]) {
    const after = look([1, 0, 0], g, plus);
    if (trace(after)) assert.deepEqual(after.map((v) => v / trace(after)), [1, 0, 0]);
    assert.deepEqual(unread([1, 0, 0], g).map((v) => Number(v.toFixed(12))), [1, 0, 0]);
  }
});

test('Given looks whose results are not read, then Z chances stay and X shrinks by sqrt(1 - g²) each time', () => {
  for (const g of gs) {
    let r: Rho = [0.5, 0.5, 0.5];
    for (let n = 1; n <= 9; n++) {
      r = unread(r, g);
      near(r[0], 0.5); near(r[2], 0.5);
      near(2 * r[1], xLeft(g, n));
      near(2 * unread(flipped(r), g)[1], xLeft(g, n + 1)); // a bit flip between looks leaves X alone
    }
    near(g * g + xLeft(g, 1) ** 2, 1);
  }
});

test('Given bit flips only between looks, then the majority chance matches listing every history', () => {
  for (const g of gs) for (const f of [0, 0.01, 0.1, 0.5]) for (const n of [1, 3, 5]) {
    let total = 0, same = 0;
    for (let results = 0; results < 2 ** n; results++) for (let flips = 0; flips < 2 ** (n - 1); flips++) {
      let r: Rho = [1, 0, 0], weight = 1, zeros = 0, moved = 0;
      for (let i = 0; i < n; i++) {
        if (i) {
          if ((flips >> (i - 1)) & 1) { r = flipped(r); weight *= f; moved ^= 1; } else weight *= 1 - f;
        }
        const plus = !((results >> i) & 1);
        zeros += Number(plus);
        r = look(r, g, plus);
      }
      if (zeros > n / 2) total += weight * trace(r);
      if (!moved) same += weight * trace(r);
    }
    near(majority(g, n, f), total);
    near(zSame(f, n), same);
  }
});

test('Given no flips, then more looks name the starting value better; with flips Z drifts', () => {
  assert.ok(majority(0.6, 9, 0) > majority(0.6, 3, 0) && majority(0.6, 3, 0) > majority(0.6, 1, 0));
  assert.equal(majority(1, 25, 0), 1);
  near(majority(0, 9, 0), 0.5);
  assert.equal(zSame(0, 25), 1);
  assert.ok(zSame(0.1, 25) < 0.51);
});

test('the lab: every setting runs and shows finite numbers', () => {
  const [g, looks, flip] = mathLab.controls;
  for (const a of g.options!) for (const b of looks.options!) for (const c of flip.options!) {
    const rows = runMathLab(mathLab, { strength: a.value, looks: b.value, flip: c.value });
    assert.ok(rows.every((x) => !/NaN|Infinity|∞|undefined/.test(x.value)), JSON.stringify(rows));
    assert.equal(Number(b.value) % 2, 1);
  }
  assert.deepEqual(runMathLab(mathLab, { strength: '0.8', looks: '1', flip: '0' }).slice(0, 4).map((x) => x.value), ['90%', '90%', '60%', '100%']);
  assert.equal(runMathLab(mathLab, { strength: '1', looks: '25', flip: '0' })[2].value, '0%');
  assert.equal(runMathLab(mathLab, { strength: '0.8', looks: '25', flip: '0' })[1].value, 'above 99.9%');
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), looks: '2' }), InputError);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), strength: 'toString' }), InputError);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), flip: '0.3' }), InputError);
});

test('Guess: a look that is right 90 times in 100 leaves 60% of the X signal', () => {
  near(right(0.8), 0.9);
  assert.equal(guess.choices[guess.answer], '60%');
});
