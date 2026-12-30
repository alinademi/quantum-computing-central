import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { unitaryError, unitaryText, guess, lab } from './gates.ts';

import { checkLabs, close, state, matrix, phase } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['pauli', 'gates']);
test('unitary gates and Paulis: adjoint reverses, Y signs, and XY=iZ',()=>{
 for(const m of Object.values(g.G))close(unitaryError(m),0);
 close(unitaryError([[q.c(1),q.c(0)],[q.c(0),q.c(2)]]),3);
 state(g.apply(g.ket('0'),g.gate('Y')), [q.c(0),q.c(0,1)]);
 state(g.apply(g.ket('1'),g.gate('Y')), [q.c(0,-1),q.c(0)]);
 matrix(q.matMul(q.X,q.Y),phase(q.Z,Math.PI/2));
 for(const axis of ['X','Y','Z'])state(last('pauli',{start:'+i',axis}).state!,g.ket('+i'));
});

test('H distinguishes states with identical initial odds; adjoint restores the actual complex state',()=>{for(const [start,wanted] of [['+',0],['−',1]] as const){const s=run('gates',{start,gate:'H'});q.probs(s[0].state!).forEach(p=>close(p,.5));state(s[1].state!,q.basis(1,wanted));}for(const start of g.kets)for(const gate of ['X','H','Z','S','T','Y'])state(last('gates',{start,gate}).state!,g.ket(start));});

test('independent six-state, six-gate component oracle and inverse, including imaginary signs', () => {
  const r = 1 / Math.sqrt(2);
  type Pair = [number, number];
  type Ket = [Pair, Pair];
  const starts: Record<string, Ket> = {
    '0': [[1,0],[0,0]], '1': [[0,0],[1,0]],
    '+': [[r,0],[r,0]], '−': [[r,0],[-r,0]], '+i': [[r,0],[0,r]], '−i': [[r,0],[0,-r]],
  };
  const expected = (name: string, [a,b]: Ket): Ket => {
    const [ar,ai] = a, [br,bi] = b;
    switch(name) {
      case 'X': return [b,a];
      case 'Y': return [[bi,-br],[-ai,ar]];
      case 'Z': return [a,[-br,-bi]];
      case 'H': return [[r*(ar+br),r*(ai+bi)],[r*(ar-br),r*(ai-bi)]];
      case 'S': return [a,[-bi,br]];
      case 'T': return [a,[r*(br-bi),r*(br+bi)]];
      default: throw new Error('bad oracle gate');
    }
  };
  const compare = (got:q.State, want:Ket) => got.forEach((a,i)=>{close(a.re,want[i][0]); close(a.im,want[i][1]);});
  for (const [start,ket] of Object.entries(starts)) for (const gate of ['H','X','S','T','Y','Z']) {
    const steps = run('gates',{start,gate});
    compare(steps[0].state!,ket);
    compare(steps[1].state!,expected(gate,ket));
    compare(steps[2].state!,ket);
  }
  assert.equal(guess.choices[guess.answer], '0 or 1, with chance 50% each');
  assert.throws(()=>unitaryError([[q.c(1)],[q.c(0)]]),RangeError);
  assert.throws(()=>unitaryError([]),RangeError);
});
test('named opposite X states have exact zero forbidden branch, including a zero RNG draw', () => {
  const hMinus = run('gates',{start:'−',gate:'H'})[1].state!;
  assert.equal(q.abs2(hMinus[0]), 0);
  assert.deepEqual(q.sample(q.probs(hMinus),1,()=>0),[0,1]);
});

test('every setting: titles, notes and rows of all three steps, with the matrices written out by hand', () => {
  const h = '0.707107  0.707107|0.707107  -0.707107', x = '0  1|1  0', y = '0  -1i|1i  0', z = '1  0|0  -1';
  const rows: Record<string,[string,string]> = { H: [h,h], X: [x,x], Y: [y,y], Z: [z,z], S: ['1  0|0  1i','1  0|0  -1i'], T: ['1  0|0  0.707107 + 0.707107i','1  0|0  0.707107 − 0.707107i'] };
  const one = { label: 'Total probability', value: '1' };
  const matrixPart = (m: string) => m.split('|').map((value,i)=>({ label: 'Matrix row '+i, value }));
  assert.deepEqual(lab.controls.map(c=>[c.label,c.options.map(o=>o.value).join(' ')]), [['Start state','0 1 + − +i −i'],['Gate','H X S T Y Z']]);
  for (const start of ['0','1','+','−','+i','−i']) for (const gate of Object.keys(rows))
    assert.deepEqual(run('gates',{start,gate}).map(s=>[s.title,s.note,s.rows]), [
      ['Start state', `Started as |${start}⟩. Qubit 0 is on the left.`, [one]],
      [`${gate} on q0`, `Started as |${start}⟩, after ${gate}: the state below is before measurement.`, [...matrixPart(rows[gate][0]), one, { label: 'Unitary check: largest size of an entry of U†U − I (0 means the gate is unitary)', value: gate === 'H' || gate === 'T' ? '0, apart from computer rounding below 10⁻¹⁵' : '0' }]],
      [`${gate}† on q0`, `Started as |${start}⟩, after ${gate}†: This gate is the inverse of the first one. With no measurement in between, the start state is back.`, [...matrixPart(rows[gate][1]), one, { label: 'Fidelity with the start state, |⟨ψ|φ⟩|² (1 means the same state)', value: '1' }]],
    ]);
});
test('the start screen does not show the state of the Guess, and the Guess names the controls', () => {
  assert.deepEqual(run('gates')[0].state, q.basis(1,0));
  assert.equal(guess.question, 'Start in |+⟩. Apply H and then its inverse, without measuring in between. Then measure. What do you get?');
  assert.deepEqual(guess.choices, ['Always 0','Always 1','0 or 1, with chance 50% each']);
  assert.equal(guess.why, 'H turns |+⟩ into |0⟩, and its inverse turns |0⟩ back into |+⟩, which gives 0 and 1 with equal chance. In the lab, set "Start state" to + and "Gate" to H, then go to step 3. Step 2 is the state in between, which gives 0 every time.');
});
test('unitary check error is the largest entry size of U†U − I, also for complex and nonunitary matrices', () => {
  // [[1, i], [0, 1]]: U†U = [[1, i], [-i, 2]], so the entries of U†U − I have sizes 0, 1, 1, 1.
  close(unitaryError([[q.c(1),q.c(0,1)],[q.c(0),q.c(1)]]),1);
  // [[2, i], [0, 0]]: U†U − I = [[3, 2i], [-2i, 0]], but UU† − I = [[4, 0], [0, -1]].
  close(unitaryError([[q.c(2),q.c(0,1)],[q.c(0),q.c(0)]]),3);
  // [[0, 1 + i], [0, 0]]: U†U = diag(0, 2).
  close(unitaryError([[q.c(0),q.c(1,1)],[q.c(0),q.c(0)]]),1);
  assert.throws(()=>unitaryError([]), { name: 'RangeError', message: 'unitaryError requires a nonempty square matrix' });
});
test('the text of the unitary check: exact 0, rounding, and a real error', () => {
  assert.equal(unitaryText(0), '0');
  assert.equal(unitaryText(9e-16), '0, apart from computer rounding below 10⁻¹⁵');
  assert.equal(unitaryText(0.25), '0.25');
  assert.equal(unitaryText(1e-6), '0.000001');
});
