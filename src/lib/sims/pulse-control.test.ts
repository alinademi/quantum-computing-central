import test from 'node:test';
import assert from 'node:assert/strict';
import { samples, play, run, hamiltonian, gateError, mathLab, guess, DELTA, type Kind, type Sample } from './pulse-control.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Length, step, second signal, gate error, chance of level 2 and of level 1 from 0.
// Computed before the sim by a separate Python script with its own matrix exponential.
const EXPECTED: [number, number, Kind, number, number, number][] = [
  [6, 0.25, 'none', 1.685195e-02, 3.046693e-03, 9.762310e-01],
  [6, 0.25, 'half', 9.179260e-04, 7.839942e-04, 9.990098e-01],
  [6, 0.25, 'one', 1.517256e-02, 1.765044e-06, 9.772421e-01],
  [6, 0.25, 'recipe', 1.125318e-05, 4.538024e-06, 9.999854e-01],
  [6, 1, 'none', 1.382305e-02, 7.455000e-04, 9.796309e-01],
  [6, 1, 'half', 1.234949e-04, 8.819724e-07, 9.998152e-01],
  [6, 1, 'one', 1.496742e-02, 6.407046e-04, 9.778733e-01],
  [6, 1, 'recipe', 7.953115e-04, 7.918962e-04, 9.992032e-01],
  [10, 0.25, 'none', 5.342254e-03, 2.593782e-04, 9.921137e-01],
  [10, 0.25, 'half', 7.765728e-05, 6.010071e-05, 9.999137e-01],
  [10, 0.25, 'one', 5.259110e-03, 5.967382e-07, 9.921116e-01],
  [10, 0.25, 'recipe', 9.543956e-07, 6.306314e-07, 9.999989e-01],
  [10, 1, 'none', 5.024470e-03, 4.289059e-05, 9.924843e-01],
  [10, 1, 'half', 2.016966e-05, 3.437760e-06, 9.999715e-01],
  [10, 1, 'one', 5.262600e-03, 1.068769e-04, 9.921618e-01],
  [10, 1, 'recipe', 1.084138e-04, 1.082444e-04, 9.998915e-01],
  [20, 0.25, 'none', 1.297615e-03, 1.689922e-05, 9.980620e-01],
  [20, 0.25, 'half', 5.015514e-06, 3.933763e-06, 9.999944e-01],
  [20, 0.25, 'one', 1.291627e-03, 2.386499e-08, 9.980626e-01],
  [20, 0.25, 'recipe', 2.917873e-08, 2.404108e-08, 1.000000e+00],
  [20, 1, 'none', 1.277073e-03, 2.956538e-06, 9.980859e-01],
  [20, 1, 'half', 1.237281e-06, 1.687547e-07, 9.999982e-01],
  [20, 1, 'one', 1.291771e-03, 6.485666e-06, 9.980656e-01],
  [20, 1, 'recipe', 6.503379e-06, 6.500611e-06, 9.999935e-01],
];
const near = (got: number, want: number, rel: number, what: string) =>
  assert.ok(Math.abs(got - want) <= rel * Math.abs(want) + 1e-12, what + ': ' + got + ' against ' + want);

test('Given each lab setting, then gate error, leakage and flip chance match the independent values', () => {
  for (const [tg, dt, kind, error, leak, flip] of EXPECTED) {
    const r = run(tg, dt, kind), what = tg + ' ns, ' + dt + ', ' + kind;
    near(r.error, error, 1e-5, what + ' error');
    near(r.leak, leak, 1e-5, what + ' leak');
    near(r.flip, flip, 1e-6, what + ' flip');
  }
});

// A second integrator that shares no code with the sim: fourth-order Runge-Kutta on the Schroedinger
// equation, 2,000 small steps for every ns, with the Hamiltonian written out from eq. (3) in real numbers.
function rk4(list: Sample[], dt: number, start: number): number[] {
  const l = Math.SQRT2;
  // psi = [re0, im0, re1, im1, re2, im2]; d psi / dt = -i H psi.
  let psi = [0, 0, 0, 0, 0, 0];
  psi[2 * start] = 1;
  for (const { x, y, shift } of list) {
    const slope = ([a, b, c, d, e, f]: number[]) => {
      // H psi: <0|H|1> = (x - iy)/2 and <1|H|2> = l (x - iy)/2.
      const h0 = [(x * c + y * d) / 2, (x * d - y * c) / 2];
      const h1 = [(x * a - y * b) / 2 + shift * c + (l * (x * e + y * f)) / 2, (x * b + y * a) / 2 + shift * d + (l * (x * f - y * e)) / 2];
      const h2 = [(l * (x * c - y * d)) / 2 + (DELTA + 2 * shift) * e, (l * (x * d + y * c)) / 2 + (DELTA + 2 * shift) * f];
      return [h0[1], -h0[0], h1[1], -h1[0], h2[1], -h2[0]];
    };
    const steps = Math.round(dt * 2000), h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const k1 = slope(psi), k2 = slope(psi.map((v, j) => v + (h / 2) * k1[j]));
      const k3 = slope(psi.map((v, j) => v + (h / 2) * k2[j])), k4 = slope(psi.map((v, j) => v + h * k3[j]));
      psi = psi.map((v, j) => v + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
    }
  }
  return psi;
}

