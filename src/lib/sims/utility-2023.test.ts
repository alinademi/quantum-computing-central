import test from 'node:test';
import assert from 'node:assert/strict';
import { LINKS, READOUTS, carriedReadout, reach, stateBytes, mathLab, guess } from './utility-2023.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { apply1, cnot, RX, RZ, H, RY, type State, basis } from '../quantum.ts';

// The 144 links of ibm_kyiv, copied from qiskit-ibm-runtime 0.53.0, fake_provider/backends/kyiv/conf_kyiv.json
// (coupling_map, directions dropped). This is a second construction: the model builds them from rows.
const KYIV =
  '0-1 0-14 1-2 2-3 3-4 4-5 4-15 5-6 6-7 7-8 8-9 8-16 9-10 10-11 11-12 12-13 12-17 14-18 15-22 16-26 17-30 18-19 ' +
  '19-20 20-21 20-33 21-22 22-23 23-24 24-25 24-34 25-26 26-27 27-28 28-29 28-35 29-30 30-31 31-32 32-36 33-39 ' +
  '34-43 35-47 36-51 37-38 37-52 38-39 39-40 40-41 41-42 41-53 42-43 43-44 44-45 45-46 45-54 46-47 47-48 48-49 ' +
  '49-50 49-55 50-51 52-56 53-60 54-64 55-68 56-57 57-58 58-59 58-71 59-60 60-61 61-62 62-63 62-72 63-64 64-65 ' +
  '65-66 66-67 66-73 67-68 68-69 69-70 70-74 71-77 72-81 73-85 74-89 75-76 75-90 76-77 77-78 78-79 79-80 79-91 ' +
  '80-81 81-82 82-83 83-84 83-92 84-85 85-86 86-87 87-88 87-93 88-89 90-94 91-98 92-102 93-106 94-95 95-96 96-97 ' +
  '96-109 97-98 98-99 99-100 100-101 100-110 101-102 102-103 103-104 104-105 104-111 105-106 106-107 107-108 ' +
  '108-112 109-114 110-118 111-122 112-126 113-114 114-115 115-116 116-117 117-118 118-119 119-120 120-121 ' +
  '121-122 122-123 123-124 124-125 125-126';
const pinned = KYIV.split(' ').map((p) => p.split('-').map(Number) as [number, number]);
const key = (links: readonly (readonly number[])[]) => links.map(([a, b]) => Math.min(a, b) + '-' + Math.max(a, b)).sort();

// The readouts as printed on the panels of the paper's Figs. 3b, 3c and 4a, read from the copy of
// those panels in Begusic and Chan (arXiv:2306.16372v1, Fig. 1).
const letters = (x: number[], y: number[], z: number[]) => Object.fromEntries([...x.map((q) => [q, 'X']), ...y.map((q) => [q, 'Y']), ...z.map((q) => [q, 'Z'])]);
const TEN = letters([13, 29, 31], [9, 30], [8, 12, 17, 28, 32]);
const SEVENTEEN = letters([37, 41, 52, 56, 57, 58, 62, 79], [75], [38, 40, 42, 63, 72, 80, 90, 91]);
const EXTRA = letters([37, 41, 52, 56, 57, 58, 62, 79], [38, 40, 42, 63, 72, 80, 90, 91], [75]);

test('Given the model map, then it has the pinned links, 127 qubits and at most three links a qubit', () => {
  assert.equal(pinned.length, 144);
  assert.deepEqual(key(LINKS), key(pinned));
  const degree = Array(127).fill(0);
  for (const [a, b] of pinned) { degree[a]++; degree[b]++; }
  assert.ok(degree.every((d) => d >= 1 && d <= 3));
});

test('Given Z on qubits 13 and 58 after five steps at the special angle, then the gates give the printed readouts', () => {
  assert.deepEqual(carriedReadout(13, 5, false), TEN);
  assert.deepEqual(carriedReadout(58, 5, false), SEVENTEEN);
  assert.deepEqual(carriedReadout(58, 5, true), EXTRA);
});

test('Given the readouts the lab offers, then they are those four', () => {
  assert.deepEqual(READOUTS.ten.letters, TEN);
  assert.deepEqual(READOUTS.seventeen.letters, SEVENTEEN);
  assert.deepEqual(READOUTS.extra.letters, EXTRA);
  assert.deepEqual(READOUTS.single.letters, { 62: 'Z' });
});

// Breadth-first search on the pinned links, apart from the model.
const within = (start: number[], steps: number) => {
  let seen = new Set(start);
  for (let i = 0; i < steps; i++) seen = new Set([...seen, ...pinned.flatMap(([a, b]) => seen.has(a) ? [b] : []), ...pinned.flatMap(([a, b]) => seen.has(b) ? [a] : [])]);
  return seen.size;
};

