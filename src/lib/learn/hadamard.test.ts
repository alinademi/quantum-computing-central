import test from 'node:test';
import assert from 'node:assert/strict';
import { MIDS, WORDS, cancels, chances, done, pair, paths, reports, type Mid } from './hadamard.ts';
import { H, Z, basis, matVec, probs, type State } from '../quantum.ts';

// Independent of the model: the gates as matrices; a look is a measurement, so each of its results runs on alone.
function byMatrix(mid: Mid): number[] {
  let s: State = matVec(H, basis(1, 0));
  if (mid === 'look') {
    const branch = probs(s).map((p, i) => probs(matVec(H, basis(1, i))).map((q) => p * q));
    return [0, 1].map((b) => branch[0][b] + branch[1][b]);
  }
  if (mid === 'z') s = matVec(Z, s);
  return probs(matVec(H, s));
}
const mids = Object.keys(MIDS) as Mid[];

test('the chances from the paths are those of the gates', () => {
  for (const mid of mids) chances(mid).forEach((p, b) => assert(Math.abs(p - byMatrix(mid)[b]) < 1e-12, `${mid} ${b}`));
  assert.deepEqual(mids.map(chances), [[1, 0], [0, 1], [0.5, 0.5]]);
});
test('without a look the four signs sum to the amplitude of each end', () => {
  for (const mid of ['none', 'z'] as const) {
    let s = matVec(H, basis(1, 0));
    if (mid === 'z') s = matVec(Z, s);
    const out = matVec(H, s);
    for (const end of [0, 1]) assert(Math.abs(paths(mid).filter((p) => p.end === end).reduce((t, p) => t + p.sign / 2, 0) - out[end].re) < 1e-12);
  }
});
test('each pair of paths: cancel only for the same end, opposite signs and no look between', () => {
  for (const mid of mids) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i !== j) {
    const a = paths(mid)[i], b = paths(mid)[j], got = pair(mid, i, j);
    assert.equal(got === 'cancel', a.end === b.end && a.sign !== b.sign && mid !== 'look', `${mid} ${i} ${j}`);
    assert.equal(got === 'ends', a.end !== b.end);
  }
  assert.deepEqual(cancels('none').map((i) => paths('none')[i].end), [1, 1]);
  assert.deepEqual(cancels('z').map((i) => paths('z')[i].end), [0, 0]);
  assert.deepEqual(cancels('look'), []);
});
test('each last sentence matches the chances, and the start tells nothing of them', () => {
  for (const mid of mids) {
    const [p0, p1] = byMatrix(mid), r = done(mid);
    assert.equal(/always get 0/.test(r), p0 > 0.99, r);
    assert.equal(/always get 1/.test(r), p1 > 0.99, r);
    assert.equal(/50% each/.test(r), Math.abs(p0 - 0.5) < 1e-9, r);
  }
  assert.doesNotMatch(WORDS.start, /always|50%/);
  assert.equal(new Set(reports()).size, 7);
});
