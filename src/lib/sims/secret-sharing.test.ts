import test from 'node:test';
import assert from 'node:assert/strict';
import { c, abs2, add, conj, mul, sub, inner, apply1, cnot, tensor, ket0, H, S, X, Y, Z, I, dagger, matMul, matVec, kron, type C, type State, type Matrix } from '../quantum.ts';
import { ghz } from './ghz-paradox.ts';
import { SECRETS, BELLS, BELL_STATES, held, alone, encode, rebuild, shareState, mathLab, guess, type Bell } from './secret-sharing.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const EPS = 1e-10;
function near(a: number, b: number) { assert.ok(Math.abs(a - b) < EPS, `${a} != ${b}`); }
const same = (a: Matrix, b: Matrix) => a.forEach((row, i) => row.forEach((z, j) => { near(z.re, b[i][j].re); near(z.im, b[i][j].im); }));
const diag = (...p: number[]): Matrix => p.map((x, i) => p.map((_, j) => c(i === j ? x : 0)));
const r = 1 / Math.sqrt(2);
// Typed by hand from the paper's eq. (19): Alice's result, the helper's x result, the fix on the last qubit.
// The paper calls the first two states here Ψ± and the last two Φ±; these are the site's names.
const FIX: Record<Bell, Record<'+' | '-', Matrix>> = {
  'Φ+': { '+': I, '-': Z }, 'Φ−': { '+': Z, '-': I }, 'Ψ+': { '+': X, '-': matMul(X, Z) }, 'Ψ−': { '+': matMul(X, Z), '-': X },
};
const secrets: State[] = [...Object.values(SECRETS), [c(0.6), c(0, 0.8)], [c(0.28, 0.96), c(0)]];
const row = (values: Record<string, string>, start: string) => runMathLab(mathLab, values).find((x) => x.label.startsWith(start))!.value;

test('Given the four secrets of the lab, then each is a unit qubit as named', () => {
  assert.deepEqual(Object.keys(SECRETS), ['zero', 'one', 'plus', 'tilted']);
  near(SECRETS.plus[0].re, r); near(SECRETS.plus[1].re, r);
  near(SECRETS.tilted[0].re, Math.sqrt(3) / 2); near(SECRETS.tilted[1].re, 0.5);
});

// The site's names, written out here by hand as its Bell state lessons write them: Φ± = (|00⟩±|11⟩)/√2 and Ψ± = (|01⟩±|10⟩)/√2.
test('Given Alice’s four results, then each name is the Bell state the site gives that name', () => {
  const h = Math.SQRT1_2;
  const site = { 'Φ+': [h, 0, 0, h], 'Φ−': [h, 0, 0, -h], 'Ψ+': [0, h, h, 0], 'Ψ−': [0, h, -h, 0] };
  assert.deepEqual([...BELLS], Object.keys(site));
  for (const name of BELLS) BELL_STATES[name].forEach((z, i) => { near(z.re, site[name][i]); near(z.im, 0); });
});

test('GHZ split: given every secret, Alice result and helper result, then the fix of eq. (19) gives the secret', () => {
  assert.deepEqual(BELLS, ['Φ+', 'Φ−', 'Ψ+', 'Ψ−']);
  for (const secret of secrets) for (const bell of BELLS) for (const x of ['+', '-'] as const) {
    const { chance, state } = held(secret, bell, x);
    near(chance, 1 / 8);
    near(abs2(inner(secret, matVec(FIX[bell][x], state))), 1);
  }
});

test('GHZ split: given one helper alone, then he holds only the 0 and 1 chances, or nothing without Alice’s result', () => {
  for (const secret of secrets) {
    const a = abs2(secret[0]), b = abs2(secret[1]);
    same(alone(secret, 'Φ+'), diag(a, b)); same(alone(secret, 'Φ−'), diag(a, b));
    same(alone(secret, 'Ψ+'), diag(b, a)); same(alone(secret, 'Ψ−'), diag(b, a));
    same(alone(secret, null), diag(0.5, 0.5));
  }
});

test('GHZ classical bit: given X or Y for each of three, then even numbers of Y fix the parity and odd numbers tell nothing', () => {
  const measure = (s: State, q: number, basis: string) => apply1(basis === 'Y' ? apply1(s, dagger(S), q) : s, H, q);
  let valid = 0;
  for (const bases of ['XXX', 'XXY', 'XYX', 'XYY', 'YXX', 'YXY', 'YYX', 'YYY']) {
    const p = [...bases].reduce((s, basis, q) => measure(s, q, basis), ghz()).map(abs2);
    const ys = bases.split('Y').length - 1;
    p.forEach((chance, i) => {
      const parity = ((i >> 2) ^ (i >> 1) ^ i) & 1;
      near(chance, ys % 2 ? 1 / 8 : parity === (ys === 0 ? 0 : 1) ? 1 / 4 : 0);
    });
    if (ys % 2 === 0) valid++;
    // One helper alone: his bit and Alice's bit are independent and even.
    for (const q of [1, 2]) for (const a of [0, 1]) for (const h of [0, 1])
      near(p.reduce((t, x, i) => (((i >> 2) & 1) === a && ((i >> (2 - q)) & 1) === h ? t + x : t), 0), 1 / 4);
  }
  assert.equal(valid, 4);
});

