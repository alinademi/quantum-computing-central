import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { nativeH, nativeCX,ecrCX } from './native-gates.ts';

import { checkLabs,matrix,phase } from './gate-lab-checks.ts';
await checkLabs(['native-gates']);
test('universality examples and native basis: exact global phase, including CX',()=>{
 matrix(phase(q.matMul(q.RY(Math.PI/2),q.RZ(Math.PI)),Math.PI/2),q.H);
 matrix(phase(g.fullMatrix(1,nativeH(0)),Math.PI/4),q.H);
 matrix(phase(g.fullMatrix(2,nativeCX(0,1)),Math.PI/2),g.control(q.X));
 matrix(g.fullMatrix(1,[g.gate('SX'),g.gate('SX')]),q.X);
});
test('ECR basis exactly implements CNOT',()=>matrix(g.fullMatrix(2,ecrCX()),g.control(q.X)));

test('X needs two SX in CZ example but is native in ECR example',async()=>{const {lab}=await import('./native-gates.ts');for(const [basis,n] of [['CZ',2],['ECR',1]] as const){const s=lab.run({basis,gate:'X',a:'0',b:'0'});if(s.length!==n+1||s.at(-1)!.state![2].re<.9999)throw Error('wrong X implementation');}});

test('arbitrary U uses two SX gates and three Z turns with the correct phase',async()=>{const {nativeU}=await import('./native-gates.ts');for(const t of [0,17,90,180])for(const p of [-40,0,55])for(const l of [0,76,180]){const [a,b,d]=[t,p,l].map(g.deg),expected=q.matMul(q.RZ(b),q.matMul(q.RY(a),q.RZ(d)));matrix(phase(g.fullMatrix(1,nativeU(t,p,l)),Math.PI/2),expected);}});

test('every legal native menu agrees with literal one-qubit formula or CNOT permutation including phase',async()=>{
 const {lab,guess}=await import('./native-gates.ts');
 type C=readonly [number,number];
 const r=1/Math.sqrt(2);
 const add=(a:C,b:C):C=>[a[0]+b[0],a[1]+b[1]],mul=(a:C,b:C):C=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],scale=(a:C,k:number):C=>[a[0]*k,a[1]*k];
 const phase=(d:number):C=>[Math.cos(d*Math.PI/180),Math.sin(d*Math.PI/180)];
 const inputs:Record<string,[C,C]>={'+':[[r,0],[r,0]],'0':[[1,0],[0,0]],'1':[[0,0],[1,0]]};
 for(const basis of ['CZ','ECR'])for(const gate of ['CNOT','General U','H','X'])for(const theta of (gate==='General U'?[0,45,90,180]:[90]))for(const phi of (gate==='General U'?[0,45,90]:[45]))for(const lambda of (gate==='General U'?[0,60,180]:[60]))for(const a of Object.keys(inputs))for(const b of Object.keys(inputs)){
  const st=lab.run({basis,gate,theta:String(theta),phi:String(phi),lambda:String(lambda),a,b}).at(-1)!;
  const [u,v]=inputs[a],B=inputs[b],A=gate==='X'?[v,u]:gate==='H'?[scale(add(u,v),r),scale(add(u,scale(v,-1)),r)]:gate==='General U'?[add(scale(u,Math.cos(theta*Math.PI/360)),scale(mul(phase(lambda),v),-Math.sin(theta*Math.PI/360))),add(scale(mul(phase(phi),u),Math.sin(theta*Math.PI/360)),scale(mul(phase(phi+lambda),v),Math.cos(theta*Math.PI/360)))]:[u,v];
  const k=gate==='General U'?-(90+(phi+lambda)/2):gate==='H'?-45:gate==='CNOT'&&basis==='CZ'?-90:0;
  const expected=A.flatMap((z,i)=>B.map((w,j)=>mul(phase(k),mul(z,gate==='CNOT'&&i===1?B[1-j]:w))));
  expected.forEach((z,i)=>{assert.ok(Math.hypot(st.state![i].re-z[0],st.state![i].im-z[1])<1e-10);if(Math.hypot(...z)<1e-13)assert.equal(q.abs2(st.state![i]),0);});
  const count=gate==='General U'?5:gate==='H'?3:gate==='X'?(basis==='CZ'?2:1):basis==='CZ'?7:4;
  assert.deepEqual(st.rows!.map(r=>r.label),['Native operations','Phase applied to native matrix','Largest difference from the target matrix after that phase']);
  assert.equal(Number(st.rows![0].value),count);
  // The recipes are exact, so a computed remainder is named as rounding and never printed as a number.
  assert.match(st.rows![2].value,/^0(, apart from computer rounding below 10⁻¹²)?$/);
  if(gate==='CNOT')assert.equal(st.rows![1].value,basis==='CZ'?'1i':'1');
  // The rounded products of the CZ recipe leave a remainder, so a plain 0 here means that nothing was compared.
  if(gate==='CNOT'&&basis==='CZ')assert.equal(st.rows![2].value,'0, apart from computer rounding below 10⁻¹²');
  if(gate==='X')assert.equal(st.rows![1].value,'1');
  if(gate==='H')assert.equal(st.rows![1].value,'0.707107 + 0.707107i');
 }
 // Written out from the recipes on the page: CZ needs H, CZ, H with three gates for each H.
 assert.deepEqual(guess.choices,['The CZ basis','The ECR basis','Both need the same number']);
 assert.equal(guess.answer,1);
 assert.equal(guess.question,'In this lab, which basis makes CNOT with fewer native operations?');
 assert.equal(guess.why,'Set Target to CNOT, try both under Example native basis, and go to the last step: 7 operations with CZ, 4 with ECR. Fewer is not always faster: without the RZ gates, which can need no pulse, both have 3.');
 const names=(basis:string)=>lab.run({basis,gate:'CNOT',a:'0',b:'0'})[0].diagram!.ops.map(o=>o.name).filter(n=>!n.startsWith('RZ'));
 assert.deepEqual([names('CZ'),names('ECR')],[['SX','CZ','SX'],['X','ECR','SX']]);
});

