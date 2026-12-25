import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';

import { checkLabs,close,state,matrix,phase,all } from './gate-lab-checks.ts';
import {red,spiderCX,spiderCXRaw,spiderCXScalar,greenCopy,controlFusion,gapText,rewriteText} from './zx-calculus.ts';
await checkLabs(['zx-calculus']);
test('ZX color change and fusion preserve full matrices (all control settings checked above)',()=>{
 matrix(q.matMul(q.P(.3),q.P(.7)),q.P(1));matrix(q.matMul(q.H,q.matMul(q.P(Math.PI),q.H)),q.X);
});
test('red projectors independently equal H P H; multi-leg contraction is CNOT',()=>{for(const a of [0,.73,Math.PI])matrix(red(a),q.matMul(q.H,q.matMul(q.P(a),q.H)));matrix(spiderCX(),g.control(q.X));for(let i=0;i<2;i++)state(q.matVec(greenCopy,q.basis(1,i)),q.basis(2,3*i));});
test('control phase fusion through CNOT matches independent matrices for arbitrary angles',()=>{
 for(const a of [0,.3,Math.PI])for(const b of [.7,-.2,Math.PI/2]){
  const {left,right,gap}=controlFusion(a,b),cx=g.control(q.X),target=q.matMul(q.kron(q.P(a+b),q.I),cx);
  matrix(g.fullMatrix(2,left),target);matrix(g.fullMatrix(2,right),target);close(gap,0);
 }
});

test('the raw CNOT spider network needs the displayed global scalar',()=>{
 const cx=g.control(q.X),raw=spiderCXRaw();
 matrix(raw,cx.map(r=>r.map(z=>q.scale(z,1/Math.SQRT2))));
 close(g.matrixGap(raw,cx),1-1/Math.SQRT2);
 close(spiderCXScalar.value,Math.SQRT2);
 matrix(raw.map(r=>r.map(z=>q.scale(z,spiderCXScalar.value))),cx);
});

test('coherent red-spider amplitudes including analytic exact zeros over all exposed phases',async()=>{
 const {lab}=await import('./zx-calculus.ts');
 for(const start of ['0','1','+','+i'])for(const a of [0,45,90,180])for(const b of [0,45,90,180]){
  const input=g.ket(start),out=lab.run({start,a:String(a),b:String(b),rule:'Red fusion'});
  for(const [index,angle] of [[1,a],[2,a+b],[4,a+b]]){
   const t=angle*Math.PI/180,w=q.c(Math.cos(t),Math.sin(t)),plus=q.scale(q.add(input[0],input[1]),.5),minus=q.scale(q.mul(w,q.sub(input[0],input[1])),.5);
   const expected=[q.add(plus,minus),q.sub(plus,minus)];
   state(out[index].state!,expected);
   if(start==='0'||start==='1'){
    if(angle%360===0||angle%360===180)assert.equal(q.abs2(out[index].state![(Number(start)^(angle%360===180?0:1))]),0);
   }else if(start==='+i'&&(angle%360===90||angle%360===270))assert.equal(q.abs2(out[index].state![angle%360===90?1:0]),0);
  }
 }
});