test('GHZ classical bit: given a state that keeps all four rules, then it is the GHZ state and nothing else', () => {
  const rules: [Matrix[], number][] = [[[X, X, X], 1], [[X, Y, Y], -1], [[Y, X, Y], -1], [[Y, Y, X], -1]];
  // The projector onto states obeying all four rules has trace 1 and keeps GHZ.
  const project = (s: State) => rules.reduce((v, [ops, sign]) => {
    const moved = matVec(kron(kron(ops[0], ops[1]), ops[2]), v);
    return v.map((z, i) => c((z.re + sign * moved[i].re) / 2, (z.im + sign * moved[i].im) / 2));
  }, s);
  let trace = 0;
  for (let i = 0; i < 8; i++) trace += project(Array.from({ length: 8 }, (_, j) => c(i === j ? 1 : 0)))[i].re;
  near(trace, 1);
  near(abs2(inner(ghz(), project(ghz()))), 1);
});

// Qin et al.: Bob keeps both qubits Alice sends and passes Charlie a new one. Qubits: 0 Alice, 1 and 2 kept by Bob, 3 Charlie's.
test('a dishonest helper: given the four valid basis sets, then he learns both results and no check fails', () => {
  const attacked = cnot(apply1(tensor(ghz(), ket0()), H, 1), 1, 3);
  attacked.forEach((z, k) => {
    const [a, b, cc, e] = [3, 2, 1, 0].map((s) => (k >> s) & 1);
    near(z.re, a === cc && b === e ? (a && b ? -0.5 : 0.5) : 0); near(z.im, 0);
  });
  const measure = (s: State, q: number, basis: string) => apply1(basis === 'Y' ? apply1(s, dagger(S), q) : s, H, q);
  for (const [alice, , charlie] of ['XXX', 'XYY', 'YXY', 'YYX']) {
    const s = measure(measure(attacked, 0, alice), 3, charlie);
    // Bob's two qubits for each pair of results (a, e), read off the state.
    const kept = [0, 1, 2, 3].map((r2) => [0, 1, 2, 3].map((bc) => s[((r2 >> 1) << 3) | (bc << 1) | (r2 & 1)]));
    for (const v of kept) near(v.reduce((t, z) => t + abs2(z), 0), 1 / 4); // Alice and Charlie see even, independent results
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) near(abs2(inner(kept[i], kept[j])), i === j ? 1 / 16 : 0);
  }
  // So Bob measures in the basis of those four states (picked after the bases are said), reads a and e with certainty,
  // and announces b = a ⊕ e, flipped when two of the three used Y. Every check then holds.
  for (const bases of ['XXX', 'XYY', 'YXY', 'YYX']) {
    const flip = bases.includes('Y') ? 1 : 0;
    const s = measure(measure(attacked, 0, bases[0]), 3, bases[2]);
    for (const a of [0, 1]) for (const e of [0, 1]) {
      const kept = [0, 1, 2, 3].map((bc) => s[(a << 3) | (bc << 1) | e]);
      const chance = kept.reduce((t, z) => t + abs2(z), 0);
      let read = -1;
      for (let guessA = 0; guessA < 2; guessA++) for (let guessE = 0; guessE < 2; guessE++) {
        const basisState = [0, 1, 2, 3].map((bc) => s[(guessA << 3) | (bc << 1) | guessE]);
        const p = abs2(inner(basisState, kept)) / (chance * (1 / 4));
        if (p > 1 - EPS) read = guessA * 2 + guessE; else near(p, 0);
      }
      assert.equal(read, a * 2 + e);
      const announced = (read >> 1) ^ (read & 1) ^ flip;
      assert.equal(a ^ announced ^ e, flip);
    }
  }
});

test('qutrit two of three: given any 3-level secret, then one share is the same for every secret', () => {
  const three: State[] = [[c(1), c(0), c(0)], [c(0), c(1), c(0)], [c(0), c(0), c(1)], [c(0.48), c(0, 0.6), c(-0.64)]];
  for (const secret of three) {
    const code = encode(secret);
    assert.equal(code.length, 27);
    near(code.reduce((t, z) => t + abs2(z), 0), 1);
    for (const share of [0, 1, 2]) same(shareState(code, share), diag(1 / 3, 1 / 3, 1 / 3));
  }
});

