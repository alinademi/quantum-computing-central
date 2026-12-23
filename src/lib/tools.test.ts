// Acceptance tests for the two tools on /tools/ (#376, #381). See docs/audits/tools-376-381.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { viewGates, maxViewGates, views, step as viewStep, circuitSvg, circuitLabel } from './state-views.ts';
import { challenges, maxMoves, legalMoves, step, reached, feedback, stateText, parseMove } from './gate-golf.ts';

// ---- An independent exact calculation. It shares no code with the simulator or the page.
// A number is a + b w + c i + d w^3 with integers a to d and w = e^(i pi/4), so w^4 = -1. A state is such numbers over sqrt(2)^k.
type N = readonly [number, number, number, number];
type Exact = { v: N[]; k: number };
const z = (a = 0, b = 0, c = 0, d = 0): N => [a, b, c, d];
const plus = (x: N, y: N): N => [x[0] + y[0], x[1] + y[1], x[2] + y[2], x[3] + y[3]];
const times = (x: N, y: N): N => {
  const r = [0, 0, 0, 0];
  x.forEach((a, i) => y.forEach((b, j) => { r[(i + j) % 4] += i + j < 4 ? a * b : -a * b; }));
  return r as unknown as N;
};
const star = (x: N): N => [x[0], -x[3], -x[2], -x[1]];
const one = z(1), zero = z();
type M = { m: N[][]; k: number };
const single: Record<string, M> = {
  I: { m: [[one, zero], [zero, one]], k: 0 },
  H: { m: [[one, one], [one, z(-1)]], k: 1 },
  X: { m: [[zero, one], [one, zero]], k: 0 },
  Z: { m: [[one, zero], [zero, z(-1)]], k: 0 },
  S: { m: [[one, zero], [zero, z(0, 0, 1)]], k: 0 },
  T: { m: [[one, zero], [zero, z(0, 1)]], k: 0 },
};
const kron = (a: M, b: M): M => ({ m: a.m.flatMap(ra => b.m.map(rb => ra.flatMap(x => rb.map(y => times(x, y))))), k: a.k + b.k });
const permutation = (to: number[]): M => ({ m: to.map((_, i) => to.map((_, j) => (to[j] === i ? one : zero))), k: 0 });
const matrixOf = (move: string, wires: number): M => {
  if (move === 'CNOT01') return permutation([0, 1, 3, 2]); // |10> and |11> swap
  if (move === 'CNOT10') return permutation([0, 3, 2, 1]); // |01> and |11> swap
  const g = single[move[0]];
  return wires === 1 ? g : move[1] === '0' ? kron(g, single.I) : kron(single.I, g);
};
const exactState = (v: N[], k: number): Exact => ({ v, k });
const run = (moves: string[], wires: number): Exact => moves.reduce((s, move) => {
  const g = matrixOf(move, wires);
  return { v: g.m.map(row => row.reduce((t, x, j) => plus(t, times(x, s.v[j])), zero)), k: s.k + g.k };
}, exactState(Array.from({ length: 2 ** wires }, (_, i) => (i ? zero : one)), 0));
// |<t|s>|^2 == 1 exactly: for unit vectors that is equality up to a global phase (Cauchy-Schwarz).
const sameState = (s: Exact, t: Exact): boolean => {
  const ip = s.v.reduce((sum, a, i) => plus(sum, times(star(t.v[i]), a)), zero);
  const n = times(ip, star(ip));
  return n[0] === 2 ** (s.k + t.k) && !n[1] && !n[2] && !n[3];
};
const sequences = (gates: string[], max: number): string[][] => {
  const all: string[][] = [[]];
  for (let from = 0, n = 0; n < max; n++) {
    const end = all.length;
    for (; from < end; from++) for (const g of gates) all.push([...all[from], g]);
  }
  return all;
};
type P = [number, number];
const approx = (s: Exact): P[] => s.v.map(([a, b, c, d]) => [(a + (b - d) * Math.SQRT1_2) / Math.SQRT2 ** s.k, (c + (b + d) * Math.SQRT1_2) / Math.SQRT2 ** s.k]);
const cmul = (a: P, b: P): P => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
/** The page's convention: the first nonzero amplitude is real and positive. */
const phaseFree = (s: P[]): P[] => {
  const lead = s.find(a => Math.hypot(...a) > 1e-9)!, size = Math.hypot(...lead);
  return s.map(a => cmul(a, [lead[0] / size, -lead[1] / size]));
};

