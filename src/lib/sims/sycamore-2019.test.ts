import test from 'node:test';
import assert from 'node:assert/strict';
import { reports, matches, comparison, chip, mathLab, guess } from './sycamore-2019.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const row = (report: string, label: string) => runMathLab(mathLab, { report }).find((r) => r.label.startsWith(label))!.value;

test('Given the reports, then each time next to the chip matches the figure worked by hand', () => {
  const want: Record<string, string> = {
    'google-2019': 'About 1,580,000,000 times as long as the chip’s 200 seconds',   // 10,000 × 31,557,600 / 200
    'ibm-2019': 'About 1,080 times as long as the chip’s 200 seconds for a million samples', // 2.5 × 86,400 / 200
    'alibaba-2020': 'Under 8,640 times as long as the chip’s 200 seconds',          // 20 × 86,400 / 200
    'pan-2021': 'About 2,160 times as long as the chip’s 200 seconds',              // 5 × 86,400 / 200
    'zhu-2021': 'About 2,290 times as long as the chip’s 600 seconds for three million', // 15.9 × 86,400 / 600
    'liu-2021': 'About 1.52 times as long as the chip’s 200 seconds',           // 304 / 200; one correlated batch
    'pan-2022': 'About 270 times as long as the chip’s 200 seconds',                // 54,000 / 200
    'zhao-2024': 'About 6.94 times shorter than the chip’s 600 seconds for three million', // 600 / 86.4
    'fu-2024': 'About 42.2 times shorter than the chip’s 600 seconds for three million',   // 600 / 14.22
    'gao-2025': 'About 125 times shorter than the chip’s 200 seconds',              // 200 / 1.6
  };
  assert.deepEqual(reports.map((r) => r.id), Object.keys(want));
  for (const r of reports) assert.equal(comparison(r), want[r.id], r.id);
});

test('Given an estimate, then its row says estimate and it never counts as doing the task', () => {
  const estimates = ['google-2019', 'ibm-2019', 'alibaba-2020', 'zhu-2021', 'gao-2025'];
  assert.deepEqual(reports.filter((r) => !r.run).map((r) => r.id), estimates);
  for (const id of estimates) {
    assert.equal(row(id, 'Run or estimate'), 'Estimate, not run');
    assert.match(row(id, 'Classical time'), /^Estimated /);
    assert.match(row(id, 'Did it do'), /^No: it is an estimate/);
  }
});

test('Given correlated output, then it never counts, whatever its score', () => {
  for (const id of ['pan-2021', 'liu-2021']) {
    assert.match(row(id, 'Did it do'), /^No: the output is correlated/);
    assert.equal(matches(reports.find((r) => r.id === id)!), false);
  }
  assert.ok(reports.find((r) => r.id === 'pan-2021')!.quality > chip.score);
});

test('Given the run and independent reports, then exactly three reach the chip’s score, the first in November 2021', () => {
  assert.deepEqual(reports.filter(matches).map((r) => r.id), ['pan-2022', 'zhao-2024', 'fu-2024']);
  const month = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const stamp = (when: string) => { const [m, y] = when.split(' '); return Number(y) * 12 + month.indexOf(m); };
  const dated = reports.slice(0, -1).map((r) => stamp(r.when));
  assert.deepEqual(dated, [...dated].sort((a, b) => a - b));
  assert.equal(guess.choices[guess.answer], 'Pan, Chen and Zhang, November 2021');
});

// Checks of two formulas on the lesson page, by sums that do not use the lab.
const integrate = (f: (x: number) => number, from: number) => {
  let total = 0; const step = 1e-3;
  for (let x = from + step / 2; x < 60; x += step) total += f(x) * step;
  return total;
};

test('Given Porter-Thomas chances, then one XEB score has variance 1 + 2F − F², so 30 million samples give 1.8 × 10⁻⁴', () => {
  const uniform = (k: number) => integrate((x) => (x - 1) ** k * Math.exp(-x), 0);
  const ideal = (k: number) => integrate((x) => x * (x - 1) ** k * Math.exp(-x), 0);
  for (const F of [0, 0.002, 0.5, 1]) {
    const mean = F * ideal(1) + (1 - F) * uniform(1), second = F * ideal(2) + (1 - F) * uniform(2);
    assert.ok(Math.abs(mean - F) < 1e-4);
    assert.ok(Math.abs(second - mean * mean - (1 + 2 * F - F * F)) < 1e-4);
  }
  assert.equal((Math.sqrt((1 + 2 * 0.00224) / 30e6)).toExponential(1), '1.8e-4');
});

test('Given the stated model, then keeping the top share a of candidates scores F ln(1/a)', () => {
  const F = 0.3;
  for (const a of [1, 0.5, 0.01]) {
    const cut = Math.log(1 / a);
    const score = integrate((y) => F * (y - 1) * Math.exp(-y), cut) / integrate((y) => Math.exp(-y), cut);
    assert.ok(Math.abs(score - F * Math.log(1 / a)) < 1e-4, String(a));
  }
});

test('Given the lab settings, then every report runs and an unknown one is refused', () => {
  assert.deepEqual(defaults(mathLab), { report: 'google-2019' });
  assert.equal(mathLab.controls[0].options!.length, 10);
  for (const r of reports) {
    const rows = runMathLab(mathLab, { report: r.id });
    assert.equal(rows.length, 9);
    assert.ok(rows.every((x) => x.value && !/NaN|undefined|Infinity/.test(x.value)), r.id);
    assert.ok(row(r.id, 'Read at').includes('arXiv') || r.id === 'gao-2025');
  }
  assert.throws(() => runMathLab(mathLab, { report: 'none' }), InputError);
});
