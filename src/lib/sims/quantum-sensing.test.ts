import test from 'node:test';
import assert from 'node:assert/strict';
import { c, H, P, Z, apply1, basis, abs2 } from '../quantum.ts';
import { chance, error, bestWait, mathLab, guess } from './quantum-sensing.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance * Math.max(1, Math.abs(b)), `${a} != ${b}`);
const row = (values: Record<string, string>, start: string) => runMathLab(mathLab, { ...defaults(mathLab), ...values }).find((x) => x.label.startsWith(start))!.value;
const US = 1e-6;
/** Built from gates: H, the phase of the wait (set a quarter turn off), a phase flip with chance (1 − keep)/2 for dephasing, H, read 1. */
function circuit(t: number, T2: number, df: number): number {
  const flip = (1 - Math.exp(-t / T2)) / 2;
  const waited = apply1(apply1(basis(1, 0), H, 0), P(2 * Math.PI * df * t * US + Math.PI / 2), 0);
  const read = (s: typeof waited) => abs2(apply1(s, H, 0)[1]);
  return (1 - flip) * read(waited) + flip * read(apply1(waited, Z, 0));
}
/** Error of the frequency from the binomial spread of the share of 1s and a numeric slope of the circuit. */
function fromCircuit(t: number, T2: number, total: number): number {
  const p = circuit(t, T2, 0), slope = (circuit(t, T2, 0.01) - circuit(t, T2, -0.01)) / 0.02;
  return Math.sqrt((p * (1 - p)) / (total / t)) / slope;
}

test('Given a wait, a noise time and an offset, then the chance of 1 is the one the gates give', () => {
  for (const t of [1, 10, 100, 1000]) for (const T2 of [Infinity, 1000, 20]) for (const df of [0, 100, -70]) near(chance(t, T2, df), circuit(t, T2, df));
  near(chance(100, Infinity, 0), 0.5);
  near(chance(100, Infinity, 100), (1 + Math.sin(2 * Math.PI * 0.01)) / 2);
});

test('Given the steepest point, then the error is the binomial spread over the slope', () => {
  for (const t of [1, 50, 500]) for (const T2 of [Infinity, 100]) for (const total of [1e4, 1e6]) near(error(t, T2, total), fromCircuit(t, T2, total), 1e-5);
});

test('Given dephasing and a fixed total time, then a grid search finds the best wait at half the noise time', () => {
  for (const T2 of [1000, 100, 20]) for (const total of [1e4, 1e6]) {
    let best = 0, low = Infinity;
    for (let k = 1; k <= 20000; k++) { const t = k * T2 / 4000, e = fromCircuit(t, T2, total); if (e < low) { low = e; best = t; } }
    near(best, T2 / 2, 1e-3);
    near(bestWait(T2, total), T2 / 2);
    near(error(T2 / 2, T2, total), Math.sqrt((2 * Math.E) / (T2 * US * total * US)) / (2 * Math.PI));
  }
});

test('Given no noise, then every longer wait is better, so the best wait is the whole total time', () => {
  for (const total of [1e4, 1e6]) {
    for (let t = total / 1000; t < total; t += total / 1000) assert.ok(error(t + total / 1000, Infinity, total) < error(t, Infinity, total));
    assert.equal(bestWait(Infinity, total), total);
    assert.ok(Number.isFinite(error(total, Infinity, total)));
  }
});

test('the lab: every setting runs and shows finite numbers', () => {
  const [wait, noise, total] = mathLab.controls;
  let count = 0;
  for (const w of wait.options!) for (const n of noise.options!) for (const s of total.options!) {
    const rows = runMathLab(mathLab, { wait: w.value, noise: n.value, total: s.value });
    assert.ok(rows.every((x) => !/NaN|Infinity|∞|undefined/.test(x.value)), JSON.stringify(rows));
    assert.ok(Number.isInteger(Number(s.value) / Number(w.value)));
    count++;
  }
  assert.equal(count, 80);
  assert.equal(row({}, 'Tries'), '1,000');
  assert.equal(row({ wait: '100', noise: 'none' }, 'Chance'), '53.1%');
  assert.equal(row({ wait: '1000', noise: 'none' }, 'Chance'), '79.4%');
  assert.equal(row({ wait: '50', noise: '100' }, 'Typical error'), '371 Hz');
  assert.equal(row({ wait: '200', noise: '100' }, 'Typical error'), '832 Hz');
  assert.equal(row({ noise: '100' }, 'Best wait'), '50 µs');
  assert.equal(row({ noise: 'none', total: '10000' }, 'Best wait'), 'the whole total time, 10 ms: one single try, so the error formula is only a rough guide there');
  assert.equal(row({ wait: '1000' }, 'You must already know'), '±250 Hz');
});

test('Given an error larger than the range you must already know, then the lab says the result adds nothing', () => {
  const [wait, noise, total] = mathLab.controls, washed: string[] = [];
  for (const n of noise.options!) for (const s of total.options!) for (const w of wait.options!) {
    const t = Number(w.value), T2 = n.value === 'none' ? Infinity : Number(n.value), range = 1 / (4 * t * US);
    const text = row({ wait: w.value, noise: n.value, total: s.value }, 'Typical error');
    const beyond = fromCircuit(t, T2, Number(s.value)) > range * (1 + 1e-6);
    if (beyond) { washed.push(`T2 ${n.value}, wait ${w.value}, total ${s.value}`); assert.equal(text, 'too large to use: noise has washed the swing out, so the result adds nothing to what you had to know already'); }
    else assert.match(text, /^[\d,.]+ Hz$/);
  }
  assert.deepEqual(washed, ['T2 100, wait 500, total 10000', 'T2 100, wait 1000, total 10000', 'T2 100, wait 500, total 1000000', 'T2 100, wait 1000, total 1000000',
    'T2 20, wait 100, total 10000', 'T2 20, wait 200, total 10000', 'T2 20, wait 500, total 10000', 'T2 20, wait 1000, total 10000',
    'T2 20, wait 200, total 1000000', 'T2 20, wait 500, total 1000000', 'T2 20, wait 1000, total 1000000']);
  assert.equal(row({ wait: '1000', noise: '20' }, 'Swing left'), 'under 0.1%');
});

test('Guess and input errors', () => {
  assert.equal(guess.answer, 2);
  assert.equal(guess.choices[guess.answer], 'No: about 2 times worse');
  near(fromCircuit(200, 100, 1e4) / fromCircuit(50, 100, 1e4), Math.exp(1.5) / 2, 1e-5);
  for (const t of [50, 200]) assert.ok(fromCircuit(t, 100, 1e4) < 1 / (4 * t * US));
  const wrong: Record<string, string>[] = [{ wait: '3' }, { noise: '7' }, { total: '1' }];
  for (const bad of wrong) assert.throws(() => row(bad, 'Tries'), InputError);
});
