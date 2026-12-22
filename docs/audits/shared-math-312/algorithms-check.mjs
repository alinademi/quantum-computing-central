// Independent check of the algorithm math code (issue #312, writer B).
// Usage: node docs/audits/shared-math-312/algorithms-check.mjs [repo-root]
// Expected values are built here (own complex arithmetic, own matrices, a Jacobi
// eigensolver, BigInt rationals). Nothing expected comes from the code under test.
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(process.argv[2] ?? resolve(dirname(fileURLToPath(import.meta.url)), '../../..'));
const load = (p) => import(pathToFileURL(resolve(root, 'src/lib', p)).href);
const S = await load('sims/algorithm-search.ts');
const W = await load('sims/algorithm-walks.ts');
const L = await load('walk-graph-layout.ts');
const F = await load('sims/algorithm-fourier.ts');
const FS = await load('sims/fourier-support.ts');
const SP = await load('sims/spectral-polynomial.ts');
const H = await load('sims/algorithm-hamiltonian.ts');
const labNames = ['ctqw','spatial-search','condensed-matter','glued-trees','qft','phase-estimation','qsp','qsvt','qubitization','trotter','qdrift','adiabatic-optimization','simulation','analog-simulation','order-finding','grover','collision-finding','minimum-finding'];
const labs = {};
const broken = []; // a lab that will not even load is a failure, but must not hide the other checks
for (const n of labNames) try { labs[n] = (await load('sims/' + n + '.ts')).lab; } catch (e) { broken.push(n + ': ' + e.message); }

// ---- bookkeeping
const table = new Map();
let current = '';
const group = (name) => { current = name; if (!table.has(name)) table.set(name, { n: 0, bad: 0, err: 0, first: '' }); };
const ok = (cond, msg = '') => { const g = table.get(current); g.n++; if (!cond) { g.bad++; if (!g.first) g.first = msg; } };
const near = (got, want, tol, msg = '') => {
  const g = table.get(current), e = Math.abs(got - want);
  if (e <= tol) g.err = Math.max(g.err, e);
  ok(e <= tol, msg + ' got ' + got + ' want ' + want);
};
const throws = (fn, msg) => { let t = false; try { fn(); } catch { t = true; } ok(t, 'not rejected: ' + msg); };
const section = (name, fn) => { group(name); try { fn(); } catch (e) { group(name); ok(false, 'exception: ' + e.message); } };

// ---- own complex arithmetic (plain {re,im})
const z = (re, im = 0) => ({ re, im });
const zadd = (a, b) => z(a.re + b.re, a.im + b.im);
const zsub = (a, b) => z(a.re - b.re, a.im - b.im);
const zmul = (a, b) => z(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const zconj = (a) => z(a.re, -a.im);
const cis = (t) => z(Math.cos(t), Math.sin(t));
const mv = (m, v) => m.map((r) => r.reduce((t, x, j) => zadd(t, zmul(x, v[j])), z(0)));
const mm = (a, b) => a.map((r) => b[0].map((_, j) => r.reduce((t, x, k) => zadd(t, zmul(x, b[k][j])), z(0))));
const dag = (m) => m[0].map((_, j) => m.map((r) => zconj(r[j])));
const idn = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => z(+(i === j))));
const vnear = (got, want, tol, msg) => { ok(got.length === want.length, msg + ' length'); got.forEach((x, i) => { near(x.re, want[i].re, tol, msg + ' re ' + i); near(x.im, want[i].im, tol, msg + ' im ' + i); }); };
const mnear = (got, want, tol, msg) => { ok(got.length === want.length, msg + ' size'); got.forEach((r, i) => vnear(r, want[i], tol, msg + ' row ' + i)); };
let seed = 7;
const rnd = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
const rvec = (n) => Array.from({ length: n }, () => z(2 * rnd() - 1, 2 * rnd() - 1));
const unitv = (v) => { const k = Math.sqrt(v.reduce((s, x) => s + x.re * x.re + x.im * x.im, 0)); return v.map((x) => z(x.re / k, x.im / k)); };
const herm = (n) => { const a = Array.from({ length: n }, () => rvec(n)); return a.map((r, i) => r.map((x, j) => z((x.re + a[j][i].re) / 2, (x.im - a[j][i].im) / 2))); };

// ---- Jacobi eigensolver for real symmetric matrices, then exp(-itH) v
function jacobi(a0) {
  const n = a0.length, a = a0.map((r) => r.slice()), v = a.map((_, i) => a.map((__, j) => +(i === j)));
  for (let sweep = 0; sweep < 80; sweep++) {
    let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += a[i][j] ** 2;
    if (off < 1e-28) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(a[p][q]) < 1e-18) continue;
      const th = (a[q][q] - a[p][p]) / (2 * a[p][q]), t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const x = a[k][p], y = a[k][q]; a[k][p] = c * x - s * y; a[k][q] = s * x + c * y; }
      for (let k = 0; k < n; k++) { const x = a[p][k], y = a[q][k]; a[p][k] = c * x - s * y; a[q][k] = s * x + c * y; }
      for (let k = 0; k < n; k++) { const x = v[k][p], y = v[k][q]; v[k][p] = c * x - s * y; v[k][q] = s * x + c * y; }
    }
  }
  return { l: a.map((r, i) => r[i]), v };
}
// H = A + iB acts on x + iy as the real symmetric M = [[A,-B],[B,A]] on (x,y).
// exp(-itH) = cos(tM) + J sin(tM), J(x,y) = (y,-x) (multiplication by -i).
const eigCache = new Map();
function expApply(h, s, t) {
  const n = h.length, key = JSON.stringify(h.map((r) => r.map((x) => [x.re, x.im])));
  let e = eigCache.get(key);
  if (!e) {
    const m = Array.from({ length: 2 * n }, (_, i) => Array.from({ length: 2 * n }, (__, j) => {
      const x = h[i % n][j % n];
      return (i < n) === (j < n) ? x.re : i < n ? -x.im : x.im;
    }));
    e = jacobi(m); eigCache.set(key, e);
  }
  const vec = [...s.map((x) => x.re), ...s.map((x) => x.im)];
  const coef = e.l.map((_, k) => vec.reduce((a, x, i) => a + e.v[i][k] * x, 0));
  const f = (g) => vec.map((_, i) => e.l.reduce((a, l, k) => a + e.v[i][k] * g(t * l) * coef[k], 0));
  const co = f(Math.cos), si = f(Math.sin);
  return Array.from({ length: n }, (_, i) => z(co[i] + si[n + i], co[n + i] - si[i]));
}

// ---- own graph edges
function adjacency(n, kind) {
  const a = Array.from({ length: n }, () => Array(n).fill(0));
  const edge = (i, j) => { if (i !== j) a[i][j] = a[j][i] = 1; };
  if (kind === 'Path' || kind === 'Cycle') for (let i = 0; i + 1 < n; i++) edge(i, i + 1);
  if (kind === 'Cycle' && n > 2) edge(n - 1, 0);
  if (kind === 'Complete') for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) edge(i, j);
  if (kind === 'Hypercube') for (let i = 0; i < n; i++) for (let b = 1; b < n; b *= 2) edge(i, i ^ b);
  return a;
}
const real = (a) => a.map((r) => r.map((x) => z(x)));

// ================= algorithm-search.ts
section('reflect', () => {
  const axes = [[z(1), z(0)], unitv([z(1), z(0, 1)]), unitv(rvec(3)), unitv(rvec(5)), ...[2, 3, 4, 8].map((n) => Array(n).fill(z(1 / Math.sqrt(n))))];
  for (const a of axes) {
    const s = rvec(a.length);
    const R = a.map((x, i) => a.map((y, j) => z(2 * zmul(x, zconj(y)).re - +(i === j), 2 * zmul(x, zconj(y)).im)));
    const out = S.reflect(s, a);
    vnear(out, mv(R, s), 1e-13, 'R s');
    vnear(S.reflect(out, a), s, 1e-13, 'R R s');
  }
  const u = [z(1), z(0)];
  for (const [s, a, m] of [[[], [], 'empty'], [u, [z(1)], 'length'], [u, [z(2), z(0)], 'non-unit'], [[z(NaN), z(0)], u, 'NaN'], [new Array(2), u, 'sparse'], [[z(1e308), z(1e308)], unitv([z(1), z(1)]), 'overflow']]) throws(() => S.reflect(s, a), m);
});