test('qutrit two of three: given each of the three pairs, then they rebuild the secret and the rest is one fixed state', () => {
  const three: State[] = [[c(1), c(0), c(0)], [c(0), c(1), c(0)], [c(0), c(0), c(1)], [c(0.48), c(0, 0.6), c(-0.64)]];
  for (const secret of three) for (const pair of [0, 1, 2]) {
    const out = rebuild(encode(secret), pair);
    assert.equal(out.length, 27);
    const next = (pair + 1) % 3, last = (pair + 2) % 3;
    // Expected, written out: the secret in register `pair`, and (|00⟩+|12⟩+|21⟩)/√3 in the registers `next`, `last`.
    const want = Array.from({ length: 27 }, () => c(0));
    for (let s = 0; s < 3; s++) for (const [y, z] of [[0, 0], [1, 2], [2, 1]]) {
      const digits = [0, 0, 0];
      digits[pair] = s; digits[next] = y; digits[last] = z;
      want[9 * digits[0] + 3 * digits[1] + digits[2]] = c(secret[s].re / Math.sqrt(3), secret[s].im / Math.sqrt(3));
    }
    out.forEach((z, i) => { near(z.re, want[i].re); near(z.im, want[i].im); });
  }
});

// The page's general code, one case: 5 shares, any 3 rebuild, polynomials over the integers mod 5.
test('polynomial code k=3, n=5: given any 2 shares, then they are the same for every secret, so the other 3 hold it all', () => {
  const p = 5, secret = [c(0.5), c(0, 0.5), c(-0.5), c(0, -0.1), c(Math.sqrt(0.24))];
  const code = Array.from({ length: p ** 5 }, () => c(0));
  for (let s = 0; s < p; s++) for (let c0 = 0; c0 < p; c0++) for (let c1 = 0; c1 < p; c1++) {
    const index = [0, 1, 2, 3, 4].reduce((t, x) => t * p + ((c0 + c1 * x + s * x * x) % p), 0);
    code[index] = add(code[index], c(secret[s].re / p, secret[s].im / p));
  }
  near(code.reduce((t, z) => t + abs2(z), 0), 1);
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
    const rho = new Map<string, C>();
    const groups = new Map<number, [number, C][]>();
    code.forEach((z, k) => {
      if (!abs2(z)) return;
      const digits = [4, 3, 2, 1, 0].map((e) => Math.floor(k / p ** e) % p);
      const mine = digits[i] * p + digits[j];
      const rest = digits.reduce((t, d, q) => (q === i || q === j ? t : t * p + d), 0);
      (groups.get(rest) ?? groups.set(rest, []).get(rest)!).push([mine, z]);
    });
    for (const list of groups.values()) for (const [u, a] of list) for (const [v, b] of list)
      rho.set(u + ',' + v, add(rho.get(u + ',' + v) ?? c(0), mul(a, conj(b))));
    for (let u = 0; u < 25; u++) for (let v = 0; v < 25; v++) {
      const d = sub(rho.get(u + ',' + v) ?? c(0), c(u === v ? 1 / 25 : 0));
      near(d.re, 0); near(d.im, 0);
    }
  }
});

test('the lab: all 24 settings run, with the numbers of the page', () => {
  assert.deepEqual(defaults(mathLab), { method: 'ghz', secret: 'tilted', who: 'charlie' });
  for (const method of ['ghz', 'qutrit']) for (const secret of Object.keys(SECRETS)) for (const who of ['bob', 'charlie', 'both'])
    assert.ok(runMathLab(mathLab, { method, secret, who }).every((x) => x.label && x.value && !x.value.includes('NaN')));
  const d = defaults(mathLab);
  assert.equal(row(d, 'Charlie holds after Alice says Φ'), '0: 75%, 1: 25%, no phase');
  assert.equal(row(d, 'Charlie holds after Alice says Ψ'), '0: 25%, 1: 75%, no phase');
  assert.equal(row(d, 'Charlie holds before Alice says'), '0: 50%, 1: 50%, no phase');
  assert.equal(row({ ...d, secret: 'plus' }, 'Charlie holds after Alice says Φ'), '0: 50%, 1: 50%, no phase');
  assert.equal(row({ ...d, who: 'both' }, 'Match with the secret'), '100%');
  assert.equal(row({ ...d, method: 'qutrit' }, 'Charlie’s share alone'), '0: 33.3%, 1: 33.3%, 2: 33.3%, no phase');
  assert.equal(row({ ...d, method: 'qutrit', who: 'both' }, 'Match with the secret'), '100%');
});

test('Guess and input errors', () => {
  assert.equal(guess.choices[guess.answer], 'The chances of 0 and 1, but not the phase between them');
  const d = defaults(mathLab);
  for (const v of [{ ...d, method: 'xor' }, { ...d, secret: 'two' }, { ...d, who: 'alice' }, { method: 'ghz' }, { ...d, extra: '1' }])
    assert.throws(() => runMathLab(mathLab, v), InputError);
});
