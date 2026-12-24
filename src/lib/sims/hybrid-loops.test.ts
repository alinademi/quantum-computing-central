import test from 'node:test';
import assert from 'node:assert/strict';
import { rate, spread, noiseless, mathLab, guess } from './hybrid-loops.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

/** Chance of reading 1 after RY(angle) on |0⟩, from the state's own amplitude. */
const one = (angle: number) => Math.sin(angle / 2) ** 2;

/** Every shot of both circuits of every step, one by one, apart from the lab's own table. */
function walk(theta: number, shots: number, steps: number, chance: number, out: Map<string, number>) {
  if (!steps) { const key = theta.toFixed(9); out.set(key, (out.get(key) ?? 0) + chance); return; }
  for (let bits = 0; bits < 4 ** shots; bits++) {
    let weight = chance, plus = 0, minus = 0;
    for (let i = 0; i < 2 * shots; i++) {
      const bit = (bits >> i) & 1, p = one(theta + (i < shots ? 1 : -1) * Math.PI / 2);
      weight *= bit ? p : 1 - p;
      if (bit) i < shots ? plus++ : minus++;
    }
    const slope = ((1 - 2 * plus / shots) - (1 - 2 * minus / shots)) / 2;
    walk(theta - rate * slope, shots, steps - 1, weight, out);
  }
}

test('Given 1 or 2 shots and up to 3 steps, then the table equals counting every shot outcome', () => {
  for (const start of [0, 1, 2]) for (const shots of [1, 2]) for (const steps of [1, 2, 3]) {
    const brute = new Map<string, number>();
    walk(start, shots, steps, 1, brute);
    const table = new Map<string, number>();
    for (const { theta, chance } of spread(start, shots, steps)) table.set(theta.toFixed(9), (table.get(theta.toFixed(9)) ?? 0) + chance);
    for (const key of new Set([...brute.keys(), ...table.keys()]))
      assert.ok(Math.abs((brute.get(key) ?? 0) - (table.get(key) ?? 0)) < 1e-12, `${start} ${shots} ${steps} at ${key}`);
  }
});

test('Given any setting, then the chances add to 1', () => {
  for (const start of [0, 1, 2]) for (const shots of [1, 10, 100]) for (const steps of [1, 5]) {
    const total = spread(start, shots, steps).reduce((sum, x) => sum + x.chance, 0);
    assert.ok(Math.abs(total - 1) < 1e-10, `${start} ${shots} ${steps}: ${total}`);
  }
});

test('Given one step, then the average angle is the exact-gradient angle and the variance is rate² cos²θ / 2N', () => {
  for (const start of [0, 0.3, 1, 2]) for (const shots of [1, 10, 100]) {
    const all = spread(start, shots, 1);
    const mean = all.reduce((s, x) => s + x.chance * x.theta, 0);
    const variance = all.reduce((s, x) => s + x.chance * (x.theta - mean) ** 2, 0);
    assert.ok(Math.abs(mean - (start + rate * Math.sin(start))) < 1e-10);
    assert.ok(Math.abs(variance - rate ** 2 * Math.cos(start) ** 2 / (2 * shots)) < 1e-10);
  }
  assert.equal((1 + rate * Math.sin(1)).toFixed(3), '1.421');
  assert.equal((rate * Math.cos(1) / Math.sqrt(20)).toFixed(3), '0.060');
});

test('Given the start on top of the hill, then exact gradients never move and N shots move at once with chance 1 - C(2N,N)/4^N', () => {
  assert.equal(noiseless(0, 20), 0);
  for (const shots of [1, 10, 100]) {
    let same = 1;
    for (let i = 1; i <= shots; i++) same *= (2 * i - 1) / (2 * i); // C(2N,N)/4^N
    const still = spread(0, shots, 1).filter((x) => Math.abs(x.theta) < 1e-12).reduce((s, x) => s + x.chance, 0);
    assert.ok(Math.abs(still - same) < 1e-12, `${shots}`);
  }
});

const row = (values: Record<string, string>, start: string) => runMathLab(mathLab, values).find((x) => x.label.startsWith(start))!.value;

test('lab: the values the lesson states', () => {
  const at = (start: string, shots: string, steps: string) => ({ start, shots, steps });
  assert.equal(row(at('0', '10', '20'), 'Energy with exact gradients'), '1.000');
  assert.equal(row(at('0', '10', '20'), 'Average energy with shots'), '−0.982');
  assert.equal(row(at('0', '1', '10'), 'Chance the energy ends'), '64.7%');
  assert.equal(row(at('0', '100', '10'), 'Chance the energy ends'), '0.6%');
  assert.equal(row(at('0', '10', '1'), 'Chance the first step moves'), '82.4%');
  for (const [shots, steps, value] of [['1', '10', '−0.812'], ['100', '10', '0.290'], ['1', '20', '−0.925'], ['100', '20', '−0.967']])
    assert.equal(row(at('0', shots, steps), 'Average energy with shots'), value);
  assert.equal(row(at('1', '1', '20'), 'Average energy with shots'), '−0.927');
  assert.equal(row(at('1', '10', '20'), 'Average energy with shots'), '−0.992');
  assert.equal(row(at('1', '10', '1'), 'Energy with exact gradients'), '0.149');
  assert.equal(row(at('0', '1', '10'), 'Shots used'), '20');
  assert.equal(row(at('0', '100', '10'), 'Shots used'), '2,000');
  assert.equal(guess.choices[guess.answer], '82%');
});

test('lab: refused values', () => {
  const start = defaults(mathLab);
  for (const bad of [{ start: '3' }, { shots: '0' }, { shots: '1000' }, { steps: '2' }, { rate: '1' }] as Record<string, string>[])
    assert.throws(() => runMathLab(mathLab, { ...start, ...bad }), InputError);
});