// ---- Reading the printed text back as numbers, so the text itself is checked.
const sizes: Record<string, number> = {
  '0': 0, '1': 1, '1/2': 0.5, '1/4': 0.25, '√2/4': Math.SQRT2 / 4, '1/√2': Math.SQRT1_2,
  '(2+√2)/4': (2 + Math.SQRT2) / 4, '(2−√2)/4': (2 - Math.SQRT2) / 4, 'cos(π/8)': Math.cos(Math.PI / 8), 'sin(π/8)': Math.sin(Math.PI / 8),
};
const angles: [string, number][] = [['e^(iπ/4)', 1], ['e^(i3π/4)', 3], ['e^(−i3π/4)', 5], ['e^(−iπ/4)', 7], ['−i', 6], ['i', 2], ['−', 4]];
const rounded = (body: string) => /\d\.\d/.test(body);
function parseValue(text: string): P {
  let body = text.replace(/ \(about [\d.]+%\)$| \(\d+%\)$/, '').trim();
  if (rounded(body)) {
    const m = /^\(?(−?\d\.\d+)(?:([+−]\d\.\d+)i)?\)?$/.exec(body);
    assert.ok(m, text);
    return [Number(m[1].replace('−', '-')), Number((m[2] ?? '0').replace('−', '-'))];
  }
  let k = 0;
  const found = angles.find(([p]) => body.startsWith(p));
  if (found) { k = found[1]; body = body.slice(found[0].length).trim(); }
  if (body === '') body = '1';
  if (body.startsWith('/')) body = '1' + body;
  if (/^\((1\/.*|√.*)\)$/.test(body)) body = body.slice(1, -1);
  assert.ok(Object.hasOwn(sizes, body), 'unknown number: ' + text);
  return [sizes[body] * Math.cos(k * Math.PI / 4), sizes[body] * Math.sin(k * Math.PI / 4)];
}
/** Reads "(1/√2)|0⟩ − i (1/√2)|1⟩" back into amplitudes, and says which were printed rounded. */
function parseKet(text: string, wires: number) {
  const amps: P[] = Array.from({ length: 2 ** wires }, () => [0, 0]), approximate = amps.map(() => false);
  let rest = text;
  for (const m of text.matchAll(/(^| \+ | − )([^|]*)\|([01]+)⟩/g)) {
    const i = parseInt(m[3], 2), [re, im] = parseValue(m[2]), sign = m[1] === ' − ' ? -1 : 1;
    assert.equal(m[3].length, wires, text);
    amps[i] = [sign * re, sign * im];
    approximate[i] = rounded(m[2]);
    rest = rest.replace(m[0], '');
  }
  assert.equal(rest, '', 'all of the ket was read: ' + text);
  return { amps, approximate };
}
const near = (a: number, b: number, what = '', tolerance = 1e-12) => assert.ok(Math.abs(a - b) <= tolerance, `${what}: ${a} is not ${b}`);
const sameKet = (text: string, exact: Exact, wires: number, what: string) => {
  const want = phaseFree(approx(exact)), got = parseKet(text, wires);
  want.forEach(([re, im], i) => {
    const tolerance = got.approximate[i] ? 5e-4 + 1e-12 : 1e-12;
    near(got.amps[i][0], re, what + ' ' + text, tolerance);
    near(got.amps[i][1], im, what + ' ' + text, tolerance);
  });
  return got;
};

// ---- Four views of a state (#376)
const all = sequences([...viewGates], maxViewGates);
const onWire = (gates: string[]) => gates.map(g => g + '0');
test('Given every circuit of up to 4 gates, the state and the ket text equal the exact calculation', () => {
  assert.equal(all.length, 1 + 5 + 25 + 125 + 625);
  for (const gates of all) {
    const v = views(gates), name = gates.join('') || 'no gate', exact = run(onWire(gates), 1);
    const want = phaseFree(approx(exact));
    v.state.forEach((a, i) => { near(a.re, want[i][0], name); near(a.im, want[i][1], name); });
    // No amplitude is rounded: every printed one stands for the exact number.
    assert.deepEqual(sameKet(v.ket, exact, 1, name).approximate, [false, false], name);
    near(want.reduce((t, a) => t + a[0] ** 2 + a[1] ** 2, 0), 1, name);
    near(v.state.reduce((t, a) => t + a.re ** 2 + a.im ** 2, 0), 1, name);
  }
});

