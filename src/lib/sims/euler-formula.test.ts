import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, polarProduct, toPolar, unitPolar, mathLab } from './euler-formula.ts';
import { defaults, runMathLab } from './math-lab.ts';
import { rng } from '../quantum.ts';

const z = (re: number, im: number) => ({ re: BigInt(re), im: BigInt(im) });
const close = (actual: number, expected: number, tolerance = 1e-8) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} != ${expected}`);

test('Worked example, zero, and nonunique or wrapped angles in the text', () => {
  const expected = polarProduct(z(0, 2), z(0, 1));
  close(expected.a.radius, 2); close(expected.b.radius, 1);
  close(expected.a.angle!, Math.PI / 2); close(expected.b.angle!, Math.PI / 2);
  close(expected.angleSum!, Math.PI); close(expected.p.radius, 2);
  close(expected.p.angle!, Math.PI);
  assert.deepEqual(expected.product, z(-2, 0));
  close(expected.reconstructed.re, -2); close(expected.reconstructed.im, 0);

  const wrapped = polarProduct(z(-1, 0), z(-1, 0));
  close(wrapped.angleSum!, 2 * Math.PI);
  close(wrapped.p.angle!, 0); assert.deepEqual(wrapped.product, z(1, 0));
  const zero = polarProduct(z(0, 0), z(-1, 0));
  assert.equal(zero.a.angle, null); assert.equal(zero.angleSum, null);
  assert.equal(zero.p.angle, null); assert.equal(zero.radiusProduct, 0);
  assert.deepEqual(zero.product, z(0, 0));
  assert.deepEqual(zero.reconstructed, { re: 0, im: 0 });
});

test('Euler formula against the absolutely convergent complex exponential series independently', () => {
  const random = rng(389);
  for (const theta of [0, Math.PI / 2, -Math.PI / 2, Math.PI, 2 * Math.PI,
      ...Array.from({ length: 200 }, () => (random() - 1 / 2) * 4 * Math.PI)]) {
    let re = 1, im = 0, sumRe = 1, sumIm = 0;
    for (let n = 1; n <= 60; n++) {
      [re, im] = [-im * theta / n, re * theta / n];
      sumRe += re; sumIm += im;
    }
    const unit = unitPolar(theta);
    close(unit.re, sumRe); close(unit.im, sumIm);
    close(unit.re ** 2 + unit.im ** 2, 1);
    const fullTurn = unitPolar(theta + 2 * Math.PI);
    close(fullTurn.re, unit.re); close(fullTurn.im, unit.im);
  }
});

test('Polar conversion and multiplication agree with exact products over varied inputs', () => {
  const random = rng(992);
  const sample = () => z(Math.floor(random() * 201) - 100, Math.floor(random() * 201) - 100);
  const pairs = [[z(100, 100), z(-100, 100)], [z(100, 0), z(0, -100)], [z(1, 0), z(0, 0)],
    ...Array.from({ length: 200 }, () => [sample(), sample()])];
  for (const [a, b] of pairs) {
    const r = polarProduct(a, b);
    if (r.a.angle !== null) {
      const u = unitPolar(r.a.angle);
      close(r.a.radius * u.re, Number(a.re));
      close(r.a.radius * u.im, Number(a.im));
      assert.ok(r.a.angle > -Math.PI && r.a.angle <= Math.PI);
    }
    close(r.radiusProduct, r.p.radius);
    close(r.reconstructed.re, Number(r.product.re));
    close(r.reconstructed.im, Number(r.product.im));
    if (r.angleSum !== null) {
      const sum = unitPolar(r.angleSum), p = unitPolar(r.p.angle!);
      close(sum.re, p.re); close(sum.im, p.im);
    }
  }
  assert.ok(toPolar(z(-100, 1)).angle! > 0 && toPolar(z(-100, -1)).angle! < 0);
});

test('Lab controls, exact and approximate outputs, and domain restrictions', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows.length, 11);
  assert.equal(rows[9].value, '-2');
  assert.ok(rows[8].value.startsWith('≈ '));
  assert.equal(runMathLab(mathLab,{z:'i',w:'i'})[9].value,'-1');
  assert.throws(()=>runMathLab(mathLab,{z:'1',w:'101i'}),/w:.*100/);
  assert.throws(()=>runMathLab(mathLab,{z:'1',w:'bad'}),/w:.*100/);
  assert.equal(runMathLab(mathLab, { z: '0,0', w: '2,3' })[5].value, 'No sum: a factor is zero');
  for (const invalid of ['', '1.2,3', '101,0', '-101,0', 'a,b'])
    assert.throws(() => runMathLab(mathLab, { z: invalid, w: '1,2' }), RangeError);
});

test('Each readout row shows its own quantity when the angle sum wraps', () => {
  // By hand: (-1 + 2i)(-3 + i) = 1 - 7i. Angles: independent 60-digit bisection, rounded to 10 places.
  const rows = runMathLab(mathLab, { z: '-1+2i', w: '-3+i' });
  assert.deepEqual(rows.slice(0, 10).map(row => [row.label, row.value]), [
    ['Modulus of z', '√(5)'], ['Principal angle of z', '≈ 2.0344439358 rad'],
    ['Modulus of w', '√(10)'], ['Principal angle of w', '≈ 2.8198420992 rad'],
    ['Multiply the moduli', '≈ 7.0710678119'], ['Add the angles', '≈ 4.854286035 rad'],
    ['Product modulus (exact)', '√(50)'], ['Product principal angle', '≈ -1.4288992722 rad'],
    ['Product from the polar formula', '≈ 1 - 7i'], ['Product from exact arithmetic', '1 - 7i'],
  ]);
});

test('The product of the moduli is right to the tenth decimal', () => {
  // floor(10^10 √n + 1/2) from separate exact integers, n = 12085 · 1717 and 6184 · 1.
  const shown = (z: string, w: string) => runMathLab(mathLab, { z, w })[4].value;
  assert.equal(shown('57+94i', '14-39i'), '≈ 4555.2107525338');
  assert.equal(shown('78+10i', '1'), '≈ 78.6384130053');
  assert.equal(shown('3+4i', '-100i'), '≈ 500');
});

// Expected rows and messages: a separate exact calculation, not this lab's code.
test('Every row, label and alternate text on uneven inputs', () => {
  const cases: [Record<string, string>, [string, string][]][] = [
    [{ z: '-3+4i', w: '2-5i' }, [
      ['Modulus of z', '5'],
      ['Principal angle of z', '≈ 2.2142974356 rad'],
      ['Modulus of w', '√(29)'],
      ['Principal angle of w', '≈ -1.1902899497 rad'],
      ['Multiply the moduli', '≈ 26.9258240357'],
      ['Add the angles', '≈ 1.0240074859 rad'],
      ['Product modulus (exact)', '√(725)'],
      ['Product principal angle', '≈ 1.0240074859 rad'],
      ['Product from the polar formula', '≈ 14 + 23i'],
      ['Product from exact arithmetic', '14 + 23i'],
      ['Numerical precision', 'Rounded to 10 decimal places; tested absolute tolerance 0.00000001 (runtime-dependent).'],
    ]],
    [{ z: '-1-2i', w: '3+i' }, [
      ['Modulus of z', '√(5)'],
      ['Principal angle of z', '≈ -2.0344439358 rad'],
      ['Modulus of w', '√(10)'],
      ['Principal angle of w', '≈ 0.3217505544 rad'],
      ['Multiply the moduli', '≈ 7.0710678119'],
      ['Add the angles', '≈ -1.7126933814 rad'],
      ['Product modulus (exact)', '√(50)'],
      ['Product principal angle', '≈ -1.7126933814 rad'],
      ['Product from the polar formula', '≈ -1 - 7i'],
      ['Product from exact arithmetic', '-1 - 7i'],
      ['Numerical precision', 'Rounded to 10 decimal places; tested absolute tolerance 0.00000001 (runtime-dependent).'],
    ]],
    [{ z: '-i', w: '-i' }, [
      ['Modulus of z', '1'],
      ['Principal angle of z', '≈ -1.5707963268 rad'],
      ['Modulus of w', '1'],
      ['Principal angle of w', '≈ -1.5707963268 rad'],
      ['Multiply the moduli', '≈ 1'],
      ['Add the angles', '≈ -3.1415926536 rad'],
      ['Product modulus (exact)', '1'],
      ['Product principal angle', '≈ 3.1415926536 rad'],
      ['Product from the polar formula', '≈ -1 + 0i'],
      ['Product from exact arithmetic', '-1'],
      ['Numerical precision', 'Rounded to 10 decimal places; tested absolute tolerance 0.00000001 (runtime-dependent).'],
    ]],
    [{ z: '0', w: '1-i' }, [
      ['Modulus of z', '0'],
      ['Principal angle of z', 'Undefined at zero'],
      ['Modulus of w', '√(2)'],
      ['Principal angle of w', '≈ -0.7853981634 rad'],
      ['Multiply the moduli', '≈ 0'],
      ['Add the angles', 'No sum: a factor is zero'],
      ['Product modulus (exact)', '0'],
      ['Product principal angle', 'Undefined at zero'],
      ['Product from the polar formula', '≈ 0 + 0i'],
      ['Product from exact arithmetic', '0'],
      ['Numerical precision', 'Rounded to 10 decimal places; tested absolute tolerance 0.00000001 (runtime-dependent).'],
    ]],
    [{ z: '1,5', w: '-100' }, [
      ['Modulus of z', '√(26)'],
      ['Principal angle of z', '≈ 1.3734007669 rad'],
      ['Modulus of w', '100'],
      ['Principal angle of w', '≈ 3.1415926536 rad'],
      ['Multiply the moduli', '≈ 509.9019513593'],
      ['Add the angles', '≈ 4.5149934205 rad'],
      ['Product modulus (exact)', '√(260000)'],
      ['Product principal angle', '≈ -1.7681918866 rad'],
      ['Product from the polar formula', '≈ -100 - 500i'],
      ['Product from exact arithmetic', '-100 - 500i'],
      ['Numerical precision', 'Rounded to 10 decimal places; tested absolute tolerance 0.00000001 (runtime-dependent).'],
    ]],
    [{ z: '3-i', w: '0' }, [
      ['Modulus of z', '√(10)'],
      ['Principal angle of z', '≈ -0.3217505544 rad'],
      ['Modulus of w', '0'],
      ['Principal angle of w', 'Undefined at zero'],
      ['Multiply the moduli', '≈ 0'],
      ['Add the angles', 'No sum: a factor is zero'],
      ['Product modulus (exact)', '0'],
      ['Product principal angle', 'Undefined at zero'],
      ['Product from the polar formula', '≈ 0 + 0i'],
      ['Product from exact arithmetic', '0'],
      ['Numerical precision', 'Rounded to 10 decimal places; tested absolute tolerance 0.00000001 (runtime-dependent).'],
    ]],
  ];
  for (const [input, rows] of cases) assert.deepEqual(runMathLab(mathLab, input).map(r => [r.label, r.value]), rows);
});

test('Each refused input gets its own message, with the true limit', () => {
  const cases: [Record<string, string>, string][] = [
    [{ z: '101', w: '1' }, 'z: use real and imaginary parts from -100 to 100.'],
    [{ z: '1-101i', w: '1' }, 'z: use real and imaginary parts from -100 to 100.'],
    [{ z: '1', w: '-101' }, 'w: use real and imaginary parts from -100 to 100.'],
  ];
  for (const [input, message] of cases) assert.throws(() => runMathLab(mathLab, input), { name: 'InputError', message });
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "-2");
});
