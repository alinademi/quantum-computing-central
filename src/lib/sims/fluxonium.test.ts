import test from 'node:test';
import assert from 'node:assert/strict';
import { levels, excitedShare, mathLab, guess, DEVICES } from './fluxonium.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, tol: number) => assert.ok(Math.abs(got - want) <= tol, `${got} is not ${want} within ${tol}`);
const somoroff = { ec: 1.08, el: 0.64, ej: 5.57 };
const steps = (d: { ec: number; el: number; ej: number }, flux: number) => {
  const [a, b, c] = levels(d.ec, d.el, d.ej, flux);
  return [b - a, c - b];
};

// Worked out separately in another language, in a basis of 60 oscillator states, not on a grid.
const REFERENCE = [
  [somoroff, 0.5, 0.16144, 4.87413],
  [somoroff, 0.25, 5.24933, 0.88682],
  [somoroff, 0, 6.17423, 3.94509],
  [{ ec: 2.5, el: 0.52, ej: 9.0 }, 0.5, 0.36338, 9.09045],
  [{ ec: 2.5, el: 0.52, ej: 9.0 }, 0, 9.05927, 0.25511],
] as const;

test('Given a flux setting, then the grid and the oscillator basis agree to 1 MHz', () => {
  for (const [d, flux, f01, f12] of REFERENCE) {
    const [a, b] = steps(d, flux);
    near(a, f01, 0.001);
    near(b, f12, 0.001);
  }
});

test('Given no junction, then every step is sqrt(8 E_C E_L)', () => {
  const [a, b] = steps({ ...somoroff, ej: 0 }, 0.3);
  near(a, Math.sqrt(8 * 1.08 * 0.64), 0.001);
  near(b, a, 0.001);
});

test('Given fluxes mirrored about one half, then the levels match and are flat at one half', () => {
  for (const d of [0.01, 0.1, 0.3]) near(steps(somoroff, 0.5 + d)[0], steps(somoroff, 0.5 - d)[0], 1e-9);
  const slope = (at: number) => (steps(somoroff, at + 0.001)[0] - steps(somoroff, at - 0.001)[0]) / 0.002;
  near(slope(0.5), 0, 0.001);
  assert.ok(Math.abs(slope(0.4)) > 1);
});

// The authors fitted the three energies to this device's spectrum, so this checks the code only.
test('Given the fitted energies, then the first step matches the reported 163 MHz within 3 MHz', () => {
  near(steps(somoroff, 0.5)[0], 0.163, 0.003);
});

test('Given 25 mK, then a 161 MHz qubit left alone is excited about 42% of the time', () => {
  near(excitedShare(0.16144, 0.025), 0.423, 0.0005);
  assert.ok(excitedShare(5, 0.025) < 1e-4);
});

const rows = (settings: Record<string, string>) =>
  Object.fromEntries(runMathLab(mathLab, { ...defaults(mathLab), ...settings }).map((r) => [r.label, r.value]));

test('Given lab settings, then the rows report them', () => {
  assert.deepEqual(defaults(mathLab), { device: 'somoroff', flux: '0.5' });
  assert.deepEqual(DEVICES.map((d) => d.id), ['somoroff', 'manucharyan']);
  const a = rows({});
  assert.equal(a['Step from level 0 to 1'], '0.161 GHz');
  assert.equal(a['Step from level 1 to 2'], '4.87 GHz');
  assert.equal(a['Anharmonicity (second step minus first)'], '+4.71 GHz');
  assert.equal(a['Second step divided by first'], '30.2');
  assert.equal(a['Excited share if left alone at 25 mK'], '42.3%');
  const b = rows({ flux: '0' });
  assert.equal(b['Anharmonicity (second step minus first)'], '−2.23 GHz');
  assert.equal(rows({ device: 'manucharyan' })['Step from level 0 to 1'], '0.363 GHz');
  for (const bad of [{ device: 'x' }, { flux: '0.6' }] as Record<string, string>[]) assert.throws(() => rows(bad), InputError);
});

test('Given half flux on the default device, then the guess answer is about 30 times', () => {
  assert.equal(guess.choices[guess.answer], 'About 30 times');
});
