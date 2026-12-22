// Independent check for issue #312, part A: quantum.ts, gate-lab.ts, gate-lab-checks.ts, decomposition-support.ts.
// Run from the repo root:  node docs/audits/shared-math-312/core-check.mjs [repo-root]
// Expected values are built here from definitions: BigInt fixed point for trig and roots, string based bit
// positions for wire order, Gaussian integers (exact in binary64) for linear algebra. Nothing expected comes
// from the function under test.
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = resolve(process.argv[2] ?? fileURLToPath(new URL('../../../', import.meta.url)));
const load = p => import(pathToFileURL(join(root, p)).href);
const q = await load('src/lib/quantum.ts');
const g = await load('src/lib/sims/gate-lab.ts');
const h = await load('src/lib/sims/gate-lab-checks.ts');
const { applyExactSupport } = await load('src/lib/sims/decomposition-support.ts');

const table = new Map();
let failures = 0;
function check(name, fn) {
  const row = table.get(name) ?? { checks: 0, failed: 0 };
  table.set(name, row);
  row.checks++;
  try { fn(); } catch (e) {
    row.failed++; failures++;
    if (row.failed === 1) console.log('FAIL ' + name + ': ' + String(e.message).split('\n').slice(0, 4).join(' '));
  }
}
const same = (name, got, want) => check(name, () => assert.deepEqual(got, want));
const rejects = (name, fn) => check(name, () => assert.throws(fn));

// ---- independent complex arithmetic: pairs [re, im]
const P0 = [0, 0], P1 = [1, 0];
const cadd = (a, b) => [a[0] + b[0], a[1] + b[1]];
const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cconj = a => [a[0], -a[1]];
const pair = z => [z.re + 0, z.im + 0];
const pairs = s => s.map(pair);
const rows = m => m.map(pairs);
const lib = s => s.map(z => q.c(z[0], z[1]));
const libm = m => m.map(lib);
const clean = v => v.map(z => [z[0] + 0, z[1] + 0]);
const cleanm = m => m.map(clean);
function near(name, got, want, tol = 1e-15) {
  check(name, () => {
    const a = got.flat(Infinity), b = want.flat(Infinity);
    assert.equal(a.length, b.length);
    a.forEach((x, i) => assert.ok(Math.abs(x - b[i]) <= tol, 'at ' + i + ': ' + x + ' != ' + b[i]));
  });
}
const mv = (m, v) => m.map(r => r.reduce((t, x, j) => cadd(t, cmul(x, v[j])), P0));
const mm = (a, b) => a.map(r => b[0].map((_, j) => r.reduce((t, x, k) => cadd(t, cmul(x, b[k][j])), P0)));
const dag = m => m[0].map((_, j) => m.map(r => cconj(r[j])));
const tens = (a, b) => a.flatMap(x => b.map(y => cmul(x, y)));
const bin = (i, n) => n === 0 ? '' : i.toString(2).padStart(n, '0');
// Embed a k-wire matrix u on the listed wires (first listed = leftmost bit of u), by bit strings.
function embed(u, wires, n) {
  const N = 2 ** n;
  return Array.from({ length: N }, (_, i) => Array.from({ length: N }, (_, j) => {
    const a = bin(i, n), b = bin(j, n);
    for (let w = 0; w < n; w++) if (!wires.includes(w) && a[w] !== b[w]) return P0;
    const sub = s => parseInt(wires.map(w => s[w]).join('') || '0', 2);
    return u[sub(a)][sub(b)];
  }));
}
// Small Gaussian integers: every product and sum below is exact.
let seed = 12345;
const int = () => { seed = (seed * 48271) % 2147483647; return (seed % 7) - 3; };
const gvec = n => Array.from({ length: n }, () => [int(), int()]);
const gmat = (r, c = r) => Array.from({ length: r }, () => gvec(c));
const nonzero = n => { const v = gvec(n); v[0] = [1, 2]; return v; };

// ---- BigInt fixed point (320 bits) for trig and square roots
const B = 320n, ONE = 1n << B;
const fmul = (a, b) => (a * b) >> B;
function isqrt(n) { if (n < 2n) return n; let x = 1n << BigInt((n.toString(2).length + 1) >> 1); for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; } }
const fsqrt = a => isqrt(a << B);
function atanInv(x) { let p = ONE / x, sum = p; for (let k = 3n; p; k += 2n) { p /= x * x; sum += (k % 4n === 1n ? p : -p) / k; } return sum; }
const PI = 16n * atanInv(5n) - 4n * atanInv(239n);
const toNum = a => Number(a) / 2 ** 320;
function cis(x) { // [cos, sin] of a fixed point angle by Taylor series
  x %= 2n * PI;
  let c = ONE, s = x, tc = ONE, ts = x;
  for (let k = 1n; k < 200n; k++) {
    tc = -fmul(fmul(tc, x), x) / ((2n * k - 1n) * (2n * k)); c += tc;
    ts = -fmul(fmul(ts, x), x) / ((2n * k) * (2n * k + 1n)); s += ts;
  }
  return [c, s];
}
const fix = x => { const v = x * 2 ** 120; assert.ok(Number.isInteger(v)); return BigInt(v) << (B - 120n); };
// expi returns exact values when the argument equals k*(PI/4) in binary64, while cos/sin of that rounded
// number differ from them by up to |k| * 1.3e-16. Grids that reach such arguments use 1e-15.
const cisNum = x => cis(fix(x)).map(toNum); // of the binary64 number x itself
const cisDeg = d => cis(PI * BigInt(Math.round(d * 16)) / 2880n).map(toNum);
const S = Math.SQRT1_2;
const X = [[P0, P1], [P1, P0]], Y = [[P0, [0, -1]], [[0, 1], P0]], Z = [[P1, P0], [P0, [-1, 0]]];
const I = [[P1, P0], [P0, P1]], H = [[[S, 0], [S, 0]], [[S, 0], [-S, 0]]];
const kr = (a, b) => a.flatMap(ra => b.map(rb => ra.flatMap(x => rb.map(y => cmul(x, y)))));
// exp(-i t P) = cos t I - i sin t P when P*P = I
const expP = (P, co, si) => P.map((r, i) => r.map((x, j) => cadd([i === j ? co : 0, 0], cmul([0, -si], x))));

