import test from 'node:test';
import assert from 'node:assert/strict';
import { interceptError, errorRate, knownShare, atLeastOne, firstAlarm, alarmChance, mathLab, guess } from './intercept-resend.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { rng } from '../quantum.ts';

const near = (a: number, b: number, tolerance = 1e-12) => assert.ok(Math.abs(a - b) < tolerance, `${a} is not ${b}`);

// A qubit state or a measurement effect written by its Bloch vector (x, z): 2×2 real matrix (I + xX + zZ)/2.
type Vector = [number, number];
const rho = ([x, z]: Vector) => [[(1 + z) / 2, x / 2], [x / 2, (1 - z) / 2]];
const trace = (a: number[][], b: number[][]) => [0, 1].reduce((t, i) => t + a[i][0] * b[0][i] + a[i][1] * b[1][i], 0);
const SENT: { basis: Vector; sign: number }[] = [
  { basis: [0, 1], sign: 1 }, { basis: [0, 1], sign: -1 }, { basis: [1, 0], sign: 1 }, { basis: [1, 0], sign: -1 },
];
const state = ({ basis: [x, z], sign }: { basis: Vector; sign: number }): Vector => [sign * x, sign * z];

/** For one spy outcome (effect along m) after which she sends a qubit with Bloch vector s. */
function outcome(m: Vector, s: Vector) {
  let total = 0, wrong = 0;
  const arrive = { z: 0, x: 0 }, bad = { z: 0, x: 0 };
  for (const a of SENT) {
    const p = trace(rho(m), rho(state(a)));
    const e = trace(rho(s), rho(state({ ...a, sign: -a.sign })));
    total += p; wrong += p * e;
    const key = a.basis[0] ? 'x' : 'z';
    arrive[key] += p; bad[key] += p * e;
  }
  return { error: wrong / total, arrive, perBasis: { z: bad.z / arrive.z, x: bad.x / arrive.x } };
}

test('Given a spy who measures in 0/1 or +/− and resends, then one kept bit in four is wrong', () => {
  near(interceptError(), 1 / 4);
  // The same from the matrices: her two bases are equally likely, and in each she gets two outcomes.
  let error = 0;
  for (const m of [[0, 1], [0, -1], [1, 0], [-1, 0]] as Vector[]) error += outcome(m, m).error / 4;
  near(error, 1 / 4);
});

test('Given a spy on a share f of the signals, then errors are f/4 and she knows f/2 for sure', () => {
  for (const f of [0, 0.1, 0.25, 0.5, 1]) {
    near(errorRate(f, 0), f / 4);
    near(knownShare(f), f / 2);
  }
  // Noise flips a kept bit on its own: wrong if exactly one of the two happens.
  near(errorRate(0.5, 0.05), (1 / 8) * 0.95 + (7 / 8) * 0.05);
  near(errorRate(0, 0.02), 0.02);
});

test('Given n checked bits and no noise, then 17 catch a full spy 99 times in 100, and 182 a one-in-ten spy', () => {
  assert.ok(atLeastOne(errorRate(1, 0), 17) >= 0.99 && atLeastOne(errorRate(1, 0), 16) < 0.99);
  assert.ok(atLeastOne(errorRate(0.1, 0), 182) >= 0.99 && atLeastOne(errorRate(0.1, 0), 181) < 0.99);
  near(atLeastOne(errorRate(0.1, 0), 20), 0.3973, 5e-5);
  assert.equal(atLeastOne(0, 500), 0);
});

test('Given a limit of 11%, then the alarm needs strictly more than 11% of the checked bits wrong', () => {
  assert.deepEqual([20, 100, 500].map(firstAlarm), [3, 12, 56]);
});

test('Given few checked bits, then the alarm chance matches a count over every outcome', () => {
  for (const n of [1, 9, 12]) for (const q of [0, 0.02, 0.25, 1]) {
    let chance = 0;
    for (let word = 0; word < 2 ** n; word++) {
      const ones = [...word.toString(2)].filter((b) => b === '1').length;
      if (100 * ones > 11 * n) chance += q ** ones * (1 - q) ** (n - ones);
    }
    near(alarmChance(q, n), chance);
  }
});

// The claim on the page: it does not come from the lesson's model.
test('Given any spy outcome and any qubit she then sends, then at least a quarter of those kept bits are wrong', () => {
  const rand = rng(174);
  const inDisc = (): Vector => {
    const r = Math.sqrt(rand()), t = 2 * Math.PI * rand();
    return [r * Math.cos(t), r * Math.sin(t)];
  };
  for (let i = 0; i < 2000; i++) {
    const result = outcome(inDisc(), inDisc());
    assert.ok(result.error >= 0.25 - 1e-12);
    near(result.arrive.x, result.arrive.z); // so dropping signals cannot favor one basis
  }
  // In one basis alone the rate can be lower: a 0/1 measurement leaves 0/1 bits untouched.
  near(outcome([0, 1], [0, 1]).perBasis.z, 0);
  near(outcome([0, 1], [0, 1]).perBasis.x, 1 / 2);
});

