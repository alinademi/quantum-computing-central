import test from 'node:test';
import assert from 'node:assert/strict';
import { abs2 } from '../quantum.ts';
import { encode, fingerprint, overlap, differ, naive, sizes, mathLab, guess } from './fingerprinting.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-12, `${a} != ${b}`);
const row = (values: Record<string, string>, start: string) => runMathLab(mathLab, { ...defaults(mathLab), ...values }).find((x) => x.label.startsWith(start))!.value;
const FILES = Array.from({ length: 16 }, (_, k) => k.toString(2).padStart(4, '0'));
const distance = (a: string, b: string) => [...a].filter((bit, i) => bit !== b[i]).length;

test('Given two 4-bit files, then the code words are the ones written by hand', () => {
  assert.equal(encode('0000'), '00000000');
  assert.equal(encode('1000'), '11111111');
  assert.equal(encode('1011'), '10011001');
  assert.equal(encode('0010'), '00110011');
});

test('Given any two different files, then their code words differ in 4 or 8 of 8 places, 8 only when they differ in the first bit alone', () => {
  for (const x of FILES) for (const y of FILES) {
    if (x === y) continue;
    const onlyFirst = x.slice(1) === y.slice(1);
    assert.equal(distance(encode(x), encode(y)), onlyFirst ? 8 : 4, x + ' ' + y);
  }
});

test('Given a file, then its fingerprint is a unit state of 4 qubits, one amplitude for each position', () => {
  for (const x of FILES) {
    const state = fingerprint(x);
    assert.equal(state.length, 16);
    near(state.reduce((t, z) => t + abs2(z), 0), 1);
    const word = encode(x);
    for (let i = 0; i < 8; i++) { near(state[2 * i + Number(word[i])].re, 1 / Math.sqrt(8)); near(abs2(state[2 * i + 1 - Number(word[i])]), 0); }
  }
});

test('Given any two files, then the swap test circuit says different with chance (1 − overlap²)/2, never for equal files', () => {
  for (const x of FILES) for (const y of FILES) {
    const agree = (8 - distance(encode(x), encode(y))) / 8;
    near(overlap(x, y), agree);
    near(differ(x, y), (1 - agree * agree) / 2);
  }
  assert.equal(differ('1011', '1011'), 0);
});

test('Given one random position from each sender and no shared numbers, then only the same position proves a difference', () => {
  for (const [x, y] of [['1011', '0010'], ['0011', '1011'], ['0101', '0101']]) {
    let proved = 0;
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if (i === j && encode(x)[i] !== encode(y)[j]) proved++;
    near(naive(x, y), proved / 64);
  }
  near(naive('1011', '0010'), 1 / 16);
  near(naive('0011', '1011'), 1 / 8);
});

test('Given files of 1 kB, 1 MB and 1 GB, then the message sizes are the ones on the page', () => {
  const rows = [8e3, 8e6, 8e9].map(sizes);
  assert.deepEqual(rows.map((r) => r.quantum), [323, 513, 703]);
  assert.deepEqual(rows.map((r) => r.grid), [3638, 110908, 3500436]);
  assert.deepEqual(rows.map((r) => r.direct), [289, 459, 629]);
  assert.deepEqual(rows.map((r) => r.shared), [7, 7, 7]);
});

test('Given those sizes, then the code exists, and each repeat count is the fewest that keeps the error at 1% or less', () => {
  const h = -0.25 * Math.log2(0.25) - 0.75 * Math.log2(0.75);
  for (const n of [8e3, 8e6, 8e9]) {
    const { side, codeBits, qubits, copies, rounds, shared } = sizes(n);
    assert.equal(codeBits, side * side);
    assert.ok(codeBits >= n / (1 - h) && (side - 1) ** 2 < n / (1 - h)); // the union bound over 2^n files is below 1
    assert.ok(2 ** (qubits - 2) < codeBits && codeBits <= 2 ** (qubits - 1));
    for (const [k, keep] of [[copies, (1 + 0.75 ** 2) / 2], [rounds, 0.75], [shared, 0.5]]) assert.ok(keep ** k <= 0.01 && keep ** (k - 1) > 0.01);
  }
});

test('the lab: every pair of files and setting runs, with the numbers of the page', () => {
  const [, , copies, size] = mathLab.controls;
  let count = 0;
  for (const x of FILES) for (const y of FILES) for (const k of copies.options!) for (const s of size.options!) {
    runMathLab(mathLab, { x, y, copies: k.value, size: s.value });
    count++;
  }
  assert.equal(count, 3072);
  assert.equal(row({}, 'Alice’s code word'), '10011001');
  assert.equal(row({}, 'Places that agree'), '4 of 8');
  assert.equal(row({}, 'One swap test'), '37.5%');
  assert.equal(row({}, 'That one test'), '62.5%');
  assert.equal(row({ copies: '19' }, 'All 19 tests'), '0.0132%');
  assert.equal(row({}, 'Classical, one random place'), '6.25%');
  assert.equal(row({ x: '0010' }, 'One swap test'), '0%');
  assert.equal(row({ size: '1MB' }, '1 MB: quantum'), '513 qubits');
  assert.equal(row({ size: '1MB' }, '1 MB: classical, no shared'), '110,908 bits');
});

test('Guess and input errors', () => {
  assert.equal(guess.answer, 1);
  assert.equal(guess.choices[guess.answer], '62.5% of the time');
  const wrong: Record<string, string>[] = [{ x: '101' }, { y: '10102' }, { x: 'abcd' }, { copies: '2' }, { size: '1TB' }];
  for (const bad of wrong) assert.throws(() => row(bad, 'Places'), InputError);
});
