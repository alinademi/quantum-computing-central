import test from 'node:test';
import assert from 'node:assert/strict';
import { lattices, original, reports, mathLab, guess } from './annealing-claims.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const by = (id: string) => reports.find((r) => r.id === id)!;

// Independent source: D-Wave's published comment (25 March 2025) on the first reply.
test('Given D-Wave’s comment on the first reply, then our rows for that reply agree with it', () => {
  const r = by('tindall-v1').runs;
  assert.equal(r.biclique, undefined); // "did not attempt the most complex lattice geometry"
  assert.ok(r.diamond!.spins <= 54 && r.cubic!.spins <= 54); // "3D lattices ... up to 54 qubits"
  assert.equal(r.square!.spins, 18 * 18); // "two lattice sizes (14x14 and 18x18)"
  assert.ok(original.diamond === 567 && original.diamond > r.diamond!.spins); // "up to 567 qubits"
  assert.equal(by('mauron').runs.diamond!.spins, 128); // "diamond lattices of size N <= 128"
  assert.deepEqual(Object.keys(by('mauron').runs), ['diamond']);
});

// Independent source: D-Wave's statement of 26 May 2026 says the only major change is larger diamond data.
test('Given the journal version, then only the diamond size differs from the first version', () => {
  for (const [id] of lattices) {
    const a = by('tindall-v1').runs[id], b = by('tindall-v4').runs[id];
    if (id === 'diamond') assert.ok(b!.spins > a!.spins);
    else assert.equal(b?.spins, a?.spins);
  }
});

test('Given every lattice, then the lab lists the claim and every report in date order', () => {
  assert.deepEqual(defaults(mathLab), { lattice: 'square' });
  const times = reports.map((r) => Date.parse(r.date));
  assert.ok(times.every((t, i) => Number.isFinite(t) && (!i || t > times[i - 1])), String(times));
  for (const [id] of lattices) {
    const rows = runMathLab(mathLab, { lattice: id });
    assert.equal(rows.length, reports.length + 1);
    assert.ok(rows[0].value.includes(String(original[id])));
    for (const [i, r] of reports.entries()) {
      const x = r.runs[id], row = rows[i + 1];
      assert.equal(row.value === 'Not run on this lattice', !x);
      if (x) assert.ok(row.value.startsWith(`Run, up to ${x.spins} spins. Compared with `));
      assert.equal(row.label.includes('D-Wave coauthors'), r.id === 'nocera');
    }
  }
  assert.throws(() => runMathLab(mathLab, { lattice: 'kagome' }), InputError);
});

test('Given the guess, then the answer is the one lattice the first reply lacks', () => {
  assert.equal(lattices.filter(([id]) => !by('tindall-v1').runs[id]).length, 1);
  assert.equal(guess.choices[guess.answer], 'Biclique');
});

// The worked example in the lesson: the error measure of the reports, on three pairs.
test('Given three pair correlations with one off by 0.1, then the relative error is about 0.115', () => {
  const exact = [0.5, -0.5, 0.5], got = [0.5, -0.4, 0.5];
  const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);
  const error = Math.sqrt(sum(exact.map((x, i) => (got[i] - x) ** 2)) / sum(exact.map((x) => x * x)));
  assert.equal(error.toFixed(3), '0.115');
});