// ================= quantum.ts
for (const a of [-3, -1, 0, 2, 5]) for (const b of [-4, 0, 1]) for (const x of [-2, 0, 3]) for (const y of [-1, 0, 7]) {
  const z = q.c(a, b), w = q.c(x, y);
  same('c/add/sub/mul/scale/conj', pairs([z, q.add(z, w), q.sub(z, w), q.mul(z, w), q.scale(z, x), q.conj(z)]),
    clean([[a, b], [a + x, b + y], [a - x, b - y], [a * x - b * y, a * y + b * x], [a * x, b * x], [a, -b]]));
}
for (const [a, b, r] of [[3, 4, 5], [-5, 12, 13], [8, -15, 17], [-7, -24, 25], [0, 0, 0]])
  same('abs2/abs', [q.abs2(q.c(a, b)), q.abs(q.c(a, b))], [r * r, r]);
for (let k = -3; k <= 4; k++) near('arg', [q.arg(q.c(...cisDeg(45 * k)))], [k * Math.PI / 4]);
same('arg', [q.arg(q.c(-1, 0)), q.arg(q.c(-1, -0))], [Math.PI, -Math.PI]); // the sign of a zero picks the branch

const eighth = [[1, 0], [S, S], [0, 1], [-S, S], [-1, 0], [-S, -S], [0, -1], [S, -S]];
for (let k = -32; k <= 32; k++) same('expi exact octants', pair(q.expi(k * (Math.PI / 4))), clean([eighth[((k % 8) + 8) % 8]])[0]);
for (const k of [-40, -33, 33, 40]) near('expi beyond 32 octants', pair(q.expi(k * (Math.PI / 4))), eighth[((k % 8) + 8) % 8], 1e-14);
for (let d = -720; d <= 720; d += 7.5) near('expi degree grid', pair(q.expi(d * Math.PI / 180)), cisNum(d * Math.PI / 180), 1e-15);
for (const t of [Math.PI + 1e-9, 1e-9, 100.5, 12345.678]) near('expi no snapping', pair(q.expi(t)), cisNum(t), 4e-16);
check('expi no snapping', () => assert.notEqual(q.expi(Math.PI + 1e-9).im, 0));

for (let n = 0; n <= 6; n++) for (let i = 0; i < 2 ** n; i++)
  same('basis', pairs(q.basis(n, i)), Array.from({ length: 2 ** n }, (_, k) => [+(k === i), 0]));
for (const [n, i] of [[-1, 0], [31, 0], [1.5, 0], [1, 2], [1, -1], [1, 0.5], [NaN, 0]]) rejects('basis', () => q.basis(n, i));
same('ket0/ket1/plus/minus', [q.ket0(), q.ket1(), q.plus(), q.minus()].map(pairs), [[P1, P0], [P0, P1], [[S, 0], [S, 0]], [[S, 0], [-S, 0]]]);
for (let t = -360; t <= 360; t += 15) for (let p = -360; p <= 360; p += 45) {
  const [co, si] = cisNum(t * Math.PI / 180 / 2), ph = cisNum(p * Math.PI / 180);
  near('fromBloch', pairs(q.fromBloch(t * Math.PI / 180, p * Math.PI / 180)), [[co, 0], [ph[0] * si, ph[1] * si]], 1e-15);
}
for (let k = 0; k < 40; k++) {
  const n = 1 + (k % 6), a = nonzero(n), b = gvec(n), m = 1 + (k % 3), c = gvec(m);
  const ip = a.reduce((t, x, i) => cadd(t, cmul(cconj(x), b[i])), P0), nn = a.reduce((t, x) => t + x[0] * x[0] + x[1] * x[1], 0);
  same('inner (conjugates first)', pair(q.inner(lib(a), lib(b))), clean([ip])[0]);
  same('norm2/probs', [q.norm2(lib(a)), q.probs(lib(a))], [nn, a.map(x => x[0] * x[0] + x[1] * x[1])]);
  same('tensor', pairs(q.tensor(lib(a), lib(c))), clean(tens(a, c)));
  near('normalize', pairs(q.normalize(lib(a))), a.map(x => x.map(v => v / Math.sqrt(nn))), 4e-16);
}
same('inner (conjugates first)', pair(q.inner([q.c(0, 1)], [q.c(1)])), [0, -1]);
rejects('inner (conjugates first)', () => q.inner(q.ket0(), [q.c(1)]));
for (const bad of [[], [q.c(0)], [q.c(NaN)], [q.c(Infinity)], new Array(2)]) rejects('normalize', () => q.normalize(bad));
for (let m = 0; m <= 3; m++) for (let n = 0; n <= 3; n++) for (let i = 0; i < 2 ** m; i++) for (let j = 0; j < 2 ** n; j++)
  same('tensor q0 leftmost', pairs(q.tensor(q.basis(m, i), q.basis(n, j))), pairs(q.basis(m + n, parseInt(bin(i, m) + bin(j, n) || '0', 2))));
same('readoutProbs (no runtime caller)', q.readoutProbs([q.c(1 + 1e-13), q.c(1.1), q.c(1e-9)]), [1, 1.1 * 1.1, 1e-9 * 1e-9]);

same('I X Y Z H S', [q.I, q.X, q.Y, q.Z, q.H, q.S].map(rows), [I, X, Y, Z, H, [[P1, P0], [P0, [0, 1]]]].map(cleanm));
same('T', rows(q.T), [[P1, P0], [P0, [S, S]]]);
const degrees = []; for (let d = -720; d <= 720; d += 7.5) degrees.push(d);
for (const d of degrees) {
  const t = d * Math.PI / 180, [co, si] = cisNum(t / 2), [c1, s1] = cisNum(t);
  near('P', rows(q.P(t)), [[P1, P0], [P0, [c1, s1]]], 1e-15);
  near('RX', rows(q.RX(t)), expP(X, co, si), 1e-15);
  near('RY', rows(q.RY(t)), expP(Y, co, si), 1e-15);
  near('RZ', rows(q.RZ(t)), expP(Z, co, si), 1e-15);
}

for (let k = 0; k < 60; k++) {
  const r = 1 + (k % 4), m = 1 + ((k >> 2) % 3), n = 1 + ((k >> 1) % 4);
  const A = gmat(r, m), Bm = gmat(m, n), v = gvec(m), C = gmat(n, r);
  same('matVec', pairs(q.matVec(libm(A), lib(v))), clean(mv(A, v)));
  same('matMul', rows(q.matMul(libm(A), libm(Bm))), cleanm(mm(A, Bm)));
  same('dagger', rows(q.dagger(libm(A))), cleanm(dag(A)));
  same('kron', rows(q.kron(libm(A), libm(C))), cleanm(kr(A, C)));
  const w = gvec(r); // (A kron C)(v kron w) = Av kron Cw
  same('kron mixed product', pairs(q.matVec(q.kron(libm(A), libm(C)), q.tensor(lib(v), lib(w)))), clean(tens(mv(A, v), mv(C, w))));
}
for (const fn of [() => q.matVec(q.I, [q.c(1)]), () => q.matMul(q.I, []), () => q.matMul([[q.c(1)]], q.I), () => q.matMul(q.I, [[q.c(1), q.c(0)], [q.c(1)]])]) rejects('matVec/matMul shape', fn);