// exact Grover by a dense integer matrix N*D = 2J - N*I
function exactSearch(n, marked, rounds) {
  const M = new Set(marked), N = BigInt(n);
  const D = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, j) => 2n - (i === j ? N : 0n)));
  let v = Array(n).fill(1n), den = 1n;
  const hist = [{ v, den }];
  for (let k = 0; k < rounds; k++) {
    v = v.map((x, i) => (M.has(i) ? -x : x)); hist.push({ v, den });
    v = D.map((r) => r.reduce((t, x, j) => t + x * v[j], 0n)); den *= N; hist.push({ v, den });
  }
  return hist;
}
const frac = (a, b) => Number(a * 10n ** 30n / b) / 1e30;
const seq = (n) => Array.from({ length: n }, (_, i) => i);
const searchCases = [];
for (const n of [8, 16, 32]) for (const m of [0, 1, 2, 4]) for (let r = 0; r <= 5; r++) searchCases.push([n, seq(m), r]);
for (const k of [1, 2, 4, 8]) for (let r = 0; r <= 4; r++) searchCases.push([16, seq(k).map((x) => 2 * x + 1), r]);
const values = [9, 4, 6, 1, 8, 3, 1, 7];
for (let i = 0; i < 8; i++) for (let r = 0; r <= 4; r++) searchCases.push([8, seq(8).filter((k) => values[k] < values[i]), r]);
searchCases.push([1, [], 3], [1, [0], 3], [5, [2], 12], [4, [1, 1, 3], 4], [6, seq(6), 3]);
section('searchSteps', () => {
  for (const [n, marked, rounds] of searchCases) {
    const tag = n + '/' + marked + '/' + rounds, steps = S.searchSteps(n, marked, rounds), hist = exactSearch(n, marked, rounds), M = new Set(marked);
    ok(steps.length === 2 * rounds + 1, tag + ' length');
    steps.forEach((st, k) => {
      const { v, den } = hist[k];
      st.state.forEach((x, i) => {
        const want = frac(v[i], den) / Math.sqrt(n);
        if (v[i] === 0n) ok(x.re === 0 && x.im === 0, tag + ' exact zero'); else { ok(Math.sign(x.re) === (v[i] > 0n ? 1 : -1), tag + ' sign'); near(x.re, want, 1e-15, tag + ' amp'); ok(x.im === 0, tag + ' im'); }
      });
      const prow = st.rows?.find((r) => r.label === 'Marked probability');
      if (prow) {
        const num = [...M].reduce((t, i) => t + v[i] * v[i], 0n), p = frac(num, den * den * BigInt(n));
        if (num === 0n) ok(prow.value === '0', tag + ' zero probability row'); else near(+prow.value, p, 5e-6 * p + 1e-12, tag + ' probability row');
      }
      if (k && k % 2 === 0) ok(+st.rows.find((r) => r.label === 'Oracle queries').value === k / 2, tag + ' queries');
    });
    ok(steps[0].rows[1].value === ([...M].join(', ') || 'none'), tag + ' marked row');
  }
  // longest allowed history: N=2, one mark, sign cycle of period 4 rounds
  const long = S.searchSteps(2, [0], 4096);
  for (const [k, sg] of [[1, [-1, 1]], [2, [1, -1]], [8191, [1, 1]], [8192, [1, 1]]]) long[k].state.forEach((x, i) => near(x.re, sg[i] * Math.SQRT1_2, 1e-15, 'N=2 step ' + k));
  ok(long.at(-1).rows[0].value === '0.5', 'N=2 final probability');
  for (const a of [[0, [], 1], [2.5, [], 1], [4, [4], 1], [4, [-1], 1], [4, [0.5], 1], [4, new Array(1), 1], [4, 'x', 1], [4, [], -1], [4, [], NaN], [2, [], 4097], [100001, [], 0], [1000, [], 50]]) throws(() => S.searchSteps(...a), String(a[0]) + ',' + a[2]);
  // the three labs pass the settings above
  for (const n of ['3', '4', '5']) for (const m of ['0', '1', '2', '4']) for (const r of ['0', '1', '2', '3', '4', '5']) vnear(labs.grover.run({ n, marked: m, rounds: r }).at(-1).state, exactSearch(2 ** n, seq(+m), +r).at(-1).v.map((x) => z(frac(x, BigInt(2 ** n) ** BigInt(r)) / Math.sqrt(2 ** n))), 1e-15, 'grover lab');
  for (const k of ['1', '2', '4', '8']) ok(labs['collision-finding'].run({ k, j: '0' })[0].rows.some((r) => r.label === 'Search targets' && r.value === seq(+k).map((x) => 2 * x + 1).join(', ')), 'collision targets');
  for (let i = 0; i < 8; i++) ok(labs['minimum-finding'].run({ i: String(i), j: '0' })[0].rows[1].value === (seq(8).filter((k) => values[k] < values[i]).join(', ') || 'none'), 'minimum targets');
});

// P_j = (1 - T_{2j+1}(1-2p)) / 2 for p = a/b, exact with BigInt
function chebChance(a, b, j) {
  const d = 2 * j + 1, x = BigInt(b - 2 * a), B = BigInt(b);
  let t0 = 1n, t1 = x;
  for (let k = 2; k <= d; k++) [t0, t1] = [t1, 2n * x * t1 - B * B * t0];
  const bd = B ** BigInt(d);
  return { num: bd - t1, den: 2n * bd };
}
const probs01 = [[1, 10], [1, 100], [1, 4], [1, 2], [0, 1], [1, 1], [3, 4], [1, 3], [1, 5], [1, 7], [2, 3], [2, 5], [2, 7]];
section('groverChance', () => {
  for (const [a, b] of probs01) for (let j = 0; j <= 8; j++) {
    const { num, den } = chebChance(a, b, j), want = frac(num, den), got = S.groverChance(a / b, j);
    if (num === 0n) ok(got === 0, a + '/' + b + ' j' + j + ' exact zero, got ' + got);
    else if (num === den) near(got, 1, 1e-15, a + '/' + b + ' exact one'); else near(got, want, 1e-13, a + '/' + b + ' j' + j);
  }
  for (const a of [[-0.1, 1], [1.1, 1], [NaN, 1], [0.5, -1], [0.5, 1.5]]) throws(() => S.groverChance(...a), String(a));
});

