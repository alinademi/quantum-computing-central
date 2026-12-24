import test from 'node:test';
import assert from 'node:assert/strict';
import { SOURCES, guessRaw, keptPerRaw, repeatOutput, mathLab, guess } from './randomness-extraction.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance = 1e-12) => assert.ok(Math.abs(a - b) <= tolerance, `${a} != ${b}`);
const row = (source: string, start: string) => runMathLab(mathLab, { ...defaults(mathLab), source }).find((x) => x.label.startsWith(start))!.value;
const N = 16;
/** Chance of one raw bit given the one before (undefined for the first). Written from the source descriptions. */
const step = (kind: string, rate: number, bit: number, last?: number) =>
  kind === 'bias' ? (bit ? rate : 1 - rate) : last === undefined ? 0.5 : bit === last ? rate : 1 - rate;
/** Every raw string of N bits with its chance, its von Neumann outputs and where each output's pair ended. */
function all(kind: string, rate: number) {
  return Array.from({ length: 2 ** N }, (_, code) => {
    const bits = Array.from({ length: N }, (_, i) => (code >> (N - 1 - i)) & 1);
    const chance = bits.reduce((p, b, i) => p * step(kind, rate, b, bits[i - 1]), 1);
    const out: number[] = [], end: number[] = [];
    for (let i = 0; i < N; i += 2) if (bits[i] !== bits[i + 1]) { out.push(bits[i]); end.push(i + 2); }
    return { chance, out, end };
  });
}

test('Given any source, then von Neumann keeps the stated share of bits, exactly', () => {
  for (const { kind, rate } of Object.values(SOURCES))
    near(all(kind, rate).reduce((s, x) => s + x.chance * x.out.length, 0) / N, keptPerRaw(kind, rate));
});

test('Given independent biased bits, then every output string of a length is equally likely', () => {
  for (const rate of [0.5, 0.7, 0.9]) {
    const strings = all('bias', rate);
    for (const k of [1, 2, 3]) {
      const seen = new Map<string, number>();
      for (const { chance, out } of strings) if (out.length >= k) { const w = out.slice(0, k).join(''); seen.set(w, (seen.get(w) ?? 0) + chance); }
      assert.equal(seen.size, 2 ** k);
      for (const p of seen.values()) near(p, [...seen.values()][0]);
    }
    near(repeatOutput('bias', rate), 0.5);
  }
});

test('Given a source with memory, then older outputs do not change the odds of the next one', () => {
  for (const rate of [0.7, 0.9]) {
    const groups = new Map<string, { flip: number; total: number }>();
    for (const { chance, out, end } of all('memory', rate)) for (let k = 1; k < out.length; k++) for (const known of [1, 2, 3]) {
      if (known > k) continue;
      // Same place where the last known output was made; history = the last `known` outputs and how many came before.
      const key = `${end[k - 1]}|${k}|${out.slice(k - known, k).join('')}`;
      const g = groups.get(key) ?? { flip: 0, total: 0 };
      g.total += chance; if (out[k] !== out[k - 1]) g.flip += chance;
      groups.set(key, g);
    }
    const byEnd = new Map<string, number>();
    for (const [key, { flip, total }] of groups) {
      const end = key.split('|')[0];
      if (!byEnd.has(end)) byEnd.set(end, flip / total);
      near(flip / total, byEnd.get(end)!, 1e-9);
    }
    assert.ok(groups.size > 100);
  }
});

test('Given a source with memory, then the next output repeats the last with chance 1/(1+2r)', () => {
  for (const r of [0.5, 0.7, 0.9]) {
    // Follow the chain pair by pair from the raw bit that ended the last kept pair: the last output is then 1 − b.
    let same = 1, other = 0, repeats = 0, flips = 0; // chance the state is that bit b, or its opposite
    for (let i = 0; i < 2000; i++) {
      const next = [0, 0];
      for (const [state, mass] of [[0, same], [1, other]]) for (const x of [0, 1]) for (const y of [0, 1]) {
        const p = mass * step('memory', r, x, state) * step('memory', r, y, x);
        if (x === y) next[y] += p; else if (x === 1) repeats += p; else flips += p; // b = 0, so the last output was 1
      }
      [same, other] = next;
    }
    near(repeats + flips, 1);
    near(repeatOutput('memory', r), repeats);
    near(repeats, 1 / (1 + 2 * r));
  }
});

test('the lab: each source shows the raw odds and the odds after von Neumann', () => {
  assert.deepEqual(mathLab.controls[0].options!.map((o) => o.value), Object.keys(SOURCES));
  const table = Object.keys(SOURCES).map((s) => ['Share of 1s in the raw', 'Chance to guess the next raw', 'Min-entropy', 'Bits kept', 'Share of 1s after', 'Chance to guess the next output'].map((label) => row(s, label)));
  assert.deepEqual(table, [
    ['50%', '50%', '1 bit', '0.25', '50%', '50%'],
    ['70%', '70%', '0.515 bits', '0.21', '50%', '50%'],
    ['90%', '90%', '0.152 bits', '0.09', '50%', '50%'],
    ['50%', '70%', '0.515 bits', '0.15', '50%', '58.3%'],
    ['50%', '90%', '0.152 bits', '0.05', '50%', '64.3%'],
  ]);
  for (const s of ['memory70', 'memory90']) assert.match(row(s, 'What happened'), /half 1s, yet you can guess/);
  for (const s of ['fair', 'bias70', 'bias90']) assert.match(row(s, 'What happened'), /fair and independent/);
  for (const s of Object.keys(SOURCES)) near(guessRaw(SOURCES[s].rate), Number.parseFloat(row(s, 'Chance to guess the next raw')) / 100);
  assert.throws(() => row('quantum', 'Share'), InputError);
});

test('Guess: after von Neumann a 90% memory source is still guessable 64% of the time', () => {
  assert.equal(guess.choices[guess.answer], '64%');
  assert.equal(guess.choices.length, 3);
});

test('Given a two-universal hash with a uniform seed, then the output is within the leftover hash bound', () => {
  // All m-by-n binary matrices, on every uniform source of 2^k strings out of 2^3: the average distance from uniform.
  const n = 3;
  for (const m of [1, 2]) for (const k of [1, 2, 3]) {
    const seeds = 2 ** (n * m), hash = (h: number, x: number) => Array.from({ length: m }, (_, r) => {
      let v = (h >> (n * r)) & x, parity = 0; while (v) { parity ^= v & 1; v >>= 1; } return parity << r; }).reduce((a, b) => a | b, 0);
    let worst = 0;
    for (let set = 0; set < 2 ** 8; set++) {
      const xs = Array.from({ length: 8 }, (_, x) => x).filter((x) => (set >> x) & 1);
      if (xs.length !== 2 ** k) continue;
      let distance = 0;
      for (let h = 0; h < seeds; h++) {
        const count = new Array(2 ** m).fill(0);
        for (const x of xs) count[hash(h, x)]++;
        distance += count.reduce((s, c) => s + Math.abs(c / xs.length - 2 ** -m), 0) / 2;
      }
      worst = Math.max(worst, distance / seeds);
    }
    assert.ok(worst <= 0.5 * 2 ** (-(k - m) / 2) + 1e-12, `${m} ${k} ${worst}`);
  }
});
