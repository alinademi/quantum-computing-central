import test from 'node:test';
import assert from 'node:assert/strict';
import { type Values } from './gate-lab.ts';
import { count, crossing, lab } from './jones-polynomial.ts';

// Sign from the drawing alone: both strands run down the braid. The screen y axis grows downward.
const down = ([x1, y1, x2, y2]: readonly number[]) => { const s = Math.sign(y2 - y1); return [s * (x2 - x1), -s * (y2 - y1)]; };

test('Given the drawn crossing, When both strands run the same way along the braid, Then its sign is positive', () => {
  const [ox, oy] = down(crossing.over), [ux, uy] = down(crossing.under);
  assert.ok(ox * uy - oy * ux > 0, 'over strand turned counterclockwise must reach the under strand');
});

test('Given a two-component link, When A turns by 90 degrees, Then t is the same but the root and the value change sign', () => {
  const read = (phi: string) => Object.fromEntries(lab.run({ n: '2', phi }).flatMap(s => s.rows ?? []).map(r => [r.label, r.value]));
  const a = read('0'), b = read('90');
  assert.deepEqual([a['t = A⁻⁴'], a['√t used = A⁻²'], a['Jones value']], ['1', '1', '-2']);
  assert.deepEqual([b['t = A⁻⁴'], b['√t used = A⁻²'], b['Jones value']], ['1', '-1', '2']);
});

test('count: one crossing is singular', () => {
  assert.equal(count(1), '1 crossing');
  assert.equal(count(1, 'positive '), '1 positive crossing');
  assert.equal(count(3, 'positive '), '3 positive crossings');
});

// Expected values: a separate calculation, not this lab's code.
const cases: [Values, string[][], string[][]][] = [
  [{ n: "3", phi: "15" }, [["Coefficient of I", "0.707107 + 0.707107i"], ["Coefficient of e", "0"], ["Loop factor", "-1.73205"]], [["Closure type", "knot"], ["Bracket", "-1.22474 − 1.22474i"], ["t = A⁻⁴", "0.5 − 0.866025i"], ["√t used = A⁻²", "0.866025 − 0.5i"], ["Jones value", "-1.73205i"], ["Magnitude", "1.73205"]]],
  [{ n: "2", phi: "72" }, [["Coefficient of I", "-0.809017 + 0.587785i"], ["Coefficient of e", "0.690983 − 0.951057i"], ["Loop factor", "1.61803"]], [["Closure type", "two-component link"], ["Bracket", "-0.618034"], ["t = A⁻⁴", "0.309017 + 0.951057i"], ["√t used = A⁻²", "-0.809017 − 0.587785i"], ["Jones value", "-0.190983 + 0.587785i"], ["Magnitude", "0.618034"]]],
  [{ n: "4", phi: "30" }, [["Coefficient of I", "-0.5 + 0.866025i"], ["Coefficient of e", "-1.5 + 0.866025i"], ["Loop factor", "-1"]], [["Closure type", "two-component link"], ["Bracket", "-1"], ["t = A⁻⁴", "-0.5 − 0.866025i"], ["√t used = A⁻²", "0.5 − 0.866025i"], ["Jones value", "-1"], ["Magnitude", "1"]]],
  [{ n: "5", phi: "72" }, [["Coefficient of I", "1"], ["Coefficient of e", "-1.23607"], ["Loop factor", "1.61803"]], [["Closure type", "knot"], ["Bracket", "0.381966"], ["t = A⁻⁴", "0.309017 + 0.951057i"], ["√t used = A⁻²", "-0.809017 − 0.587785i"], ["Jones value", "-0.381966"], ["Magnitude", "0.381966"]]],
  [{ n: "1", phi: "60" }, [["Coefficient of I", "0.5 + 0.866025i"], ["Coefficient of e", "0.5 − 0.866025i"], ["Loop factor", "1"]], [["Closure type", "knot"], ["Bracket", "1"], ["t = A⁻⁴", "-0.5 + 0.866025i"], ["√t used = A⁻²", "-0.5 − 0.866025i"], ["Jones value", "1"], ["Magnitude", "1"]]],
  [{ n: "3", phi: "45" }, [["Coefficient of I", "-0.707107 + 0.707107i"], ["Coefficient of e", "2.12132 + 2.12132i"], ["Loop factor", "0"]], [["Closure type", "knot"], ["Bracket", "2.12132 + 2.12132i"], ["t = A⁻⁴", "-1"], ["√t used = A⁻²", "-1i"], ["Jones value", "-3"], ["Magnitude", "3"]]],
];
test('Every row of both steps on uneven settings, knots and links', () => {
  for (const [v, algebra, closure] of cases) {
    const steps = lab.run(v);
    assert.deepEqual(steps.map(s => s.title), ['Braid algebra', 'Trace closure']);
    assert.deepEqual(steps.map(s => s.rows!.map(r => [r.label, r.value])), [algebra, closure]);
  }
});
