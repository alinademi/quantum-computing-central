import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { implementation, controlledEuler, guess, gapText, chanceText, lab } from './controlled-gates.ts';

import { checkLabs,close,matrix,state } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['controlled-gates']);
test('controlled decompositions match independent block matrices for both control values',()=>{
 for(const [name,m] of Object.entries({CX:q.X,CY:q.Y,CZ:q.Z,CP:q.P(.731)}))for(const on of [0,1]){
  const expected=g.eye(4);for(let i=0;i<2;i++)for(let j=0;j<2;j++)expected[2*on+i][2*on+j]=m[i][j];
  matrix(g.fullMatrix(2,implementation(name,.731,on)),expected);
 }
});

test('controlled minus X differs observably from CX despite their target global phase',()=>{for(const on of [0,1]){const expected=g.eye(4);for(let i=0;i<2;i++)for(let j=0;j<2;j++)expected[2*on+i][2*on+j]=q.scale(q.X[i][j],-1);matrix(g.fullMatrix(2,implementation('C(−X)',0,on)),expected);for(const [name,p] of [['CX',0],['C(−X)',1]] as const){const s=last('controlled-gates',{name,a:'+',b:'+',on:String(on)});assert.equal(s.rows!.at(-1)!.value,p?'100%':'0%');}}});

test('general controlled Euler decomposition includes the control phase for both control values',()=>{for(const t of [.31,Math.PI/2,Math.PI])for(const p of [-.3,.77])for(const l of [0,1.1])for(const on of [0,1]){const gamma=.19,m=q.matMul(q.RZ(p),q.matMul(q.RY(t),q.RZ(l))).map(r=>r.map(z=>q.mul(q.expi(gamma),z)));const expected=g.eye(4);for(let i=0;i<2;i++)for(let j=0;j<2;j++)expected[2*on+i][2*on+j]=m[i][j];matrix(g.fullMatrix(2,controlledEuler(t,p,l,gamma,on)),expected);}});

test('general controlled U visibly includes a nontrivial phase even when theta=0',()=>{const m=q.P(Math.PI/3),expected=g.eye(4);expected[3][3]=m[1][1];matrix(g.fullMatrix(2,implementation('C(U)',0,1,Math.PI/3,0)),expected);const s=last('controlled-gates',{name:'C(U)',angle:'0',phi:'0',lambda:'180',a:'+',b:'1',on:'1'});assert.equal(s.rows!.at(-1)!.value,'100%');});

test('every controlled-gate setting agrees with an independent direct block action',()=>{
 const input:Record<string,number[]>={'0':[1,0],'1':[0,1],'+':[Math.SQRT1_2,Math.SQRT1_2],'−':[Math.SQRT1_2,-Math.SQRT1_2]};
 const ei=(angle:number)=>q.c(Math.cos(angle),Math.sin(angle));
 for(const a of ['0','1','+'])for(const b of ['0','1','+','−'])
 for(const name of ['CX','CY','CZ','CP','C(−X)','C(U)'])
 for(const on of ['0','1'])for(const angle of ['0','45','90','180'])
 for(const phi of ['0','45','90'])for(const lambda of ['0','60','180']){
  const theta=Number(angle)*Math.PI/180,p=Number(phi)*Math.PI/180,l=Number(lambda)*Math.PI/180;
  const cs=Math.cos(theta/2),sn=Math.sin(theta/2);
  const z=q.c(0),one=q.c(1),minus=q.c(-1);
  const u:Record<string,q.Matrix>={
   CX:[[z,one],[one,z]],CY:[[z,q.c(0,-1)],[q.c(0,1),z]],CZ:[[one,z],[z,minus]],
   CP:[[one,z],[z,ei(theta)]],'C(−X)':[ [z,minus],[minus,z] ],
   'C(U)':[ [q.c(cs),q.scale(ei(l),-sn)],[q.scale(ei(p),sn),q.scale(ei(p+l),cs)] ]
  };
  const expected=input[a].flatMap((amplitude,i)=>input[b].map((x,j)=>
   q.scale(i===+on?q.add(q.scale(u[name][j][0],input[b][0]),q.scale(u[name][j][1],input[b][1])):q.c(x),amplitude)));
  state(last('controlled-gates',{a,b,name,angle,phi,lambda,on}).state!,expected);
 }
 assert.equal(guess.choices[guess.answer],'100%');
});

