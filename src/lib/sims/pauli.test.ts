import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, lab } from './pauli.ts';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { unitaryError } from './gates.ts';

import { checkLabs, close, state, matrix, phase } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['pauli']);
test('unitary gates and Paulis: adjoint reverses, Y signs, and XY=iZ',()=>{
 for(const m of Object.values(g.G))close(unitaryError(m),0);
 close(unitaryError([[q.c(1),q.c(0)],[q.c(0),q.c(2)]]),3);
 state(g.apply(g.ket('0'),g.gate('Y')), [q.c(0),q.c(0,1)]);
 state(g.apply(g.ket('1'),g.gate('Y')), [q.c(0,-1),q.c(0)]);
 matrix(q.matMul(q.X,q.Y),phase(q.Z,Math.PI/2));
 for(const axis of ['X','Y','Z'])state(last('pauli',{start:'+i',axis}).state!,g.ket('+i'));
});
test('Bloch half-turns independently reverse the two perpendicular coordinates',()=>{for(const [i,k] of ['X','Y','Z'].entries()){const v=q.fromBloch(.8,.4),before=q.bloch(v),after=q.bloch(g.apply(v,g.gate(k)));after.forEach((x,j)=>close(x,before[j]*(i===j?1:-1)));}});
test('Z preserves 0/1 probabilities but H reveals its relative phase',()=>{const ss=run('pauli',{start:'+',axis:'Z',follow:'Hadamard'});q.probs(ss[0].state!).forEach((x,i)=>close(x,q.probs(ss[1].state!)[i]));state(ss[2].state!,q.basis(1,1));state(q.matVec(q.H,q.plus()),q.basis(1,0));});

test('Pauli lab independent Bloch-coordinate and probability oracle for every named state and both second operations', () => {
  const signs: Record<string,[number,number,number]> = {
    '0':[0,0,1], '1':[0,0,-1], '+':[1,0,0], '−':[-1,0,0], '+i':[0,1,0], '−i':[0,-1,0],
  };
  for (const [start,before] of Object.entries(signs)) for (const [axisIndex,axis] of ['X','Y','Z'].entries()) {
    const first=before.map((v,i)=>i===axisIndex?v:-v);
    for (const follow of ['Repeat Pauli','Hadamard']) {
      const steps=run('pauli',{start,axis,follow});
      const last=follow==='Repeat Pauli'?before:[first[2],-first[1],first[0]];
      for (const [i,want] of [before,first,last].entries()) {
        // The ideal p(1) is (1-z)/2, independently of the quantum probability helper.
        const a=steps[i].state![1];
        close(a.re*a.re+a.im*a.im,(1-want[2])/2);
        for (const [j,k] of ['x','y','z'].entries()) close(Number(steps[i].rows!.find(r=>r.label==='Bloch '+k)!.value),want[j]);
      }
    }
  }
  // By hand: Y sends (1, 1)/√2 to (−i, i)/√2. H adds to 0 and subtracts to −i, so the odds are 0 and 1.
  assert.deepEqual(q.probs(run('pauli',{start:'+',axis:'Y',follow:'Hadamard'})[2].state!).map(p=>Math.round(p*1e12)/1e12), [0,1]);
  assert.equal(guess.choices[guess.answer], 'Always 1');
  const f=run('pauli',{start:'+',axis:'Z',follow:'Hadamard'})[2].state!;
  assert.equal(q.abs2(f[0]),0); // no forbidden shot even for u=0
  assert.deepEqual(q.sample(q.probs(f),1,()=>0),[0,1]);
});

test('controls, titles, notes and Guess text of the Pauli lab', () => {
  assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value).join(' | ')]), [['start','Start state','0 | 1 | + | − | +i | −i'],['axis','Pauli gate','X | Y | Z'],['follow','Second operation','Repeat Pauli | Hadamard']]);
  for (const axis of ['X','Y','Z']) for (const [follow,name,end] of [
    ['Repeat Pauli',axis,'Two equal Pauli gates with no intervening measurement cancel.'],
    ['Hadamard','H','H combines the amplitudes: some phase changes alter the resulting Z odds.'],
  ]) assert.deepEqual(run('pauli',{start:'+i',axis,follow}).map(s=>[s.title,s.note]), [
    ['Start state','Started as |+i⟩. Qubit 0 is on the left.'],
    [`${axis} on q0`,`Started as |+i⟩, after ${axis}: the state below is before measurement.`],
    [`${name} on q0`,`Started as |+i⟩, after ${name}: ${end}`],
  ]);
  assert.equal(guess.question, 'Start in |+⟩. Apply Y and then H. What does a Z measurement (0 or 1) give?');
  assert.deepEqual(guess.choices, ['Always 0','Always 1','50% for each']);
  assert.equal(guess.why, 'Y turns the arrow of |+⟩ to the opposite side, to |−⟩. H then turns |−⟩ into |1⟩. In the lab, set "Start state" to |+⟩, "Axis" to Y, "Second operation" to Hadamard and "Show state" to After second gate.');
});
test('amplitudes of all six states after X, Y and Z, with the signs and factors i written out by hand', () => {
  const r = Math.SQRT1_2, c = q.c;
  const want: Record<string,Record<string,q.State>> = {
    X: { '0':[c(0),c(1)], '1':[c(1),c(0)], '+':[c(r),c(r)], '−':[c(-r),c(r)], '+i':[c(0,r),c(r)], '−i':[c(0,-r),c(r)] },
    Y: { '0':[c(0),c(0,1)], '1':[c(0,-1),c(0)], '+':[c(0,-r),c(0,r)], '−':[c(0,r),c(0,r)], '+i':[c(r),c(0,r)], '−i':[c(-r),c(0,r)] },
    Z: { '0':[c(1),c(0)], '1':[c(0),c(-1)], '+':[c(r),c(-r)], '−':[c(r),c(r)], '+i':[c(r),c(0,-r)], '−i':[c(r),c(0,r)] },
  };
  for (const axis of ['X','Y','Z']) for (const start of g.kets) state(run('pauli',{start,axis})[1].state!, want[axis][start]);
});
