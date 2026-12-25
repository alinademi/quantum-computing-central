import test from 'node:test';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { unitaryError } from './gates.ts';
import assert from 'node:assert/strict';
import { shift,lab,headDistribution,headText } from './qtm.ts';

import { checkLabs,close,state,matrix } from './gate-lab-checks.ts';
await checkLabs(['qtm']);
test('QTM toy shift wraps at boundaries and is a bijection; direction remains coherent',()=>{
 for(const [i,j] of [3,0,1,2,5,6,7,4].entries())state(g.apply(q.basis(3,i),shift),q.basis(3,j));
 close(unitaryError(shift.matrix),0);
});

test('a localized head splits left and right, then develops a biased distribution by interference',async()=>{const {lab,headDistribution}=await import('./qtm.ts');const prob=(steps:string)=>headDistribution(lab.run({coin:'0',pos:'0',steps}).at(-1)!.state!);for(const [i,p] of [0,.5,0,.5].entries())close(prob('1')[i],p);for(const [i,p] of [.5,0,.5,0].entries())close(prob('2')[i],p);for(const [i,p] of [0,0,0,1].entries())close(prob('3')[i],p);});

test('head shots remain valid at every position, coin and step count, including deterministic outcomes',()=>{
 for (const pos of ['0','1','2','3']) for (const coin of ['0','+','1']) for (const steps of ['1','2','3','4']) {
  const p=headDistribution(lab.run({pos,coin,steps}).at(-1)!.state!);
  assert.ok(p.every(x=>x>=0 && x<=1));
  close(p.reduce((a,b)=>a+b,0),1);
  const shots=q.sample(p,100,q.rng(42));
  assert.equal(shots.reduce((a,b)=>a+b,0),100);
  p.forEach((x,i)=>{if(x===0)assert.equal(shots[i],0);if(x===1)assert.equal(shots[i],100)});
 }
});

test('every walk state agrees with integer numerator recurrence, including intermediate coin states',()=>{
 for(const pos of ['0','1','2','3'])for(const coin of ['0','+','1'])for(const steps of ['1','2','3','4']){
  let v=Array(8).fill(0),den=coin==='+'?Math.SQRT2:1;
  if(coin!=='1')v[+pos]=1;if(coin!=='0')v[4+ +pos]=1;
  const out=lab.run({pos,coin,steps});
  for(let k=0;k<+steps;k++){
   const h=v.map((_,i)=>i<4?v[i]+v[i+4]:v[i-4]-v[i]);
   den*=Math.SQRT2;
   const shifted=h.map((_,i)=>h[(i&4)|(((i&3)+(i&4?3:1))%4)]);
   for(const [s,expected] of [[out[2*k+1].state!,h],[out[2*k+2].state!,shifted]] as const){
    state(s,expected.map(x=>q.c(x/den)));expected.forEach((x,i)=>{if(x===0)assert.equal(q.abs2(s[i]),0);});
   }
   v=shifted;
  }
 }
});

// Chances worked out by hand from the path sums, for a head that starts at site 0.
const table:Record<string,number[][]>={
 '0':[[0,.5,0,.5],[.5,0,.5,0],[0,0,0,1],[0,0,1,0]],
 '+':[[0,0,0,1],[.5,0,.5,0],[0,.5,0,.5],[0,0,1,0]],
 '1':[[0,.5,0,.5],[.5,0,.5,0],[0,1,0,0],[0,0,1,0]]};
test('the readout prints the chance of every site for every setting',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.label).join()]),[['pos','Initial head position','0,1,2,3'],['coin','Direction (coin)','0,+,1'],['steps','Number of steps','1,2,3,4']]);
 for(const pos of ['0','1','2','3'])for(const coin of ['0','+','1'])for(const steps of ['1','2','3','4']){
  const want=[0,1,2,3].map(i=>table[coin][+steps-1][(i-+pos+4)%4]),out=lab.run({pos,coin,steps}),p=headDistribution(out.at(-1)!.state!);
  p.forEach((x,i)=>close(x,want[i]));
  assert.equal(out.length,1+2*+steps);
  const counts=want.map(x=>x*100),part=(i:number)=>'site '+i+' '+want[i]*100+'% ideal, '+want[i]*100+'/100 observed';
  assert.equal(headText({pos,coin,steps},p,counts),'Started at site '+pos+' with coin |'+coin+'⟩; after '+steps+(steps==='1'?' step: ':' steps: ')+[0,1,2,3].map(part).join('; ')+'.');
 }
});
test('norm 1 for each symbol is not enough: the three local conditions decide',()=>{
 // Tape ring of 5 cells, one state set {0,1}; columns are the images of all configurations.
 type Rule=(p:number,a:number)=>[number,number,number,number][]; // [q,b,D,amplitude]
 const h=Math.SQRT1_2,N=5;
 const images=(rule:Rule)=>Array.from({length:2*N*2**N},(_,c)=>{const p=c%2,at=(c>>1)%N,tape=Math.floor(c/2/N),v=new Map<number,number>();
  for(const [q,b,D,x] of rule(p,tape>>at&1)){const t=tape&~(1<<at)|b<<at,k=q+2*((at+D+N)%N)+2*N*t;v.set(k,(v.get(k)??0)+x);}return v;});
 const isometry=(rule:Rule)=>{const im=images(rule);return im.every((u,i)=>im.every((v,j)=>{let s=0;u.forEach((x,k)=>{s+=x*(v.get(k)??0);});return Math.abs(s-+(i===j))<1e-9;}));};
 assert.equal(isometry((p,a)=>[[0,a,-1,h],[1,a,1,p?-h:h]]),true); // coin walk with a tape
 assert.equal(isometry(p=>[[p,0,1,1]]),false); // write 0, move right: norm 1, not orthogonal
 // Norm 1 and orthogonal, but both sides enter the same state: the third condition fails.
 assert.equal(isometry((p,a)=>[[0,a,-1,h],[0,a,1,p?-h:h]]),false);
});

// H|+⟩ = |0⟩, and coin 0 moves the head down by one site.
test('Guess: a coin in |+⟩ moves the head to one site for sure',async()=>{
 const {guess}=await import('./qtm.ts');
 assert.deepEqual(guess,{question:'The coin starts as |+⟩ and the head at site 0. Where is the head after one step?',
  choices:['Site 1 or site 3, each with chance 1/2','Always site 1','Always site 3','Still at site 0'],answer:2,
  why:'Set Initial head position to 0, Direction (coin) to + and Number of steps to 1. H turns |+⟩ into |0⟩, so the coin is 0 for sure and the head moves down: from site 0 to site 3. A classical coin that is 0 or 1 with chance 1/2 would give both sites.'});
});