// Exact independent support oracle in Z[ζ96], where ζ96=e^(i*pi/48).
// Its minimal polynomial Φ96(x)=x^32−x^16+1 follows from Φ6(x^16).
// Integer polynomial coefficients in this basis identify zero *exactly*,
// not by a bound on a floating-point norm. Unnormalized (+/−) inputs and
// doubled RY entries avoid division: a common scale never affects support.
type Poly=number[];
const zeroPoly=():Poly=>Array(32).fill(0);
const polyOne=()=>{const p=zeroPoly();p[0]=1;return p;};
const pAdd=(a:Poly,b:Poly)=>a.map((x,i)=>x+b[i]);
const pNeg=(a:Poly)=>a.map(x=>-x);
function shift(a:Poly,k:number):Poly{
 const coeff=Array(96).fill(0),power=((k%96)+96)%96;
 a.forEach((x,i)=>{coeff[(i+power)%96]+=x;});
 for(let i=95;i>=32;i--){const x=coeff[i];coeff[i-16]+=x;coeff[i-32]-=x;}
 return coeff.slice(0,32);
}
const twiceCos=(a:Poly,k:number)=>pAdd(shift(a,k),shift(a,-k));
const twiceSin=(a:Poly,k:number)=>shift(pAdd(shift(a,k),pNeg(shift(a,-k))),-24);
test('all finite Euler prefix supports match an exact root-of-unity calculation',()=>{
 const kets:Record<string,number[]>={'0':[1,0],'1':[0,1],'+':[1,1],'−':[1,-1]};
 for(const a of ['0','1','+'])for(const b of ['0','1','+','−'])
 for(const angle of ['0','45','90','180'])for(const phi of ['0','45','90'])
 for(const lambda of ['0','60','180'])for(const on of ['0','1']){
  let z=kets[a].flatMap(x=>kets[b].map(y=>polyOne().map(v=>v*x*y)));
  let scale=(a==='+'?Math.SQRT1_2:1)*(b==='+'||b==='−'?Math.SQRT1_2:1);
  const expected=[z];
  const scales=[scale];
  const record=(next:Poly[],factor=1)=>{z=next;scale*=factor;expected.push(z);scales.push(scale);};
  const rz=(k:number)=>record(z.map((x,i)=>shift(x,i&1?k:-k)));
  const ry=(k:number)=>record([
   pAdd(twiceCos(z[0],k),pNeg(twiceSin(z[1],k))),
   pAdd(twiceSin(z[0],k),twiceCos(z[1],k)),
   pAdd(twiceCos(z[2],k),pNeg(twiceSin(z[3],k))),
   pAdd(twiceSin(z[2],k),twiceCos(z[3],k))
  ],.5);
  const cx=()=>record([z[0],z[1],z[3],z[2]]),xc=()=>record([z[2],z[3],z[0],z[1]]);
  const t=+angle,p=+phi,l=+lambda;
  if(on==='0')xc();
  rz((l-p)/15);cx();rz(-(p+l)/15);ry(-t/15);cx();ry(t/15);rz(2*p/15);
  record(z.map((x,i)=>i>=2?shift(x,2*(p+l)/15):x));
  if(on==='0')xc();
  const steps=run('controlled-gates',{a,b,name:'C(U)',angle,phi,lambda,on});
  assert.equal(steps.length,expected.length);
  steps.forEach((s,j)=>{
   const poly=expected[j],p=q.probs(s.state!);
   const exactSupport=poly.map(x=>x.some(v=>v!==0));
   assert.deepEqual(p.map(v=>v>0),exactSupport,JSON.stringify({a,b,angle,phi,lambda,on,j}));
   const first=exactSupport.indexOf(true);
   assert.equal(q.draw(p,()=>0),first);
   const numeric=poly.map(x=>q.scale(x.reduce((v,c,i)=>q.add(v,q.c(c*Math.cos(i*Math.PI/48),c*Math.sin(i*Math.PI/48))),q.c(0)),scales[j]));
   state(s.state!,numeric);
  });
 }
 // Do not remove a mathematically allowed tiny amplitude outside the lab's finite menu.
 for(const epsilon of [1e-7,1e-14]){
  const near=implementation('C(U)',Math.PI-epsilon,1,.3,.2);
  const tiny=q.probs(g.runOps(g.bstate('10'),near))[2];
  assert.ok(tiny>0&&tiny<1e-12);
 }
});