const subsets = list => list.reduce((a, x) => a.concat(a.map(s => [...s, x])), [[]]);
for (let n = 1; n <= 4; n++) for (let t = 0; t < n; t++) {
  const s = nonzero(2 ** n), u = gmat(2);
  same('apply1', pairs(q.apply1(lib(s), libm(u), t)), clean(mv(embed(u, [t], n), s)));
  for (const ctr of subsets([...Array(n).keys()].filter(x => x !== t))) {
    const want = mv(embed(u, [t], n), s).map((z, i) => ctr.every(c => bin(i, n)[c] === '1') ? z : s[i]);
    same('controlled', pairs(q.controlled(lib(s), libm(u), ctr, t)), clean(want));
    if (ctr.length === 1) same('cnot', pairs(q.cnot(lib(s), ctr[0], t)), clean(s.map((_, i) => { const b = bin(i, n).split(''); if (b[ctr[0]] === '1') b[t] = b[t] === '1' ? '0' : '1'; return s[parseInt(b.join(''), 2)]; })));
  }
  const w1 = s.reduce((a, x, i) => a + (bin(i, n)[t] === '1' ? x[0] ** 2 + x[1] ** 2 : 0), 0), W = s.reduce((a, x) => a + x[0] ** 2 + x[1] ** 2, 0);
  same('probOne (raw weight)', q.probOne(lib(s), t), w1);
  for (const u01 of [0, w1 / W - 1e-9, w1 / W + 1e-9, 1 - 2 ** -53]) {
    if (u01 < 0 || u01 >= 1) continue;
    const want = w1 > 0 && (u01 < w1 / W || w1 === W) ? 1 : 0, m = q.measureQubit(lib(s), t, () => u01);
    const kept = s.map((x, i) => +bin(i, n)[t] === want ? x : P0), k = Math.sqrt(kept.reduce((a, x) => a + x[0] ** 2 + x[1] ** 2, 0));
    same('measureQubit outcome', m.result, want);
    near('measureQubit state', pairs(m.state), kept.map(x => x.map(v => v / k)), 4e-16);
  }
}
for (const fn of [() => q.apply1([q.c(0), q.c(0)], q.X, 0), () => q.apply1(q.ket0(), q.X, 1), () => q.apply1(q.ket0(), [[q.c(1)]], 0),
  () => q.apply1([q.c(1), q.c(0), q.c(0)], q.X, 0), () => q.controlled(q.basis(2, 0), q.X, [1], 1), () => q.controlled(q.basis(3, 0), q.X, [0, 0], 1),
  () => q.controlled(q.basis(2, 0), q.X, [2], 1), () => q.probOne(q.ket0(), 1), () => q.measureQubit(q.ket0(), 0, () => 1), () => q.measureQubit([q.c(0), q.c(0)], 0, () => 0)]) rejects('bad gate/measure input', fn);

// draw / sample against half open intervals
for (const p of [[1], [0, 1], [0.25, 0, 0.5, 0.25], [0.5, 0.5, 0], [0.125, 0.875]]) for (let k = 0; k < 64; k++) {
  const u = k / 64; let lo = 0;
  const want = p.findIndex(x => { const hit = x > 0 && u >= lo && u < lo + x; lo += x; return hit; });
  same('draw', q.draw(p, () => u), want);
}
for (const bad of [[], [0.5], [1.1, -0.1], [NaN], new Array(2)]) { rejects('draw', () => q.draw(bad, () => 0)); rejects('sample', () => q.sample(bad, 0, () => 0)); }
for (const u of [1, -0.1, NaN]) rejects('draw', () => q.draw([1], () => u));
for (const shots of [-1, 0.5, Infinity]) rejects('sample', () => q.sample([1], shots, () => 0));
// mulberry32 written again with BigInt mod 2^32
function ref(start) {
  const M = 0xffffffffn; let a = BigInt(start >>> 0);
  return () => { a = (a + 0x6d2b79f5n) & M; let t = a; t = ((t ^ (t >> 15n)) * (t | 1n)) & M; t ^= (t + (((t ^ (t >> 7n)) * (t | 61n)) & M)) & M; return Number((t ^ (t >> 14n)) & M) / 4294967296; };
}
for (const s of [0, 1, 3, 7, 42, 2 ** 31, 2 ** 32 - 1, -1, 1.9]) same('rng', Array.from({ length: 500 }, q.rng(s)), Array.from({ length: 500 }, ref(s)));
same('rng', q.rng()(), ref(1)());
for (const shots of [0, 1, 100, 1000]) {
  const r = ref(9), want = [0, 0, 0, 0];
  for (let k = 0; k < shots; k++) { const u = r(); want[u < 0.25 ? 0 : u < 0.75 ? 2 : 3]++; }
  same('sample', q.sample([0.25, 0, 0.5, 0.25], shots, q.rng(9)), want);
}
for (let k = 0; k < 30; k++) {
  const s = nonzero(2), rho = s.map(a => s.map(b => cmul(a, cconj(b))));
  const tr = P => mm(rho, P).reduce((t, r, i) => t + r[i][0], 0);
  same('bloch', q.bloch(lib(s)).map(x => x + 0), [tr(X), tr(Y), tr(Z)].map(x => x + 0));
}
for (let n = 1; n <= 6; n++) for (let i = 0; i < 2 ** n; i++) same('label', q.label(i, n), '|' + bin(i, n) + '⟩');

// ================= gate-lab.ts
const lab0 = { controls: [g.choice('a', 'A', ['1', ['2', 'two']]), g.choice('b', 'B', [['x', 'ex']])], run: () => [] };
same('choice/defaults', [lab0.controls[0].options, g.defaults(lab0)], [[{ value: '1', label: '1' }, { value: '2', label: 'two' }], { a: '1', b: 'x' }]);
near('deg/angles', g.angles.map(a => g.deg(a)), [0, 1 / 6, 1 / 4, 1 / 3, 1 / 2, 2 / 3, 1, 3 / 2, 2].map(x => x * Math.PI), 0);
for (const [p, v, text] of [[0, 0, '0%'], [1e-32, 0, '≈0%'], [1e-16, 0, '≈0%'], [1e-15, 1e-15, '<0.1%'], [1e-8, 1e-8, '<0.1%'], [0.005, 0.005, '0.5%'], [0.5, 0.5, '50%'], [0.9999, 0.9999, '>99.9%'], [1 - 4e-16, 1, '≈100%'], [1, 1, '100%']])
  same('displayProbability/idealProbabilityText', [g.displayProbability(p), g.idealProbabilityText(p)], [v, text]);
