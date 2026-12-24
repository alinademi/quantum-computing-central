import test from 'node:test';
import assert from 'node:assert/strict';
import { D, GAMMA, levels, dips, mathLab, guess } from './nv-centers.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-4) => assert.ok(Math.abs(a - b) < tol, `${a} ${b}`);

test('Given the printed constants, then gamma is about 28 MHz per mT', () => {
  // CODATA 2022: Bohr magneton in J/T, Planck constant in J s.
  near(2.003 * (9.2740100657e-24 / 6.62607015e-34) / 1e9, GAMMA, 1e-4);
  near(GAMMA, 28.03, 0.01);
});

test('Given a field along the axis, then the dips are at D minus and plus gamma B', () => {
  for (const b of [0, 0.1, 1, 5, 20]) {
    near(dips(b, 0).low, D - GAMMA * b);
    near(dips(b, 0).high, D + GAMMA * b);
  }
});

test('Given a field across the axis, then the levels match the closed form', () => {
  for (const b of [0.1, 1, 5, 20]) {
    const s = Math.sqrt(D * D + 4 * (GAMMA * b) ** 2);
    const [e0, e1, e2] = levels(b, 90);
    near(e0, (D - s) / 2);
    near(e1, D);
    near(e2, (D + s) / 2);
    near(dips(b, 90).gap, (s - D) / 2);
  }
});

// Independent check: each level makes det(H - x) vanish, written out from the matrix itself.
test('Given any angle, then each level solves the matrix equation', () => {
  for (const b of [0.5, 3, 12])
    for (const angle of [10, 37, 54.7, 80]) {
      const w = GAMMA * b, a = w * Math.cos((angle * Math.PI) / 180), c = (w * Math.sin((angle * Math.PI) / 180)) / Math.SQRT2;
      const det = (x: number) => (D + a - x) * (-x * (D - a - x) - c * c) - c * (c * (D - a - x));
      for (const x of levels(b, angle)) near(det(x) / D ** 2, 0, 1e-6);
      near(levels(b, angle).reduce((sum, x) => sum + x, 0), 2 * D);
    }
});

// The page's numbers.
test('Given 1 mT, then 56 MHz along, about 0.27 MHz across, and 1 K looks like 2.6 microtesla on one dip', () => {
  near(dips(1, 0).gap, 56.07, 0.01);
  near(dips(1, 90).gap, 0.27, 0.01);
  near((0.074 / GAMMA) * 1000, 2.6, 0.05);
});

test('the lab: reads the part along the axis, says what it leaves out and refuses bad input', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows[0].value, '2.8420 GHz');
  assert.equal(rows[1].value, '2.8980 GHz');
  assert.equal(rows[3].value, '1.000 mT');
  assert.match(rows[4].value, /Strain, temperature and nuclear spins/);
  for (const bad of [{ field: '21', angle: '0' }, { field: '-1', angle: '0' }, { field: '1', angle: '91' }, { field: 'x', angle: '0' }])
    assert.throws(() => runMathLab(mathLab, bad), InputError);
  assert.equal(guess.answer, 1);
});
