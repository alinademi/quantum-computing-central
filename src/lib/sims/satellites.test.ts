import test from 'node:test';
import assert from 'node:assert/strict';
import { R, distance, reach, maxApart, period, passTime, mathLab, guess } from './satellites.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number, tolerance: number) => assert.ok(Math.abs(a - b) <= tolerance, a + ' is not ' + b);

/** The same geometry from plane coordinates: station at (0, R), satellite at angle g from it. */
function seen(h: number, g: number): { distance: number; elevation: number } {
  const x = (R + h) * Math.sin(g), y = (R + h) * Math.cos(g) - R;
  return { distance: Math.hypot(x, y), elevation: (Math.atan2(y, x) * 180) / Math.PI };
}

test('Given points placed by coordinates, then distance and reach agree with the formulas', () => {
  for (const h of [200, 500, 2000]) for (const e of [0, 10, 45, 80]) {
    const at = seen(h, reach(h, e));
    close(at.elevation, e, 1e-8);
    close(at.distance, distance(h, e), 1e-6);
  }
});

test('Given a satellite straight overhead, then its distance is its height and the stations reach nothing further at 90 degrees', () => {
  close(distance(500, 90), 500, 1e-9);
  close(reach(500, 90), 0, 1e-9);
});

test('Given a 500 km orbit, then one round takes about 94 minutes, as the relay paper says', () => {
  close(period(500) / 60, 94, 1);
});

test('Given the worked values, then 3,126 km, 443 s and 4,891 km', () => {
  close(maxApart(500, 10), 3126, 1);
  close(maxApart(500, 0), 4891, 1);
  close(passTime(500, 10), 443, 1);
  assert.ok(maxApart(500, 0) < 7600);
});

test('Given the lab, then the starting values say the two cannot see it together', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value),
    ['1695 km', '443 s', '3126 km', 'Cannot see it at the same moment']);
  assert.equal(runMathLab(mathLab, { ...defaults(mathLab), apart: '3000' })[3].value, 'Can see it at the same moment');
});

test('Given edge and bad values, then edges work and bad ones are refused', () => {
  const edges: Record<string, string>[] = [{ height: '200' }, { height: '2000' }, { elevation: '0' }, { elevation: '80' }, { apart: '0' }, { apart: '20000' }];
  for (const change of edges)
    assert.ok(runMathLab(mathLab, { ...defaults(mathLab), ...change }).every((r) => !/NaN|Infinity|undefined/.test(r.value)));
  const bad: Record<string, string>[] = [{ height: '199' }, { height: '2001' }, { elevation: '-1' }, { elevation: '81' }, { apart: '-1' }, { apart: '20001' }, { apart: 'x' }];
  for (const change of bad) assert.throws(() => mathLab.run({ ...defaults(mathLab), ...change }), InputError);
});

test('Given the guess, then no height above the horizon is enough', () => {
  assert.equal(guess.choices[guess.answer], 'No, at any height above the horizon');
  assert.match(guess.why, /4,890 km/);
});