for (const [x, t] of [[0, '0'], [-0, '0'], [1e-13, '0'], [1e-11, '1e-11'], [1 / 3, '0.333333'], [-2 / 3, '-0.666667'], [1, '1'], [0.1 + 0.2, '0.3'], [1234567.5, '1234570']]) same('num', g.num(x), t);
for (const [z, t] of [[[0.5, 0], '0.5'], [[0, -0.5], '-0.5i'], [[0.5, -0.5], '0.5 − 0.5i'], [[-S, S], '-0.707107 + 0.707107i'], [[1e-13, 1e-13], '0'], [[0, 1], '1i']]) same('complex', g.complex(q.c(...z)), t);
same('shotDescription', [g.shotDescription({ title: '', note: '' }, 100), g.shotDescription({ title: '', note: '', condition: { outcome: 'q0 = 1', p: 0.25 } }, 100)],
  ['100 fresh shots', '100 accepted shots, conditional on q0 = 1 (branch probability 0.25; expected raw attempts ≈ 400)']);
same('row/details/stateStep', [g.row('a', 2 ** 40), g.row('b', 1 / 3), g.row('c', 'x'), g.details('t', 'n', []), g.stateStep('t', 'n', [])],
  [{ label: 'a', value: '1099511627776' }, { label: 'b', value: '0.333333' }, { label: 'c', value: 'x' }, { title: 't', note: 'n', rows: [] }, { title: 't', note: 'n', state: [], rows: undefined }]);
const K = { '0': [P1, P0], '1': [P0, P1], '+': [[S, 0], [S, 0]], '−': [[S, 0], [-S, 0]], '+i': [[S, 0], [0, S]], '−i': [[S, 0], [0, -S]] };
same('ket/kets', g.kets, Object.keys(K));
same('ket/kets', g.kets.map(k => pairs(g.ket(k))), g.kets.map(k => K[k]));
rejects('ket/kets', () => g.ket('-'));
for (const a of g.kets) for (const b of g.kets) for (const c of ['0', '+i']) {
  const s = g.product(a, b, c);
  same('product/describeState', [pairs(s), g.describeState(s)], [clean(tens(tens(K[a], K[b]), K[c])), [a, b, c].map(k => '|' + k + '⟩').join(' ')]);
}
same('product/describeState', g.describeState([q.c(S), q.c(0), q.c(0), q.c(0, -S)]), '0.707107 |00⟩ + -0.707107i |11⟩');
same('product/describeState', g.describeState(Array(8).fill(q.c(1))), 'the displayed 3-qubit input state');
for (let n = 1; n <= 5; n++) {
  same('bits/bstate', g.bits(n), Array.from({ length: 2 ** n }, (_, i) => bin(i, n)));
  g.bits(n).forEach((b, i) => same('bits/bstate', [pairs(g.bstate(b)), g.describeState(g.bstate(b))], [pairs(q.basis(n, i)), '|' + b + '⟩']));
}
for (const bad of ['', '2', '0 1']) rejects('bits/bstate', () => g.bstate(bad));
const id = d => Array.from({ length: d }, (_, i) => Array.from({ length: d }, (_, j) => [+(i === j), 0]));
for (let d = 1; d <= 16; d++) same('eye', rows(g.eye(d)), id(d));
for (const bad of [0, 1025, 2.5]) { rejects('eye', () => g.eye(bad)); rejects('permutation', () => g.permutation(bad, x => x)); }
for (const perm of [[0], [1, 0], [2, 0, 1], [3, 1, 0, 2], [1, 2, 3, 4, 5, 6, 7, 0]]) {
  const v = gvec(perm.length), want = []; perm.forEach((to, from) => { want[to] = v[from]; });
  same('permutation (x to map(x))', pairs(q.matVec(g.permutation(perm.length, x => perm[x]), lib(v))), clean(want));
}
rejects('permutation (x to map(x))', () => g.permutation(2, () => 0));
for (let count = 0; count <= 3; count++) for (let on = 0; on < 2 ** count; on++) for (const d of [2, 4]) {
  const u = gmat(d), want = id(d * 2 ** count);
  for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) want[on * d + i][on * d + j] = u[i][j];
  same('control (controls leftmost)', rows(g.control(libm(u), count, on)), cleanm(want));
}
for (const [c, on] of [[-1, 0], [1, 2], [1, -1], [1.5, 0]]) rejects('control (controls leftmost)', () => g.control(q.X, c, on));
const sw = [[P1, P0, P0, P0], [P0, P0, P1, P0], [P0, P1, P0, P0], [P0, P0, P0, P1]];
same('SWAP', rows(g.SWAP), sw);
const cxm = [[P1, P0, P0, P0], [P0, P1, P0, P0], [P0, P0, P0, P1], [P0, P0, P1, P0]];
const ccxm = id(8); [ccxm[6], ccxm[7]] = [ccxm[7], ccxm[6]];
for (const [o, m, name, wires] of [[g.cx(2, 0), cxm, 'CNOT', [2, 0]], [g.ccx(2, 0, 1), ccxm, 'Toffoli', [2, 0, 1]], [g.swap(1, 3), sw, 'SWAP', [1, 3]], [g.op('u', q.X, 4), X, 'u', [4]]])
  same('op/cx/ccx/swap', [o.name, o.wires, rows(o.matrix)], [name, wires, cleanm(m)]);