test('Given the middle basis, then errors stay at a quarter and her guess is right with chance cos² 22.5°', () => {
  const r = Math.SQRT1_2;
  for (const m of [[r, r], [-r, -r]] as Vector[]) near(outcome(m, m).error, 1 / 4);
  // Outcome along +m means "bit 0": right for |0⟩ and |+⟩.
  const right = trace(rho([r, r]), rho([0, 1]));
  near(right, Math.cos(Math.PI / 8) ** 2);
});

const rows = (values: Record<string, string>) => runMathLab(mathLab, { ...defaults(mathLab), ...values });
const value = (values: Record<string, string>, label: string) => rows(values).find((row) => row.label.startsWith(label))!.value;

test('the lab: rows show the rate, what she knows, the chances, and what passing does not show', () => {
  assert.equal(value({ share: '1', noise: '0', checked: '20' }, 'Expected error rate'), '25%');
  assert.equal(value({ share: '0.1', noise: '0', checked: '20' }, 'Chance of at least one error'), '39.7%');
  assert.equal(value({ share: '0', noise: '0', checked: '20' }, 'Chance the alarm'), '0%');
  assert.match(value({ share: '0', noise: '0.05' }, 'What the alarm means'), /false/);
  // A chance close to one is never printed as certain.
  assert.equal(value({ share: '1', noise: '0', checked: '500' }, 'Chance of at least one error'), 'over 99.9%');
  assert.match(value({}, 'What a pass shows'), /nothing about a finite key/);
  assert.throws(() => rows({ share: '0.3' }), InputError);
  for (const share of ['0', '0.1', '0.25', '0.5', '1']) for (const noise of ['0', '0.02', '0.05']) for (const checked of ['20', '100', '500'])
    for (const row of rows({ share, noise, checked })) assert.doesNotMatch(row.value, /NaN|undefined|Infinity/);
});

test('the lab menus name the settings exactly: a share of 1 is 100% of the signals', () => {
  const labels = mathLab.controls.map((c) => c.options!.map((o) => o.label));
  assert.deepEqual(labels, [['0%', '10%', '25%', '50%', '100%'], ['0%', '2%', '5%'], ['20', '100', '500']]);
});

// The same chances as exact fractions over BigInt, apart from the lab's floating point.
type Fraction = [bigint, bigint];
function exact(share: string, noise: string, checked: string) {
  const f = BigInt(Math.round(100 * Number(share))), e = BigInt(Math.round(100 * Number(noise))), n = Number(checked), N = BigInt(n);
  // Spy's part s = f/400, noise e/100, q = s(1−e) + (1−s)e, all over 40000.
  const q = 100n * f + 400n * e - 2n * f * e, r = 40000n - q, all = 40000n ** N;
  let term = r ** N, any = 0n, alarm = 0n, quiet = 0n;
  for (let k = 0n; k <= N; k++) {
    if (k > 0n) any += term;
    if (100n * k > 11n * N) alarm += term; else quiet += term;
    term = (term * (N - k) * q) / ((k + 1n) * r);
  }
  assert.equal(alarm + quiet, all);
  return { q: [q, 40000n] as Fraction, known: [f, 200n] as Fraction, any: [any, all] as Fraction, alarm: [alarm, all] as Fraction, quiet: [quiet, all] as Fraction };
}
function shows(text: string, [a, b]: Fraction, where: string) {
  assert.ok(a < b, `${where}: no chance here is certain`);
  if (a === 0n) return assert.equal(text, '0%', where);
  if (1000000n * a < b) return assert.equal(text, 'under 0.0001%', where);
  if (1000n * a > 999n * b) return assert.equal(text, 'over 99.9%', where);
  assert.match(text, /^[\d.]+%$/, where);
  const percent = Number((a * 10n ** 14n) / b) / 1e12;
  near(Number(text.slice(0, -1)), percent, 0.5 * 10 ** (Math.floor(Math.log10(percent)) - 2) * 1.000001);
}

test('the lab: every setting prints its exact chance, and none that can happen or fail prints as never or certain', () => {
  for (const share of ['0', '0.1', '0.25', '0.5', '1']) for (const noise of ['0', '0.02', '0.05']) for (const checked of ['20', '100', '500']) {
    const where = `share ${share}, noise ${noise}, ${checked} bits`, x = exact(share, noise, checked);
    const [rate, known, any, alarm, meaning] = rows({ share, noise, checked }).map((row) => row.value);
    shows(rate, x.q, where); shows(known, x.known, where); shows(any, x.any, where); shows(alarm, x.alarm, where);
    if (share === '0') assert.equal(meaning, 'There is no spy, so every alarm is false.', where);
    else shows(meaning.match(/^With this spy the check stays quiet (.+) of the time\.$/)![1], x.quiet, where);
  }
});

test('Guess: a spy on one signal in ten shows up in 20 checked bits about 40% of the time', () => {
  assert.equal(guess.choices[guess.answer], 'About 40%');
});