// amplitude estimation as a circuit: G = rotation by 2θ built from p without trig
function aeOdds(p, m) {
  const c = 1 - 2 * p, s = 2 * Math.sqrt(p * (1 - p)), pows = [[Math.sqrt(1 - p), Math.sqrt(p)]];
  for (let k = 1; k < m; k++) { const [g, b] = pows[k - 1]; pows.push([c * g - s * b, s * g + c * b]); }
  const tw = seq(m).map((k) => cis(-2 * Math.PI * k / m));
  return seq(m).map((y) => {
    const v = [z(0), z(0)];
    for (let k = 0; k < m; k++) { const w = tw[(k * y) % m]; for (let q = 0; q < 2; q++) { v[q].re += w.re * pows[k][q]; v[q].im += w.im * pows[k][q]; } }
    return (v[0].re ** 2 + v[0].im ** 2 + v[1].re ** 2 + v[1].im ** 2) / (m * m);
  });
}
const aeCases = new Map();
const addAE = (p, ms) => { for (const m of ms) aeCases.set(p + '/' + m, [p, m]); };
for (const p of ['0.1', '0.25', '0.5', '0.8', '0', '1']) addAE(+p, [8, 16, 32, 64]);
for (const M of ['1', '2', '4', '7', '0', '16']) addAE(+M / 16, [8, 16, 32]);
for (const a of ['0', '0.25', '0.5', '1']) for (const b of ['0.5', '0.75', '0', '1']) addAE((+a + +b) / 2, [4, 8, 16, 32, 64, 128, 256]);
for (const K of [100, 80, 90, 110, 120]) addAE((120 - K) / 80, [4, 8, 16, 32]);
for (const p of [0, 0.25, 0.3, 0.5, 0.75, 0.9, 1]) addAE(p, [1, 2, 4]);
section('estimateOdds', () => {
  for (const [p, m] of aeCases.values()) {
    const got = S.estimateOdds(p, m), want = aeOdds(p, m), tag = 'p' + p + ' m' + m;
    ok(got.length === m, tag + ' length');
    got.forEach((x, y) => { near(x, want[y], 1e-12, tag + ' y' + y); ok(x === got[(m - y) % m], tag + ' mirror'); });
    near(got.reduce((a, b) => a + b, 0), 1, 1e-12, tag + ' sum');
    // exact support: only p = 0, 1/2 (m>=4), 1 put the phase on a power-of-two grid
    const on = p === 0 ? [0] : p === 1 && m > 1 ? [m / 2] : p === 0.5 && m >= 4 ? [m / 4, 3 * m / 4] : null;
    if (on) ok(got.every((x, y) => (on.includes(y) ? x > 0 : x === 0)), tag + ' exact support');
    else if (m > 2) ok(got.every((x) => x > 0), tag + ' no clipped bin');
  }
  // near cancellation, m=4: leading terms derived in algorithms.md
  const d = 2 ** -30;
  near(S.estimateOdds(0.5 + d, 4)[0] / (2 * d * d), 1, 1e-6, 'near half');
  near(S.estimateOdds(0.5 - d, 4)[0] / (2 * d * d), 1, 1e-6, 'near half below');
  near(S.estimateOdds(d, 4)[2] / d, 1, 1e-6, 'near zero');
  near(S.estimateOdds(1 - d, 4)[0] / d, 1, 1e-6, 'near one');
  for (const a of [[-1, 4], [2, 4], [NaN, 4], [0.5, 3], [0.5, 0], [0.5, 2.5]]) throws(() => S.estimateOdds(...a), String(a));
});
section('decoded', () => {
  for (let m = 1; m <= 256; m *= 2) for (let y = -m; y <= 2 * m; y++) {
    const r = ((y % m) + m) % m, got = S.decoded(y, m), tag = y + '/' + m;
    if (r === 0) ok(got === 0, tag); else if (2 * r === m) ok(got === 1, tag); else if (4 * r === m || 4 * r === 3 * m) ok(got === 0.5, tag);
    else near(got, (1 - Math.cos(2 * Math.PI * r / m)) / 2, 1e-15, tag);
  }
  for (const a of [[0.5, 4], [1, 0], [1, 2.5]]) throws(() => S.decoded(...a), String(a));
});

// ================= algorithm-walks.ts
section('graph', () => {
  const cases = [];
  for (const k of ['Path', 'Cycle', 'Complete']) for (let n = 1; n <= 12; n++) cases.push([n, k]);
  for (const n of [1, 2, 4, 8, 16, 32]) cases.push([n, 'Hypercube']);
  for (const [n, k] of cases) { const g = W.graph(n, k), a = adjacency(n, k); ok(g.length === n && g.every((r, i) => r.length === n && r.every((x, j) => x.re === a[i][j] && x.im === 0)), k + ' ' + n); }
  for (const a of [[0, 'Path'], [1025, 'Path'], [2.5, 'Path'], [4, 'path'], [6, 'Hypercube']]) throws(() => W.graph(...a), String(a));
});
section('vertex', () => {
  for (let n = 1; n <= 16; n++) for (let i = 0; i < n; i++) ok(W.vertex(n, i).every((x, j) => x.re === +(i === j) && x.im === 0), n + ',' + i);
  for (const a of [[0, 0], [4, 4], [4, -1], [4, 0.5]]) throws(() => W.vertex(...a), String(a));
});
section('subsets', () => {
  for (let n = 0; n <= 9; n++) for (let r = 0; r <= 9; r++) {
    const want = [];
    for (let m = 0; m < 2 ** n; m++) { const s = seq(n).filter((i) => m >> i & 1); if (s.length === r) want.push(s); }
    want.sort((a, b) => a.map((x) => String(x)).join().localeCompare(b.map((x) => String(x)).join()));
    ok(JSON.stringify(W.subsets(n, r)) === JSON.stringify(want), n + ',' + r);
  }
});
const basisv = (n, i) => seq(n).map((j) => z(+(i === j)));
const gluedH = (d) => { const n = 2 * d + 2; return seq(n).map((i) => seq(n).map((j) => z(Math.abs(i - j) === 1 ? (Math.min(i, j) === d ? 2 : Math.SQRT2) : 0))); };
const prob = (v) => v.map((x) => x.re * x.re + x.im * x.im);
section('evolve (caller settings)', () => {
  for (const n of [2, 4, 6, 8]) for (const g of ['Path', 'Cycle', 'Complete']) for (const t of [0, 0.5, 1, 2, 3]) {
    const want = expApply(real(adjacency(n, g)), basisv(n, 0), t);
    vnear(W.evolve(W.graph(n, g), W.vertex(n, 0), t), want, 1e-11, 'ctqw');
    const p = prob(want); labs.ctqw.run({ n: String(n), graph: g, time: String(t) })[0].distribution.p.forEach((x, i) => near(x, p[i], 1e-11, 'ctqw lab'));
  }
  for (const d of [2, 3, 4, 5]) for (const t of [0, 1, 2, 3, 4, 6, 8]) {
    const want = expApply(gluedH(d), basisv(2 * d + 2, 0), t);
    vnear(W.evolve(gluedH(d), W.vertex(2 * d + 2, 0), t), want, 1e-11, 'glued');
    const p = prob(want); labs['glued-trees'].run({ d: String(d), time: String(t) })[0].distribution.p.forEach((x, i) => near(x, p[i], 1e-11, 'glued lab'));
  }
  // spatial search: full graph on the drawn edges, also for the hypercube lab that evolves shells
  const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - i + 1) / i; return r; };
  for (const [kind, sizes] of [['Complete', [4, 8, 12]], ['Cycle', [4, 8, 12]], ['Hypercube', [8, 16, 32]]]) for (const n of sizes) for (const m of [1, 0.5, 2]) {
    const d = Math.log2(n), g = kind === 'Hypercube' ? m * seq(d).reduce((s, i) => s + binom(d, i + 1) / (2 * (i + 1)), 0) / n : m * (kind === 'Cycle' ? 1 : 1 / n);
    const h = adjacency(n, kind).map((r, i) => r.map((x, j) => z(-g * x - +(i === 0 && j === 0))));
    for (const time of ['Reference time', '0', '1', '2', '4', '8', '12', '25.5']) {
      const t = time === 'Reference time' ? (kind === 'Hypercube' ? 2 * Math.sqrt(n) : kind === 'Cycle' ? 25.5 : Math.PI * Math.sqrt(n) / 2) : +time;
      const want = prob(expApply(h, Array(n).fill(z(1 / Math.sqrt(n))), t));
      labs['spatial-search'].run({ graph: kind, n: String(n), cubeN: String(n), gamma: String(m), time })[0].distribution.p.forEach((x, i) => near(x, want[i], 1e-10, 'search ' + kind + n + ' m' + m + ' t' + time));
    }
  }
  for (const J of [1, -1, 0, 2]) for (const t of [0, 0.5, 1, 2, 3]) {
    // XX+YY+ZZ = 2 SWAP - I, so (J/4)(XX+YY+ZZ) is written by hand
    const h = [[1, 0, 0, 0], [0, -1, 2, 0], [0, 2, -1, 0], [0, 0, 0, 1]].map((r) => r.map((x) => z(x * J / 4)));
    const s = labs['condensed-matter'].run({ J: String(J), t: String(t) })[0].state;
    vnear(s, expApply(h, basisv(4, 1), t), 1e-11, 'exchange');
    near(prob(s)[2], Math.sin(J * t / 2) ** 2, 1e-12, 'exchange formula');
    ok(s[0].re === 0 && s[0].im === 0 && s[3].re === 0 && s[3].im === 0, 'exchange exact zero');
  }
});
section('evolve (math and edges)', () => {
  for (const t of [1.3, -1.3, 0.2, -7]) {
    vnear(W.evolve(real([[0, 1], [1, 0]]), basisv(2, 0), t), [z(Math.cos(t)), z(0, -Math.sin(t))], 1e-12, 'X sign');
    vnear(W.evolve([[z(0), z(0, -1)], [z(0, 1), z(0)]], basisv(2, 0), t), [z(Math.cos(t)), z(Math.sin(t))], 1e-12, 'Y sign');
    const h = herm(5), s = rvec(5);
    vnear(W.evolve(h, s, t), expApply(h, s, t), 1e-11, 'random Hermitian, unnormalized');
    vnear(W.evolve(h, W.evolve(h, s, t), -t), s, 1e-11, 'inverse');
  }
  // degenerate spectrum, K_n: a_0 = (e^{-i(n-1)t} + (n-1)e^{it})/n
  for (const n of [1, 2, 6]) for (const t of [0.7, -2]) { const a = cis(-(n - 1) * t), b = cis(t); const got = W.evolve(W.graph(n, 'Complete'), W.vertex(n, 0), t); vnear(got, seq(n).map((i) => (i === 0 ? z((a.re + (n - 1) * b.re) / n, (a.im + (n - 1) * b.im) / n) : z((a.re - b.re) / n, (a.im - b.im) / n))), 1e-12, 'complete'); }
  // unreachable vertices stay exactly zero
  const two = W.graph(6, 'Path'); two[2][3] = z(0); two[3][2] = z(0);
  const s = W.evolve(two, W.vertex(6, 0), 5); ok(s.slice(3).every((x) => x.re === 0 && x.im === 0), 'disconnected'); near(prob(s).reduce((a, b) => a + b, 0), 1, 1e-12, 'norm');
  const keep = W.vertex(3, 1), copy = W.evolve(W.graph(3, 'Path'), keep, 0); ok(copy !== keep && copy.every((x, i) => x.re === keep[i].re && x.im === 0), 't=0 copy');
  const P = W.graph(2, 'Path');
  throws(() => W.evolve([[z(0), z(1)], [z(0), z(0)]], basisv(2, 0), 1), 'non-Hermitian');
  throws(() => W.evolve([[z(0, 1)]], basisv(1, 0), 1), 'complex diagonal');
  throws(() => W.evolve([[z(0), z(1)], [z(1)]], basisv(2, 0), 1), 'ragged');
  throws(() => W.evolve([[z(0), z(NaN)], [z(NaN), z(0)]], basisv(2, 0), 1), 'NaN H');
  throws(() => W.evolve(P, basisv(3, 0), 1), 'state length');
  throws(() => W.evolve(P, basisv(2, 0), Infinity), 'infinite time');
  throws(() => W.evolve(P, basisv(2, 0), 1e9), 'work budget');
  throws(() => W.evolve([], [], 1), 'empty');
});

