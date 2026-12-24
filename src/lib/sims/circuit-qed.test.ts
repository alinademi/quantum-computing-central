import test from 'node:test';
import assert from 'node:assert/strict';
import { twoLevelShift, transmonShift, exactShift, mathLab, guess } from './circuit-qed.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, tol: number) => assert.ok(Math.abs(got - want) <= tol, `${got} is not ${want} within ${tol}`);

// g, detuning and anharmonicity in MHz. The exact values were worked out separately in another
// language, with six levels on each side, before the model was written.
const CASES = [
  [100, -1500, -300, -6.667, -1.111, -1.095],
  [100, -1000, -200, -10, -1.667, -1.612],
  [100, 1500, -300, 6.667, -1.667, -1.630],
  [200, -1500, -300, -26.667, -4.444, -4.192],
];

test('Given a detuned transmon, then the two formulas and the exact shift come out as computed', () => {
  for (const [g, d, a, two, three, exact] of CASES) {
    near(twoLevelShift(g, d), two, 0.001);
    near(transmonShift(g, d, a), three, 0.001);
    near(exactShift(g, d, a), exact, 0.001);
  }
});

test('Given weak coupling, then the exact shift tends to the transmon formula', () => {
  near(exactShift(1, -1500, -300) / transmonShift(1, -1500, -300), 1, 0.001);
});

test('Given no anharmonicity, then two coupled oscillators shift nothing that depends on the state', () => {
  for (const [g, d] of [[10, -1500], [200, -1000], [200, 1500]]) {
    near(exactShift(g, d, 0), 0, 1e-9);
    assert.equal(transmonShift(g, d, 0), 0);
  }
});

test('Given a very large anharmonicity, then the transmon formula becomes the two-level one', () => {
  near(transmonShift(100, -1500, -1e9) / twoLevelShift(100, -1500), 1, 1e-4);
});

const rows = (settings: Record<string, string>) =>
  Object.fromEntries(runMathLab(mathLab, { ...defaults(mathLab), ...settings }).map((r) => [r.label, r.value]));

test('Given lab settings, then the rows report them', () => {
  assert.deepEqual(defaults(mathLab), { g: '100', delta: '-1500', alpha: '-300' });
  const a = rows({});
  assert.equal(a['Shift χ, two-level formula'], '−6.667 MHz');
  assert.equal(a['Shift χ, transmon formula'], '−1.111 MHz');
  assert.equal(a['Shift χ, exact for this model'], '−1.095 MHz');
  assert.equal(a['Resonator frequency, qubit 1 minus qubit 0 (2χ)'], '−2.19 MHz');
  assert.equal(a['Share of the resonator loss rate the qubit picks up, (g/Δ)²'], '0.444%');
  assert.equal(rows({ alpha: '0' })['Shift χ, exact for this model'], '0.000 MHz');
  assert.equal(rows({ delta: '1500' })['Shift χ, two-level formula'], '+6.667 MHz');
  for (const bad of [{ g: '0' }, { delta: '0' }, { alpha: '300' }] as Record<string, string>[]) assert.throws(() => rows(bad), InputError);
});

test('Given the default settings, then the guess answer is about −1.1 MHz', () => {
  assert.equal(guess.choices[guess.answer], 'About −1.1 MHz');
});