const exactG = { I, X, Y, Z, H, S: [[P1, P0], [P0, [0, 1]]], T: [[P1, P0], [P0, [S, S]]], 'S†': [[P1, P0], [P0, [0, -1]]], 'T†': [[P1, P0], [P0, [S, -S]]], SX: [[[0.5, 0.5], [0.5, -0.5]], [[0.5, -0.5], [0.5, 0.5]]] };
same('G/gate', Object.keys(g.G).sort(), Object.keys(exactG).sort());
for (const [name, m] of Object.entries(exactG)) { near('G/gate', rows(g.gate(name, 2).matrix), m, 4e-16); same('G/gate', g.gate(name, 2).wires, [2]); }
rejects('G/gate', () => g.gate('toString'));
for (const [axis, P] of [['X', X], ['Y', Y], ['Z', Z]]) for (const d of [...degrees, 1440, -1440, 17, 23, 89]) {
  const half = d % 180 === 0, [co, si] = half ? cisDeg(d / 2).map(x => Math.round(x)) : cisNum(d * Math.PI / 180 / 2);
  const o = g.rotation(axis, String(d), 1);
  near('rotation', rows(o.matrix), expP(P, co, si), half ? 0 : 1e-15);
  same('rotation', [o.name, o.wires], ['R' + axis + '(' + d + '°)', [1]]);
}
for (const [a, d] of [['W', 0], ['X', NaN], ['X', Infinity], ['X', 'abc']]) rejects('rotation', () => g.rotation(a, d));

const perms = (n, k) => k === 0 ? [[]] : perms(n, k - 1).flatMap(p => [...Array(n).keys()].filter(x => !p.includes(x)).map(x => [...p, x]));
for (let n = 1; n <= 4; n++) for (let k = 0; k <= Math.min(n, 3); k++) for (const wires of perms(n, k)) {
  const s = gvec(2 ** n), u = gmat(2 ** k), o = { name: 'u', wires, matrix: libm(u) };
  same('apply (ordered wires)', pairs(g.apply(lib(s), o)), clean(mv(embed(u, wires, n), s)));
}
for (const fn of [() => g.apply(q.ket0(), g.cx(0, 1)), () => g.apply(q.basis(2, 0), g.cx(1, 1)), () => g.apply([q.c(1), q.c(0), q.c(0)], g.gate('X'))]) rejects('apply (ordered wires)', fn);
for (let k = 0; k < 12; k++) {
  const n = 2 + (k % 2), ops = [0, 1, 2].map(j => ({ name: 'g' + j, wires: perms(n, 2)[(k + j * 3) % (n * (n - 1))], matrix: libm(gmat(4)) }));
  const mats = ops.map(o => embed(rows(o.matrix), o.wires, n)), total = mats.reduce((a, m) => mm(m, a), id(2 ** n)), s = nonzero(2 ** n);
  same('runOps (list order)', pairs(g.runOps(lib(s), ops)), clean(mv(total, s)));
  same('fullMatrix (later gate on the left)', rows(g.fullMatrix(n, ops)), cleanm(total));
  const inv = g.inverse(ops);
  same('inverse (adjoint, reversed)', rows(g.fullMatrix(n, inv)), cleanm(dag(total)));
  same('inverse (adjoint, reversed)', inv.map(o => o.name), ['g2†', 'g1†', 'g0†']);
  const seq = g.sequence(lib(s), ops, 'END', 'lbl', [1]);
  let cur = s;
  seq.forEach((step, i) => { if (i) cur = mv(mats[i - 1], cur); same('sequence', [pairs(step.state), step.diagram.current, step.diagram.n, step.start, step.diagram.measureWires], [clean(cur), i - 1, n, 'lbl', [1]]); });
  same('sequence', [seq.length, seq[0].note, seq[1].note, seq[3].note, seq[1].rows.length],
    [4, 'Started as lbl. Qubit 0 is on the left.', 'Started as lbl, after g0: the state below is before measurement.', 'Started as lbl, after g2: END', 4]);
}
rejects('inverse (adjoint, reversed)', () => g.inverse([{ name: 'x', wires: [0, 0], matrix: g.eye(4) }]));
same('matrixRows/densityRows', g.matrixRows(libm([[[1, 0], [0, -1]], [[2, 3], [0, 0]]])), [{ label: 'Matrix row 0', value: '1  -1i' }, { label: 'Matrix row 1', value: '2 + 3i  0' }]);
same('matrixRows/densityRows', g.densityRows(lib([[1, 0], [0, 1]])), [{ label: 'Matrix row 0', value: '1  -1i' }, { label: 'Matrix row 1', value: '1i  1' }]);
for (const P of [X, Y, Z, kr(X, X), kr(Y, Y), kr(Z, Z), kr(X, kr(Y, Z))]) for (const t of [-Math.PI, -1.25, 0, 0.3125, Math.PI / 4, Math.PI / 2, 1, 7]) {
  const [co, si] = cisNum(t);
  near('phaseRotation = exp(-i t P)', rows(g.phaseRotation(libm(P), t)), expP(P, co, si), 1e-15);
}
same('fidelity (squared)', g.fidelity(lib([[1, 0], [0, 1]]), lib([[1, 0], [0, -1]])), 0);
same('fidelity (squared)', g.fidelity(lib([[0, 1], [0, 0]]), lib([[3, 4], [0, 0]])), 25);
rejects('fidelity (squared)', () => g.fidelity(q.ket0(), q.basis(2, 0)));
same('matrixGap/maxColumnGap', [g.matrixGap(q.I, q.X), g.matrixGap(q.Y, q.Y), g.maxColumnGap(q.I, q.Z), g.matrixGap(libm([[[1, 1]]]), libm([[[4, 5]]]))], [1, 0, 2, 5]);