// ================= walk-graph-layout.ts
const layoutNotes = [];
section('hypercubeLayout', () => {
  for (const n of [8, 16, 32]) {
    const lay = L.hypercubeLayout(n), r = lay.radius, a = adjacency(n, 'Hypercube'), curves = [];
    ok(lay.points.length === n && new Set(lay.points.map((p) => p.x + ',' + p.y)).size === n, 'points distinct');
    for (const p of lay.points) ok(p.x - r >= 0 && p.x + r <= 340 && p.y - r >= 0 && p.y + r <= 260, 'disk inside viewBox');
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      if (!a[i][j]) continue;
      const nums = lay.edgePath(i, j).match(/-?[0-9.]+/g).map(Number), A = lay.points[i], B = lay.points[j];
      const [x0, y0] = nums, [x1, y1] = nums.slice(-2), [cx, cy] = nums.length === 6 ? nums.slice(2, 4) : [(x0 + x1) / 2, (y0 + y1) / 2];
      ok(x0 === A.x && y0 === A.y && x1 === B.x && y1 === B.y, 'ends ' + n + ' ' + i + '-' + j);
      const pts = seq(401).map((k) => { const t = k / 400, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });
      let clear = Infinity;
      lay.points.forEach((p, v) => { if (v !== i && v !== j) for (const q of pts) clear = Math.min(clear, Math.hypot(q[0] - p.x, q[1] - p.y)); });
      ok(clear > r + 0.8, 'edge ' + i + '-' + j + ' of ' + n + ' crosses a disk, clearance ' + clear);
      ok(pts.every((q) => q[0] >= 0 && q[0] <= 340 && q[1] >= 0 && q[1] <= 260), 'edge inside viewBox');
      curves.push({ i, j, pts });
    }
    ok(curves.length === n * Math.log2(n) / 2, 'edge count ' + n);
    // no edge lies on top of another one (more than a quarter of its samples within 1px)
    let worst = 0;
    for (const e of curves) for (const f of curves) if (e !== f) {
      const share = e.pts.filter((q, k) => k % 4 === 0 && f.pts.some((s) => Math.hypot(q[0] - s[0], q[1] - s[1]) < 1)).length / 101;
      worst = Math.max(worst, share);
    }
    ok(worst < 0.25, 'overlapping edges, share ' + worst);
    layoutNotes.push('n=' + n + ': ' + curves.length + ' edges, largest shared share ' + worst.toFixed(2));
  }
});

