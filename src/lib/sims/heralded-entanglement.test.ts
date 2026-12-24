import test from 'node:test';
import assert from 'node:assert/strict';
import { armEfficiency, twoPhoton, onePhoton, triesPerSecond, mathLab, guess } from './heralded-entanglement.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, rel = 1e-12) =>
  assert.ok(Math.abs(got - want) <= rel * Math.max(Math.abs(want), 1e-300), `${got} is not ${want}`);

// Independent check of the one-photon scheme: follow every amplitude.
// Each node is sqrt(a)|up, one photon> + sqrt(1-a)|down, no photon>. A photon is lost to its own side mode
// with chance 1 - eta. The survivors meet at a 50:50 splitter, so two of them bunch. Detectors do not count.
function followAmplitudes(a: number, eta: number) {
  const half = Math.SQRT1_2;
  const terms = new Map<string, Map<string, number>>(); // detector counts and lost photons -> spin amplitudes
  for (const brightA of [0, 1]) for (const brightB of [0, 1])
    for (const lostA of brightA ? [0, 1] : [0]) for (const lostB of brightB ? [0, 1] : [0]) {
      const weight = Math.sqrt(brightA ? a : 1 - a) * Math.sqrt(brightB ? a : 1 - a)
        * (brightA ? Math.sqrt(lostA ? 1 - eta : eta) : 1) * (brightB ? Math.sqrt(lostB ? 1 - eta : eta) : 1);
      const inA = brightA && !lostA, inB = brightB && !lostB;
      const out: [number, number, number][] = inA && inB ? [[2, 0, half], [0, 2, -half]]
        : inA ? [[1, 0, half], [0, 1, half]] : inB ? [[1, 0, half], [0, 1, -half]] : [[0, 0, 1]];
      for (const [c, d, amp] of out) {
        const key = `${c}${d}${lostA}${lostB}`;
        const spins = terms.get(key) ?? new Map<string, number>();
        const spin = `${brightA}${brightB}`;
        spins.set(spin, (spins.get(spin) ?? 0) + weight * amp);
        terms.set(key, spins);
      }
    }
  return [0, 1].map((detector) => {
    let click = 0, good = 0;
    for (const [key, spins] of terms) {
      const counts = [Number(key[0]), Number(key[1])];
      if (!(counts[detector] > 0 && counts[1 - detector] === 0)) continue;
      for (const amp of spins.values()) click += amp * amp;
      const overlap = half * ((spins.get('10') ?? 0) + (detector ? -1 : 1) * (spins.get('01') ?? 0));
      good += overlap * overlap;
    }
    return { click, fidelity: good / click };
  });
}

test('Given the one-photon scheme, then the formulas match a run over every amplitude', () => {
  for (const a of [0.05, 0.1, 0.3, 1]) for (const eta of [1e-4, 0.01, 0.5, 1]) {
    const [first, second] = followAmplitudes(a, eta);
    const { p, fidelity } = onePhoton(a, eta);
    near(p, first.click + second.click, 1e-9);
    near(fidelity, first.fidelity, 1e-9);
    near(fidelity, second.fidelity, 1e-9);
  }
});

test('Given the limits, then fidelity goes to 1 - a at high loss and to 1 as a goes to 0', () => {
  near(onePhoton(0.05, 1e-9).fidelity, 0.95, 1e-6);
  assert.ok(onePhoton(1e-9, 0.5).fidelity > 1 - 1e-8);
  assert.equal(onePhoton(1, 0.5).fidelity, 0);
});

test('Given the two-photon scheme, then half of the both-arrive cases herald', () => {
  near(twoPhoton(1, 1), 0.5);
  near(twoPhoton(0.02, 0.5), 0.005);
  // At high loss the one-photon scheme is ahead by about 4a/eta.
  near(onePhoton(0.1, 1e-6).p / twoPhoton(1e-6, 1e-6), (4 * 0.1) / 1e-6, 1e-6);
});

test('Given a fiber between the two nodes, then each photon crosses half of it', () => {
  near(armEfficiency(0, 0.1), 0.1);
  near(armEfficiency(100, 1), 0.1);
  near(twoPhoton(armEfficiency(100, 1), armEfficiency(100, 1)), 0.005);
  assert.equal(triesPerSecond(25), 8000);
});

test('Given bad numbers, then there is no result', () => {
  for (const bad of [0, -0.1, 1.1, NaN, Infinity]) {
    assert.throws(() => twoPhoton(bad, 0.5), InputError);
    assert.throws(() => twoPhoton(0.5, bad), InputError);
    assert.throws(() => onePhoton(bad, 0.5), InputError);
    assert.throws(() => onePhoton(0.5, bad), InputError);
  }
  for (const bad of [-1, NaN, Infinity]) assert.throws(() => armEfficiency(bad, 0.5), InputError);
  for (const bad of [0, -1, NaN, Infinity]) assert.throws(() => triesPerSecond(bad), InputError);
});

const text = (settings: Record<string, string>) =>
  runMathLab(mathLab, { ...defaults(mathLab), ...settings }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given lab settings, then the numbers follow the formulas', () => {
  assert.deepEqual(defaults(mathLab), { scheme: 'two', km: '10', device: '0.1', a: '0.1' });
  // 10 km: each arm is 1 dB, so eta = 0.1 * 10^-0.1 = 0.0794; p = eta^2/2 = 0.00315; 20,000 tries a second.
  const start = text({});
  for (const part of ['0.0794', '0.00315', '1 (ideal)', '20,000', '63.1']) assert.ok(start.includes(part), part + ' in ' + start);
  // One-photon at 110 km: each arm 11 dB, eta = 0.00794, p = 0.00159, F = 0.90.
  const far = text({ scheme: 'one', km: '110' });
  for (const part of ['0.00794', '0.00159', '0.9', '1,820']) assert.ok(far.includes(part), part + ' in ' + far);
  for (const bad of [{ scheme: 'three' }, { km: '7' }, { device: '1' }, { a: '0.5' }] as Record<string, string>[])
    assert.throws(() => text(bad), InputError);
});

test('Given every lab setting, then chances stay between 0 and 1', () => {
  const values = (key: string) => mathLab.controls.find((c) => c.key === key)!.options!.map((o) => o.value);
  for (const scheme of values('scheme')) for (const km of values('km')) for (const device of values('device')) for (const a of values('a')) {
    const rows = runMathLab(mathLab, { scheme, km, device, a });
    assert.equal(rows.length, 5);
    for (const row of rows) assert.ok(!/NaN|Infinity|undefined/.test(row.value), row.value);
  }
});

test('Given ten times fewer photons per arm, then the guess answer follows from the formulas', () => {
  assert.equal(guess.choices[guess.answer], '100 times with two photons, about 10 times with one');
});