for (let n = 1; n <= 4; n++) {
  const s = nonzero(2 ** n), w = s.map(x => x[0] ** 2 + x[1] ** 2), W = w.reduce((a, b) => a + b, 0), unit = s.map(x => x.map(v => v / Math.sqrt(W)));
  near('stateDistribution', g.stateDistribution(lib(unit)).p, w.map(x => x / W), 4e-16);
  same('stateDistribution', g.stateDistribution(lib(s)).labels, w.map((_, i) => '|' + bin(i, n) + '⟩'));
  for (let t = 0; t < n; t++) for (const v of [0, 1]) {
    const keep = s.map((x, i) => +bin(i, n)[t] === v ? x : P0), p = keep.reduce((a, x) => a + x[0] ** 2 + x[1] ** 2, 0);
    same('probability (raw weight)', g.probability(lib(s), t, v), p);
    const br = g.branch(lib(s), t, v);
    if (!p) same('branch', br, null);
    else { same('branch', br.p, p); near('branch', pairs(br.state), keep.map(x => x.map(y => y / Math.sqrt(p))), 4e-16); }
  }
  for (let k = 1; k <= n; k++) for (const wires of perms(n, k)) {
    const want = Array(2 ** k).fill(0);
    w.forEach((x, i) => { want[parseInt(wires.map(j => bin(i, n)[j]).join(''), 2)] += x / W; });
    near('measurementDistribution (listed order)', g.measurementDistribution(lib(unit), wires).p, want, 1e-15);
    const step = { title: '', note: '', state: lib(unit), diagram: { n, ops: [], current: -1, measureWires: wires } };
    const partial = k < n, alt = partial || wires.some((x, i) => x !== i), est = { ...step, estimate: { label: 'e', values: [] } };
    same('partial/alternateReadout', [g.partialReadout(step), g.alternateReadout(step)], [partial, alt]);
    near('stepDistribution', g.stepDistribution(step).p, alt ? want : w.map(x => x / W), 1e-15);
    near('stepDistribution', g.stepDistribution(step, true).p, w.map(x => x / W), 1e-15);
    same('stepAmplitude/stepEstimate', [g.stepAmplitude(step, 0) !== undefined, g.stepAmplitude(step, 0, true) !== undefined, g.stepEstimate(est) !== undefined, g.stepEstimate(est, true) !== undefined], [!alt, true, true, !alt]);
    same('readoutLabel', g.readoutLabel(step), 'Circuit measurement wires: ' + wires.map(j => 'q' + j).join(', ') + (partial ? ' (marginal probabilities)' : ''));
    same('readoutLabel', g.readoutLabel(step, true), 'Hypothetical all-wire readout (standard basis)');
  }
}
same('readoutLabel', [g.readoutLabel({ measuredWires: [2, 0] }), g.readoutLabel({})], ['Measured wires: q2, q0', 'Model outcomes']);
same('distribution (endpoint clamp)', g.distribution('t', 'n', ['a', 'b', 'c'], [-1e-13, 1 + 1e-13, 0.5]).distribution.p, [0, 1, 0.5]);
same('mixture', g.mixture([{ p: 0.25, state: q.ket0() }, { p: 0.75, state: q.ket1() }]), [0.25, 0.75]);
for (const bad of [[], [{ p: 0.5, state: q.ket0() }], [{ p: 1, state: [q.c(2)] }], [{ p: 0.5, state: q.ket0() }, { p: 0.5, state: q.basis(2, 0) }]]) rejects('mixture', () => g.mixture(bad));
{ // p=(1/4,3/4), v=(-2,2), counts (2,6): both means 1, variance 3, N 8
  const e = g.estimateShots([0.25, 0.75], [2, 6], [-2, 2]);
  near('estimateShots', [e.sample, e.exact, e.standardError], [1, 1, Math.sqrt(3 / 8)], 4e-16);
  rejects('estimateShots', () => g.estimateShots([1], [0], [1]));
  rejects('estimateShots', () => g.estimateShots([1], [1, 1], [1]));
}

// ================= decomposition-support.ts: every mask, both directions, in 320 bit arithmetic
const O = [0n, 0n], U = [ONE, 0n];
const zmul = (a, b) => [fmul(a[0], b[0]) - fmul(a[1], b[1]), fmul(a[0], b[1]) + fmul(a[1], b[0])];
const zadd = (a, b) => [a[0] + b[0], a[1] + b[1]];
const zsum = list => list.reduce(zadd, O);
const zmv = (m, v) => m.map(r => zsum(r.map((x, j) => zmul(x, v[j]))));
const zmm = (a, b) => a.map(r => b[0].map((_, j) => zsum(r.map((x, k) => zmul(x, b[k][j])))));
const four = fn => [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => fn(i, j)));
const zid = () => four((i, j) => i === j ? U : O);
const zk = (u, w) => four((i, j) => w === 0 ? ((i & 1) === (j & 1) ? u[i >> 1][j >> 1] : O) : ((i >> 1) === (j >> 1) ? u[i & 1][j & 1] : O));
const zcx = (c, t) => four((i, j) => { const b = bin(j, 2).split(''); if (b[c] === '1') b[t] = b[t] === '1' ? '0' : '1'; return i === parseInt(b.join(''), 2) ? U : O; });
const RT = fsqrt(ONE / 2n);
function halfAngle(deg) { // cos and sin of deg/2; two angles in the certificate have cos^2 = 3/5 and 3/8
  const a = Math.abs(deg);
  for (const [name, cos2] of [[39.231520483592, ONE * 3n / 5n], [52.238756092965, ONE * 3n / 8n]]) if (a === name) {
    const co = fsqrt(cos2);
    return [fsqrt((ONE + co) / 2n), BigInt(Math.sign(deg)) * fsqrt((ONE - co) / 2n)];
  }
  assert.ok(Number.isInteger(deg * 16), 'unexpected angle ' + deg);
  return cis(PI * BigInt(deg * 16) / 5760n);
}
const zrz = (c, s) => [[[c, -s], O], [O, [c, s]]];
const zry = (c, s) => [[[c, 0n], [-s, 0n]], [[s, 0n], [c, 0n]]];
const zrx = (c, s) => [[[c, 0n], [0n, -s]], [[0n, -s], [c, 0n]]];
function fromName(name, wires) {
  if (name === 'CNOT') return zcx(...wires);
  if (name === 'X') return zk([[O, U], [U, O]], wires[0]);
  const [, kind, text] = /^(P|RZ|RY)\((-?[\d.]+)°\)$/.exec(name), d = +text;
  if (kind === 'P') { assert.ok(Number.isInteger(d * 16)); return zk([[U, O], [O, cis(PI * BigInt(d * 16) / 2880n)]], wires[0]); }
  return zk((kind === 'RZ' ? zrz : zry)(...halfAngle(d)), wires[0]);
}
const hRT = [[[RT, 0n], [RT, 0n]], [[RT, 0n], [-RT, 0n]]];
const targets = {
  'H, CNOT, RZ': [zk(hRT, 0), zcx(0, 1), zk(zrz(...halfAngle(45)), 1)],
  'Rotations and CNOT': [zk(zry(...halfAngle(60)), 0), zk(zrx(...halfAngle(90)), 1), zcx(0, 1), zk(zrz(...halfAngle(30)), 0)],
  'SWAP': [zcx(0, 1), zcx(1, 0), zcx(0, 1)],
};
const tiny = 1n << (B - 250n), big = 1n << (B - 40n), mag = z => (z[0] < 0n ? -z[0] : z[0]) + (z[1] < 0n ? -z[1] : z[1]);
function givens(gates) { // own two level factors: diagonal first, then the adjoint rotations in reverse order
  let m = gates.reduce((a, x) => zmm(x, a), zid());
  const gs = [];
  for (let j = 0; j < 4; j++) for (let i = 3; i > j; i--) {
    const a = m[i - 1][j], b = m[i][j];
    if (mag(b) < tiny) continue;
    const r = fsqrt(fmul(a[0], a[0]) + fmul(a[1], a[1]) + fmul(b[0], b[0]) + fmul(b[1], b[1])), d = z => [(z[0] << B) / r, (z[1] << B) / r];
    const G = zid();
    G[i - 1][i - 1] = d([a[0], -a[1]]); G[i - 1][i] = d([b[0], -b[1]]); G[i][i - 1] = d([-b[0], -b[1]]); G[i][i] = d(a);
    m = zmm(G, m); gs.push(G);
  }
  return [m.map((r, i) => r.map((z, j) => i === j ? z : O)), ...gs.reverse().map(G => four((i, j) => [G[j][i][0], -G[j][i][1]]))];
}
const kin = { '0': [U, O], '1': [O, U], '+': [[RT, 0n], [RT, 0n]], '+i': [[RT, 0n], [0n, RT]] };
const dec = await load('src/lib/sims/decomposition.ts');
let zeros = 0, amplitudes = 0, smallest = ONE;
for (const [example, gates] of Object.entries(targets)) for (const mode of ['Elementary gates', 'Two-level factors']) for (const a of ['0', '1', '+', '+i']) for (const b of ['0', '1', '+']) {
  const where = [example, mode, a, b].join(' ');
  let steps;
  check('applyExactSupport masks', () => { steps = dec.lab.run({ example, mode, a, b }); });
  if (!steps) continue;
  const ops = steps[0].diagram.ops, mats = mode === 'Elementary gates' ? ops.map(o => fromName(o.name, o.wires)) : givens(gates);
  check('applyExactSupport masks', () => assert.equal(mats.length, steps.length - 1, where));
  const input = kin[a].flatMap(x => kin[b].map(y => zmul(x, y)));
  let v = input;
  steps.forEach((step, i) => {
    if (i && mats[i - 1]) v = zmv(mats[i - 1], v);
    check('applyExactSupport masks', () => step.state.forEach((z, j) => {
      const exactZero = mag(v[j]) < tiny, shownZero = z.re === 0 && z.im === 0;
      amplitudes++; if (exactZero) zeros++; else if (mag(v[j]) < smallest) smallest = mag(v[j]);
      assert.ok(exactZero || mag(v[j]) > big, 'ambiguous size ' + where);
      assert.equal(shownZero, exactZero, where + ' step ' + i + ' basis ' + j);
      assert.ok(Math.abs(z.re - toNum(v[j][0])) < 1e-12 && Math.abs(z.im - toNum(v[j][1])) < 1e-12, 'value ' + where + ' step ' + i + ' basis ' + j);
    }));
  });
  const want = gates.reduce((s, m) => zmv(m, s), input);
  // the elementary angles are rounded to 12 decimals in the gate names, hence the wide 2^-36 bound here
  check('applyExactSupport final = target', () => want.forEach((z, j) => assert.ok(mag([z[0] - v[j][0], z[1] - v[j][1]]) < 1n << (B - 36n), 'target ' + where + ' basis ' + j)));
}
for (const args of [['SWAP', 'Elementary gates', '0', '0'], ['nope', 'Elementary gates', '0', '0'], ['SWAP', 'Two-level factors', '−', '0'], ['SWAP', 'Two-level factors', '0', '+i']])
  rejects('applyExactSupport bad input', () => applyExactSupport(...args, [g.cx(0, 1)], g.sequence(g.product('0', '0'), [g.cx(0, 1)])));

