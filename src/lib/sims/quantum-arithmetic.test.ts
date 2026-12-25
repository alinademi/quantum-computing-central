import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { addOps, compareGate, compareOps, qftOps, fourierAddOps } from './quantum-arithmetic.ts';

import { checkLabs,close,state } from './gate-lab-checks.ts';
await checkLabs(['quantum-arithmetic']);
test('arithmetic: all accumulator basis values and all comparator flags, including overflow',()=>{
 for(let a=0;a<4;a++)for(let b=0;b<8;b++)state(g.runOps(q.basis(5,8*a+b),addOps),q.basis(5,8*a+((a+b)%8)));
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let t=0;t<2;t++){const start=q.basis(5,8*a+2*b+t),expected=q.basis(5,8*a+2*b+(t^+(a<b)));state(g.apply(start,compareGate),expected);state(g.runOps(start,compareOps),expected);}
});
test('QFT phases implement exact modular addition on every basis input',()=>{for(let a=0;a<4;a++)for(let b=0;b<8;b++){const start=q.basis(5,8*a+b);const expected=q.basis(5,8*a+((a+b)%8));const transformed=g.runOps(start,qftOps);for(let y=0;y<8;y++)close(q.abs(q.sub(transformed[8*a+y],q.scale(q.expi(2*Math.PI*b*y/8),1/Math.sqrt(8)))),0);state(g.runOps(start,fourierAddOps),expected);}});

test('Cuccaro MAJ/UMA adds on all 64 inputs and restores carry-in',async()=>{const {cuccaroOps}=await import('./quantum-arithmetic.ts');for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let cin=0;cin<2;cin++)for(let z=0;z<2;z++){const sum=a+b+cin;state(g.runOps(q.basis(6,16*a+4*b+2*cin+z),cuccaroOps),q.basis(6,16*a+4*(sum%4)+2*cin+(z^(sum>>2))));}});

test('the lab preserves coherent arithmetic outputs for all three adder choices',async()=>{const {lab}=await import('./quantum-arithmetic.ts');for(const mode of ['Add with Cuccaro','Add with carry','Add with QFT']){const r=lab.run({a:'+1',b:'01',mode}).at(-1)!;const indices=mode==='Add with Cuccaro'?[parseInt('011000',2),parseInt('110001',2)]:[10,28];state(r.state!,Array.from({length:r.state!.length},(_,i)=>q.c(indices.includes(i)?Math.SQRT1_2:0)));close(Number(r.rows!.find(x=>x.label==='Output probability gap')!.value),0);}});

test('every arithmetic control setting has the correct coherent state and interpreted marginal rows',async()=>{
 const {lab,guess}=await import('./quantum-arithmetic.ts');
 for(const a of ['00','01','10','11','+1','0+'])for(const b of ['00','01','10','11'])
 for(const mode of ['Add with Cuccaro','Add with carry','Add with QFT','Compare A < B']){
  const v={a,b,mode}, steps=lab.run(v), last=steps.at(-1)!;
  const cu=mode==='Add with Cuccaro', cmp=mode==='Compare A < B', B=parseInt(b,2);
  const expected=Array.from({length:cu?64:32},()=>q.c(0)), marginal=new Map<number,number>();
  const amplitude=a.includes('+')?Math.SQRT1_2:1;
  for(let A=0;A<4;A++){
   const bits=A.toString(2).padStart(2,'0');
   if([...a].some((v,j)=>v!=='+'&&v!==bits[j]))continue;
   const sum=A+B, result=cmp?+(A<B):sum;
   const i=cu?16*A+4*(sum%4)+(sum>>2):cmp?8*A+2*B+result:8*A+sum;
   expected[i]=q.c(amplitude);
   marginal.set(result,(marginal.get(result)??0)+amplitude**2);
  }
  state(last.state!,expected);
  const table=new Map(last.rows!.map(r=>[r.label,r.value]));
  assert.equal(table.get('Read result wires'),cu?'q5 q2 q3':cmp?'q4':'q2 q3 q4');
  for(let i=0;i<(cmp?2:8);i++){
   const label=i.toString(2).padStart(cmp?1:3,'0'),p=marginal.get(i);
   if(p===undefined){
    assert.equal(table.has('P(result '+label+')'),false);
    assert.equal(table.has('Arithmetic prediction '+label),false);
   }else{
    close(Number(table.get('P(result '+label+')')),p);
    close(Number(table.get('Arithmetic prediction '+label)),p);
   }
  }
  close(Number(table.get('Output probability gap')),0);
  if(cu)close(Number(table.get('Helper q4 P(0)')),1);
  if(mode==='Add with QFT'){
   const raw=g.sequence(steps[0].state!,fourierAddOps);
   for(let j=0;j<steps.length-1;j++)assert.deepEqual(steps[j].state,raw[j].state,'intermediate gates must remain unchanged');
   for(let i=0;i<expected.length;i++){
    if(expected[i].re===0)assert.deepEqual(last.state![i],q.c(0),'proven impossible outputs must be exactly zero');
    else assert.deepEqual(last.state![i],raw.at(-1)!.state![i],'supported complex amplitudes must be the actual gate output');
   }
  }
 }
 assert.equal(guess.choices[guess.answer],'3 or 4, each with chance 1/2');
 // Every choice has the right form, and only one has the right numbers.
 for(const [i,c] of guess.choices.entries()){const [x,y]=c.match(/\d/g)!.map(Number),p=lab.run({a:'0+',b:'11',mode:'Add with Cuccaro'}).at(-1)!.rows!;assert.equal([x,y].every(k=>p.some(r=>r.label==='P(result '+k.toString(2).padStart(3,'0')+')'&&Math.abs(Number(r.value)-.5)<1e-12)),i===guess.answer,c);}
});