test('the one-qubit pattern: the middle product, and when fewer SX gates are enough',()=>{
 const m=(...ops:g.Op[])=>g.fullMatrix(1,ops),sx=()=>g.gate('SX'),rz=(d:number)=>g.rotation('Z',d);
 const U=(t:number,p:number,l:number)=>[[q.c(Math.cos(t/2)),q.scale(q.expi(l),-Math.sin(t/2))],[q.scale(q.expi(p),Math.sin(t/2)),q.scale(q.expi(p+l),Math.cos(t/2))]];
 for(const t of [0,33,90,180])matrix(m(sx(),rz(t+180),sx()),[[q.c(Math.cos(g.deg(t)/2)),q.c(-Math.sin(g.deg(t)/2))],[q.c(-Math.sin(g.deg(t)/2)),q.c(-Math.cos(g.deg(t)/2))]]);
 for(const p of [-70,0,45])for(const l of [0,60,200]){
  matrix(phase(m(rz(p+l)),g.deg(p+l)/2),U(0,g.deg(p),g.deg(l)));
  const one=m(rz(l-90),sx(),rz(p+90));
  assert.ok(Math.abs(q.abs(one[0][0])-Math.SQRT1_2)<1e-12);
  matrix(phase(one,g.deg(p+l)/2-Math.PI/4),U(Math.PI/2,g.deg(p),g.deg(l)));
 }
});

test('under control the phase of the native H counts: the control gets T†',()=>{
 matrix(g.control(g.fullMatrix(1,nativeH(0))),g.fullMatrix(2,[g.op('CH',g.control(q.H),0,1),g.gate('T†',0)]));
});

test('lab texts: controls, gate names on wires, and the last note for each basis',async()=>{
 const {lab}=await import('./native-gates.ts');
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value).join(' ')]),[['basis','Example native basis','CZ ECR'],['gate','Target','CNOT General U H X'],['theta','U θ (degrees)','90 0 45 180'],['phi','U φ (degrees)','45 0 90'],['lambda','U λ (degrees)','60 0 180'],['a','q0','+ 0 1'],['b','q1','0 1 +']]);
 for(const key of ['theta','phi','lambda'])for(const gate of ['CNOT','General U','H','X'])assert.equal(lab.controls.find(c=>c.key===key)!.active!({gate}),gate==='General U');
 const half=['RZ(90°)','SX','RZ(90°)'],at=(w:number,...n:string[])=>n.map(x=>x+' on q'+w);
 const recipes=[['CZ','CNOT',[...at(1,...half),'CZ on q0, q1',...at(1,...half)]],['ECR','CNOT',['X on q0','ECR on q0, q1','RZ(90°) on q0','SX on q1']],['CZ','H',at(0,...half)],['ECR','H',at(0,...half)],['CZ','X',at(0,'SX','SX')],['ECR','X',at(0,'X')],['CZ','General U',at(0,'RZ(60°)','SX','RZ(270°)','SX','RZ(225°)')],['ECR','General U',at(0,'RZ(60°)','SX','RZ(270°)','SX','RZ(225°)')]] as const;
 for(const [basis,gate,titles] of recipes){
  const s=lab.run({basis,gate,a:'0',b:'0'});
  assert.deepEqual(s.map(x=>x.title),['Start state',...titles]);
  assert.ok(s.at(-1)!.note.endsWith(': The target gate is expressed in the example '+(basis==='CZ'?'RZ, SX, CZ':'RZ, SX, X, ECR')+' basis.'+(gate==='General U'?' This five-gate pattern works for every U; some angles need fewer gates.':'')));
 }
});