// ================= branches the settings above do not reach
const MIN = Number.MIN_VALUE, MAX = Number.MAX_VALUE, last = 1 - 2 ** -53;
same('edge branches', q.normalize([1.5, 1.5, 1.5, 1.5, 2 * MIN].map(x => q.c(x))).at(-1).re, MIN);
same('edge branches', q.normalize([1e308, 1e308, 1e308, 1e308, 1e-15].map(x => q.c(x))).at(-1).re, MIN);
same('edge branches', q.measureQubit([q.c(1), q.c(1.5e-162)], 0, () => 0.5).result, 0);
same('edge branches', q.measureQubit(q.ket0(), 0, () => 0).result, 0);
// with these weights r is still >= 0 after all subtractions when u is the largest value below 1: last positive index
same('edge branches', q.draw([0.2669467324890055, 0.032150752105032626, 0.2011994015375967, 0.20904063421346505, 0.29066247965490005, 0], () => last), 4);
same('edge branches', g.branch(q.ket0(), 0, 1), null);
rejects('edge branches', () => q.measureQubit(q.ket0(), 1, () => 0));
same('edge branches', g.stateStep('t', 'n', [], [], { outcome: 'o', p: 1 }).condition, { outcome: 'o', p: 1 });
const nil = [undefined];
for (const fn of [() => g.runOps(q.ket0(), 'x'), () => g.control([[q.c(1), q.c(0)]]), () => g.apply([q.c(MAX), q.c(0)], g.op('2I', [[q.c(2), q.c(0)], [q.c(0), q.c(2)]], 0)),
  () => g.runOps(q.ket0(), nil), () => g.inverse(nil), () => g.sequence(q.ket0(), nil), () => g.probability(q.ket0(), 0, 2), () => g.probability([q.c(1), q.c(1e-200)], 0, 1),
  () => g.measurementDistribution(q.ket0(), []), () => g.stepDistribution({ state: q.ket0(), diagram: { n: 2, ops: [], current: -1, measureWires: [0] } }),
  () => g.estimateShots([0.5], [1], [1])]) rejects('edge branches', fn);
same('edge branches', g.sequence(q.basis(3, 0), [g.ccx(0, 1, 2)])[1].rows, undefined); // no matrix rows above 4x4
same('edge branches', g.distribution('t', 'n', ['a'], [1], undefined, [1]).measuredWires, [1]);
same('edge branches', g.stepDistribution({ distribution: { labels: ['a'], p: [1] } }), { labels: ['a'], p: [1] });
same('edge branches', g.estimateShots([1, 0], [1, 1], [3, 99]), { sample: 51, exact: 3, standardError: 0 });
same('edge branches', g.estimateShots([0.5, 0.5], [1, 1], [MIN * 2, MIN * 4]).exact, MIN * 3);
{ const e = g.estimateShots([0.9, 0.1, 0], [3, 1, 0], [MAX, -MAX, 0]); // v = +-M with p = .9, .1: mean .8M, sd .6M, N = 4
  near('edge branches', [e.sample / MAX, e.exact / MAX, e.standardError / MAX], [0.5, 0.8, 0.3], 1e-15); }
{ const v = [...Array(9).fill(MAX), MAX * (1 - 2 ** -52), 0], e = g.estimateShots([...Array(10).fill(0.1), 0], [...Array(10).fill(1), 0], v);
  check('edge branches', () => assert.ok(Number.isFinite(e.exact) && e.exact <= MAX && e.exact >= v[9])); }
{ const steps = dec.lab.run({ example: 'SWAP', mode: 'Two-level factors', a: '0', b: '0' }), ops = steps[0].diagram.ops;
  steps[0].state = steps[0].state.map((z, j) => j === 3 ? q.c(0.5) : z); // basis 3 is certified zero for input |00>
  check('edge branches', () => assert.throws(() => applyExactSupport('SWAP', 'Two-level factors', '0', '0', ops, steps), /contradicts/)); }

