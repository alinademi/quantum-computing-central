import test from 'node:test';
import assert from 'node:assert/strict';
import { N, first, knows, photon, report, reports, send } from './bb84.ts';
import { H, X, apply1, basis, measureQubit, rng, type State } from '../quantum.ts';

/** Independent: the same photon with states and measurements. A measurement in the +/− basis is H, read, H. */
function byStates(known: boolean, random: () => number) {
  const alice = random() < 0.5 ? 1 : 0, tilted = random() < 0.5, spyTilted = known ? tilted : random() < 0.5;
  const read = (s: State, t: boolean): [number, State] => { const m = measureQubit(t ? apply1(s, H, 0) : s, 0, random); return [m.result, t ? apply1(m.state, H, 0) : m.state]; };
  let s = basis(1, 0);
  if (alice) s = apply1(s, X, 0);
  if (tilted) s = apply1(s, H, 0);
  const [spyBit, after] = read(s, spyTilted), [bob] = read(after, tilted);
  return { alice, spy: spyTilted === tilted ? spyBit : null, bob };
}
const share = (f: (known: boolean, r: () => number) => { alice: number; spy: number | null; bob: number }, known: boolean) => {
  const random = rng(11), n = 40000;
  let sure = 0, wrong = 0, false_ = 0;
  for (let i = 0; i < n; i++) { const p = f(known, random); if (p.spy !== null) { sure++; if (p.spy !== p.alice) false_++; } if (p.bob !== p.alice) wrong++; }
  assert.equal(false_, 0, 'a sure bit is right');
  return [sure / n, wrong / n];
};
test('a spy who knows the basis: every bit, no error; one who guesses: half sure, 1 in 4 wrong; both ways of counting agree', () => {
  for (const f of [photon, byStates]) {
    assert.deepEqual(share(f, true), [1, 0]);
    const [sure, wrong] = share(f, false);
    assert(Math.abs(sure - 0.5) < 0.01 && Math.abs(wrong - 0.25) < 0.01, `${sure} ${wrong}`);
  }
});
test('she knows the basis in time at the first moment, and at the second only if she can wait', () => {
  assert.deepEqual([0, 1, 2].map((m) => [knows(m, false), knows(m, true)]), [[true, true], [false, true], [false, false]]);
});
test('the words are true for every moment, spy and run', () => {
  assert.match(first(), /When should Alice say them/);
  const random = rng(4), most = Math.max(...reports().map((r) => r.length));
  assert(reports().some((r) => /lucky/.test(r)));
  for (const m of [0, 1, 2]) for (const w of [false, true]) for (const seen of [new Set([m]), new Set([m, (m + 1) % 3]), new Set([0, 1, 2])]) for (let i = 0; i < 50; i++) {
    const run = send(m, w, random), words = report(run, m, w, seen), sure = run.filter((p) => p.spy !== null).length, wrong = run.filter((p) => p.alice !== p.bob).length;
    assert.equal(run.length, N);
    assert(words.length <= most, words);
    if (/sure of all 10 bits and leaves no error/.test(words)) assert.deepEqual([sure, wrong], [10, 0]);
    else assert(words.includes(`sure of ${sure} of 10 bits, and Bob has ${wrong} wrong${wrong ? '' : ': this time she was lucky'}.`));
    assert.equal(/speak only after Bob measured/.test(words), m === 2 && seen.size === 3);
    assert.equal(/while she kept the photons/.test(words), m === 1 && w);
  }
});
