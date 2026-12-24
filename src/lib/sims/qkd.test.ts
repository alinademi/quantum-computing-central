import test from 'node:test';
import assert from 'node:assert/strict';
import { OLD, entropy, reachChance, multi, link, best, longest, mathLab, guess, type Source } from './qkd.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (got: number, want: number, within: number) => assert.ok(Math.abs(got - want) <= within, got + ' against ' + want);
const poisson = (mu: number, n: number) => { let p = Math.exp(-mu); for (let i = 1; i <= n; i++) p *= mu / i; return p; };
const SOURCES: Source[] = ['plain', 'decoy', 'single'];

test('Given a laser pulse, then the closed forms are the sums over its photon numbers', () => {
  for (const mu of [0.001, 0.1, 0.48, 1]) for (const km of [0, 50, 150]) {
    let clicks = 0, wrong = 0, many = 0;
    for (let n = 0; n <= 40; n++) {
      // n photons: each gives a click on its own with chance eta; a background click is separate.
      const signal = 1 - (1 - reachChance(km)) ** n;
      clicks += poisson(mu, n) * (OLD.background + signal - OLD.background * signal);
      wrong += poisson(mu, n) * (0.5 * OLD.background + OLD.wrong * signal);
      if (n >= 2) many += poisson(mu, n);
    }
    const l = link('decoy', km, mu);
    close(l.clicks, clicks, 1e-14);
    close(l.error * l.clicks, wrong, 1e-14);
    close(multi(mu), many, 1e-14);
    const single = poisson(mu, 1) * (OLD.background + reachChance(km) - OLD.background * reachChance(km));
    close(l.open, 1 - single / clicks, 1e-12);
  }
});

test('Given the published numbers, then the decoy rate reaches past 140 km, as Ma and others report', () => {
  const far = longest('decoy');
  assert.ok(far > 140 && far < 145, String(far));
});

test('Given the three sources, then decoys reach much farther than none and less far than ideal photons', () => {
  const [plain, decoy, single] = SOURCES.map((s) => longest(s));
  assert.ok(plain > 30 && plain < 50, String(plain));
  assert.ok(decoy > 3 * plain && single > decoy);
});

test('Given ten more km, then the rate without decoys falls like the square of the transmission', () => {
  const step = 10 ** (-OLD.lossPerKm);
  close(best('decoy', 20).key / best('decoy', 10).key, step, 0.02);
  close(best('plain', 20).key / best('plain', 10).key, step * step, 0.05);
});

test('Given the proof on the page, then a pulse strength with a key is below the stated limit', () => {
  for (const km of [0, 10, 25, 39]) {
    const eta = reachChance(km), limit = 3 * eta + Math.sqrt(9 * eta * eta + 6 * OLD.background);
    for (let i = 1; i <= 1000; i++) if (link('plain', km, i / 1000).key > 0) assert.ok(i / 1000 < limit);
  }
});

test('Given each source and length, then the numbers are chances and the key is not negative', () => {
  for (const s of SOURCES) for (const km of [0, 1, 40, 100, 200]) {
    const l = best(s, km);
    assert.ok(l.clicks > 0 && l.clicks <= 1 && l.error >= 0 && l.error <= 0.5 && l.open >= 0 && l.open <= 1 && l.key >= 0);
    assert.ok(best(s, km + 5).key <= l.key);
  }
  assert.equal(entropy(0.5), 1);
  assert.equal(entropy(0), 0);
});

test('Given the lab settings, then the rows follow and bad input is refused', () => {
  const rows = (v: Record<string, string>) => runMathLab(mathLab, { ...defaults(mathLab), ...v }).map((r) => r.value);
  assert.equal(rows({})[0], '4.2 dB');
  assert.equal(rows({ km: '100' })[5], 'none promised');
  assert.notEqual(rows({ km: '100', source: 'decoy' })[5], 'none promised');
  assert.equal(rows({ source: 'single' })[1], 'one photon in every pulse');
  assert.ok(rows({ km: '100' })[1].endsWith('(no strength tried gives a key)'));
  assert.ok(!rows({})[1].includes('no strength'));
  assert.equal(rows({ mu: '0.5', km: '200' })[5], 'none promised');
  for (const source of ['plain', 'decoy', 'single']) for (const mu of ['best', '0.5', '0.1', '0.01', '0.001'])
    for (const km of ['0', '37.5', '200']) assert.ok(rows({ source, mu, km }).every((v) => !/NaN|Infinity|undefined/.test(v)));
  for (const km of ['-1', '201', 'far', '']) assert.throws(() => rows({ km }), InputError);
});

test('Given the guess, then the computed answer is the far longer reach', () => {
  assert.equal(guess.choices[guess.answer], 'More than three times as far');
});