// ================= gate-lab-checks.ts: what the helpers reject
for (const fn of [
  () => h.close(1, 1 + 2e-9), () => h.close(NaN, NaN), () => h.close(Infinity, Infinity),
  () => h.state(q.ket0(), q.ket1()), () => h.state(q.ket0(), q.basis(2, 0)), () => h.state(q.basis(2, 0), q.ket0()),
  () => h.state(q.ket1(), q.ket1().map(z => q.mul(q.c(0, 1), z))), // a global phase counts
  () => h.matrix(q.I, g.eye(3)), () => h.matrix(q.I, [[q.c(1)], [q.c(0)]]), () => h.matrix(q.S, q.dagger(q.S)),
  () => h.value({ rows: [] }, 'x'),
]) rejects('helpers reject wrong values', fn);
near('helpers phase/all/value', rows(h.phase(q.X, Math.PI / 2)), [[P0, [0, 1]], [[0, 1], P0]], 0);
same('helpers phase/all/value', h.all(3, ['0', '1']), g.bits(3));
same('helpers phase/all/value', h.all(2, ['a', 'b', 'c']), ['aa', 'ab', 'ac', 'ba', 'bb', 'bc', 'ca', 'cb', 'cc']);
same('helpers phase/all/value', h.value({ rows: [{ label: 'x', value: '0.25' }] }, 'x'), 0.25);

// Known limits of the helpers, asserted so a change in them is noticed. These hold today.
check('helper limits (known)', () => h.state(new Array(2), q.ket0())); // holes are skipped
same('helper limits (known)', h.value({ rows: [{ label: 'x', value: '' }] }, 'x'), 0); // Number('') is 0
// checkLabs on a fake lab, in a throw-away copy of src/lib outside the repo.
function probe(step) {
  const dir = mkdtempSync(join(tmpdir(), 'a312-'));
  try {
    cpSync(join(root, 'src/lib'), join(dir, 'lib'), { recursive: true });
    writeFileSync(join(dir, 'package.json'), '{"type":"module"}');
    writeFileSync(join(dir, 'lib/sims/zz-probe.ts'), "export const lab={controls:[{key:'k',label:'k',options:[{value:'1',label:'1'}]}],run:()=>[" + step + "]};");
    writeFileSync(join(dir, 'lib/sims/zz-probe.test.ts'), "import { checkLabs } from './gate-lab-checks.ts';\nawait checkLabs(['zz-probe']);\n");
    const env = { ...process.env }; delete env.NODE_TEST_CONTEXT; delete env.NODE_V8_COVERAGE;
    return spawnSync(process.execPath, ['--test', join(dir, 'lib/sims/zz-probe.test.ts')], { env }).status === 0 ? 'passes' : 'fails';
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
const base = "title:'t',note:'n'";
for (const [want, what, step] of [
  ['passes', 'good step', '{' + base + ',state:[{re:1,im:0},{re:0,im:0}]}'],
  ['fails', 'unnormalized state', '{' + base + ',state:[{re:2,im:0},{re:0,im:0}]}'],
  ['fails', 'row NaN', '{' + base + ",rows:[{label:'x',value:'NaN'}]}"],
  ['fails', 'matrix gap 0.001', '{' + base + ",rows:[{label:'Matrix gap',value:'0.001'}]}"],
  ['passes', 'row NaN%', '{' + base + ",rows:[{label:'x',value:'NaN%'}]}"],
  ['passes', 'row NaN + NaNi', '{' + base + ",rows:[{label:'x',value:'NaN + NaNi'}]}"],
  ['passes', 'row Braid relation gap 0.5', '{' + base + ",rows:[{label:'Braid relation gap',value:'0.5'}]}"],
  ['passes', 'row Maximum entry difference 0.5', '{' + base + ",rows:[{label:'Maximum entry difference',value:'0.5'}]}"],
  ['passes', 'row Gap PQ vs ±QP 0.5', '{' + base + ",rows:[{label:'Gap PQ vs ±QP',value:'0.5'}]}"],
  ['passes', 'wrong but normalized state', '{' + base + ',state:[{re:0,im:0},{re:1,im:0}]}'],
]) same('checkLabs on a fake lab', what + ' ' + probe(step), what + ' ' + want);

// The three matrix equality rows that checkLabs does not read (finding A1): checked here over every setting.
for (const [file, label, skip] of [['circuit-identities', 'Maximum entry difference', v => v.identity === 'Z vs I'], ['topological-model', 'Braid relation gap'], ['pauli-strings', 'Gap PQ vs ±QP']]) {
  const { lab } = await load('src/lib/sims/' + file + '.ts');
  const all = lab.controls.reduce((list, c) => list.flatMap(v => c.options.map(o => ({ ...v, [c.key]: o.value }))), [{}]);
  let seen = 0;
  for (const v of all) if (!skip?.(v)) for (const step of lab.run(v)) for (const r of step.rows ?? []) if (r.label.startsWith(label)) { seen++; check('A1 rows are zero today', () => assert.ok(Math.abs(Number(r.value)) < 1e-8, file + ' ' + r.label + ' ' + r.value)); }
  check('A1 rows are zero today', () => assert.ok(seen, 'no row ' + label));
}

console.log('\n' + 'function'.padEnd(45) + 'checks  failed');
for (const [name, r] of table) console.log(name.padEnd(45) + String(r.checks).padStart(6) + String(r.failed).padStart(8));
console.log('\nsupport certificates: ' + amplitudes + ' amplitudes, ' + zeros + ' exact zeros (< 2^-250), smallest nonzero |re|+|im| ' + toNum(smallest).toExponential(2));
console.log('rows ' + table.size + ', checks ' + [...table.values()].reduce((a, r) => a + r.checks, 0) + ', failures ' + failures);
process.exit(failures ? 1 : 0);