// Chance of 1 after H on a control in + is (1 − Re⟨t|U|t⟩)/2: the state is (|0⟩|t⟩ + |1⟩U|t⟩)/√2, and the part for 1 becomes (|t⟩ − U|t⟩)/2.
// With the control in 0 or 1 it is 1/2.
test('every setting: last step rows, with matrices and odds from closed forms',()=>{
 const text=(re:number,im:number)=>{const n=(x:number)=>String(+x.toPrecision(6)),z=(x:number)=>Math.abs(x)<1e-12;return z(im)?z(re)?'0':n(re):z(re)?n(im)+'i':n(re)+(im<0?' − ':' + ')+n(Math.abs(im))+'i';};
 const r=Math.SQRT1_2,starts:Record<string,number[]>={'0':[1,0],'1':[0,1],'+':[r,r],'−':[r,-r]};
 let rounded=0;
 for(const name of ['CX','CY','CZ','CP','C(−X)','C(U)'])for(const angle of ['90','45','180','0'])for(const phi of ['45','0','90'])for(const lambda of ['60','0','180'])for(const on of ['1','0']){
  const [t,p,l]=[angle,phi,lambda].map(x=>+x*Math.PI/180),C=Math.cos(t/2),S=Math.sin(t/2);
  // rows of U as [re, im] pairs
  const u=({CX:[[0,0],[1,0],[1,0],[0,0]],CY:[[0,0],[0,-1],[0,1],[0,0]],CZ:[[1,0],[0,0],[0,0],[-1,0]],CP:[[1,0],[0,0],[0,0],[Math.cos(t),Math.sin(t)]],'C(−X)':[[0,0],[-1,0],[-1,0],[0,0]],
   'C(U)':[[C,0],[-S*Math.cos(l),-S*Math.sin(l)],[S*Math.cos(p),S*Math.sin(p)],[C*Math.cos(p+l),C*Math.sin(p+l)]]} as Record<string,number[][]>)[name];
  const big=[0,1,2,3].map(i=>[0,1,2,3].map(j=>i>>1!==j>>1?'0':i>>1===+on?text(u[2*(i&1)+(j&1)][0],u[2*(i&1)+(j&1)][1]):i===j?'1':'0').join('  '));
  for(const a of ['+','0','1'])for(const b of Object.keys(starts)){
   const steps=run('controlled-gates',{a,b,name,angle,phi,lambda,on}),s=steps.at(-1)!,x=starts[b];
   assert.equal(s.note,'Started as |'+a+'⟩ |'+b+'⟩, after '+steps.at(-1)!.diagram!.ops.at(-1)!.name+': The construction is complete. The direct matrix comes from the definition, the built matrix from the gates above. The last row is for one more H on the control and then a measurement of it.');
   const [gap,...rest]=s.rows!,odds=rest.pop()!;
   assert.equal(gap.label,'Largest difference between the direct and the built matrix');
   assert.ok(['0','0, apart from computer rounding below 10⁻¹²'].includes(gap.value));if(gap.value!=='0')rounded++;
   assert.deepEqual(rest,['Direct','Built'].flatMap(k=>big.map((value,i)=>({label:k+' matrix row '+i,value}))));
   const chance=a==='+'?(1-(x[0]*x[0]*u[0][0]+x[0]*x[1]*(u[1][0]+u[2][0])+x[1]*x[1]*u[3][0]))/2:.5;
   assert.equal(odds.label,'Chance of 1 on the control after one more H on it');
   assert.ok(Math.abs(parseFloat(odds.value.replace('about ',''))-100*chance)<.05+1e-9);
   assert.equal(odds.value.startsWith('about '),Math.abs(100*chance-Math.round(1000*chance)/10)>1e-9);
  }
 }
 assert.ok(rounded>0);
});
test('gates of each construction, in time order, for both control values',()=>{
 const names=(v:g.Values)=>run('controlled-gates',v).slice(1).map(s=>s.title);
 const cn='CNOT on q0, q1',want:Record<string,string[]>={CX:[cn],CY:['S† on q1',cn,'S on q1'],CZ:['H on q1',cn,'H on q1'],CP:['P(45°) on q0','P(45°) on q1',cn,'P(-45°) on q1',cn],'C(−X)':[cn,'Z on q0'],
  'C(U)':['RZ(7.5°) on q1',cn,'RZ(-52.5°) on q1','RY(-45°) on q1',cn,'RY(45°) on q1','RZ(45°) on q1','P(52.5°) on q0']};
 for(const [name,list] of Object.entries(want)){assert.deepEqual(names({name}),list);assert.deepEqual(names({name,on:'0'}),['X on q0',...list,'X on q0']);}
 // 60/2 and 180/7 have no short decimal: labels stay short, the gate keeps its angle.
 assert.equal(controlledEuler(Math.PI/7,.1,.2,Math.PI/7,1)[7].name,'P(25.714285714°)');
 assert.equal(controlledEuler(Math.PI/7,.1,.2,Math.PI/7,1)[5].name,'RY(12.857142857143°)');
});
test('controls, readout texts and Guess',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value).join(' ')]),[['a','Control','+ 0 1'],['b','Target','0 1 + −'],['name','Controlled gate','CX CY CZ CP C(−X) C(U)'],['angle','φ of CP, or θ of U (degrees)','90 45 180 0'],['phi','φ of U (degrees)','45 0 90'],['lambda','λ of U (degrees)','60 0 180'],['on','Activate on','1 0']]);
 for(const name of ['CX','CY','CZ','CP','C(−X)','C(U)'])assert.deepEqual(lab.controls.slice(3,6).map(c=>c.active!({name})),[name==='CP'||name==='C(U)',name==='C(U)',name==='C(U)']);
 assert.deepEqual([0,3e-16,9.9e-13,1e-12,.25].map(gapText),['0','0, apart from computer rounding below 10⁻¹²','0, apart from computer rounding below 10⁻¹²','1e-12','0.25']);
 assert.deepEqual([0,.125,1,.146447,.9999999999999996].map(chanceText),['0%','12.5%','100%','about 14.6%','100%']);
 assert.equal(guess.question,'Start the control in |+⟩ and the target in |1⟩. Apply CZ, then H on the control, and measure the control. What is the ideal chance of reading 1?');
 assert.deepEqual(guess.choices,['0%','50%','100%']);
 assert.equal(guess.why,'CZ gives a minus sign only to the part where both qubits are 1, so the control turns from |+⟩ into |−⟩, and H turns |−⟩ into 1. In the lab, set "Control" to +, "Target" to 1 and "Controlled gate" to CZ, go to the last step and read the last row.');
});
