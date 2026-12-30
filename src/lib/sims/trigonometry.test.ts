import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, angleDetails, mathLab } from './trigonometry.ts';
import { defaults, runMathLab } from './math-lab.ts';
import { rng } from '../quantum.ts';

const close = (actual: number, expected: number, tolerance = 1e-9) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} != ${expected}`);

test('Text example: a quarter turn is π/2 radians, with point (0,1), and its half has equal coordinates', () => {
  const a = angleDetails('90', 'degrees');
  close(a.theta, Math.PI / 2);
  close(a.cos, 0); close(a.sin, 1);
  close(a.halfCos, Math.SQRT1_2); close(a.halfSin, Math.SQRT1_2);
  close(a.cosSquared, 1 / 2); close(a.sinSquared, 1 / 2);
  close(angleDetails(String(Math.PI / 2), 'radians').degrees, 90);
  // Myth and negative-angle case: same point at a full turn, but different half angle.
  const turn = angleDetails('360', 'degrees');
  close(turn.theta, 2 * Math.PI); close(turn.cos, 1); close(turn.sin, 0);
  close(turn.halfCos, -1); close(Math.sqrt(turn.cosSquared), 1);
  const negative = angleDetails('-90', 'degrees');
  close(negative.theta, -Math.PI / 2); close(negative.cos, 0); close(negative.sin, -1);
  const zero = angleDetails('0', 'radians');
  close(zero.cos, 1); close(zero.sin, 0); close(zero.halfCos, 1); close(zero.halfSin, 0);
});

test('Unit norm, half-angle formulas and unit conversions hold for positive and negative angles', () => {
  const random = rng(410);
  for (let k = 0; k < 200; ++k) {
    const degrees = (random() - 1 / 2) * 1440;
    const a = angleDetails(degrees.toFixed(12), 'degrees');
    const b = angleDetails(a.theta.toFixed(12), 'radians');
    close(a.degrees, b.degrees);
    close(a.cos ** 2 + a.sin ** 2, 1);
    close(a.halfCos ** 2, a.cosSquared);
    close(a.halfSin ** 2, a.sinSquared);
    close(a.cos, a.halfCos ** 2 - a.halfSin ** 2);
    close(Math.cos(a.theta + 2 * Math.PI), a.cos);
    close(Math.sin(a.theta + 2 * Math.PI), a.sin);
    close(Math.cos(a.theta / 2 + Math.PI), -a.halfCos);
    close(Math.sin(a.theta / 2 + Math.PI), -a.halfSin);
    close(a.sin, 2 * a.halfSin * a.halfCos);
  }
});

test('All controls, boundaries, output labels and bad inputs', () => {
  for (const unit of ['degrees', 'radians']) {
    const max = unit === 'degrees' ? 720 : 4 * Math.PI;
    for (const input of [-max, -1, 0, .25, max])
      assert.equal(runMathLab(mathLab, { angle: String(input), unit }).length, 9);
  }
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.ok(rows.slice(0, -1).every(row => row.value.startsWith('≈')));
  for (const bad of ['', 'abc', 'Infinity', 'NaN', '720.01', '-721', '0x10'])
    assert.throws(() => angleDetails(bad, 'degrees'), RangeError);
  close(angleDetails('π/2','radians').sin,1);
  close(angleDetails('-3*pi/2','radians').sin,1);
  close(angleDetails('4π','radians').theta,4*Math.PI);
  for(const bad of ['π/0','5π','π+1','*π']) assert.throws(()=>angleDetails(bad,'radians'),RangeError);
  assert.throws(()=>angleDetails('π','degrees'),RangeError);
  assert.throws(() => angleDetails('13', 'radians'), RangeError);
  assert.throws(() => angleDetails('1', 'turns'), RangeError);
});

test('Pi tokens cannot merge digits; exact decimal and rational bounds precede rounding', () => {
  for (const bad of ['π/1 2', '1 2π/4', 'p i', 'π/0', '400001π/100000'])
    assert.throws(() => angleDetails(bad, 'radians'), RangeError);
  for (const bad of ['720.0000000000000001', '-720.0000000000000001', '720.00000000000000000001'])
    assert.throws(() => angleDetails(bad, 'degrees'), RangeError);
  for (const bad of ['12.5663706143591730', '-12.5663706143591730'])
    assert.throws(() => angleDetails(bad, 'radians'), RangeError);
  close(angleDetails('2 π / 3', 'radians').degrees, 120);
  close(angleDetails('- π / 2', 'radians').degrees, -90);
  close(angleDetails('400000π/100000', 'radians').degrees, 720);
  close(angleDetails('12.5663706143591729', 'radians').degrees, 720);
  close(angleDetails('0000090', 'degrees').degrees, 90);
  close(angleDetails('.5', 'radians').theta, .5);
  assert.deepEqual(angleDetails('−90', 'degrees'), angleDetails('-90', 'degrees'));
  assert.deepEqual(angleDetails('−π/2', 'radians'), angleDetails('-π/2', 'radians'));
});

test('High-precision reference coordinates for negative and nearly complete turns', () => {
  // Independent 60-digit values for the exact decimal inputs (mpmath).
  const fixtures = [
    ['359.999999999999', 'degrees', 1, -1.7453292519943295e-14, -1, 8.726646259971647e-15],
    ['-0.000000000001', 'degrees', 1, -1.7453292519943295e-14, 1, -8.726646259971647e-15],
    ['-3.141592653589793', 'radians', -1, -2.384626433832795e-16, 1.1923132169163976e-16, -1],
  ] as const;
  for (const [angle, unit, cos, sin, halfCos, halfSin] of fixtures) {
    const a = angleDetails(angle, unit);
    close(a.cos, cos, 1e-12); close(a.sin, sin, 1e-12);
    close(a.halfCos, halfCos, 1e-12); close(a.halfSin, halfSin, 1e-12);
  }
});

test('Each readout row shows its own quantity, with the sign of the half angle', () => {
  // 200° has eight different values; independent 60-digit series, rounded to 10 places.
  const rows = runMathLab(mathLab, { angle: '200', unit: 'degrees' });
  assert.deepEqual(rows.slice(0, 8).map(row => [row.label, row.value]), [
    ['Angle in degrees', '≈ 200°'], ['Angle in radians', '≈ 3.490658504'],
    ['Horizontal coordinate cos θ', '≈ -0.9396926208'], ['Vertical coordinate sin θ', '≈ -0.3420201433'],
    ['cos(θ/2)', '≈ -0.1736481777'], ['sin(θ/2)', '≈ 0.984807753'],
    ['cos²(θ/2) from (1 + cos θ)/2', '≈ 0.0301536896'], ['sin²(θ/2) from (1 − cos θ)/2', '≈ 0.9698463104'],
  ]);
});

test('Very small values show as plain decimals, not in e notation', () => {
  // Independent 60-digit series, rounded to 10 places.
  const text = (angle: string) => runMathLab(mathLab, { angle, unit: 'degrees' }).slice(0, 8).map(row => row.value);
  assert.deepEqual(text('89.99999'), ['≈ 89.99999°', '≈ 1.5707961523', '≈ 0.0000001745', '≈ 1',
    '≈ 0.7071068429', '≈ 0.7071067195', '≈ 0.5000000873', '≈ 0.4999999127']);
  assert.deepEqual(text('-0.00001'), ['≈ -0.00001°', '≈ -0.0000001745', '≈ 1', '≈ -0.0000001745',
    '≈ 1', '≈ -0.0000000873', '≈ 1', '≈ 0']);
  assert.equal(text('-0.000000001')[3], '≈ 0');
  assert.equal(text('100')[0], '≈ 100°');
});

// Expected rows and messages: a separate exact calculation, not this lab's code.
test('Every row, label and alternate text on uneven inputs', () => {
  const cases: [Record<string, string>, [string, string][]][] = [
    [{ angle: '-75.5', unit: 'degrees' }, [
      ['Angle in degrees', '≈ -75.5°'],
      ['Angle in radians', '≈ -1.3177235853'],
      ['Horizontal coordinate cos θ', '≈ 0.2503800041'],
      ['Vertical coordinate sin θ', '≈ -0.9681476404'],
      ['cos(θ/2)', '≈ 0.7906895737'],
      ['sin(θ/2)', '≈ -0.61221728'],
      ['cos²(θ/2) from (1 + cos θ)/2', '≈ 0.625190002'],
      ['sin²(θ/2) from (1 − cos θ)/2', '≈ 0.374809998'],
      ['Numerical precision', 'Rounded to 10 decimal places; tested absolute tolerance 0.000000001 (runtime-dependent).'],
    ]],
    [{ angle: '-11π/7', unit: 'radians' }, [
      ['Angle in degrees', '≈ -282.8571428571°'],
      ['Angle in radians', '≈ -4.9367884556'],
      ['Horizontal coordinate cos θ', '≈ 0.222520934'],
      ['Vertical coordinate sin θ', '≈ 0.9749279122'],
      ['cos(θ/2)', '≈ -0.7818314825'],
      ['sin(θ/2)', '≈ -0.6234898019'],
      ['cos²(θ/2) from (1 + cos θ)/2', '≈ 0.611260467'],
      ['sin²(θ/2) from (1 − cos θ)/2', '≈ 0.388739533'],
      ['Numerical precision', 'Rounded to 10 decimal places; tested absolute tolerance 0.000000001 (runtime-dependent).'],
    ]],
    [{ angle: '2.75', unit: 'radians' }, [
      ['Angle in degrees', '≈ 157.563393661°'],
      ['Angle in radians', '≈ 2.75'],
      ['Horizontal coordinate cos θ', '≈ -0.9243023786'],
      ['Vertical coordinate sin θ', '≈ 0.3816609921'],
      ['cos(θ/2)', '≈ 0.194547708'],
      ['sin(θ/2)', '≈ 0.980893057'],
      ['cos²(θ/2) from (1 + cos θ)/2', '≈ 0.0378488107'],
      ['sin²(θ/2) from (1 − cos θ)/2', '≈ 0.9621511893'],
      ['Numerical precision', 'Rounded to 10 decimal places; tested absolute tolerance 0.000000001 (runtime-dependent).'],
    ]],
    [{ angle: '720', unit: 'degrees' }, [
      ['Angle in degrees', '≈ 720°'],
      ['Angle in radians', '≈ 12.5663706144'],
      ['Horizontal coordinate cos θ', '≈ 1'],
      ['Vertical coordinate sin θ', '≈ 0'],
      ['cos(θ/2)', '≈ 1'],
      ['sin(θ/2)', '≈ 0'],
      ['cos²(θ/2) from (1 + cos θ)/2', '≈ 1'],
      ['sin²(θ/2) from (1 − cos θ)/2', '≈ 0'],
      ['Numerical precision', 'Rounded to 10 decimal places; tested absolute tolerance 0.000000001 (runtime-dependent).'],
    ]],
    [{ angle: '4pi', unit: 'radians' }, [
      ['Angle in degrees', '≈ 720°'],
      ['Angle in radians', '≈ 12.5663706144'],
      ['Horizontal coordinate cos θ', '≈ 1'],
      ['Vertical coordinate sin θ', '≈ 0'],
      ['cos(θ/2)', '≈ 1'],
      ['sin(θ/2)', '≈ 0'],
      ['cos²(θ/2) from (1 + cos θ)/2', '≈ 1'],
      ['sin²(θ/2) from (1 − cos θ)/2', '≈ 0'],
      ['Numerical precision', 'Rounded to 10 decimal places; tested absolute tolerance 0.000000001 (runtime-dependent).'],
    ]],
  ];
  for (const [input, rows] of cases) assert.deepEqual(runMathLab(mathLab, input).map(r => [r.label, r.value]), rows);
});

test('Each refused input gets its own message, with the true limit', () => {
  const cases: [Record<string, string>, string][] = [
    [{ angle: '720.1', unit: 'degrees' }, 'Use an angle no larger than two full turns in either direction.'],
    [{ angle: '-1000', unit: 'degrees' }, 'Use an angle no larger than two full turns in either direction.'],
    [{ angle: '12.6', unit: 'radians' }, 'Use an angle no larger than two full turns in either direction.'],
    [{ angle: '9π/2', unit: 'radians' }, 'Use an angle no larger than two full turns in either direction.'],
    [{ angle: 'π/0', unit: 'radians' }, 'The denominator must be nonzero.'],
    [{ angle: '1.5π', unit: 'radians' }, 'Enter a decimal angle with at most 16 decimal places, or a multiple of π like π/2.'],
    [{ angle: 'π', unit: 'degrees' }, 'Enter a decimal angle with at most 16 decimal places.'],
    [{ angle: '0.12345678901234567', unit: 'degrees' }, 'Enter a decimal angle with at most 16 decimal places.'],
  ];
  for (const [input, message] of cases) assert.throws(() => runMathLab(mathLab, input), { name: 'InputError', message });
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "≈ 0.5");
});

test('Given a decimal comma, Then the message says to use a point; other bad input reads as before',()=>{
 for(const [value,unit] of [['22,5','degrees'],['-1,5','radians'],[',5','degrees']] as const)assert.throws(()=>angleDetails(value,unit),{name:'InputError',message:'Use a point, for example 22.5.'});
 assert.throws(()=>angleDetails('1,000.5','degrees'),{message:'Enter a decimal angle with at most 16 decimal places.'});
 assert.throws(()=>angleDetails('abc','degrees'),{message:'Enter a decimal angle with at most 16 decimal places.'});
});
