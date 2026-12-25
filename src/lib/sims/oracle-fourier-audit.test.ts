import test from 'node:test';
import assert from 'node:assert/strict';
import { draw } from '../quantum.ts';
import { stepDistribution, type Step } from './gate-lab.ts';
import { lab as dj, guess as djGuess } from './deutsch-jozsa.ts';
import { lab as bv, guess as bvGuess } from './bernstein-vazirani.ts';
import { lab as simon, guess as simonGuess } from './simon.ts';
import { lab as hs, guess as hsGuess } from './hidden-shift.ts';

const list=(n:number)=>Array.from({length:n},(_,i)=>i);
const initial=(n:number,index:number)=>list(2**n).map(i=>Number(i===index));
// Integer Walsh butterfly: exact coefficients with common real scale 2^(-h/2).
const had=(a:number[],n:number,w:number)=>{
 const bit=2**(n-1-w);
 return a.map((_,i)=>i&bit?a[i^bit]-a[i]:a[i]+a[i^bit]);
};
const permute=(a:number[],map:(i:number)=>number)=>{
 const b=a.map(()=>0);a.forEach((x,i)=>b[map(i)]+=x);return b;
};
const parity=(a:number,b:number,n:number)=>{
 const x=a.toString(2).padStart(n,'0'),y=b.toString(2).padStart(n,'0');
 return x.split('').filter((v,i)=>v==='1'&&y[i]==='1').length%2;
};
type OracleState={a:number[],h:number};
const start=(n:number,index:number):OracleState[]=>[{a:initial(n,index),h:0}];
function H(trace:OracleState[],n:number,w:number){const {a,h}=trace.at(-1)!;trace.push({a:had(a,n,w),h:h+1});}
function mapState(trace:OracleState[],fn:(a:number[])=>number[]){const {a,h}=trace.at(-1)!;trace.push({a:fn(a),h});}
function odds(a:number[],h:number,buckets:number){
 const p=list(buckets).map(()=>0);
 a.forEach((v,i)=>p[Math.floor(i/(a.length/buckets))]+=v*v/2**h);
 return p;
}
function checkDistribution(p:number[],expected:number[]){
 assert.equal(p.length,expected.length);
 p.forEach((v,i)=>{assert.ok(Math.abs(v-expected[i])<1e-10);if(expected[i]===0)assert.equal(v,0);});
 for(const u of [0,1-Number.EPSILON/2,.125,.5,.875])assert.ok(expected[draw(p,()=>u)]>0);
}
function inspect(steps:Step[],trace:OracleState[],measured:number){
 const stateSteps=steps.filter(s=>s.state);assert.equal(stateSteps.length,trace.length);
 stateSteps.forEach((s,j)=>{
  const {a,h}=trace[j];assert.equal(s.state!.length,a.length);
  a.forEach((v,i)=>{assert.ok(Math.abs(s.state![i].re-v*2**(-h/2))<1e-10);assert.equal(s.state![i].im,0);if(v===0)assert.equal(s.state![i].re,0);});
  checkDistribution(stepDistribution(s,true)!.p,odds(a,h,a.length));
  checkDistribution(stepDistribution(s,false)!.p,odds(a,h,measured));
 });
 if(steps.at(-1)!.distribution){const {a,h}=trace.at(-1)!;checkDistribution(steps.at(-1)!.distribution!.p,odds(a,h,measured));}
}

