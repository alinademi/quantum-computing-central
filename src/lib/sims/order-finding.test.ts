import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './order-finding.ts';
import { chance } from './chance-text.ts';
import { sample } from '../quantum.ts';
import { approx } from './gate-lab-text.ts';

const settings = ['15', '21', '35'].flatMap(N => ['2', '4', '11', '13'].flatMap(a => ['4', '6', '8'].map(t => ({ N, a, t }))));
/** Powers of a mod N from the real numbers a^k, up to the first return to 1. */
function loop(a: number, N: number) {
  const list = [1n];
  for (let k = 1n; ; k++) { const x = BigInt(a) ** k % BigInt(N); if (x === 1n) return list.map(Number); list.push(x); }
}
/** Average over the r phases s/r of the squared sum over the counting register: the law on the page, with no closed form. */
function odds(M: number, r: number) {
  return Array.from({ length: M }, (_, y) => {
    let total = 0;
    for (let s = 0; s < r; s++) {
      let re = 0, im = 0;
      const step = (((s * M - y * r) % (r * M)) + r * M) % (r * M);
      for (let k = 0; k < M; k++) { const turn = 2 * Math.PI * ((k * step) % (r * M)) / (r * M); re += Math.cos(turn); im += Math.sin(turn); }
      total += (re * re + im * im) / M ** 2 / r;
    }
    return total;
  });
}
/** Prefixes of the continued fraction of y/M, folded from the end. */
function fractions(y: number, M: number) {
  const q: number[] = [];
  for (let a = y, b = M; b;) { q.push(Math.floor(a / b)); [a, b] = [b, a % b]; }
  return q.map((_, i) => q.slice(0, i + 1).reduceRight<[number, number]>(([p, d], x) => [x * p + d, p], [1, 0]));
}
const rows = (v: Record<string, string>) => lab.run(v).flatMap(s => s.rows ?? []);

test('Given every setting, then the loop, the odds, the benchmark and the fractions agree with separate sums', () => {
  assert.deepEqual(lab.controls.map(c => [c.key, c.label, c.options.map(o => o.value)]), [['N', 'Modulus', ['15', '21', '35']], ['a', 'Base', ['2', '4', '11', '13']], ['t', 'Counting bits', ['4', '6', '8']]]);
  for (const v of settings) {
    const M = 2 ** +v.t, list = loop(+v.a, +v.N), r = list.length, p = odds(M, r), [first, last] = lab.run(v), name = JSON.stringify(v);
    assert.deepEqual(first.rows, [{ label: 'Successive residues', value: list.join(', ') }, { label: 'Order', value: String(r) }]);
    assert.deepEqual(lab.run(v).map(s => s.title), ['Modular orbit', 'Read phase sample']);
    assert.deepEqual(last.distribution!.labels, p.map((_, y) => `${y}/${M}`));
    last.distribution!.p.forEach((x, y) => { assert.ok(Math.abs(x - p[y]) < 1e-12, name); assert.equal(x > 0, p[y] > 1e-12, `${name} ${y}`); });
    const [bench, ...peaks] = last.rows!;
    assert.equal(bench.label, 'Ideal probability that a convergent has benchmark order');
    assert.ok(Math.abs(+bench.value - p.reduce((sum, x, y) => sum + (fractions(y, M).some(f => f[1] === r) ? x : 0), 0)) < 1e-6);
    // Only outcomes that can happen, six at most, and none left out that is likelier than a listed one.
    const listed = peaks.map(x => +x.label.match(/^Outcome (\d+)\/\d+ convergents$/)![1]);
    assert.equal(listed.length, Math.min(6, p.filter(x => x > 1e-12).length), name);
    const least = Math.min(...listed.map(y => p[y]));
    assert.ok(least > 1e-12 && p.every((x, y) => listed.includes(y) || x < least + 1e-12), name);
    listed.forEach((y, i) => {
      assert.equal(peaks[i].label, `Outcome ${y}/${M} convergents`);
      assert.equal(peaks[i].value, fractions(y, M).map(f => f.join('/')).join(', '));
      if (i) assert.ok(p[y] < p[listed[i - 1]] + 1e-12);
    });
  }
});

test('Given a value that is not exact, then its text says ≈, and only then', () => {
  assert.deepEqual([0, .25, 11 / 64, 1 / 3, .000026110045962].map(chance), ['0', '0.25', '0.171875', '≈ 0.333333', '≈ 0.00002611']);
  for (const v of settings) {
    const last = lab.run(v).at(-1)!, M = 2 ** +v.t;
    for (const x of last.distribution!.p) {
      const text = chance(x), value = +text.replace('≈ ', ''), dyadic = Number.isInteger(Number((x * M * M).toFixed(6)));
      assert.ok(Math.abs(value - x) < 1e-6 && (x === 0) === (value === 0), text);
      assert.equal(text.startsWith('≈ '), !dyadic || Math.abs(value - x) > 1e-15, `${JSON.stringify(v)} ${text}`);
      assert.doesNotMatch(approx(text), /e-/);
    }
    const bench = last.rows![0].value; // 0 and 1/2 are the only exact ones
    assert.equal(approx(bench).startsWith('≈ '), !['0', '0.5'].includes(bench));
  }
});

test('Given N = 35 and a = 2, then four counting bits never show the order 12 and eight bits do', () => {
  const bench = (t: string) => +rows({ N: '35', a: '2', t }).find(r => r.label.startsWith('Ideal'))!.value;
  assert.equal(bench('4'), 0);
  assert.ok(Math.abs(bench('8') - .292343) < 1e-6);
});

test('Given edge draws, then a shot never gives an outcome that cannot happen', () => {
  for (const v of settings) for (const u of [0, .5, 1 - 2 ** -53]) {
    const p = lab.run(v).at(-1)!.distribution!.p, got = sample(p, 1, () => u);
    assert.ok(p[got.indexOf(1)] > 0);
  }
});

test('Guess: 85/256 is close to 4/12 = 1/3 although the order of 2 mod 35 is 12, and the named row is on the page', () => {
  assert.equal(loop(2, 35).length, 12);
  assert.ok(Math.abs(85 / 256 - 4 / 12) < 1 / 512);
  assert.equal(rows({ N: '35', a: '2', t: '8' }).find(r => r.label === 'Outcome 85/256 convergents')!.value, '0/1, 1/3, 85/256');
  assert.deepEqual([guess.question, guess.choices, guess.answer, guess.why], [
    'For N = 35 and a = 2 the order is 12. With eight counting bits a run reads 85, and 85/256 is close to 4/12. Which denominator do the continued fractions give?', ['12', '3', '256'], 1,
    '4/12 = 1/3. The 4 and the 12 share the factor 4, so the denominator is 3 and not the order. Set Modulus to 35, Base to 2 and Counting bits to 8, and find the row "Outcome 85/256 convergents". The last fraction there with a denominator below 35 is 1/3.']);
});