// ================= algorithm-fourier.ts
section('range parity uniform', () => {
  for (const n of [0, 1, 5, 4096]) { const a = F.range(n); ok(a.length === n && a.every((x, i) => x === i), 'range ' + n); }
  for (const x of [...seq(5000), 2 ** 31, 2 ** 32 + 1, 2 ** 52 + 3, Number.MAX_SAFE_INTEGER]) ok(F.parity(x) === x.toString(2).split('1').length % 2 ^ 1, 'parity ' + x);
  for (const n of [1, 2, 3, 8, 12, 32, 1024, 100000]) { const u = F.uniform(n); ok(u.length === n && u.every((x) => x.re === 1 / Math.sqrt(n) && x.im === 0), 'uniform ' + n); }
  for (const f of [() => F.range(-1), () => F.range(2.5), () => F.range(100001), () => F.parity(-1), () => F.parity(2 ** 53), () => F.uniform(0), () => F.uniform(100001)]) throws(f, 'domain');
});
const dft = (n, sign) => seq(n).map((y) => seq(n).map((x) => { const a = cis(sign * 2 * Math.PI * ((x * y) % n) / n); return z(a.re / Math.sqrt(n), a.im / Math.sqrt(n)); }));
section('fourier', () => {
  for (let n = 1; n <= 40; n++) for (const rev of [false, true]) mnear(F.fourier(n, rev), dft(n, rev ? -1 : 1), 1e-12, 'n' + n + (rev ? ' inverse' : ''));
  for (const n of [0, 2.5, 1025]) throws(() => F.fourier(n), 'n' + n);
});
// own gate application: wire 0 is the most significant bit
function applyOwn(n, state, m, wires) {
  const k = wires.length, out = state.map(() => z(0));
  for (let col = 0; col < state.length; col++) {
    const bitsIn = wires.reduce((v, w) => 2 * v + (col >> (n - 1 - w) & 1), 0);
    for (let row = 0; row < 2 ** k; row++) {
      let target = col;
      wires.forEach((w, q) => { const bit = 1 << (n - 1 - w); target = (row >> (k - 1 - q) & 1) ? target | bit : target & ~bit; });
      out[target] = zadd(out[target], zmul(m[row][bitsIn], state[col]));
    }
  }
  return out;
}
section('qftOps', () => {
  for (let n = 0; n <= 6; n++) for (const rev of [false, true]) {
    const ops = F.qftOps(n, rev), N = 2 ** n, want = dft(N, rev ? -1 : 1);
    ok(ops.length === n + n * (n - 1) / 2 + Math.floor(n / 2), 'gate count ' + n);
    for (let x = 0; x < N; x++) { let s = basisv(N, x); for (const o of ops) s = applyOwn(n, s, o.matrix, o.wires); vnear(s, want.map((r) => r[x]), 1e-12, 'n' + n + ' x' + x + (rev ? ' inverse' : '')); }
  }
  for (const n of [-1, 2.5, 31]) throws(() => F.qftOps(n), 'n' + n);
});
const phases = [['0', 0, 1], ['0.25', 1, 4], ['0.375', 3, 8], ['0.7', 7, 10], ['0.95', 19, 20]];
const registerCases = [];
for (const M of [4, 8, 16, 32]) for (const [text, a, b] of phases) registerCases.push([M, +text, a, b]);
for (const a of [1, 0, -1, 2, -2, 3]) registerCases.push([8, a / 8, a, 8]);
section('phaseRegister', () => {
  for (const [M, ph, a, b] of registerCases) vnear(F.phaseRegister(M, ph), seq(M).map((k) => { const w = cis(2 * Math.PI * (((k * a) % b + b) % b) / b); return z(w.re / Math.sqrt(M), w.im / Math.sqrt(M)); }), 1e-14, M + ' ' + ph);
  for (const a of [[0, 0.5], [4, NaN], [4, Infinity], [2.5, 0]]) throws(() => F.phaseRegister(...a), String(a));
});
function directOdds(m, a, b) {
  return seq(m).map((y) => {
    let re = 0, im = 0;
    for (let k = 0; k < m; k++) { const d = b * m, num = ((k * (a * m - y * b)) % d + d) % d; re += Math.cos(2 * Math.PI * num / d); im += Math.sin(2 * Math.PI * num / d); }
    return (re * re + im * im) / (m * m);
  });
}
section('phaseOdds', () => {
  const rat = [[1, 4], [1, 8], [3, 10], [1, 2], [3, 4], [7, 8], [7, 10], [0, 1], [1, 3], [-1, 4], [-3, 10], [13, 4], [19, 20], [31, 32], [1, 32]];
  for (const m of [1, 2, 4, 8, 16, 32, 64]) for (const [a, b] of rat) {
    const got = F.phaseOdds(m, a / b), want = directOdds(m, a, b), onGrid = (a * m) % b === 0, tag = 'm' + m + ' ' + a + '/' + b;
    got.forEach((x, y) => { near(x, want[y], 1e-13, tag); if (onGrid) ok(x === +(y === ((((a * m) / b) % m) + m) % m), tag + ' delta'); else ok(x > 0, tag + ' positive'); });
    near(got.reduce((s, x) => s + x, 0), 1, 1e-12, tag + ' sum');
  }
  // tiny offset from a grid point: neighbour weight (pi e / (m sin(pi/m)))^2
  const e = 2 ** -40, m = 4, got = F.phaseOdds(m, 0.25 + e / m);
  near(got[0] / (Math.PI * e / (m * Math.sin(Math.PI / m))) ** 2, 1, 1e-9, 'tiny neighbour');
  for (const a of [[3, 0], [0, 0], [4, NaN]]) throws(() => F.phaseOdds(...a), String(a));
});
const gcdBrute = (a, b) => { a = Math.abs(a); b = Math.abs(b); if (!a || !b) return a || b; for (let d = Math.min(a, b); ; d--) if (a % d === 0 && b % d === 0) return d; };
section('gcd powMod', () => {
  for (let a = -40; a <= 70; a++) for (let b = -40; b <= 70; b++) ok(F.gcd(a, b) === gcdBrute(a, b), 'gcd ' + a + ',' + b);
  for (let a = -20; a <= 36; a++) for (let k = 0; k <= 24; k++) for (const n of [1, 2, 7, 15, 21, 33, 35]) ok(F.powMod(a, k, n) === Number(((BigInt(a) ** BigInt(k)) % BigInt(n) + BigInt(n)) % BigInt(n)), 'powMod ' + [a, k, n]);
  const big = Number.MAX_SAFE_INTEGER; ok(F.powMod(big - 1, 2, big) === 1, 'large modulus');
  for (const f of [() => F.gcd(0.5, 1), () => F.gcd(2 ** 53, 1), () => F.powMod(2, -1, 5), () => F.powMod(2, 1, 0)]) throws(f, 'domain');
});
section('orbit', () => {
  for (let n = 2; n <= 60; n++) for (let a = -5; a <= 40; a++) {
    if (gcdBrute(a, n) !== 1) { throws(() => F.orbit(a, n), a + ' mod ' + n); continue; }
    const want = []; for (let k = 0n; ; k++) { const x = Number(((BigInt(a) ** k) % BigInt(n) + BigInt(n)) % BigInt(n)); if (k && x === 1) break; want.push(x); }
    ok(JSON.stringify(F.orbit(a, n)) === JSON.stringify(want), a + ' mod ' + n);
  }
  throws(() => F.orbit(1, 1), 'n=1');
});
section('periodOdds', () => {
  for (const M of [1, 2, 16, 64, 256]) for (const r of [1, 2, 3, 4, 6, 10, 12, 17, 300]) {
    const got = F.periodOdds(M, r);
    ok(got.length === M, 'length');
    got.forEach((x, y) => {
      const lanes = new Map();
      for (let k = 0; k < M; k++) { const s = lanes.get(k % r) ?? z(0), w = cis(2 * Math.PI * ((k * y) % M) / M); lanes.set(k % r, zadd(s, w)); }
      const want = [...lanes.values()].reduce((t, s) => t + s.re ** 2 + s.im ** 2, 0) / (M * M);
      if (want < 1e-18) ok(x === 0, 'exact zero ' + [M, r, y]); else { ok(want > 1e-9, 'gap'); near(x, want, 1e-12, [M, r, y].join()); }
    });
    near(got.reduce((s, x) => s + x, 0), 1, 1e-11, 'sum ' + [M, r]);
  }
  for (const a of [[0, 1], [4, 0], [2.5, 1], [100001, 2]]) throws(() => F.periodOdds(...a), String(a));
});
section('convergents', () => {
  for (const M of [1, 16, 64, 256]) for (let y = 0; y < M; y++) {
    const cf = []; let a = BigInt(y), b = BigInt(M); while (b) { cf.push(a / b); [a, b] = [b, a % b]; }
    const want = cf.map((_, i) => { let p = cf[i], q = 1n; for (let k = i - 1; k >= 0; k--) [p, q] = [cf[k] * p + q, p]; return [Number(p), Number(q)]; });
    const got = F.convergents(y, M);
    ok(JSON.stringify(got) === JSON.stringify(want), y + '/' + M);
    const [p, q] = got.at(-1); ok(p * M === q * y && gcdBrute(p, q) === 1, 'last is y/M reduced');
  }
  for (const a of [[-1, 4], [1, 0], [0.5, 4]]) throws(() => F.convergents(...a), String(a));
  // order-finding sums outcomes whose convergent denominators contain the order
  for (const N of [15, 21, 35]) for (const a of [2, 4, 11, 13]) for (const t of [4, 6, 8]) {
    const r = F.orbit(a, N).length, M = 2 ** t, steps = labs['order-finding'].run({ N: String(N), a: String(a), t: String(t) });
    let want = 1; while (Number(BigInt(a) ** BigInt(want) % BigInt(N)) !== 1) want++;
    ok(r === want && steps[1].distribution.p.length === M, 'order lab ' + [N, a, t]);
  }
});