test('Given every menu setting, then the last step shows ordinary arithmetic, all gates and the right words',async()=>{
 const {lab}=await import('./quantum-arithmetic.ts'),[A,B,M]=lab.controls;
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value),c.options.map(o=>o.label)]),[
  ['a','A (two bits)',['11','00','01','10','+1','0+'],['11','00','01','10','+1','0+']],['b','B (two bits)',['01','00','10','11'],['01','00','10','11']],
  ['mode','Task',['Add with Cuccaro','Add with carry','Add with QFT','Compare A < B'],['Add with Cuccaro','Add with carry','Add with QFT','Compare A < B']]]);
 // Gate lists written from the papers: MAJ and UMA of Cuccaro Figs. 1, 2(a) and 4, Draper p. 6, and the three cases of a < b.
 const maj=(c:number,b:number,a:number)=>['CNOT on q'+a+', q'+b,'CNOT on q'+a+', q'+c,'Toffoli on q'+c+', q'+b+', q'+a];
 const uma=(c:number,b:number,a:number)=>['Toffoli on q'+c+', q'+b+', q'+a,'CNOT on q'+a+', q'+c,'CNOT on q'+c+', q'+b];
 const qft=['H on q2','CP(90°) on q3, q2','CP(45°) on q4, q2','H on q3','CP(90°) on q4, q3','H on q4','SWAP on q2, q4'];
 const gates:Record<string,string[]>={
  'Add with Cuccaro':[...maj(4,3,1),...maj(1,2,0),'CNOT on q0, q5',...uma(1,2,0),...uma(4,3,1)],
  'Add with carry':['Carry into high bit on q1, q3, q4, q2','Toffoli on q1, q4, q3','CNOT on q1, q4','Toffoli on q0, q3, q2','CNOT on q0, q3'],
  'Compare A < B':['X on q0','Controlled X (01) on q0, q2, q4','X† on q0','X on q0','X on q2','X on q1','Controlled X (0001) on q0, q2, q1, q3, q4','X† on q1','X† on q2','X† on q0','X on q1','Controlled X (1101) on q0, q2, q1, q3, q4','X† on q1']};
 // a = 2 a1 + a0 on q0 q1, sum y = 4 y2 + 2 y1 + y0 on q2 q3 q4: angle 360° a y / 8, one gate for each pair that is not a full turn.
 gates['Add with QFT']=[...qft,'CP(180°) on q0, q3','CP(90°) on q0, q4','CP(180°) on q1, q2','CP(90°) on q1, q3','CP(45°) on q1, q4',...[...qft].reverse().map(x=>x.replace('CP(','CP(-'))];
 const note:Record<string,string>={'Add with Cuccaro':'Read sum q5 q2 q3 (carry-out then two sum bits); q0 q1 preserve A and q4 returns to 0.','Add with carry':'The rightmost three bits contain the sum; A is unchanged.','Add with QFT':'The rightmost three bits contain the sum; A is unchanged.','Compare A < B':'The flag is q4; both inputs are preserved.'};
 for(const a of A.options)for(const b of B.options)for(const m of M.options){
  const steps=lab.run({a:a.value,b:b.value,mode:m.value}),end=steps.at(-1)!,compare=m.value==='Compare A < B',cuccaro=m.value==='Add with Cuccaro';
  assert.equal(steps[0].title,'Start state');assert.equal(steps.length,gates[m.value].length+1);
  const titles=steps.slice(1).map(s=>s.title);
  if(m.value==='Add with QFT')assert.deepEqual([titles.slice(0,7),[...titles.slice(7,12)].sort(),titles.slice(12)],[gates[m.value].slice(0,7),[...gates[m.value].slice(7,12)].sort(),gates[m.value].slice(12)]);
  else assert.deepEqual(titles,gates[m.value]);
  assert.ok(end.note.endsWith(': '+note[m.value]),end.note);
  const inputs=({'+1':[1,3],'0+':[0,1]} as Record<string,number[]>)[a.value]??[parseInt(a.value,2)],p=new Map<number,number>();
  for(const x of inputs){const r=compare?+(x<parseInt(b.value,2)):x+parseInt(b.value,2);p.set(r,(p.get(r)??0)+1/inputs.length);}
  const name=(r:number)=>r.toString(2).padStart(compare?1:3,'0');
  assert.deepEqual(end.rows!.map(r=>[r.label,r.value]),[['Read result wires',compare?'q4':cuccaro?'q5 q2 q3':'q2 q3 q4'],
   ...[...p].sort((x,y)=>x[0]-y[0]).flatMap(([r,v])=>[['P(result '+name(r)+')',String(v)],['Arithmetic prediction '+name(r),String(v)]]),
   ['Output probability gap','0'],...(cuccaro?[['Helper q4 P(0)','1']]:[])]);
 }
});

test('Given the Guess, then 0 + 3 and 1 + 3 share the runs, and the reason names the controls',async()=>{
 const {guess}=await import('./quantum-arithmetic.ts');
 assert.equal(guess.question,'A is 0+ and B is 11. You add once and read the sum. Which numbers can you get?');
 assert.deepEqual(guess.choices,['3 or 4, each with chance 1/2','4 or 5, each with chance 1/2','3 or 5, each with chance 1/2']);assert.equal(guess.answer,0);
 assert.equal(guess.why,'The + is in the last place of A, so A is 00 and 01 at once: the numbers 0 and 1. B is 3, so the two sums are 3 and 4, and one measurement gives one of them. In the lab, set "A (two bits)" to 0+ and "B (two bits)" to 11, go to the last step and read P(result 011) and P(result 100).');
});