// Spiders written out from their definition, independent of the lab.
const zs=(m:number,n:number,t=0):q.Matrix=>Array.from({length:2**n},(_,i)=>Array.from({length:2**m},(_,j)=>q.add(q.c(+(i===0&&j===0)),q.scale(q.c(Math.cos(t),Math.sin(t)),+(i===2**n-1&&j===2**m-1)))));
const all1=(m:q.Matrix,k:number)=>Array.from({length:k}).reduce<q.Matrix>(a=>q.kron(a,m),[[q.c(1)]]);
const xs=(m:number,n:number,t=0)=>q.matMul(all1(q.H,n),q.matMul(zs(m,n,t),all1(q.H,m)));
const times=(m:q.Matrix,k:number|q.C)=>m.map(r=>r.map(z=>typeof k==='number'?q.scale(z,k):q.mul(z,k)));
test('fusion, π rule, bialgebra, Hopf and leg bending hold with the scalars the page prints',()=>{
 for(const s of [zs,xs])for(const a of [0,.4,2])for(const b of [.7,Math.PI])for(const j of [1,2])
  matrix(q.matMul(q.kron(q.I,s(j+1,1,b)),q.kron(s(1,1+j,a),q.I)),s(2,2,a+b));
 for(const a of [0,.4,2,Math.PI])for(const m of [1,2])for(const n of [1,2])
  matrix(q.matMul(all1(q.X,n),zs(m,n,a)),times(q.matMul(zs(m,n,-a),all1(q.X,m)),q.c(Math.cos(a),Math.sin(a))));
 matrix(xs(1,1,Math.PI),q.X);
 matrix(q.matMul(zs(1,2),xs(2,1)),times(q.matMul(q.kron(xs(2,1),xs(2,1)),q.matMul(q.kron(q.kron(q.I,g.SWAP),q.I),q.kron(zs(1,2),zs(1,2)))),Math.SQRT2));
 matrix(q.matMul(xs(2,1),zs(1,2)),times(q.matMul(xs(0,1),zs(1,0)),.5));
 matrix(q.matMul(q.kron(zs(2,0),q.I),q.kron(q.I,zs(0,2))),q.I);
 matrix(times(q.matMul(q.kron(q.I,xs(2,1)),q.kron(zs(1,2),q.I)),Math.SQRT2),g.control(q.X));
});

test('the page text names both drawings and the difference for every setting',()=>{
 const same=(n:string)=>' Both drawings give the same map for every '+n+'-qubit input. Largest difference between matrix entries: 0, up to computer rounding below 10⁻¹².';
 const sum:Record<string,string>={'0 0':'0','0 45':'45','0 90':'90','0 180':'180','45 45':'90','45 90':'135','45 180':'225','90 90':'180','90 180':'270','180 180':'0'};
 for(const a of ['0','45','90','180'])for(const b of ['0','45','90','180']){
  const t=sum[+a<+b?a+' '+b:b+' '+a];
  for(const [rule,k] of [['Green fusion','Z'],['Red fusion','X']]){
   assert.equal(rewriteText(rule,a,b,false),'Original: two '+k+' spiders at '+a+'° and '+b+'°, joined by one wire.'+same('one'));
   assert.equal(rewriteText(rule,a,b,true),'Rewritten: one '+k+' spider at '+t+'°'+(t==='0'?', the same as a plain wire,':'')+' replaces the two. Angles add modulo 360°.'+same('one'));
  }
  assert.equal(rewriteText('H changes color',a,b,false),'Original: a Z spider at '+a+'° with an H on each side.'+same('one'));
  assert.equal(rewriteText('H changes color',a,b,true),'Rewritten: one X spider at '+a+'° replaces all three.'+same('one'));
  assert.equal(rewriteText('CNOT as spiders',a,b,false),'Original: the Z copy joined to the X merge is CNOT/√2, so the scalar √2 in front makes it CNOT.'+same('two'));
  assert.equal(rewriteText('CNOT as spiders',a,b,true),'Rewritten: CNOT equals the Z copy and X merge, multiplied by √2.'+same('two'));
  assert.equal(rewriteText('Fuse through CNOT',a,b,false),'Original: a Z spider at '+a+'° before the CNOT and one at '+b+'° after it, both on the control. The scalar √2 belongs to the CNOT.'+same('two'));
  assert.equal(rewriteText('Fuse through CNOT',a,b,true),'Rewritten: both phases are now in the Z spider of the CNOT, at '+t+'°. The scalar √2 stays.'+same('two'));
 }
});