test('Given Runge-Kutta with 500 or more small steps per sample, then both end states agree to 1e-9', () => {
  for (const [tg, dt, kind] of EXPECTED.map(([t, s, k]) => [t, s, k] as const)) {
    const list = samples(tg, dt, kind), states = play(list, dt);
    for (const start of [0, 1]) {
      const other = rk4(list, dt, start);
      states[start].forEach((z, i) => assert.ok(Math.abs(z.re - other[2 * i]) < 1e-9 && Math.abs(z.im - other[2 * i + 1]) < 1e-9,
        tg + ' ' + dt + ' ' + kind + ': ' + z.re + ',' + z.im + ' against ' + other[2 * i] + ',' + other[2 * i + 1]));
      assert.ok(Math.abs(states[start].reduce((s, z) => s + z.re * z.re + z.im * z.im, 0) - 1) < 1e-10);
    }
  }
});

test('Given the upper level switched off, then the samples with area pi flip the qubit exactly', () => {
  for (const tg of [6, 20]) {
    const states = play(samples(tg, 0.25, 'none', 0), 0.25, 0);
    assert.ok(gateError(states) < 1e-10);
    assert.ok(Math.abs(samples(tg, 0.25, 'none').reduce((s, x) => s + x.x * 0.25, 0) - Math.PI) < 1e-12);
  }
});

test('Given a flat list and two levels only, then the chance of level 1 is sin^2 of half the area', () => {
  for (const area of [0.3, 1.5, Math.PI]) {
    const list = Array.from({ length: 24 }, () => ({ x: area / 6, y: 0, shift: 0 }));
    const [zero] = play(list, 0.25, 0);
    assert.ok(Math.abs(zero[1].re ** 2 + zero[1].im ** 2 - Math.sin(area / 2) ** 2) < 1e-10);
  }
});

test('Given the second signal, then it is Hermitian, odd in time and zero without a scale', () => {
  const list = samples(6, 0.25, 'one');
  for (let i = 0; i < list.length; i++) {
    assert.ok(Math.abs(list[i].y + list[list.length - 1 - i].y) < 1e-12);
    const h = hamiltonian(list[i]);
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) assert.ok(h[a][b].re === h[b][a].re && h[a][b].im === -h[b][a].im);
  }
  assert.ok(samples(6, 0.25, 'none').every((s) => s.y === 0 || Object.is(s.y, -0)));
  assert.ok(list[0].y > 0 && list.every((s) => s.shift === 0));
  assert.ok(samples(6, 0.25, 'recipe')[12].shift > 0);
  assert.throws(() => samples(6, 0.7, 'none'), RangeError);
});

test('Given the lab and the guess, then the start is the plain 6 ns pulse and scale 1 helps only a little', () => {
  assert.deepEqual(defaults(mathLab), { length: '6', second: 'none', step: '0.25' });
  const value = (second: string, label: string) => runMathLab(mathLab, { length: '6', second, step: '0.25' }).find((r) => r.label.startsWith(label))!.value;
  assert.equal(value('none', 'Gate error'), '1.7%');
  assert.equal(value('half', 'Gate error'), '0.092%');
  assert.equal(value('one', 'Gate error'), '1.5%');
  assert.equal(value('recipe', 'Gate error'), '0.0011%');
  assert.equal(value('none', 'Samples'), '24 of 0.25 ns each');
  assert.ok(run(6, 0.25, 'none').leak / run(6, 0.25, 'one').leak > 1000);
  assert.ok(run(6, 0.25, 'half').leak > run(6, 0.25, 'one').leak && run(6, 0.25, 'half').error < run(6, 0.25, 'one').error / 10);
  assert.equal(guess.choices[guess.answer], 'It falls only a little');
  assert.throws(() => runMathLab(mathLab, { length: '7', second: 'none', step: '1' }), InputError);
});

test('Given scale 1 plus only the frequency shift, then the 6 ns error falls from 1.5% to 0.05%', () => {
  const list = samples(6, 0.25, 'one').map((s) => ({ ...s, shift: -(s.x * s.x) / (2 * DELTA) }));
  // The separate Python script gives 5.109288e-4 for this list.
  near(gateError(play(list, 0.25)), 5.109288e-4, 1e-5, 'shift only');
});

test('Given 1 ns samples, then at 10 ns the recipe leaks more than the plain pulse and still errs less', () => {
  const plain = run(10, 1, 'none'), recipe = run(10, 1, 'recipe');
  assert.ok(recipe.leak > plain.leak && recipe.error < plain.error);
});

test('Given a chance just under 1, then the lab does not show it as 100%', () => {
  const rows = runMathLab(mathLab, { length: '20', second: 'recipe', step: '0.25' });
  assert.equal(rows.find((r) => r.label.startsWith('Chance of level 1'))!.value, '99.999997%');
});