test('Deutsch-Jozsa all 15 menus: integer oracle and exact Walsh amplitudes at every gate',()=>{
 for(const n of [2,3,4])for(const f of ['Constant 0','Constant 1','Parity','Threshold half','Only zero marked']){
  const N=2**n,t=start(n+1,1);
  const truth=list(N).map(x=>f==='Constant 0'?0:f==='Constant 1'?1:f==='Parity'?x.toString(2).split('').filter(c=>c==='1').length%2:f==='Threshold half'?Number(x>=N/2):Number(x===0));
  for(let i=0;i<=n;i++)H(t,n+1,i);
  mapState(t,a=>permute(a,i=>2*Math.floor(i/2)+((i%2+truth[Math.floor(i/2)])%2)));
  for(let i=0;i<n;i++)H(t,n+1,i);
  const steps=dj.run({n:String(n),f});inspect(steps,t,N);
  assert.equal(Number(steps.at(-1)!.rows!.find(r=>r.label==='Number of ones')!.value),truth.reduce((x,y)=>x+y,0));
 }
});
test('Bernstein-Vazirani all 8 masks: physical CNOT actions, strict support at every step',()=>{
 for(let s=0;s<8;s++){
  const secret=s.toString(2).padStart(3,'0'),t=start(4,1);
  for(let i=0;i<4;i++)H(t,4,i);
  for(let i=0;i<3;i++)if(secret[i]==='1')mapState(t,a=>permute(a,j=>(j>>>(3-i))&1?j^1:j));
  for(let i=0;i<3;i++)H(t,4,i);
  inspect(bv.run({secret}),t,8);
 }
});
test('Simon all 7 masks: independent pair labels, joint signs and exact equation support',()=>{
 for(let s=1;s<8;s++){
  const secret=s.toString(2).padStart(3,'0'),t=start(6,0);
  for(let i=0;i<3;i++)H(t,6,i);
  const labels=list(8).map(x=>list(8).find(u=>u===x||list(3).every(i=>(((u>>i)&1)+((x>>i)&1))%2===((s>>i)&1)))!);
  assert.equal(new Set(labels).size,4);
  mapState(t,a=>permute(a,i=>8*Math.floor(i/8)+((i%8)^labels[Math.floor(i/8)])));
  for(let i=0;i<3;i++)H(t,6,i);
  const steps=simon.run({secret});inspect(steps,t,8);
  const expected=list(8).map(y=>parity(y,s,3)?0:.25);checkDistribution(steps.at(-1)!.distribution!.p,expected);
  assert.equal(Number(steps.at(-1)!.rows!.find(r=>r.label==='Rank needed')!.value),2);
 }
});
test('hidden shift all four masks: literal self-dual signs, every gate strict support',()=>{
 const signs=[1,1,1,-1];
 for(let s=0;s<4;s++){
  const t=start(2,0);
  H(t,2,0);H(t,2,1);mapState(t,a=>a.map((x,i)=>x*signs[i^s]));
  H(t,2,0);H(t,2,1);mapState(t,a=>a.map((x,i)=>x*signs[i]));
  H(t,2,0);H(t,2,1);
  inspect(hs.run({shift:s.toString(2).padStart(2,'0')}),t,4);
 }
 assert.equal(hsGuess.choices[hsGuess.answer],'25%');
});
const rowsOf=(s:Step)=>(s.rows??[]).map(r=>[r.label,r.value]);
const menus=(l:typeof dj)=>l.controls.map(c=>[c.key,c.label,c.options.map(o=>o.label)]);
test('Deutsch-Jozsa: menus, every text and row, and the Guess',()=>{
 const names=['Constant 0','Constant 1','Parity','Threshold half','Only zero marked'];
 assert.deepEqual(menus(dj),[['n','Input bits',['2','3','4']],['f','Function',names]]);
 // Typed by hand: number of ones and squared mean sign.
 const ones:Record<string,string[]>={'2':['0','4','2','2','1'],'3':['0','8','4','4','1'],'4':['0','16','8','8','1']};
 const zero:Record<string,string[]>={'2':['1','1','0','0','0.25'],'3':['1','1','0','0','0.5625'],'4':['1','1','0','0','0.765625']};
 for(const n of ['2','3','4'])names.forEach((f,i)=>{
  const s=dj.run({n,f}),end=s.at(-1)!,k=+n,wires=list(k);
  assert.deepEqual(s.map(t=>t.title),['Start state',...list(k+1).map(w=>'H on q'+w),'Oracle U_f on '+list(k+1).map(w=>'q'+w).join(', '),...wires.map(w=>'H on q'+w),'Read input register']);
  assert.equal(s.at(-2)!.note,'Started as '+'|0⟩ '.repeat(k)+'|1⟩, after H: The target stays in |−⟩.');
  assert.equal(end.note,'The promise is constant or exactly balanced; otherwise a single result does not decide that property.');
  assert.deepEqual(rowsOf(end),[['Number of ones',ones[n][i]],['Ideal zero-string probability',zero[n][i]],['Oracle queries','1']]);
  assert.deepEqual(end.distribution!.labels,list(2**k).map(x=>x.toString(2).padStart(k,'0')));
  assert.deepEqual(end.measuredWires,wires);assert.deepEqual(s[0].diagram!.measureWires,wires);
 });
 assert.equal(djGuess.question,'There are three input bits, and f is 1 only for 000. What is the ideal chance to read 000 at the end?');
 assert.deepEqual(djGuess.choices,['0','1/8','9/16','1']);assert.equal(djGuess.answer,2);
 assert.equal(djGuess.why,'Seven plus signs and one minus sign give the amplitude (7 − 1)/8 = 3/4 for 000, and its square is 9/16. This f breaks the promise. In the lab, set "Input bits" to 3 and "Function" to "Only zero marked", and read "Ideal zero-string probability" at the last step.');
});
test('Bernstein-Vazirani: menu, every text and row, and the Guess about a reading before the last H gates',()=>{
 const all=list(8).map(x=>x.toString(2).padStart(3,'0')),cnots=['0','1','1','2','1','2','2','3'];
 assert.deepEqual(menus(bv),[['secret','Hidden string',all]]);
 all.forEach((secret,i)=>{
  const s=bv.run({secret}),end=s.at(-1)!;
  assert.deepEqual(s.map(t=>t.title),['Start state',...list(4).map(w=>'H on q'+w),...[...secret].flatMap((b,w)=>b==='1'?['CNOT on q'+w+', q3']:[]),...list(3).map(w=>'H on q'+w),'Read hidden string']);
  assert.equal(s.at(-2)!.note,'Started as |0⟩ |0⟩ |0⟩ |1⟩, after H: Read the input bits; the target remains |−⟩.');
  assert.equal(end.note,'The CNOTs together implement one logical oracle query. For the all-zero secret, that query acts as the identity (no CNOTs).');
  assert.deepEqual(rowsOf(end),[['Hidden string',secret],['Oracle CNOT count',cnots[i]],['Oracle queries','1']]);
  assert.deepEqual(end.distribution!.labels,all);
  assert.deepEqual(end.measuredWires,[0,1,2]);assert.deepEqual(s[0].diagram!.measureWires,[0,1,2]);
  // Right after the oracle every string has chance 1/8: the signs do not show.
  checkDistribution(stepDistribution(s[4+Number(cnots[i])])!.p,Array(8).fill(1/8));
 });
 assert.equal(bvGuess.question,'The hidden string is 101. You read q0, q1 and q2 right after the oracle, before the last three H gates. How often do you get 101?');
 assert.deepEqual(bvGuess.choices,['Every time','In 1 of 8 runs on average','Never']);assert.equal(bvGuess.answer,1);
 assert.equal(bvGuess.why,'The oracle only changes signs, so each of the eight strings still has chance 1/8. The last H gates turn the pattern of signs into 101. In the lab, set "Hidden string" to 101 and compare the step "CNOT on q2, q3" with the last one. The lab rounds 1/8 to 13%.');
});
test('Simon: menu, every text and row, and the Guess',()=>{
 // Typed by hand: the strings with an even number of 1s in common with the mask.
 const allowed:Record<string,string>={'001':'000, 010, 100, 110','010':'000, 001, 100, 101','011':'000, 011, 100, 111','100':'000, 001, 010, 011','101':'000, 010, 101, 111','110':'000, 001, 110, 111','111':'000, 011, 101, 110'};
 assert.deepEqual(menus(simon),[['secret','Nonzero hidden mask',Object.keys(allowed).sort()]]);
 for(const [secret,strings] of Object.entries(allowed)){
  const s=simon.run({secret}),end=s.at(-1)!;
  assert.deepEqual(s.map(t=>t.title),['Start state','H on q0','H on q1','H on q2','Oracle U_f on q0, q1, q2, q3, q4, q5','H on q0','H on q1','H on q2','Sample an equation']);
  assert.equal(s.at(-2)!.note,'Started as |0⟩ |0⟩ |0⟩ |0⟩ |0⟩ |0⟩, after H: Ignore the output label; keep input measurement outcomes.');
  assert.equal(end.note,'Every nonzero-probability y satisfies y·s = 0. Multiple independent draws are required.');
  assert.deepEqual(rowsOf(end),[['Allowed equations',strings],['Hidden mask',secret],['Rank needed','2']]);
  assert.deepEqual(end.distribution!.labels,list(8).map(x=>x.toString(2).padStart(3,'0')));
  assert.deepEqual(end.measuredWires,[0,1,2]);assert.deepEqual(s[0].diagram!.measureWires,[0,1,2]);
 }
 assert.equal(simonGuess.question,'The hidden mask is 110. How many of the eight strings y can one run give?');
 assert.deepEqual(simonGuess.choices,['1','2','4','8']);assert.equal(simonGuess.answer,2);
 assert.equal(simonGuess.why,'The first two bits of y must be equal, and the last bit is free: 000, 001, 110 and 111. The string 000 tells nothing. In the lab, set "Nonzero hidden mask" to 110 and read "Allowed equations" at the last step.');
});
