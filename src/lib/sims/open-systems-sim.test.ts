import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { evolve, slope, pulse, gate, average, density, idleError, mathLab, guess, NONE, type Drive, type Rho } from './open-systems-sim.ts';
import { defaults, runMathLab } from './math-lab.ts';

const near = (got: number, want: number, rel: number, what: string) =>
  assert.ok(Math.abs(got - want) <= rel * Math.abs(want) + 1e-12, `${what}: ${got} against ${want}`);

// The pulse control lesson plays the same model as a list of samples, and tests it against values computed by a
// separate script. This solver is fed the same samples and must give the same numbers.
function sampled(length: number, dt: number, recipe: boolean): Drive[] {
  const delta = -2 * Math.PI * 0.4, width = length / 2, floor = Math.exp(-0.5);
  const times = Array.from({ length: Math.round(length / dt) }, (_, k) => (k + 0.5) * dt);
  const bell = (t: number) => Math.exp(-((t - width) ** 2) / (2 * width * width));
  const height = Math.PI / (times.reduce((s, t) => s + bell(t) - floor, 0) * dt);
  return times.map((t) => {
    const e = height * (bell(t) - floor), rise = -height * bell(t) * (t - width) / (width * width);
    return recipe ? { x: e - (2 * e ** 3) / (8 * delta * delta), y: -rise / delta, shift: -(2 * e * e) / (4 * delta) } : { x: e, y: 0, shift: 0 };
  });
}

test('Given the same samples, then the error and the leakage are those of the pulse control lesson', () => {
  for (const [length, recipe, error, leak] of [
    [6, false, 1.685195e-2, 3.046693e-3], [6, true, 1.125318e-5, 4.538024e-6],
    [10, false, 5.342254e-3, 2.593782e-4], [10, true, 9.543956e-7, 6.306314e-7], [20, false, 1.297615e-3, 1.689922e-5],
  ] as const) {
    const list = sampled(length, 0.25, recipe);
    const r = average((start) => list.reduce((rho: Rho, d) => evolve(rho, 0.25, () => d, NONE, 0.01, 'rk4'), start));
    near(r.error, error, 1e-5, `${length} ns error`);
    // The lesson gives the leakage for one pulse from 0.
    near(list.reduce((rho: Rho, d) => evolve(rho, 0.25, () => d, NONE, 0.01, 'rk4'), density([1, 0], [0, 0]))[16], leak, 1e-5, `${length} ns leak`);
  }
});

test('Given a qubit left alone, then the solver matches the formula from T1 and T2', () => {
  for (const [time, t1, t2] of [[40, 20_000, 20_000], [200, 500, 300], [100, 100, 200]]) {
    const off = () => ({ x: 0, y: 0, shift: 0 });
    const r = average((start) => evolve(start, time, off, { t1, t2 }, 0.05, 'rk4'), 'stay');
    near(r.error, idleError(time, { t1, t2 }), 1e-9, `${time}, ${t1}, ${t2}`);
  }
  near(idleError(40, { t1: 20_000, t2: 20_000 }), 9.99e-4, 1e-3, 'the value on the page');
});

test('Given any density matrix, then the slope keeps the total chance', () => {
  const rho = density([0.6, 0], [0, 0.8]);
  const s = slope(rho, { x: 0.3, y: -0.2, shift: 0.1 }, { t1: 30, t2: 20 });
  assert.ok(Math.abs(s[0] + s[8] + s[16]) < 1e-15);
});

test('Given the fine solver, then a step half as long changes no gate error', () => {
  for (const length of [6, 20, 80]) for (const second of [false, true]) for (const t of [Infinity, 20_000]) {
    const a = gate(length, { second, t }), b = gate(length, { second, t, step: 0.025 });
    near(a.error, b.error, 0.01, `${length} ${second} ${t} error`);
    assert.ok(a.lowest > -1e-9 && Math.abs(a.total - 1) < 1e-12);
  }
});

test('Given the simplest rule, then the total stays 1 while a chance can be negative', () => {
  const r = gate(10, { second: true, solver: 'crude' });
  assert.ok(r.lowest < -0.001 && r.error < 0);
  assert.ok(Math.abs(r.total - 1) < 1e-9);
});

test('Given the numbers on the page, then the solver gives them', () => {
  const percent = (x: { error: number }) => Number((100 * x.error).toPrecision(3));
  const slow = { second: false, t: 20_000 };
  assert.deepEqual([20, 40, 80].map((l) => percent(gate(l, slow))), [0.18, 0.132, 0.208]);
  assert.deepEqual([40, 80].map((l) => percent(gate(l, { second: false }))), [0.0322, 0.00803]);
  assert.equal(percent(gate(20, { t: 20_000 })), 0.0502);
  assert.equal(percent(gate(10, { solver: 'crude' })), -0.212);
});

test('the lab: every setting gives numbers, and says which rule made them', () => {
  const rows = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, { ...defaults(mathLab), ...v }).map((r) => [r.label, r.value]));
  assert.equal(rows({})['Gate error'], '0.132%');
  assert.equal(rows({ length: '80' })['Gate error'], '0.208%');
  assert.match(rows({ second: 'on', solver: 'crude', length: '10', decay: 'none' })['Is any chance below zero?'], /^Yes, −0\.311%/);
  assert.equal(rows({})['Is any chance below zero?'], 'No');
  for (const c of mathLab.controls) for (const o of c.options!) assert.ok(runMathLab(mathLab, { ...defaults(mathLab), [c.key]: o.value }).every((r) => !/NaN|Infinity|undefined/.test(r.value)), c.key + o.value);
});

test('Given the guess, then a longer plain pulse with decay has a larger error', () => {
  assert.ok(gate(80, { second: false, t: 20_000 }).error > gate(40, { second: false, t: 20_000 }).error);
  assert.equal(guess.choices[guess.answer], 'It goes up');
});

test('Given the page, then the sources, the archived library and the model are said', () => {
  const page = readFileSync(new URL('../../content/stops/open-systems-sim.mdx', import.meta.url), 'utf8');
  for (const text of ['Physics Reports', 'archived', '24 December 2026', 'Qiskit Dynamics', 'QuTiP', 'called leakage', 'T_1 = T_2', 'max_step', '500']) assert.ok(page.includes(text), text);
});

test('the smooth pulse has area π', () => {
  const d = pulse(40, false), n = 4000;
  near(Array.from({ length: n }, (_, i) => d(((i + 0.5) * 40) / n).x).reduce((a, b) => a + b, 0) * (40 / n), Math.PI, 1e-6, 'area');
});
