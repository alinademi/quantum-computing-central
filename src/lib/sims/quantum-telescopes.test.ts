import test from 'node:test';
import assert from 'node:assert/strict';
import { angleMas, fiberShare, codedPairs, mathLab, guess } from './quantum-telescopes.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, rel = 1e-9) =>
  assert.ok(Math.abs(got - want) <= rel * Math.abs(want), `${got} is not ${want}`);

test('Given a spacing, then the angle scale is wavelength over spacing', () => {
  // 1.55e-6 m / 330 m = 4.697e-9 rad; one radian is 180/pi * 3600 * 1000 milliarcseconds.
  near(angleMas(0.33), 0.9688, 1e-4);
  near(angleMas(1), angleMas(10) * 10);
});

test('Given fiber to a halfway point, then each path is half the spacing', () => {
  near(fiberShare(100), 0.1); // 50 km at 0.2 dB per km is 10 dB
  near(fiberShare(0.001), 10 ** -0.00001);
});

test('Given one photon in one of many time bins, then the code needs the digits of a binary number', () => {
  for (const bins of [1, 2, 3, 7, 8, 10, 1000, 1_000_000]) {
    let digits = 0;
    while (2 ** digits < bins + 1) digits++; // every bin and "no photon" need their own word
    assert.equal(codedPairs(bins), digits);
  }
  assert.equal(codedPairs(1000), 10);
});

test('Given bad numbers, then there is no result', () => {
  for (const bad of [0, -1, NaN, Infinity]) {
    assert.throws(() => angleMas(bad), InputError);
    assert.throws(() => fiberShare(bad), InputError);
    assert.throws(() => codedPairs(bad), InputError);
  }
  assert.throws(() => codedPairs(1.5), InputError);
});

// The lesson's claim about the simplest entangled scheme, with a full amplitude calculation: one star photon
// (phase phi between the sites) and one lab photon (phase delta) shared between the two sites. Each site
// mixes its two modes on a 50:50 splitter. Modes: star left, lab left, star right, lab right.
type Amps = Map<string, [number, number]>;
const add = (m: Amps, key: string, re: number, im: number) => {
  const [a, b] = m.get(key) ?? [0, 0];
  m.set(key, [a + re, b + im]);
};
function outcomes(phi: number, delta: number): Amps {
  const state: [number[], number, number][] = []; // occupied modes and amplitude
  for (const [star, sre, sim] of [[0, 1, 0], [2, Math.cos(phi), Math.sin(phi)]] as const)
    for (const [lab, lre, lim] of [[1, 1, 0], [3, Math.cos(delta), Math.sin(delta)]] as const)
      state.push([[star, lab], (sre * lre - sim * lim) / 2, (sre * lim + sim * lre) / 2]);
  const out: Amps = new Map();
  // Splitter at a site: star mode -> (c + d)/sqrt2, lab mode -> (c - d)/sqrt2.
  const split = (mode: number): [number, number][] => [[mode - (mode % 2), Math.SQRT1_2], [mode - (mode % 2) + 1, mode % 2 ? -Math.SQRT1_2 : Math.SQRT1_2]];
  for (const [[x, y], re, im] of state)
    for (const [i, a] of split(x))
      for (const [j, b] of split(y)) add(out, [i, j].sort().join(''), re * a * b, im * a * b);
  return out;
}

test('Given one shared photon, then half the events carry the fringe and half carry no phase', () => {
  for (const [phi, delta] of [[0, 0], [1.1, 0.4], [3, 5]]) {
    let split = 0, same = 0, together = 0;
    for (const [key, [re, im]] of outcomes(phi, delta)) {
      const [i, j] = key.split('').map(Number);
      const p = (re * re + im * im) * (i === j ? 2 : 1); // two photons in one mode
      if (i < 2 === j < 2) together += p;
      else {
        split += p;
        if (i % 2 === j % 2) same += p;
      }
    }
    near(split, 0.5);
    near(together, 0.5);
    near(same / split, (1 + Math.cos(phi - delta)) / 2);
    const phaseless = [...outcomes(0, 0)].filter(([k]) => (k[0] < '2') === (k[1] < '2'));
    for (const [k, [re, im]] of phaseless) {
      const [a, b] = outcomes(phi, delta).get(k)!;
      near(a * a + b * b + 1, re * re + im * im + 1); // one click pair at one site does not depend on the phases
    }
  }
});

const text = (settings: Record<string, string>) =>
  runMathLab(mathLab, { ...defaults(mathLab), ...settings }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given lab settings, then the numbers follow the formulas', () => {
  assert.deepEqual(defaults(mathLab), { km: '1', bins: '1000' });
  const start = text({});
  for (const part of ['0.32 milliarcseconds', '98%', '1,000', '10', 'vacuum tubes', 'at 0.2 dB per km']) assert.ok(start.includes(part), part + ' in ' + start);
  const far = text({ km: '100', bins: '1000000' });
  for (const part of ['10%', '1,000,000', '20']) assert.ok(far.includes(part), part + ' in ' + far);
  for (const bad of [{ km: '7' }, { bins: '3' }] as Record<string, string>[]) assert.throws(() => text(bad), InputError);
});

test('Given every lab setting, then every row is a number', () => {
  const values = (key: string) => mathLab.controls.find((c) => c.key === key)!.options!.map((o) => o.value);
  for (const km of values('km')) for (const bins of values('bins'))
    for (const row of runMathLab(mathLab, { km, bins })) assert.ok(!/NaN|Infinity|undefined/.test(row.value), row.value);
});

test('Given 1,000 time bins, then the guess answer is the binary count', () => {
  assert.equal(guess.choices[guess.answer], '10');
});