// ================= fourier-support.ts
const R2 = Math.SQRT1_2;
function supportSteps(n, reverse, exps, den) {
  const M = 2 ** n, gates = [];
  for (let i = 0; i < n; i++) { gates.push({ name: 'H', wires: [i], m: [[z(R2), z(R2)], [z(R2), z(-R2)]] }); for (let j = i + 1; j < n; j++) { const a = cis((reverse ? -1 : 1) * 2 * Math.PI / 2 ** (j - i + 1)); gates.push({ name: 'CP ' + 360 / 2 ** (j - i + 1) + '°', wires: [j, i], m: [[z(1), z(0), z(0), z(0)], [z(0), z(1), z(0), z(0)], [z(0), z(0), z(1), z(0)], [z(0), z(0), z(0), a]] }); } }
  for (let i = 0; i < Math.floor(n / 2); i++) gates.push({ name: 'SWAP', wires: [i, n - 1 - i], m: [[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]].map((r) => r.map((x) => z(x))) });
  if (reverse) gates.reverse();
  const ops = gates.map((g) => ({ name: g.name + (reverse ? '†' : ''), wires: g.wires }));
  let s = exps.map((x) => (x === null ? z(0) : (() => { const w = cis(2 * Math.PI * (((x % den) + den) % den) / den); return z(w.re / Math.sqrt(M), w.im / Math.sqrt(M)); })()));
  const steps = [{ state: s, diagram: { ops } }];
  for (const g of gates) { s = applyOwn(n, s, g.m, g.wires); steps.push({ state: s }); }
  return steps;
}
const checkSupport = (n, reverse, exps, den) => {
  const steps = supportSteps(n, reverse, exps, den), before = steps.map((s) => s.state);
  // leave float residue where exact zero is expected
  FS.exactFourierSupport(n, reverse, exps, den, steps);
  steps.forEach((st, k) => st.state.forEach((x, i) => {
    const m = Math.hypot(before[k][i].re, before[k][i].im);
    ok(m < 1e-11 || m > 1e-4, 'no clear gap ' + m);
    if (m < 1e-11) ok(x.re === 0 && x.im === 0, 'residue kept ' + [n, reverse, den, k, i]);
    else ok(x === before[k][i], 'nonzero changed ' + [n, reverse, den, k, i]);
  }));
};
section('exactFourierSupport', () => {
  for (let n = 1; n <= 5; n++) for (const rev of [false, true]) {
    const M = 2 ** n;
    for (const den of [1, 2, 4, 5, 8, 10, 16, 20]) for (let num = 0; num < den; num++) checkSupport(n, rev, seq(M).map((k) => k * num), den);
    for (const stride of [2, 4]) checkSupport(n, rev, seq(M).map((i) => (i % stride === 0 ? 0 : null)), 1);
    for (let x = 0; x < M; x++) checkSupport(n, rev, seq(M).map((i) => (i === x ? 0 : null)), 1);
    checkSupport(n, rev, seq(M).map((k) => k - Number.MAX_SAFE_INTEGER + M), 5);
  }
  const good = () => supportSteps(2, false, [0, 0, 0, 0], 1), e = [0, 0, 0, 0];
  throws(() => { const s = good(); s.at(-1).state = s.at(-1).state.map(() => z(0.5)); FS.exactFourierSupport(2, false, e, 1, s); }, 'numeric contradicts exact zero');
  throws(() => FS.exactFourierSupport(6, false, Array(64).fill(0), 1, []), 'n=6');
  throws(() => FS.exactFourierSupport(2, false, e, 3, good()), 'den 3');
  throws(() => FS.exactFourierSupport(2, false, e, 21, good()), 'den 21');
  throws(() => FS.exactFourierSupport(2, false, [0, 0, 0], 1, good()), 'exponent count');
  throws(() => FS.exactFourierSupport(2, false, [0, 0, 0, 0.5], 1, good()), 'non-integer');
  throws(() => FS.exactFourierSupport(2, true, e, 1, good()), 'wrong direction');
  throws(() => FS.exactFourierSupport(2, false, e, 1, good().slice(1)), 'step count');
});
section('fourier labs (qft, phase estimation)', () => {
  const final = (steps, n, rev, start) => {
    const want = mv(dft(2 ** n, rev ? -1 : 1), start), got = steps.at(-1).state;
    vnear(got, want, 1e-12, 'final');
    got.forEach((x, i) => { if (Math.hypot(want[i].re, want[i].im) < 1e-11) ok(x.re === 0 && x.im === 0, 'lab exact zero'); });
  };
  for (const n of [2, 3, 4]) for (const input of ['Basis 1', 'Even positions', 'Every fourth position', 'Uniform']) for (const inverse of ['QFT', 'Inverse QFT']) {
    const N = 2 ** n, st = input === 'Even positions' ? 2 : input === 'Every fourth position' ? 4 : 1;
    const raw = seq(N).map((i) => z(input === 'Basis 1' ? +(i === 1) : +(i % st === 0)));
    final(labs.qft.run({ n: String(n), input, inverse }), n, inverse === 'Inverse QFT', unitv(raw));
  }
  for (const n of [2, 3, 4, 5]) for (const [text, a, b] of phases) final(labs['phase-estimation'].run({ n: String(n), phi: text }), n, true, seq(2 ** n).map((k) => { const w = cis(2 * Math.PI * ((k * a) % b) / b); return z(w.re / Math.sqrt(2 ** n), w.im / Math.sqrt(2 ** n)); }));
});

// ================= spectral-polynomial.ts
function dense(x, phi, ops, wx) {
  const s = Math.sqrt(1 - x * x);
  const sig = wx ? [[z(x), z(0, s)], [z(0, s), z(x)]] : [[z(x), z(s)], [z(-s), z(x)]];
  const ph = [[cis(-phi), z(0)], [z(0), cis(phi)]];
  let v = [z(1), z(0)];
  return ops.map((o) => (v = mv(o === 'phase' ? ph : sig, v)));
}
const opsFor = (mode, d) => (mode === 'qsvt' ? ['signal', 'phase', 'signal', 'signal'] : seq(d).flatMap((i) => (i && mode === 'qsp' ? ['phase', 'signal'] : ['signal'])));
const phis = [0, 0.3, Math.PI / 4, Math.PI / 2];
section('spectralPrefixes', () => {
  const run = (x, phi, ops, wx, exact) => {
    const got = SP.spectralPrefixes(x, phi, ops, wx), want = dense(x, phi, ops, wx);
    ok(got.length === ops.length, 'length');
    got.forEach((v, k) => { vnear(v, want[k], 1e-12, 'x' + x + ' phi' + phi + ' k' + k); if (exact) for (let i = 0; i < 2; i++) for (const part of ['re', 'im']) if (Math.abs(want[k][i][part]) < 1e-12) ok(v[i][part] === 0, 'residue x' + x + ' phi' + phi + ' k' + k); });
  };
  for (const x of [-1, -0.5, 0, 0.5, 1, 0.25, 0.75]) for (const phi of phis) {
    for (let d = 1; d <= 5; d++) { run(x, phi, opsFor('qsp', d), true, true); if (phi === 0) run(x, phi, opsFor('qubit', d), false, true); }
    run(x, phi, opsFor('qsvt'), false, true);
  }
  // picture grids
  for (let i = 0; i <= 100; i++) for (const phi of phis) { for (let d = 1; d <= 5; d++) run(-1 + 2 * i / 100, phi, opsFor('qsp', d), true, false); run(i / 100, phi, opsFor('qsvt'), false, false); }
  for (let i = 0; i <= 20; i++) { const x = -1 + i / 10; for (let d = 1; d <= 5; d++) near(SP.spectralPrefixes(x, 0, opsFor('qubit', d), false).at(-1)[0].re, Math.cos(d * Math.acos(Math.max(-1, Math.min(1, x)))), 1e-12, 'Chebyshev'); }
  for (let i = 0; i <= 20; i++) for (const phi of phis) { const x = -1 + i / 10, a = SP.spectralPrefixes(x, phi, opsFor('qsvt'), false).at(-1)[0]; near(a.re, (4 * x ** 3 - 3 * x) * Math.cos(phi), 1e-12, 'qsvt re'); near(a.im, -x * Math.sin(phi), 1e-12, 'qsvt im'); }
  for (const a of [[1.1, 0], [NaN, 0], [0, Infinity]]) throws(() => SP.spectralPrefixes(...a, ['signal'], true), String(a));
});
section('validateSpectral', () => {
  for (const x of [-1, -0.5, 0, 0.5, 1]) for (let d = 1; d <= 5; d++) for (const phi of phis) { let t = false; try { SP.validateSpectral(x, d, phi); SP.validateSpectral(x, d); } catch { t = true; } ok(!t, 'menu rejected'); }
  for (const a of [[0.25, 1], [0, 0], [0, 6], [0, 1.5], [0, 1, 0.1], [NaN, 1]]) throws(() => SP.validateSpectral(...a), String(a));
});
section('spectral labs (qsp, qubitization, qsvt)', () => {
  for (const x of ['0.5', '-1', '-0.5', '0', '1']) for (let d = 1; d <= 5; d++) {
    for (const phi of phis) { const got = labs.qsp.run({ x, d: String(d), phi: String(phi) }); dense(+x, phi, opsFor('qsp', d), true).forEach((v, k) => vnear(got[k + 1].state, v, 1e-12, 'qsp')); }
    const got = labs.qubitization.run({ x, d: String(d) }); dense(+x, 0, opsFor('qubit', d), false).forEach((v, k) => vnear(got[k + 1].state, v, 1e-12, 'qubitization'));
  }
  const inputs = { '+': [R2, R2], 0: [1, 0], 1: [0, 1] };
  for (const a of [0.25, 0, 0.5, 0.75, 1]) for (const b of [0.75, 0, 0.5, 1]) for (const input of ['+', '0', '1']) for (const phi of phis) {
    const got = labs.qsvt.run({ a: String(a), b: String(b), input, phi: String(phi) }), A = dense(a, phi, opsFor('qsvt'), false), B = dense(b, phi, opsFor('qsvt'), false), [u, v] = inputs[input];
    A.forEach((p, k) => vnear(got[k + 1].state, [z(p[0].re * u, p[0].im * u), z(B[k][0].re * v, B[k][0].im * v), z(p[1].re * u, p[1].im * u), z(B[k][1].re * v, B[k][1].im * v)], 1e-12, 'qsvt lab'));
  }
});

