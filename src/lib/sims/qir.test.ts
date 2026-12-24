import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PROGRAMS, outside, listing, sizes, mathLab, guess } from './qir.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const bell = listing(PROGRAMS.bell.ops);
const calls = (text: string) => text.split('\n').filter((l) => l.startsWith('  call void')).map((l) => l.trim());

test('Given the Bell pair, then the calls are the ones in the specification example, in four blocks', () => {
  assert.deepEqual(calls(bell).slice(1, 5), [
    'call void @__quantum__qis__h__body(ptr null)',
    'call void @__quantum__qis__cnot__body(ptr null, ptr inttoptr (i64 1 to ptr))',
    'call void @__quantum__qis__mz__body(ptr null, ptr writeonly null)',
    'call void @__quantum__qis__mz__body(ptr inttoptr (i64 1 to ptr), ptr writeonly inttoptr (i64 1 to ptr))',
  ]);
  assert.deepEqual(bell.match(/^\w+:$/gm), ['entry:', 'body:', 'measurements:', 'output:']);
  assert.equal(bell.match(/br label/g)?.length, 3);
  assert.doesNotMatch(bell, /br i1/);
});

test('Given any circuit it can hold, then every called function is declared and the counts are right', () => {
  for (const { ops } of [PROGRAMS.bell, PROGRAMS.flip]) {
    const text = listing(ops);
    for (const [, name] of text.matchAll(/call void @(\w+)/g)) assert.match(text, new RegExp(`declare void @${name}\\(`));
    assert.deepEqual(sizes(ops), { qubits: 2, results: 2 });
    assert.match(text, /"required_num_qubits"="2" "required_num_results"="2"/);
  }
  assert.match(listing(PROGRAMS.flip.ops), /declare void @__quantum__qis__x__body\(ptr\)/);
});

test('Given a branch on a result or a reused qubit, then the Base Profile cannot hold it', () => {
  assert.match(outside(PROGRAMS.branch.ops), /unconditional/);
  assert.match(outside(PROGRAMS.reuse.ops), /after measuring/);
  assert.throws(() => listing(PROGRAMS.branch.ops), InputError);
});

test('the lesson prints exactly what the generator writes', () => {
  const page = readFileSync(new URL('../../content/stops/qir.mdx', import.meta.url), 'utf8');
  assert.equal(page.split('```llvm\n')[1].split('\n```')[0], bell);
});

test('the lab: verdicts name the Base Profile, and an unknown circuit is refused', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows[1].value, 'Can hold it.');
  assert.match(rows[2].value, /^h__body\(ptr null\); cnot__body/);
  assert.match(runMathLab(mathLab, { program: 'branch' })[1].value, /^Cannot hold it/);
  assert.equal(runMathLab(mathLab, { program: 'reuse' })[2].value, 'Not written here.');
  assert.throws(() => runMathLab(mathLab, { program: 'other' }), InputError);
  assert.equal(guess.answer, 1);
});