test('Given every circuit of up to 4 gates, the matrix is Hermitian, has trace 1 and equals ket times bra', () => {
  for (const gates of all) {
    const name = gates.join('') || 'no gate';
    const psi = approx(run(onWire(gates), 1)); // with its global phase: the matrix must not depend on it
    const m = views(gates).matrix.map(row => row.map(parseValue));
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      near(m[i][j][0], psi[i][0] * psi[j][0] + psi[i][1] * psi[j][1], name);
      near(m[i][j][1], psi[i][1] * psi[j][0] - psi[i][0] * psi[j][1], name);
      near(m[i][j][0], m[j][i][0], name); near(m[i][j][1], -m[j][i][1], name);
    }
    near(m[0][0][0] + m[1][1][0], 1, name);
    views(gates).chances.forEach((text, i) => near(parseValue(text)[0], psi[i][0] ** 2 + psi[i][1] ** 2, name + ' chance'));
  }
});

test('Known states read as expected', () => {
  const fixtures: [string[], string, string, string, string[][]][] = [
    [[], '|0⟩', '1 (100%)', '0 (0%)', [['1', '0'], ['0', '0']]],
    [['X'], '|1⟩', '0 (0%)', '1 (100%)', [['0', '0'], ['0', '1']]],
    [['H'], '(1/√2)|0⟩ + (1/√2)|1⟩', '1/2 (50%)', '1/2 (50%)', [['1/2', '1/2'], ['1/2', '1/2']]],
    [['X', 'H'], '(1/√2)|0⟩ − (1/√2)|1⟩', '1/2 (50%)', '1/2 (50%)', [['1/2', '−1/2'], ['−1/2', '1/2']]],
    [['H', 'S'], '(1/√2)|0⟩ + i (1/√2)|1⟩', '1/2 (50%)', '1/2 (50%)', [['1/2', '−i/2'], ['i/2', '1/2']]],
    [['H', 'T'], '(1/√2)|0⟩ + e^(iπ/4) (1/√2)|1⟩', '1/2 (50%)', '1/2 (50%)', [['1/2', 'e^(−iπ/4)/2'], ['e^(iπ/4)/2', '1/2']]],
    [['H', 'T', 'H'], 'cos(π/8)|0⟩ − i sin(π/8)|1⟩', '(2+√2)/4 (about 85.36%)', '(2−√2)/4 (about 14.64%)', [['(2+√2)/4', 'i√2/4'], ['−i√2/4', '(2−√2)/4']]],
  ];
  for (const [gates, ket, p0, p1, matrix] of fixtures) {
    const v = views(gates), name = gates.join('');
    assert.equal(v.ket, ket, name);
    assert.ok(v.words[0].endsWith(`0: ${p0}.`), `${name}: ${v.words[0]}`);
    assert.ok(v.words[1].endsWith(`1: ${p1}.`), `${name}: ${v.words[1]}`);
    assert.deepEqual(v.matrix, matrix, name);
  }
});

test('The words say the relative phase, or that there is none', () => {
  assert.match(views([]).words[2], /^No relative phase/);
  assert.match(views(['X']).words[2], /^No relative phase/);
  assert.equal(views(['H']).words[2], 'Relative phase: 0. The two amplitudes point the same way.');
  assert.match(views(['X', 'H']).words[2], /^Relative phase: π \(180°\)/);
  assert.match(views(['H', 'S']).words[2], /^Relative phase: π\/2 \(90°\)/);
  assert.match(views(['H', 'T']).words[2], /^Relative phase: π\/4 \(45°\)/);
  assert.match(views(['H', 'S', 'S', 'S']).words[2], /^Relative phase: −π\/2 \(−90°\)/);
  assert.match(views(['H', 'T', 'H']).words[2], /^Relative phase: −π\/2 \(−90°\)/);
});

