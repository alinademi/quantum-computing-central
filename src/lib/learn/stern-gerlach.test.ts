import test from 'node:test';
import assert from 'node:assert/strict';
import { CHOICES, counts, first, report, reports, type Choice } from './stern-gerlach.ts';
import { abs2, apply1, basis, cnot, H, type State } from '../quantum.ts';

// Independent: qubit 0 is the spin, qubit 1 the beam, qubit 2 a detector. The X magnet moves the −x spin to beam 1,
// which in the X basis is a CNOT from the spin onto the beam; the joining magnet does the same again.
const magnet = (s: State): State => apply1(cnot(apply1(s, H, 0), 0, 1), H, 0);
function run(choice: Choice): { up: number; down: number; stopped: number } {
  let s = magnet(basis(3, 0));
  if (choice === 'detector') s = cnot(s, 1, 2);
  if (choice === 'wall') s = s.map((a, i) => ((i >> 1) & 1 ? { re: 0, im: 0 } : a));
  s = magnet(s);
  const weight = (bit: number) => Math.round(100 * s.reduce((sum, a, i) => sum + ((i >> 2) === bit ? abs2(a) : 0), 0));
  return { up: weight(0), down: weight(1), stopped: 100 - weight(0) - weight(1) };
}

test('each choice matches the state vector run', () => {
  for (const choice of CHOICES) assert.deepEqual(counts(choice), run(choice), choice);
});
test('nothing in the way: the old answer; a detector or a wall: half and half', () => {
  assert.deepEqual(CHOICES.map(counts), [
    { up: 100, down: 0, stopped: 0 }, { up: 50, down: 50, stopped: 0 }, { up: 25, down: 25, stopped: 50 }]);
});
test('the reports', () => {
  assert.match(first(), /^Every atom goes in as "Z up".*100 of 100 up\. Now put something/);
  assert.match(report('nothing'), /^Nothing can tell which beam.*100 of 100 are up\. The sideways magnet alone wiped nothing\.$/);
  assert.match(report('detector'), /^The detector lets every atom through.*50 come out up and 50 down/);
  assert.match(report('wall'), /^The wall stops 50 of 100\. Of the rest, on average 25 come out up and 25 down/);
  assert.equal(reports().length, 4);
});
