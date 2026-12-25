import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './phase-estimation.ts';
import { close } from './gate-lab-checks.ts';

// Direct geometric sum of the definition, with no gate, matrix or kernel of the lab.
const amplitude = (M: number, phi: number, y: number) => {
 let re = 0, im = 0;
 for (let k = 0; k < M; k++) { const a = 2 * Math.PI * k * (phi - y / M); re += Math.cos(a) / M; im += Math.sin(a) / M; }
 return { re, im, p: re * re + im * im };
};
const run = (n: number, phi: string) => lab.run({ n: String(n), phi });
const odds = (n: number, phi: string) => run(n, phi).at(-1)!.state!.map(z => z.re ** 2 + z.im ** 2);

test('Given every menu setting, when the register is read, then chances and rows match the direct sum', () => {
 assert.deepEqual(lab.controls.map(c => [c.key, c.label, c.options.map(o => o.value)]), [
  ['n', 'Control bits', ['2','3','4','5']], ['phi', 'Eigenphase as fraction of a turn', ['0','0.25','0.375','0.7','0.95']]]);
 const spacing = ['0.25', '0.125', '0.0625', '0.03125'], calls = ['3', '7', '15', '31'];
 for (const n of [2, 3, 4, 5]) for (const phi of ['0', '0.25', '0.375', '0.7', '0.95']) {
  const steps = run(n, phi), end = steps.at(-1)!, M = 2 ** n;
  assert.equal(end.state!.length, M);
  end.state!.forEach((z, y) => {
   const want = amplitude(M, +phi, y);
   close(z.re, want.re); close(z.im, want.im);
   assert.equal(z.re === 0 && z.im === 0, want.p < 1e-18);
  });
  assert.deepEqual(end.rows, [{ label: 'Actual phase', value: phi }, { label: 'Phase grid spacing', value: spacing[n - 2] }, { label: 'Base-U calls if repeated', value: calls[n - 2] }]);
  assert.equal(steps[0].title, 'Phase kickback from controlled powers');
  assert.equal(steps[0].note, 'An eigenstate target factors out. The control amplitudes have phases 2πkφ.');
  assert.equal(end.start, 'phase register after controlled powers');
  assert.equal(end.note, 'Started as phase register after controlled powers, after H†: Measurement gives an integer y, interpreted as y/' + M + '.');
 }
});

test('Given the numbers on the page, then the lab shows them: 0.7 with 2 and 3 bits', () => {
 const two = odds(2, '0.7'), three = odds(3, '0.7');
 close(two[3], 0.88237, 1e-5); close(three[6], 0.57752, 1e-5); close(three[5], 0.25934, 1e-5);
 assert.equal(Math.max(...three), three[6]);
});

test('Given phase 0.95 and two control bits, then 0 is the most likely reading, not 3 (Guess)', () => {
 assert.equal(guess.question, 'Two control bits and phase 0.95: which integer is the most likely reading?');
 assert.deepEqual(guess.choices, ['0', '1', '2', '3']);
 assert.equal(guess.answer, 0);
 assert.equal(guess.why, 'Set “Control bits” to 2 and “Eigenphase as fraction of a turn” to 0.95. Four times 0.95 is 3.8. The nearest mark is 4, and on the circle of four marks this is 0.');
});