// ================= algorithm-hamiltonian.ts
const hm = (a, b) => [[z(b), z(a)], [z(a), z(-b)]];
const U = (a, b, t) => { const c0 = expApply(hm(a, b), [z(1), z(0)], t), c1 = expApply(hm(a, b), [z(0), z(1)], t); return [[c0[0], c1[0]], [c0[1], c1[1]]]; };
section('twoTerm', () => {
  for (const a of [0.5, -1, 0, 1, 2]) for (const b of [1, -1, 0, 2]) mnear(H.twoTerm(a, b), hm(a, b), 0, a + ',' + b);
  for (const p of [[NaN, 0], [0, Infinity]]) throws(() => H.twoTerm(...p), String(p));
});
section('twoEvolution', () => {
  const chk = (a, b, t) => mnear(H.twoEvolution(a, b, t), U(a, b, t), 1e-12, [a, b, t].join());
  for (const a of [0, 0.5, 1, 2]) for (const b of [0, 0.5, 1, 2]) for (const t of [0, 0.5, 1, 2, 3, -1.7]) chk(a, b, t);
  for (const J of [1, 0, 0.5, 2]) for (const d of [0, 1, 2, 4]) { for (const t of [1, 0, 0.5, 2, 3]) chk(-J, d / 2, t); for (let i = 0; i <= 100; i += 5) chk(-J, d / 2, i * 3 / 100); }
  for (const t of [1, 0.5, 2, 3]) for (const r of [1, 2, 4, 8, 16, 32]) { chk(1, 0, t / r); chk(0, 1, t / r); chk(1, 0, t / r / 2); }
  for (const a of [1, 0.5, 2, -1]) for (const b of [1, 0.5, 2, -1]) for (const t of [1, 2, 0.5]) { chk(a, b, t); for (const n of [1, 2, 4, 16, 64]) { const dt = (Math.abs(a) + Math.abs(b)) * t / n; chk(Math.sign(a), 0, dt); chk(0, Math.sign(b), dt); } }
  for (const g of [0.25, 0.5, 1, 2]) for (const T of [0, 1, 4, 10, 20]) for (let i = 0; i < 512; i += 17) { const u = (i + 0.5) / 512; chk(-(1 - u), -u * g, T / 512); }
  mnear(H.twoEvolution(1, 0, 0.9), [[z(Math.cos(0.9)), z(0, -Math.sin(0.9))], [z(0, -Math.sin(0.9)), z(Math.cos(0.9))]], 1e-15, 'time sign');
  mnear(H.twoEvolution(1.7e308, 1.7e308, 0), idn(2), 0, 'zero time');
  mnear(H.twoEvolution(0, 0, 9), idn(2), 0, 'zero H');
  for (const p of [[NaN, 0, 1], [1, 1, Infinity], [1.7e308, 1.7e308, 1], [1e300, 0, 1e300]]) throws(() => H.twoEvolution(...p), String(p));
});
section('density sandwich combine expectation', () => {
  for (const n of [2, 3, 4]) for (let k = 0; k < 5; k++) {
    const s = rvec(n), h = herm(n), u = Array.from({ length: n }, () => rvec(n)), v = Array.from({ length: n }, () => rvec(n)), p = rnd();
    const rho = s.map((x) => s.map((y) => zmul(x, zconj(y))));
    mnear(H.density(s), rho, 1e-14, 'density');
    mnear(H.sandwich(u, v), mm(mm(u, v), dag(u)), 1e-12, 'sandwich');
    mnear(H.combine(u, v, p), u.map((r, i) => r.map((x, j) => z(p * x.re + (1 - p) * v[i][j].re, p * x.im + (1 - p) * v[i][j].im))), 1e-14, 'combine');
    const tr = mm(rho, h).reduce((t, r, i) => t + r[i].re, 0);
    near(H.expectation(s, h), tr, 1e-12, 'expectation = tr(rho H)');
  }
});
section('block signal walk', () => {
  const vals = [-1, -0.5, 0, 0.5, 1, 1 - 2 ** -50, -(1 - 2 ** -50)];
  for (const a of vals) {
    const u = Math.sqrt((1 - a) * (1 + a));
    mnear(H.signal(a), [[z(a), z(0, u)], [z(0, u), z(a)]], 1e-15, 'signal');
    for (const b of vals) {
      const v = Math.sqrt((1 - b) * (1 + b)), want = idn(4).map((r) => r.map(() => z(0)));
      // helper is the slow index: |h d> -> 2h+d
      [[a, u], [b, v]].forEach(([x, s], d) => { want[d][d] = z(x); want[d][2 + d] = z(s); want[2 + d][d] = z(s); want[2 + d][2 + d] = z(-x); });
      mnear(H.block(a, b), want, 1e-15, 'block');
      mnear(H.walk(a, b), want.map((r, i) => (i < 2 ? r : r.map((x) => z(-x.re, -x.im)))), 1e-15, 'walk');
      mnear(mm(dag(H.walk(a, b)), H.walk(a, b)), idn(4), 1e-12, 'unitary');
    }
  }
  for (const f of [() => H.block(1.1, 0), () => H.block(0, NaN), () => H.signal(-1.1), () => H.walk(2, 0)]) throws(f, 'contraction');
});
section('pow', () => {
  for (const n of [1, 2, 3]) { const m = Array.from({ length: n }, () => rvec(n)); let want = idn(n); for (let d = 0; d <= 8; d++) { mnear(H.pow(m, d), want, 1e-9, 'n' + n + ' d' + d); want = mm(m, want); } }
  mnear(H.pow([[z(0), z(1)], [z(1), z(0)]], Number.MAX_SAFE_INTEGER), [[z(0), z(1)], [z(1), z(0)]], 0, 'huge odd power');
  for (const f of [() => H.pow(idn(2), -1), () => H.pow(idn(2), 0.5), () => H.pow([], 0), () => H.pow([[z(1), z(0)]], 0), () => H.pow([[z(NaN)]], 0), () => H.pow([[z(1e200)]], 2)]) throws(f, 'pow domain');
});
section('noncommuting error (trotter, qdrift, adiabatic, two-level labs)', () => {
  const k0 = [z(1), z(0)];
  const gap = (s, w) => Math.sqrt(s.reduce((t, x, i) => t + (x.re - w[i].re) ** 2 + (x.im - w[i].im) ** 2, 0));
  for (const t of [1, 0.5, 2, 3]) for (const method of ['First order', 'Second order']) {
    const errs = [];
    for (const r of [1, 2, 4, 8, 16, 32]) {
      const dt = t / r, x = U(1, 0, dt), zz = U(0, 1, dt), half = U(1, 0, dt / 2), step = method === 'First order' ? mm(x, zz) : mm(half, mm(zz, half));
      let v = k0; for (let j = 0; j < r; j++) v = mv(step, v);
      const got = labs.trotter.run({ r: String(r), t: String(t), method });
      vnear(got[1].state, v, 1e-12, 'trotter state');
      vnear(got[0].state, expApply(hm(1, 1), k0, t), 1e-12, 'trotter exact');
      errs.push(gap(v, expApply(hm(1, 1), k0, t)));
      near(+got[1].rows[1].value, errs.at(-1), 1e-5 * errs.at(-1) + 1e-11, 'trotter error row');
    }
    ok(errs.at(-1) > 1e-6 && errs.at(-1) < errs[0], 'error is nonzero and falls');
  }
  for (const a of [1, 0.5, 2, -1]) for (const b of [1, 0.5, 2, -1]) for (const n of [1, 2, 4, 16, 64]) for (const t of [1, 2, 0.5]) {
    const lam = Math.abs(a) + Math.abs(b), p = Math.abs(a) / lam, dt = lam * t / n, u = U(Math.sign(a), 0, dt), w = U(0, Math.sign(b), dt);
    let rho = [[z(1), z(0)], [z(0), z(0)]];
    for (let i = 0; i < n; i++) { const A = mm(mm(u, rho), dag(u)), B = mm(mm(w, rho), dag(w)); rho = A.map((r, x) => r.map((y, j) => z(p * y.re + (1 - p) * B[x][j].re, p * y.im + (1 - p) * B[x][j].im))); }
    const dist = labs.qdrift.run({ a: String(a), b: String(b), terms: '1', n: String(n), t: String(t), seed: '1' })[1];
    near(dist.distribution.p[0], rho[0][0].re, 1e-12, 'qdrift p0'); near(dist.distribution.p[1], rho[1][1].re, 1e-12, 'qdrift p1');
    const ex = expApply(hm(a, b), k0, t), diff = Math.sqrt(rho.reduce((s, r, i) => s + r.reduce((q, x, j) => { const y = zmul(ex[i], zconj(ex[j])); return q + (x.re - y.re) ** 2 + (x.im - y.im) ** 2; }, 0), 0));
    near(+dist.rows.find((r) => r.label === 'Density Frobenius difference').value, diff, 1e-5 * diff + 1e-11, 'qdrift difference row');
  }
  for (const g of [0.25, 0.5, 1, 2]) for (const T of [0, 1, 4, 10, 20]) {
    let v = [z(R2), z(R2)]; for (let i = 0; i < 512; i++) { const u = (i + 0.5) / 512; v = mv(U(-(1 - u), -u * g, T / 512), v); }
    vnear(labs['adiabatic-optimization'].run({ g: String(g), T: String(T) }).at(-1).state, v, 1e-10, 'adiabatic');
  }
  for (const a of [1, 0, 0.5, 2]) for (const b of [1, 0, 0.5, 2]) for (const t of [1, 0, 0.5, 2, 3]) vnear(labs.simulation.run({ a: String(a), b: String(b), t: String(t) })[1].state, expApply(hm(a, b), k0, t), 1e-12, 'simulation');
  for (const J of [1, 0, 0.5, 2]) for (const d of [0, 1, 2, 4]) for (const t of [1, 0, 0.5, 2, 3]) vnear(labs['analog-simulation'].run({ J: String(J), delta: String(d), t: String(t) })[0].state, expApply(hm(-J, d / 2), k0, t), 1e-12, 'analog');
});

