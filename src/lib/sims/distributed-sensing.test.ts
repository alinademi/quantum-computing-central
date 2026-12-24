import test from 'node:test';
import assert from 'node:assert/strict';
import { variances, mathLab, guess } from './distributed-sensing.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, rel = 1e-6) =>
  assert.ok(Math.abs(got - want) <= rel * Math.abs(want), `${got} is not ${want}`);

// Independent check with a full density matrix. A block of qubits starts in GHZ, each qubit picks up the
// phase of its site and keeps a share eta of its off-diagonal terms, and the product of all X readings is
// taken. The error of the block's summed phase is the spread of that product over its slope.
function blockVariance(phases: number[], eta: number): number {
  const n = phases.length, dim = 2 ** n;
  const ghz = (row: number, col: number) => ((row === 0 || row === dim - 1) && (col === 0 || col === dim - 1) ? 0.5 : 0);
  const meanX = (sum: number[]) => {
    // Real and imaginary parts of the whole matrix after the phases and the noise.
    const rho = Array.from({ length: dim }, (_, row) => Array.from({ length: dim }, (_, col) => {
      let angle = 0, kept = 1;
      for (let q = 0; q < n; q++) {
        const a = (row >> q) & 1, b = (col >> q) & 1;
        angle += (b - a) * sum[q];
        if (a !== b) kept *= eta;
      }
      const size = ghz(row, col) * kept;
      return [size * Math.cos(angle), size * Math.sin(angle)];
    }));
    // tr(rho X...X): X on every qubit sends each basis state to its complement.
    return rho.reduce((total, line, row) => total + line[dim - 1 - row][0], 0);
  };
  // Move the working point so that the summed phase sits where the fringe is steepest.
  const turn = (Math.PI / 2 - phases.reduce((s, x) => s + x, 0)) / n;
  const at = (delta: number) => meanX(phases.map((x) => x + turn + delta));
  const h = 1e-5, slope = (at(h) - at(-h)) / (2 * h * n); // slope against the summed phase
  return (1 - at(0) ** 2) / slope ** 2;
}

// Error variance of the average of the site phases, built from blocks of the check above.
function byHand(sites: number[], m: number, eta: number) {
  const n = sites.length;
  const each = (phase: number) => blockVariance([phase], eta) / m; // m single qubits, averaged
  const perSite = (phase: number) => blockVariance(Array(m).fill(phase), eta) / m ** 2; // phase = block sum / m
  const all = blockVariance(sites.flatMap((phase) => Array(m).fill(phase)), eta) / (n * m) ** 2;
  return {
    separate: sites.reduce((s, x) => s + each(x), 0) / n ** 2,
    perSite: sites.reduce((s, x) => s + perSite(x), 0) / n ** 2,
    across: all,
  };
}

test('Given up to six qubits, then the three formulas match the density matrix', () => {
  for (const [n, m] of [[1, 1], [1, 3], [2, 1], [2, 3], [3, 2], [4, 1], [6, 1]])
    for (const eta of [1, 0.9, 0.7]) {
      const sites = Array.from({ length: n }, (_, k) => 0.3 + 0.2 * k); // unequal phases
      const want = byHand(sites, m, eta), got = variances(n, m, eta);
      near(got.separate, want.separate);
      near(got.perSite, want.perSite);
      near(got.across, want.across);
    }
});

test('Given no noise, then entangling across sites wins by the number of sites over per-site entanglement', () => {
  for (const [n, m] of [[2, 1], [4, 2], [10, 4]]) {
    const v = variances(n, m, 1);
    near(v.separate, 1 / (n * m), 1e-12);
    near(v.perSite / v.across, n, 1e-12);
  }
});

test('Given one site or one probe a site, then the strategies that are the same thing agree', () => {
  const one = variances(1, 3, 0.8), single = variances(4, 1, 0.8);
  near(one.perSite, one.across, 1e-12);
  near(single.separate, single.perSite, 1e-12);
});

test('Given noise, then across sites beats no entanglement only above the known threshold', () => {
  for (const n of [2, 4, 10]) {
    const edge = n ** (-1 / (2 * (n - 1)));
    const above = variances(n, 1, edge + 0.001), below = variances(n, 1, edge - 0.001);
    assert.ok(above.across < above.separate && below.across > below.separate);
  }
});

test('Given bad numbers, then there is no result', () => {
  for (const bad of [0, -1, 1.5, NaN, Infinity]) {
    assert.throws(() => variances(bad, 1, 1), InputError);
    assert.throws(() => variances(2, bad, 1), InputError);
  }
  for (const bad of [0, -0.1, 1.1, NaN]) assert.throws(() => variances(2, 1, bad), InputError);
});

const text = (settings: Record<string, string>) =>
  runMathLab(mathLab, { ...defaults(mathLab), ...settings }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given lab settings, then the standard errors follow the formulas', () => {
  assert.deepEqual(defaults(mathLab), { sites: '4', probes: '1', eta: '1' });
  // Four sites, one probe, no noise: 1/sqrt(4) = 0.5 without entanglement, 1/4 = 0.25 across.
  const start = text({});
  for (const part of ['0.5 rad', '0.25 rad', '4 times smaller']) assert.ok(start.includes(part), part + ' in ' + start);
  // Ten sites, eta 0.7: across sites is now far worse.
  assert.ok(text({ sites: '10', eta: '0.7' }).includes('times larger'), text({ sites: '10', eta: '0.7' }));
  for (const bad of [{ sites: '3' }, { probes: '2' }, { eta: '0.5' }] as Record<string, string>[])
    assert.throws(() => text(bad), InputError);
});

test('Given every lab setting, then every row is a number', () => {
  const values = (key: string) => mathLab.controls.find((c) => c.key === key)!.options!.map((o) => o.value);
  for (const sites of values('sites')) for (const probes of values('probes')) for (const eta of values('eta'))
    for (const row of runMathLab(mathLab, { sites, probes, eta })) assert.ok(!/NaN|Infinity|undefined/.test(row.value), row.value);
});

test('Given four sites and one qubit each, then the guess answer follows from the formulas', () => {
  assert.equal(guess.choices[guess.answer], '4 times');
});