test('A global phase is dropped and two circuits can make one state', () => {
  const minusOne = views(['X', 'Z']), one = views(['X']); // Z X |0> = -|1>
  assert.equal(minusOne.ket, one.ket);
  assert.deepEqual(minusOne.matrix, one.matrix);
  assert.equal(views(['H', 'Z']).ket, views(['X', 'H']).ket);
});

test('Given the gate list, add, undo and reset change it, and a fifth gate is refused with a sentence', () => {
  let s = viewStep([], 'H');
  s = viewStep(s.moves, 'T');
  assert.deepEqual(s.moves, ['H', 'T']);
  assert.deepEqual(viewStep(s.moves, 'undo').moves, ['H']);
  assert.deepEqual(viewStep(s.moves, 'reset').moves, []);
  assert.match(viewStep([], 'undo').error!, /nothing to undo/i);
  const full = ['H', 'H', 'H', 'H'];
  const refused = viewStep(full, 'X');
  assert.deepEqual(refused.moves, full);
  assert.match(refused.error!, /At most 4 gates/);
  for (const bad of ['Y', 'CNOT01', 'H9', '']) {
    assert.deepEqual(viewStep(['H'], bad).moves, ['H']);
    assert.ok(viewStep(['H'], bad).error);
  }
  assert.throws(() => views(['Y']), RangeError);
  assert.throws(() => views([...full, 'H']), RangeError);
});

test('The circuit view draws every gate in order and says it in words', () => {
  assert.equal(circuitLabel([], 1), 'Circuit: start at 0. No gate yet.');
  assert.equal(circuitLabel(['H0', 'T0'], 1), 'Circuit: start at 0, then H, then T.');
  assert.equal(circuitLabel(['H0', 'CNOT01'], 2), 'Circuit: start at 00, then H on q0, then CNOT with control q0 and target q1.');
  const svg = circuitSvg(['H0', 'T0'], 1);
  assert.deepEqual([...svg.matchAll(/<text class="gate"[^>]*>([^<]*)</g)].map(m => m[1]), ['H', 'T']);
  assert.match(svg, /aria-label="Circuit: start at 0, then H, then T\."/);
});

// ---- Gate golf (#381)
// The targets again, written here as exact numbers: z(a, b, c, d) as above, then the power of sqrt(2) below.
const targets: Record<string, Exact> = {
  one: exactState([z(), z(1)], 0),
  minus: exactState([z(1), z(-1)], 1),
  'minus-i': exactState([z(1), z(0, 0, -1)], 1),
  eighth: exactState([z(1, 1), z(1, -1)], 2), // H T H |0> = ((1+w)|0> + (1-w)|1>)/2
  bell: exactState([z(1), z(), z(), z(1)], 1),
  singlet: exactState([z(), z(1), z(-1), z()], 1),
};
const gatesFor = (wires: number) => wires === 1 ? ['H0', 'X0', 'Z0', 'S0', 'T0']
  : ['H0', 'X0', 'Z0', 'S0', 'T0', 'H1', 'X1', 'Z1', 'S1', 'T1', 'CNOT01', 'CNOT10'];

test('The six challenges use at most two wires and the named finite gate set', () => {
  assert.deepEqual(challenges.map(c => c.id).sort(), Object.keys(targets).sort());
  for (const c of challenges) {
    assert.ok(c.wires === 1 || c.wires === 2, c.id);
    assert.deepEqual(legalMoves(c.wires), gatesFor(c.wires), c.id);
    // The target the page shows is the target proved below.
    const want = phaseFree(approx(targets[c.id]));
    c.target.forEach((a, i) => assert.ok(Math.abs(a.re - want[i][0]) < 1e-12 && Math.abs(a.im - want[i][1]) < 1e-12, c.id));
  }
});

test('Each best number is the minimum: every shorter circuit misses the target (exact arithmetic, full search)', () => {
  for (const c of challenges) {
    const hit = sequences(gatesFor(c.wires), c.best).filter(m => sameState(run(m, c.wires), targets[c.id]));
    assert.ok(hit.length, `${c.id}: some circuit of ${c.best} gates reaches it`);
    assert.equal(Math.min(...hit.map(m => m.length)), c.best, c.id);
  }
});

