import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { bounds, honest, splitter, seen, trueSingles, mathLab, guess, type Channel } from './decoy-states.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, rel: number, what: string) =>
  assert.ok(Math.abs(got - want) <= rel * Math.abs(want), `${what}: ${got} against ${want}`);
const reach = (km: number) => 0.045 * 10 ** ((-0.21 * km) / 10);
const h = (p: number) => -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);

test('Given any behaviour of the line, then the bound on single photons is never above the true value', () => {
  let seed = 7;
  const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  for (let trial = 0; trial < 300; trial++) {
    const yields = Array.from({ length: 40 }, (_, n) => (n === 0 ? 0 : next() ** (1 + (trial % 4))));
    const line: Channel = (n) => yields[n];
    for (const nu of [0.01, 0.05, 0.2, 0.4]) assert.ok(bounds(line, 0.48, nu).y1 <= trueSingles(line) * (1 + 1e-9), `trial ${trial}, ${nu}`);
  }
});

test('Given only the fiber, then the bounds are close to the truth and on the safe side', () => {
  for (const km of [0, 20, 50, 100, 140]) {
    const r = bounds(honest(km), 0.48, 0.05), y1 = trueSingles(honest(km)), e1 = (1.7e-6 / 2 + 0.033 * reach(km)) / y1;
    assert.ok(r.y1 <= y1 && r.y1 > 0.97 * y1, `${km}: ${r.y1 / y1}`);
    assert.ok(r.e1 >= e1 && r.e1 < 1.4 * e1, `${km}: ${r.e1} against ${e1}`);
  }
});

test('Given the numbers of the paper, then the two longest distances are the printed ones', () => {
  const longest = (rate: (km: number) => number) => {
    let low = 0, high = 300;
    for (let i = 0; i < 40; i++) { const mid = (low + high) / 2; if (rate(mid) > 0) low = mid; else high = mid; }
    return low;
  };
  // Ma and others, figure 2: 140.55 km with the two decoys, 142.05 km with the single photon numbers known.
  near(longest((km) => bounds(honest(km), 0.48, 0.05).rate), 140.55, 0.001, 'two decoys');
  near(longest((km) => {
    const s = seen(honest(km), 0.48), y1 = trueSingles(honest(km)), e1 = (1.7e-6 / 2 + 0.033 * reach(km)) / y1;
    return 0.5 * (-1.22 * s.clicks * h(s.wrong / s.clicks) + y1 * 0.48 * Math.exp(-0.48) * (1 - h(e1)));
  }), 142.05, 0.001, 'exact');
});

test('Given the splitting spy, then the signal clicks are unchanged and the weak ones fall', () => {
  for (const km of [10, 20, 50, 100]) {
    const spy = splitter(km)!;
    near(seen(spy.channel, 0.48).clicks, seen(honest(km), 0.48).clicks, 1e-12, `${km} signal`);
    // Short fiber: she adds a little. Longer: she takes away. Either way the weak clicks move.
    const ratio = seen(spy.channel, 0.05).clicks / seen(honest(km), 0.05).clicks;
    assert.ok(km === 10 ? ratio > 1.03 : ratio < 0.8, `${km} weak ${ratio}`);
    assert.ok(spy.singles >= 0 && spy.singles <= 1 && spy.forwarded <= 1);
  }
  // Closed form for what she can deliver from pulses with two or more photons, at mu = 0.48.
  const mu = 0.48, b = 0.045, p0 = Math.exp(-mu), p1 = mu * p0;
  const multi = 1 - p0 - p1 - (Math.exp(-mu * b) - p0 - p1 * (1 - b)) / (1 - b);
  near(splitter(50)!.forwarded, -Math.expm1(-mu * reach(50)) / multi, 1e-10, 'share forwarded');
  assert.equal(splitter(50)!.singles, 0);
  assert.equal(splitter(0), null);
});

test('Given the spy at 50 km, then no key is promised; at 20 km a shorter one is', () => {
  assert.equal(bounds(splitter(50)!.channel, 0.48, 0.05).key, 0);
  const spied = bounds(splitter(20)!.channel, 0.48, 0.05), quiet = bounds(honest(20), 0.48, 0.05);
  assert.ok(spied.key > 0 && spied.key < 0.5 * quiet.key);
  assert.ok(spied.y1 <= trueSingles(splitter(20)!.channel));
});

test('the lab: the numbers on the page, and bad input', () => {
  const rows = (v: Record<string, string>) => runMathLab(mathLab, { ...defaults(mathLab), ...v }).map((r) => r.value);
  assert.deepEqual(rows({}), ['0.00192', '3.34%', '2.02 × 10^−4', '0.00395', '0.00401', '3.54%', '2.10 × 10^−4', 'there is no spy']);
  assert.deepEqual(rows({ spy: 'split' }).slice(2), ['2.58 × 10^−5', '0', '1.70 × 10^−6', 'no limit', 'none promised', '0%']);
  assert.equal(rows({ km: '20', spy: 'split' })[7], '28.2%');
  assert.match(rows({ km: '0', spy: 'split' })[0], /found out/);
  for (const km of ['0', '200']) for (const spy of ['none', 'split']) for (const nu of ['0.05', '0.1', '0.2']) assert.ok(rows({ km, spy, nu }).every((v) => !/NaN|Infinity|undefined/.test(v)), km + spy + nu);
  for (const km of ['-1', '201', 'far']) assert.throws(() => rows({ km }), InputError);
});

test('Given the guess, then the weak clicks fall to about an eighth', () => {
  near(seen(splitter(50)!.channel, 0.05).clicks / seen(honest(50), 0.05).clicks, 1 / 8, 0.05, 'ratio');
  assert.equal(guess.choices[guess.answer], 'They fall to about an eighth');
});

test('Given the page, then assumptions and limits are said', () => {
  const page = readFileSync(new URL('../../content/stops/decoy-states.mdx', import.meta.url), 'utf8');
  for (const text of ['cannot tell a decoy pulse from a signal pulse', 'random phase', 'unlimited length', 'preprint', '140.55 km', '125 km', 'older experiment']) assert.ok(page.includes(text), text);
});
