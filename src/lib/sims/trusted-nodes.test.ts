import test from 'node:test';
import assert from 'node:assert/strict';
import { announce, recover, exposure, mathLab, guess } from './trusted-nodes.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

/** Every list of `count` keys of 2 bits. */
const lists = (count: number): number[][] =>
  count === 0 ? [[]] : lists(count - 1).flatMap((l) => [0, 1, 2, 3].map((k) => [...l, k]));

test('Given a chain, then every station and the far end get the first hop key', () => {
  for (let n = 0; n <= 4; n++) for (const keys of lists(n + 1)) {
    const said = announce(keys);
    for (let i = 0; i <= n; i++) assert.equal(recover(keys[i], said.slice(0, i)), keys[0]);
  }
});

test('Given only the announcements, then every value of the key is equally likely', () => {
  for (let n = 1; n <= 4; n++) {
    const seen = new Map<string, number[]>();
    for (const keys of lists(n + 1)) {
      const tally = seen.get(String(announce(keys))) ?? [0, 0, 0, 0];
      tally[keys[0]]++;
      seen.set(String(announce(keys)), tally);
    }
    for (const tally of seen.values()) assert.deepEqual(tally, [1, 1, 1, 1]);
  }
});

test('Given two separate paths, then one path share alone says nothing about the XOR of both', () => {
  for (const known of [0, 1, 2, 3]) assert.deepEqual([0, 1, 2, 3].map((other) => known ^ other).sort(), [0, 1, 2, 3]);
});

test('Given the risk model, then it matches a count over every set of taken-over stations', () => {
  const q = 0.3;
  for (let n = 0; n <= 4; n++) for (let m = 1; m <= 3; m++) {
    let total = 0;
    for (let mask = 0; mask < 2 ** (n * m); mask++) {
      let chance = 1, everyPathHit = true;
      for (let p = 0; p < m; p++) {
        let hit = false;
        for (let s = 0; s < n; s++) {
          const taken = Math.floor(mask / 2 ** (p * n + s)) % 2 === 1;
          chance *= taken ? q : 1 - q;
          hit ||= taken;
        }
        everyPathHit &&= hit;
      }
      if (everyPathHit) total += chance;
    }
    assert.ok(Math.abs(total - exposure(n, m, q)) < 1e-12, n + ' ' + m);
  }
});

test('Given the lab, then the starting values give the worked numbers', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value), ['80 km', '2.51%', '5', '4', '18.5%']);
  const two = runMathLab(mathLab, { ...defaults(mathLab), paths: '2' }).map((r) => r.value);
  assert.deepEqual(two, ['80 km', '2.51%', '10', '0', '3.44%']);
  assert.equal(runMathLab(mathLab, { ...defaults(mathLab), stations: '0' })[4].value, '0%');
  assert.equal(runMathLab(mathLab, { ...defaults(mathLab), stations: '8' })[4].value, '33.7%');
});

test('Given edge and bad values, then edges work and bad ones are refused', () => {
  for (const change of [{ km: '1' }, { km: '10000' }, { stations: '20' }, { paths: '5' }, { q: '0' }, { q: '100' }] as Record<string, string>[])
    assert.ok(runMathLab(mathLab, { ...defaults(mathLab), ...change }).every((r) => !/NaN|Infinity|undefined/.test(r.value)));
  for (const change of [{ km: '0' }, { km: '10001' }, { stations: '21' }, { stations: '1.5' }, { paths: '0' }, { paths: '6' }, { q: '-1' }, { q: '101' }, { q: 'x' }] as Record<string, string>[])
    assert.throws(() => mathLab.run({ ...defaults(mathLab), ...change }), InputError);
});

test('Given the guess, then the computed answer is the rise', () => {
  assert.equal(guess.choices[guess.answer], 'Rises from about 19% to about 34%');
});