test('Given every gate counted, then the reach is the set within that many links', () => {
  for (const r of Object.values(READOUTS)) for (let steps = 1; steps <= 20; steps++)
    assert.equal(reach(r, steps).every, within(Object.keys(r.letters).map(Number), steps));
});

test('Given five steps, then the 17-qubit readouts reach the 68 qubits the paper states', () => {
  assert.equal(reach(READOUTS.seventeen, 5).every, 68);
  assert.equal(reach(READOUTS.extra, 5).every, 68);
  assert.equal(reach(READOUTS.extra, 5).skipping, 68);
});

test('Given gates that commute left out, then the counts shrink only where a Z meets the first links', () => {
  assert.equal(reach(READOUTS.seventeen, 5).skipping, 59);
  assert.equal(reach(READOUTS.ten, 5).skipping, 30);
  assert.equal(reach(READOUTS.single, 20).skipping, 127);
  assert.equal(reach(READOUTS.single, 1).skipping, 1);
  assert.equal(reach(READOUTS.single, 1).every, 4); // qubit 62 has three links: 61, 63 and 72
});

// Light cone check on a six-qubit chain with a state vector, built from shared gates only.
const chain: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]];
const zOnZero = (kick: number | null, steps: number, angle: number) => {
  let s: State = basis(6, 0);
  for (let q = 0; q < 6; q++) s = apply1(s, RY(0.4 + q * 0.3), q); // a general starting state
  if (kick !== null) s = apply1(apply1(s, H, kick), RZ(0.9), kick);
  for (let step = 0; step < steps; step++) {
    for (let q = 0; q < 6; q++) s = apply1(s, RX(angle), q);
    for (const [a, b] of chain) s = cnot(apply1(cnot(s, a, b), RZ(-Math.PI / 2), b), a, b);
  }
  return s.reduce((sum, a, i) => sum + (i < 32 ? 1 : -1) * (a.re * a.re + a.im * a.im), 0);
};

test('Given a small chain, then a change outside the counted reach leaves the readout unchanged', () => {
  const readout = { name: 'Z on the end', letters: { 0: 'Z' }, turn: false };
  for (const steps of [1, 2, 3]) {
    const count = reach(readout, steps, chain).skipping; // qubits 0 to count - 1
    assert.equal(count, steps);
    const base = zOnZero(null, steps, 0.7);
    for (let q = count; q < 6; q++) assert.ok(Math.abs(zOnZero(q, steps, 0.7) - base) < 1e-9, steps + ' ' + q);
    assert.ok(Math.abs(zOnZero(count - 1, steps, 0.7) - base) > 1e-3, 'the edge of the reach matters ' + steps);
  }
});

test('Given n qubits, then a full state takes 16 bytes for each of 2^n numbers', () => {
  assert.equal(stateBytes(30), 16n * 1073741824n);
  assert.equal(stateBytes(127), 16n * 2n ** 127n);
});

const text = (readout: string, steps: string) => runMathLab(mathLab, { readout, steps }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given the lab, then it shows both counts, the memory and the 30-qubit limit of the paper', () => {
  assert.match(text('seventeen', '5'), /every gate counted: 68/i);
  assert.match(text('seventeen', '5'), /commute left out: 59/i);
  assert.match(text('ten', '5'), /commute left out: 30/i);
  assert.match(text('ten', '5'), /30 qubits[^|]*: yes/);
  assert.match(text('seventeen', '5'), /30 qubits[^|]*: no/);
  assert.match(text('single', '20'), /commute left out: 127/i);
  assert.match(text('ten', '5'), /17 GB/);
  assert.match(text('single', '1'), /for a full state of that many qubits: 32 bytes/i);
});

test('Given each setting, then the lab answers, and it refuses others', () => {
  for (const readout of Object.keys(READOUTS)) for (let steps = 1; steps <= 20; steps++) assert.ok(text(readout, String(steps)).includes('every gate'));
  for (const [readout, steps] of [['', '5'], ['__proto__', '5'], ['single', '0'], ['single', '21'], ['single', '5.0'], ['single', '']])
    assert.throws(() => runMathLab(mathLab, { readout, steps }), InputError, readout + steps);
});

test('Given the start setting and the Guess, then the lab starts at five steps and the answer is all 127', () => {
  assert.deepEqual(defaults(mathLab), { readout: 'single', steps: '5' });
  assert.equal(guess.choices[guess.answer], 'All 127');
  assert.equal(guess.choices.length, 3);
});
