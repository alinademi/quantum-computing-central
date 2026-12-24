import test from 'node:test';
import assert from 'node:assert/strict';
import { THREADS, KINDS, gap, mathLab, guess } from './history.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { events, registry } from '../timeline.ts';

const all = Object.values(THREADS).flatMap((t) => t.steps);
// Years of publication, typed here from the publishers' records, apart from the model.
const PUBLISHED: Record<string, number> = {
  'manin-1999-computing': 1980, // the 1999 talk prints the 1980 book passage
  'benioff-1980-computer': 1980, 'feynman-1982-simulation': 1982, 'deutsch-1985-universal': 1985,
  'monroe-1995-gate': 1995, 'nakamura-1999-coherent': 1999, 'dicarlo-2009-processor': 2009, 'arute-2019-sycamore': 2019,
  'shor-1997-algorithms': 1994, 'vandersypen-2001-shor': 2001, 'shor-1995-memory': 1995,
  'aharonov-1996-threshold': 1996, 'cory-1998-correction': 1998, 'google-2024-threshold': 2024,
};

test('Given each step, then its year is the publication year and its source is registered', () => {
  const known = registry();
  assert.equal(all.length, Object.keys(PUBLISHED).length);
  for (const step of all) {
    assert.equal(step.year, PUBLISHED[step.source], step.source);
    assert.ok(known.has(step.source), step.source);
  }
});

test('Given a source the site timeline also lists, then both give the same year', () => {
  let shared = 0;
  for (const step of all) for (const event of events) if (event.sources.includes(step.source)) {
    assert.equal(step.year, event.year, step.source);
    shared++;
  }
  assert.ok(shared >= 8);
});

test('Given the kinds, then each step has one of the four, all four appear, and each thread is in time order', () => {
  assert.deepEqual([...new Set(all.map((s) => s.kind))].sort(), Object.keys(KINDS).sort());
  assert.equal(Object.keys(KINDS).length, 4);
  for (const { steps } of Object.values(THREADS)) assert.deepEqual(steps.map((s) => s.year), steps.map((s) => s.year).sort((a, b) => a - b));
});

test('Given a thread, then the gap runs from its earliest paper step to its earliest experiment', () => {
  assert.equal(gap('machine'), 1995 - 1980);
  assert.equal(gap('factoring'), 2001 - 1994);
  assert.equal(gap('correction'), 1998 - 1995);
});

test('Given the lab rows, then every step shows its year, kind and source, and no first is claimed outside a quote', () => {
  for (const thread of Object.keys(THREADS) as (keyof typeof THREADS)[]) {
    const rows = runMathLab(mathLab, { thread });
    for (const step of THREADS[thread].steps)
      assert.ok(rows.some((r) => r.label.includes(String(step.year)) && r.label.includes(KINDS[step.kind]) && r.value.includes(step.from)));
    assert.doesNotMatch(rows.map((r) => r.label + ' ' + r.value).join(' ').replace(/"[^"]*"/g, ''), /\bfirst\b/i);
  }
  assert.equal(runMathLab(mathLab, defaults(mathLab))[0].label.startsWith('1994'), true);
});

test('Given a thread that is not listed, then the lab refuses it', () => {
  for (const thread of ['', 'internet', '__proto__']) assert.throws(() => runMathLab(mathLab, { thread }), InputError);
});

test('Given the Guess, then the answer is about seven years', () => {
  assert.equal(guess.choices[guess.answer], 'About 7 years');
});
