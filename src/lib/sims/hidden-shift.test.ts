import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './hidden-shift.ts';
import { state } from './gate-lab-checks.ts';
import { basis, c } from '../quantum.ts';

// Worked out by hand: g is 1 only at 11 XOR s; the sign of entry y after H is that of f times (-1)^(s.y).
const h = 1/2;
const table: Record<string, { query: number[]; mixed: number[]; cleaned: number[] }> = {
 '00': { query: [h,h,h,-h], mixed: [h,h,h,-h], cleaned: [h,h,h,h] },
 '01': { query: [h,h,-h,h], mixed: [h,-h,h,h], cleaned: [h,-h,h,-h] },
 '10': { query: [h,-h,h,h], mixed: [h,h,-h,h], cleaned: [h,h,-h,-h] },
 '11': { query: [-h,h,h,h], mixed: [h,-h,-h,-h], cleaned: [h,-h,-h,h] },
};

test('Given each hidden shift, when the circuit runs, then the signs follow the hand table and the shift comes out', () => {
 assert.deepEqual(lab.controls.map(x => [x.key, x.label, x.options.map(o => o.value)]), [['shift', 'Hidden shift', ['00','01','10','11']]]);
 for (const [shift, t] of Object.entries(table)) {
  const steps = lab.run({ shift });
  assert.deepEqual(steps.map(s => s.title), ['Start state','H on q0','H on q1','Shifted phase oracle on q0, q1','H on q0','H on q1','Known dual phase on q0, q1','H on q0','H on q1']);
  state(steps[2].state!, [h,h,h,h].map(x => c(x)));
  state(steps[3].state!, t.query.map(x => c(x)));
  state(steps[5].state!, t.mixed.map(x => c(x)));
  state(steps[6].state!, t.cleaned.map(x => c(x)));
  state(steps[8].state!, basis(2, parseInt(shift, 2)));
  assert.ok(steps.every(s => s.start === '|00⟩'));
  assert.deepEqual(steps[8].rows, [{ label: 'Expected shift', value: shift }]);
  assert.equal(steps[8].note, 'Started as |00⟩, after H: a measurement gives the hidden shift every time.');
 }
});

test('Given shift 10, when both qubits are read before the known signs are taken out, then every reading has chance 1/4 (Guess)', () => {
 assert.equal(guess.question, 'With hidden shift 10, you measure just before “Known dual phase”. How likely is the reading 10?');
 assert.deepEqual(guess.choices, ['0%','25%','50%','100%']);
 assert.equal(guess.answer, 1);
 assert.equal(guess.why, 'Set “Hidden shift” to 10 and go to step 6. All four amplitudes have the size 1/2, so each reading has the chance 1/4. The shift is only in the signs until the last H gates.');
});