test('The floating check in the page agrees with the exact check for every circuit of up to 4 gates', () => {
  for (const c of challenges) for (const m of sequences(gatesFor(c.wires), c.wires === 1 ? 6 : 4)) {
    assert.equal(reached(c, m), sameState(run(m, c.wires), targets[c.id]), `${c.id}: ${m.join(' ')}`);
  }
});

const by = (id: string) => challenges.find(c => c.id === id)!;
const play = (id: string, actions: string[]) => actions.reduce((moves, a) => step(by(id), moves, a).moves, [] as string[]);

test('Given a best solution, the feedback says reached, gates used and best', () => {
  const moves = play('bell', ['H0', 'CNOT01']);
  assert.ok(reached(by('bell'), moves));
  assert.equal(feedback(by('bell'), moves), 'Reached. Gates used: 2. Fewest possible: 2. You used the fewest.');
});

test('Given a longer solution, it is reached but not the fewest', () => {
  const moves = play('one', ['H0', 'Z0', 'H0']);
  assert.equal(feedback(by('one'), moves), 'Reached. Gates used: 3. Fewest possible: 1. Try again with fewer.');
});

test('Given no solution yet, the feedback says not reached', () => {
  assert.equal(feedback(by('bell'), []), 'Not reached yet. Gates used: 0. Fewest possible: 2.');
  assert.equal(feedback(by('bell'), ['H0']), 'Not reached yet. Gates used: 1. Fewest possible: 2.');
});

test('Undo removes the last gate and reset removes all', () => {
  const moves = play('bell', ['H0', 'X1']);
  assert.deepEqual(step(by('bell'), moves, 'undo').moves, ['H0']);
  assert.deepEqual(step(by('bell'), moves, 'reset').moves, []);
  assert.match(step(by('bell'), [], 'undo').error!, /nothing to undo/i);
});

test('Invalid moves are refused with a sentence and change nothing', () => {
  for (const [id, move] of [['bell', 'CNOT00'], ['bell', 'CNOT11'], ['one', 'H1'], ['one', 'CNOT01'], ['bell', 'H2'], ['bell', 'Y0']]) {
    const s = step(by(id), ['H0'], move);
    assert.deepEqual(s.moves, ['H0'], move);
    assert.match(s.error!, /\.$/, move);
  }
  assert.match(step(by('bell'), [], 'CNOT00').error!, /two different wires/);
  const full = Array<string>(maxMoves).fill('X0');
  assert.deepEqual(step(by('one'), full, 'H0').moves, full);
  assert.match(step(by('one'), full, 'H0').error!, /10 gates/);
  assert.throws(() => reached(by('one'), ['H1']), RangeError);
  assert.throws(() => parseMove('CNOT00', 2), RangeError);
});

test('A global phase counts as equal', () => {
  const moves = ['X0', 'Z0']; // gives -|1>
  assert.ok(sameState(run(moves, 1), targets.one));
  assert.ok(reached(by('one'), moves));
  assert.equal(stateText(by('one').wires, moves), '|1⟩');
});

test('A relative phase does not count as equal', () => {
  for (const [id, moves] of [['minus', ['H0']], ['minus-i', ['H0', 'S0']], ['bell', ['X0', 'H0', 'CNOT01']], ['singlet', ['H0', 'X1', 'CNOT01']]] as const) {
    assert.equal(reached(by(id), [...moves]), false, id);
    assert.equal(sameState(run([...moves], by(id).wires), targets[id]), false, id);
  }
});

test('State text matches the exact state, and only sizes outside the short list are rounded', () => {
  assert.equal(stateText(2, ['H0', 'CNOT01']), '(1/√2)|00⟩ + (1/√2)|11⟩');
  assert.equal(stateText(2, ['H0', 'H1']), '(1/2)|00⟩ + (1/2)|01⟩ + (1/2)|10⟩ + (1/2)|11⟩');
  // H T H on q0 then H on q1: the size cos(pi/8)/sqrt2 is not in the short list, so it is rounded.
  assert.match(stateText(2, ['H0', 'T0', 'H0', 'H1']), /0\.653/);
  for (const m of sequences(gatesFor(2), 4)) sameKet(stateText(2, m), run(m, 2), 2, m.join(' '));
  for (const m of sequences(gatesFor(1), 6)) sameKet(stateText(1, m), run(m, 1), 1, m.join(' '));
});