// branches only reachable with extreme floats or bad data (no lab setting reaches them)
section('float-limit and bad-data branches', () => {
  const m = Number.MIN_VALUE, zero = z(0);
  // long search histories: every amplitude within 3 ulp of the exact rational over sqrt(N)
  for (const [n, marked, rounds] of [[8, [1, 2], 60], [32, [0], 60], [5, [2], 40]]) {
    const hist = exactSearch(n, marked, rounds), steps = S.searchSteps(n, marked, rounds);
    steps.forEach((st, k) => st.state.forEach((x, i) => {
      const { v, den } = hist[k], want = Number(v[i] * 10n ** 40n / den) / 1e40 / Math.sqrt(n);
      ok(v[i] === 0n ? x.re === 0 : Math.abs(x.re - want) <= 7e-16 * Math.abs(want), 'long search ' + [n, k, i, x.re, want]);
    }));
  }
  throws(() => S.reflect('x', [z(1)]), 'non-array state');
  throws(() => W.evolve([[zero]], 'x', 1), 'non-array state');
  // tiny couplings must not be rounded away (383 proof): second amplitude = -(1e308 m)/2
  const h = [[zero, z(m)], [z(m), zero]], got = W.evolve(h, [z(1e308), zero], 0.5);
  near(got[1].im / (-(1e308 * m) / 2), 1, 1e-12, 'tiny coupling'); near(got[0].re / 1e308, 1, 1e-12, 'tiny coupling stay');
  throws(() => W.evolve([[z(1e300), z(m)], [z(m), zero]], [z(1e10), zero], 1e-300), 'intermediate overflow');
  throws(() => W.evolve([[z(1)]], [z(1.7e308, 1.7e308)], Math.PI / 4), 'result overflow');
  const steps = supportSteps(1, false, [0, 0], 1);
  throws(() => FS.exactFourierSupport(1, false, [0, 0], 1, [steps[0], { state: [zero] }]), 'short step');
  throws(() => FS.exactFourierSupport(1, false, [0, 0], 1, [steps[0], { state: [zero, z(NaN)] }]), 'NaN step');
  // subnormal Hamiltonians (387 counterexamples), units of MIN_VALUE
  mnear(H.twoEvolution(m, 2 * m, 0.6), [[z(1, -m), z(0, -m)], [z(0, -m), z(1, m)]], 0, 'subnormal a');
  mnear(H.twoEvolution(m, 3 * m, 0.5), [[z(1, -2 * m), zero], [zero, z(1, 2 * m)]], 0, 'subnormal b');
  const at = m * 1e308, u = H.twoEvolution(m, 0, 1e308);
  near(u[0][1].im / -at, 1, 1e-12, 'subnormal norm, normal angle'); ok(u[0][0].re === 1, 'cos');
});

section('labs load', () => { ok(!broken.length, broken.join('; ')); });

// ---- report
let failed = 0;
console.log('function'.padEnd(68) + 'checks'.padStart(8) + 'fail'.padStart(6) + '  max error');
for (const [name, g] of table) { failed += g.bad; console.log(name.padEnd(68) + String(g.n).padStart(8) + String(g.bad).padStart(6) + '  ' + g.err.toExponential(1) + (g.bad ? '\n    first: ' + g.first : '')); }
console.log(layoutNotes.join('\n'));
console.log(failed ? 'FAIL ' + failed : 'PASS');
process.exit(failed ? 1 : 0);
