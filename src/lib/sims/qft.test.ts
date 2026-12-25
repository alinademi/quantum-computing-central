import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './qft.ts';
import { close } from './gate-lab-checks.ts';

// Direct sum over the filled places; no gate, matrix or helper of the lab is used here.
const filled: Record<string, (x: number) => boolean> = {
 'Basis 1': x => x === 1, 'Even positions': x => x % 2 === 0, 'Every third position': x => x % 3 === 0,
 'Every fourth position': x => x % 4 === 0, 'Uniform': () => true,
};
const direct = (N: number, input: string, sign: number) => {
 const xs = [...Array(N).keys()].filter(filled[input]);
 return [...Array(N).keys()].map(y => ({
  re: xs.reduce((t, x) => t + Math.cos(2 * Math.PI * x * y / N), 0) / Math.sqrt(N * xs.length),
  im: sign * xs.reduce((t, x) => t + Math.sin(2 * Math.PI * x * y / N), 0) / Math.sqrt(N * xs.length),
 }));
};
const counts: Record<string, string[]> = { 2: ['2','1','1'], 3: ['3','3','1'], 4: ['4','6','2'] };
const spacing: Record<string, string[]> = { 'Even positions': ['2','4','8'], 'Every third position': ['1.33333','2.66667','5.33333'], 'Every fourth position': ['1','2','4'], 'Uniform': ['4','8','16'] };

test('Given every menu setting, when the circuit has run, then amplitudes, counts and texts are right', () => {
 assert.deepEqual(lab.controls.map(c => [c.key, c.label, c.options.map(o => o.value)]), [
  ['n', 'Qubits', ['2','3','4']], ['input', 'Input pattern', ['Basis 1','Even positions','Every third position','Every fourth position','Uniform']], ['inverse', 'Transform', ['QFT','Inverse QFT']]]);
 for (const n of [2, 3, 4]) for (const input of Object.keys(filled)) for (const inverse of ['QFT', 'Inverse QFT']) {
  const steps = lab.run({ n: String(n), input, inverse }), end = steps.at(-1)!, back = inverse !== 'QFT';
  direct(2 ** n, input, back ? -1 : 1).forEach((z, y) => {
   close(end.state![y].re, z.re); close(end.state![y].im, z.im);
   assert.equal(end.state![y].re === 0 && end.state![y].im === 0, Math.hypot(z.re, z.im) < 1e-9);
  });
  assert.equal(steps.length, 1 + counts[n].reduce((t, x) => t + +x, 0));
  assert.deepEqual(end.rows, [
   { label: 'Hadamard gates', value: counts[n][0] }, { label: 'Controlled phases', value: counts[n][1] }, { label: 'SWAPs', value: counts[n][2] },
   ...(input === 'Basis 1' ? [] : [{ label: 'Peak spacing N/r', value: spacing[input][n - 2] }])]);
  const start = input === 'Every fourth position' && n === 2 ? 'Every fourth position: |00⟩ only' : input;
  assert.equal(end.start, start);
  assert.equal(end.note, 'Started as ' + start + (back ? ', after H†: the swaps came first, so the readings are in the usual order.' : ', after SWAP: after the swaps the readings are in the usual order.'));
 }
});

test('Given 16 places with every third one filled, then 0, 5 and 11 hold about 84% of the chance', () => {
 const p = lab.run({ n: '4', input: 'Every third position', inverse: 'QFT' }).at(-1)!.state!.map(z => z.re ** 2 + z.im ** 2);
 assert.deepEqual(p.map((v, y) => [v, y]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(v => v[1]).sort((a, b) => a - b), [0, 5, 11]);
 close(p[0] + p[5] + p[11], 0.8422, 1e-4);
});

test('Given positions 000 and 100, then only the even readings can come out (Guess)', () => {
 assert.equal(guess.question, 'Three qubits, and the input has equal amplitudes at the positions 000 and 100 only. Which readings can come out after the QFT?');
 assert.deepEqual(guess.choices, ['000, 100', '000, 010, 100, 110', '000 only', 'All eight readings']);
 assert.equal(guess.answer, 1);
 assert.equal(guess.why, 'Set “Qubits” to 3 and “Input pattern” to Every fourth position, and go to the last step. The input repeats every 4 of 8 places, so the peaks are at the multiples of 8/4 = 2.');
});
