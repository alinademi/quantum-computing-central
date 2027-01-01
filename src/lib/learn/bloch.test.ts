import test from 'node:test';
import assert from 'node:assert/strict';
import { CLUES, STEP, START, add, chance, fits, place, report, reports, ring } from './bloch.ts';

// Independent of the model: the height of the point, z = cos θ, and P(0) = (1 + z)/2.
const byHeight = (theta: number) => (1 + Math.cos((theta * Math.PI) / 180)) / 2;

test('the chance of 0 is (1 + z)/2 at every step', () => {
  for (let t = 0; t <= 180; t += STEP) assert(Math.abs(chance(t) - byHeight(t)) < 1e-12, `${t}`);
});
test('each clue is met at one height only, worked out by hand', () => {
  const by = { 0.75: 60, 0.5: 90, 0.25: 120, 1: 0, 0: 180 } as Record<number, number>;
  for (const p of CLUES) assert.deepEqual(Array.from({ length: 13 }, (_, i) => i * 15).filter((t) => fits(p, t)), [by[p]]);
});
test('half the angle, or a quarter of the way down, does not meet the clue of 75%', () => {
  assert.match(report(0.75, [{ theta: 30, phi: 0 }]), /^No: θ = 30° gives 0 with chance 93%, not 75%\. That is too often, so go further down\.$/);
  assert.match(report(0.75, [START]), /chance 85%/);
  assert.match(report(0.75, [{ theta: 90, phi: 0 }]), /chance 50%, not 75%\. That is too rare, so go further up/);
});
test('three different places show the ring; the same place counts once', () => {
  let tried = [0, 90, 90, 360].reduce((all, phi) => add(all, { theta: 60, phi }), [] as ReturnType<typeof add>);
  assert.equal(tried.length, 2);
  assert.equal(ring(0.75, tried), null);
  tried = add(add(tried, { theta: 45, phi: 0 }), { theta: 60, phi: 180 });
  assert.equal(ring(0.75, tried), 60);
  assert.match(report(0.75, tried), /^Every place on this ring gives 0 with chance 75%/);
});
test('a certain answer has one place, whatever φ says', () => {
  assert.deepEqual(place({ theta: 180, phi: 45 }), { theta: 180, phi: 0 });
  assert.equal(ring(1, add([], { theta: 0, phi: 210 })), 0);
  assert.match(report(1, [{ theta: 0, phi: 0 }]), /always gives 0 is in the state \|0⟩/);
  assert.match(report(0, [{ theta: 180, phi: 0 }]), /always gives 1 is in the state \|1⟩/);
});
test('the room list holds every kind of report', () => {
  const all = reports();
  for (const kind of [/^The clue/, /^No:/, /^Yes, this/, /^Yes, and/, /^Every place/]) assert(all.some((r) => kind.test(r)), String(kind));
});