test('each rule compares its own two drawings: names, states and the gap row',async()=>{
 const {lab}=await import('./zx-calculus.ts'),d=(x:string)=>+x*Math.PI/180;
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.label).join()]),[['rule','Rewrite','Green fusion,Red fusion,H changes color,CNOT as spiders,Fuse through CNOT'],['a','Phase α (degrees)','45,90,180,0'],['b','Phase β (degrees)','90,45,180,0'],['start','Input','+,0,1,+i']]);
 for(const start of ['+','0','1','+i'])for(const a of ['0','45','90','180'])for(const b of ['0','45','90','180']){
  const v=g.ket(start),two=q.tensor(v,g.ket('0')),cx=g.control(q.X),on=(m:q.Matrix)=>q.kron(m,q.I),t=+a+ +b;
  const want:Record<string,[string[],q.State,string[],q.State]>={
   'Green fusion':[['Start state','Z spider '+a+'° on q0','Z spider '+b+'° on q0'],q.matVec(zs(1,1,d(a)+d(b)),v),['Start state','Z spider '+t+'° on q0'],q.matVec(zs(1,1,d(a)+d(b)),v)],
   'Red fusion':[['Start state','X spider '+a+'° on q0','X spider '+b+'° on q0'],q.matVec(xs(1,1,d(a)+d(b)),v),['Start state','X spider '+t+'° on q0'],q.matVec(xs(1,1,d(a)+d(b)),v)],
   'H changes color':[['Start state','H on q0','Z spider '+a+'° on q0','H on q0'],q.matVec(xs(1,1,d(a)),v),['Start state','X spider '+a+'° on q0'],q.matVec(xs(1,1,d(a)),v)],
   'Fuse through CNOT':[['Start state','Z spider '+a+'° on q0','CNOT on q0, q1','Z spider '+b+'° on q0'],q.matVec(on(zs(1,1,d(a)+d(b))),q.matVec(cx,two)),['Start state','Fused Z-copy / X-merge Z spider '+t+'° on q0, q1'],q.matVec(on(zs(1,1,d(a)+d(b))),q.matVec(cx,two))]};
  for(const [rule,[lt,ls,rt,rs]] of Object.entries(want)){
   const out=lab.run({rule,a,b,start});
   assert.deepEqual(out.map(s=>s.title),[...lt,...rt.map(x=>'Rewrite: '+x),'Equality check']);
   state(out[lt.length-1].state!,ls);state(out.at(-2)!.state!,rs);
   assert.equal(out.at(-1)!.start,'|'+start+(rule==='Fuse through CNOT'?'⟩ |0⟩':'⟩'));
   assert.equal(out.at(-1)!.rows![0].label,rule==='Fuse through CNOT'?'Matrix gap':'Maximum matrix entry gap');
  }
  const net=lab.run({rule:'CNOT as spiders',a,b,start});
  assert.deepEqual(net.map(s=>s.title),['Start state','Normalized Z-copy / X-merge on q0, q1']);
  state(net[1].state!,q.matVec(cx,two));assert.equal(net[1].rows!.at(-1)!.label,'Matrix gap to independent CNOT');
 }
});

test('a real difference is printed as a number, rounding noise is not',()=>{
 assert.equal(gapText(0),'0, up to computer rounding below 10⁻¹²');assert.equal(gapText(4.44e-16),gapText(0));
 assert.equal(gapText(1e-12),'≈ 1e-12');assert.equal(gapText(1-Math.SQRT1_2),'≈ 0.292893');
});

// Two turns by 180° make a full turn: Z Z = I.
test('Guess: two 180° spiders fuse to a plain wire',async()=>{
 const {guess}=await import('./zx-calculus.ts');matrix(q.matMul(q.Z,q.Z),q.I);
 assert.deepEqual(guess,{question:'Two Z spiders, both at 180° and each with one input and one output, are joined by one ordinary wire. What do they fuse to?',
  choices:['A Z spider at 180°','A Z spider at 90°','A plain wire','Nothing: the two cancel to the number 0'],answer:2,
  why:'Set Diagram to Z fusion, Phase α and Phase β to 180, then press Rewrite diagram. The angles add to 360°, a full turn, which is 0°. A Z spider at 0° with one input and one output is a plain wire. In gates: Z twice is the identity.'});
});
