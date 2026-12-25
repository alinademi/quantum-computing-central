import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults, type Step, type Values } from './gate-lab.ts';
import { lab, guess } from './qsvt.ts';

// Expected values: a separate calculation, not this lab's code.
const near = (got: { re: number; im: number }[], want: number[][]) => { assert.equal(got.length, want.length); got.forEach((z, i) => assert.ok(Math.hypot(z.re - want[i][0], z.im - want[i][1]) < 1e-12, `${i}: ${z.re} ${z.im}`)); };
const shown = (s: Step) => (s.rows ?? []).map(r => [r.label, r.value]);
const cases: [Values, number[][][], string[][], string[][]][] = [
  [{ a: "0.25", b: "0.75", phi: "0.3", input: "+" }, [[[0.7071067811865476, 0.0], [0.7071067811865476, 0.0], [0.0, 0.0], [0.0, 0.0]], [[0.1767766952966369, 0.0], [0.5303300858899107, 0.0], [-0.6846531968814578, 0.0], [-0.4677071733467427, 0.0]], [[0.16888122744391612, -0.052241085526970786], [0.5066436823317484, -0.15672325658091235], [-0.6540741813773542, -0.20232885423375518], [-0.4468177289239384, -0.13821692052442036]], [[-0.5910842960537066, -0.20896434210788317], [0.08444061372195805, -0.20896434210788314], [-0.3270370906886771, 0.0], [-0.6702265933859076, 0.0]], [[-0.46442337547076945, -0.05224108552697079], [-0.3799827617488113, -0.15672325658091235], [0.49055563603301583, 0.2023288542337552], [-0.558522161154923, 0.13821692052442036]]], [["Matrix row 0", "0.25  0  0.968246  0"], ["Matrix row 1", "0  0.75  0  0.661438"], ["Matrix row 2", "-0.968246  0  0.25  0"], ["Matrix row 3", "0  -0.661438  0  0.75"]], [["First transformed entry", "-0.656794 − 0.0738801i"], ["Second transformed entry", "-0.537377 − 0.22164i"], ["Signal uses", "3"], ["Intermediate phase (radians)", "0.3"], ["Helper 0 probability", "0.387367"], ["Helper 0, data 0 amplitude", "-0.464423 − 0.0522411i"], ["Helper 0, data 1 amplitude", "-0.379983 − 0.156723i"]]],
  [{ a: "0.75", b: "0.5", phi: "0.7853981633974483", input: "+" }, [[[0.7071067811865476, 0.0], [0.7071067811865476, 0.0], [0.0, 0.0], [0.0, 0.0]], [[0.5303300858899107, 0.0], [0.3535533905932738, 0.0], [-0.4677071733467427, 0.0], [-0.6123724356957946, 0.0]], [[0.37500000000000006, -0.375], [0.25000000000000006, -0.25], [-0.3307189138830739, -0.33071891388307384], [-0.4330127018922194, -0.4330127018922193]], [[0.0625, -0.5], [-0.25, -0.49999999999999994], [-0.4960783708246108, 0.0], [-0.4330127018922194, 0.0]], [[-0.28125000000000006, -0.375], [-0.5, -0.24999999999999997], [-0.4133986423538423, 0.33071891388307384], [-5.551115123125783e-17, 0.43301270189221924]]], [["Matrix row 0", "0.75  0  0.661438  0"], ["Matrix row 1", "0  0.5  0  0.866025"], ["Matrix row 2", "-0.661438  0  0.75  0"], ["Matrix row 3", "0  -0.866025  0  0.5"]], [["First transformed entry", "-0.397748 − 0.53033i"], ["Second transformed entry", "-0.707107 − 0.353553i"], ["Signal uses", "3"], ["Intermediate phase (radians)", "0.785398"], ["Helper 0 probability", "0.532227"], ["Helper 0, data 0 amplitude", "-0.28125 − 0.375i"], ["Helper 0, data 1 amplitude", "-0.5 − 0.25i"]]],
  [{ a: "0.5", b: "1", phi: "1.5707963267948966", input: "1" }, [[[0.0, 0.0], [1.0, 0.0], [0.0, 0.0], [0.0, 0.0]], [[0.0, 0.0], [1.0, 0.0], [0.0, 0.0], [0.0, 0.0]], [[0.0, 0.0], [6.123233995736766e-17, -1.0], [0.0, 0.0], [0.0, 0.0]], [[0.0, 0.0], [6.123233995736766e-17, -1.0], [0.0, 0.0], [0.0, 0.0]], [[0.0, 0.0], [6.123233995736766e-17, -1.0], [0.0, 0.0], [0.0, 0.0]]], [["Matrix row 0", "0.5  0  0.866025  0"], ["Matrix row 1", "0  1  0  0"], ["Matrix row 2", "-0.866025  0  0.5  0"], ["Matrix row 3", "0  0  0  1"]], [["First transformed entry", "-0.5i"], ["Second transformed entry", "-1i"], ["Signal uses", "3"], ["Intermediate phase (radians)", "1.5708"], ["Helper 0 probability", "1"], ["Helper 0, data 0 amplitude", "0"], ["Helper 0, data 1 amplitude", "-1i"]]],
  [{ a: "0", b: "0.75", phi: "0", input: "0" }, [[[1.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0]], [[0.0, 0.0], [0.0, 0.0], [-1.0, 0.0], [0.0, 0.0]], [[0.0, 0.0], [0.0, 0.0], [-1.0, 0.0], [0.0, 0.0]], [[-1.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0]], [[0.0, 0.0], [0.0, 0.0], [1.0, 0.0], [0.0, 0.0]]], [["Matrix row 0", "0  0  1  0"], ["Matrix row 1", "0  0.75  0  0.661438"], ["Matrix row 2", "-1  0  0  0"], ["Matrix row 3", "0  -0.661438  0  0.75"]], [["First transformed entry", "0"], ["Second transformed entry", "-0.5625"], ["Signal uses", "3"], ["Intermediate phase (radians)", "0"], ["Helper 0 probability", "0"], ["Helper 0, data 0 amplitude", "0"], ["Helper 0, data 1 amplitude", "0"]]],
  [{ a: "1", b: "0.5", phi: "0.3", input: "+" }, [[[0.7071067811865476, 0.0], [0.7071067811865476, 0.0], [0.0, 0.0], [0.0, 0.0]], [[0.7071067811865476, 0.0], [0.3535533905932738, 0.0], [0.0, 0.0], [-0.6123724356957946, 0.0]], [[0.6755249097756645, -0.20896434210788314], [0.33776245488783224, -0.10448217105394157], [0.0, 0.0], [-0.5850217327549163, -0.18096842875052907]], [[0.6755249097756645, -0.20896434210788314], [-0.3377624548878322, -0.20896434210788314], [0.0, 0.0], [-0.5850217327549163, 0.0]], [[0.6755249097756645, -0.20896434210788314], [-0.6755249097756644, -0.10448217105394157], [0.0, 0.0], [-5.551115123125783e-17, 0.18096842875052907]]], [["Matrix row 0", "1  0  0  0"], ["Matrix row 1", "0  0.5  0  0.866025"], ["Matrix row 2", "0  0  1  0"], ["Matrix row 3", "0  -0.866025  0  0.5"]], [["First transformed entry", "0.955336 − 0.29552i"], ["Second transformed entry", "-0.955336 − 0.14776i"], ["Signal uses", "3"], ["Intermediate phase (radians)", "0.3"], ["Helper 0 probability", "0.96725"], ["Helper 0, data 0 amplitude", "0.675525 − 0.208964i"], ["Helper 0, data 1 amplitude", "-0.675525 − 0.104482i"]]],
  [{ a: "0.25", b: "0", phi: "0.7853981633974483", input: "1" }, [[[0.0, 0.0], [1.0, 0.0], [0.0, 0.0], [0.0, 0.0]], [[0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [-1.0, 0.0]], [[0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [-0.7071067811865476, -0.7071067811865475]], [[0.0, 0.0], [-0.7071067811865476, -0.7071067811865475], [0.0, 0.0], [0.0, 0.0]], [[0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.7071067811865476, 0.7071067811865475]]], [["Matrix row 0", "0.25  0  0.968246  0"], ["Matrix row 1", "0  0  0  1"], ["Matrix row 2", "-0.968246  0  0.25  0"], ["Matrix row 3", "0  -1  0  0"]], [["First transformed entry", "-0.486136 − 0.176777i"], ["Second transformed entry", "0"], ["Signal uses", "3"], ["Intermediate phase (radians)", "0.785398"], ["Helper 0 probability", "0"], ["Helper 0, data 0 amplitude", "0"], ["Helper 0, data 1 amplitude", "0"]]],
];
// diag(e^(−iφ), e^(iφ)) at each phase of the menu.
const phase = new Map<string, string[][]>([
  ["0", [["Matrix row 0", "1  0"], ["Matrix row 1", "0  1"]]],
  ["0.3", [["Matrix row 0", "0.955336 − 0.29552i  0"], ["Matrix row 1", "0  0.955336 + 0.29552i"]]],
  ["0.7853981633974483", [["Matrix row 0", "0.707107 − 0.707107i  0"], ["Matrix row 1", "0  0.707107 + 0.707107i"]]],
  ["1.5707963267948966", [["Matrix row 0", "-1i  0"], ["Matrix row 1", "0  1i"]]],
]);
test('Every step, state and row on uneven settings', () => {
  for (const [v, states, walk, end] of cases) {
    const steps = lab.run(v);
    assert.deepEqual(steps.map(s => s.title), ['Start state', 'Signal walk on q0, q1', 'Helper Z phase on q0', 'Signal walk on q0, q1', 'Signal walk on q0, q1']);
    steps.forEach((s, i) => near(s.state!, states[i]));
    for (const i of [1, 3]) assert.deepEqual(shown(steps[i]), walk);
    assert.deepEqual(shown(steps[2]), phase.get(v.phi));
    assert.deepEqual(shown(steps[4]), end);
  }
});

test('A setting outside the menu is refused, one field at a time', () => {
  for (const bad of [{ a: '0.3' }, { b: '0.25' }, { phi: '0.4' }] as Values[]) assert.throws(() => lab.run({ ...defaults(lab), ...bad }), /invalid singular-value menu/);
});

test('The guess answer is minus one: 4(1/2)^3 - 3(1/2)', () => assert.equal(guess.choices[guess.answer], '−1'));

test('Each phase option names its own angle', () => {
  assert.deepEqual(lab.controls[3].options.map(o => [Number(o.value), o.label]), [[0, '0'], [0.3, '0.3'], [Math.PI / 4, 'π/4'], [Math.PI / 2, 'π/2']]);
});
