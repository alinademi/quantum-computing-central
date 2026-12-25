import assert from 'node:assert/strict';
import test from 'node:test';
import { c, add, expi, mul, matMul, dagger, I, X, Z, type Matrix } from '../quantum.ts';
import { g, multiply, type GMatrix } from './conjugate-transpose.ts';
import { parseSpectralMatrix, toNumeric, matrixGap, checkErrorText, spectralTolerance } from './spectral-theorem.ts';
import { defaults, runMathLab } from './math-lab.ts';
import { guess, matrixFunction, timeEvolution, pauliXExponential, mathLab } from './matrix-functions.ts';

const get=(a:string)=>parseSpectralMatrix(a);
// Independent coordinate oracles, not the spectral implementation's helpers.
const gap=(a:Matrix,b:Matrix)=>{
  assert.equal(a.length,b.length);
  return Math.max(...a.flatMap((row,i)=>{
    assert.equal(row.length,b[i].length);
    return row.map((z,j)=>Math.hypot(z.re-b[i][j].re,z.im-b[i][j].im));
  }));
};
const close=(a:Matrix,b:Matrix)=>assert.ok(gap(a,b)<=spectralTolerance,JSON.stringify({a,b}));
const matrixSum=(a:Matrix,b:Matrix):Matrix=>a.map((r,i)=>r.map((z,j)=>add(z,b[i][j])));
const scaleMatrix=(s:ReturnType<typeof c>,a:Matrix):Matrix=>a.map(r=>r.map(z=>c(s.re*z.re-s.im*z.im,s.re*z.im+s.im*z.re)));
const x=get('0 1;1 0');
function seriesExp(a:Matrix):Matrix{
  // Independent construction: sum 90 terms of the convergent matrix exponential series.
  let term=I,sum=I;
  for(let k=1;k<=90;k++){
    term=scaleMatrix(c(1/k),matMul(term,a));
    sum=matrixSum(sum,term);
  }
  return sum;
}

test('worked examples and myth: f(±1)=1 for squares; full exponential is not entrywise',()=>{
  close(matrixFunction(x,z=>mul(z,z)),I);
  const theta=Math.PI/2;
  const result=pauliXExponential(theta);
  close(result,scaleMatrix(c(0,1),X));
  close(matrixFunction(x,z=>expi(theta*z.re)),result);
  close(timeEvolution(x,theta),scaleMatrix(c(0,-1),X));
  const entrywise=X.map(row=>row.map(z=>expi(theta*z.re)));
  assert.ok(Math.abs(gap(result,entrywise)-1)<spectralTolerance);
  assert.ok(Math.abs(result[0][0].re)<1e-8&&Math.abs(result[1][1].re)<1e-8);
  close(timeEvolution(x,0),I);
});
test('high-magnitude complex Hermitian evolution has independent closed form',()=>{
  // H=20I-100Y; at t=pi/200, exp(-itH)=exp(-i*pi/10)iY.
  const p=c(0.9510565162951536,-0.3090169943749474);
  close(timeEvolution(get('20 100i;-100i 20'),Math.PI/200),[[c(0),p],[c(-p.re,-p.im),c(0)]]);
});

test('random normal matrix polynomials agree with direct multiplication',()=>{
  let seed=1174;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%13-6);};
  for(let k=0;k<100;k++){
    const a=r(),d=r(),b=r(),im=r();
    const h:GMatrix=[[g(a),g(b,im)],[g(b,-im),g(d)]];
    const normal=h.map(row=>row.map(z=>g(2n*z.re-3n*z.im,3n*z.re+2n*z.im)));
    for(const A of [h,normal]){
      const m=toNumeric(A),square=matMul(m,m);
      close(matrixFunction(A,z=>mul(z,z)),square);
    }
  }
});

test('time evolution agrees with independent power series, composes and is unitary',()=>{
  let seed=214;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%7-3);};
  for(let k=0;k<50;k++){
    const a=r(),d=r(),b=r(),im=r(),H:GMatrix=[[g(a),g(b,im)],[g(b,-im),g(d)]];
    const t=Number(r())/2, s=Number(r())/2, u=timeEvolution(H,t);
    close(u,seriesExp(scaleMatrix(c(0,-t),toNumeric(H))));
    close(matMul(dagger(u),u),I);
    close(matMul(timeEvolution(H,s),u),timeEvolution(H,s+t));
  }
  for(const t of [-10,-Math.PI,0,Math.PI,10]){
    close(pauliXExponential(t),matrixFunction(x,z=>expi(t*z.re)));
    close(timeEvolution(x,t),pauliXExponential(-t));
  }
  // Repeated eigenvalue at a scalar Hamiltonian and large permitted inputs.
  for(const t of [-10,0,10]){
    close(timeEvolution(get('100 0;0 100'),t),scaleMatrix(expi(-100*t),I));
    const H=get('100 100-100i;100+100i -100'), u=timeEvolution(H,t);
    close(matMul(dagger(u),u),I);
  }
});

test('hypotheses matter: defective matrix, non-Hermitian H, and a varying H',()=>{
  const j=get('0 1;0 0'), J=toNumeric(j);
  close(matMul(J,J),scaleMatrix(c(0),I));
  close(seriesExp(J),matrixSum(I,J)); // Replacing the sole eigenvalue 0 by 1 is not enough.
  assert.throws(()=>matrixFunction(j,z=>z),/normal matrix/);
  const nonHermitian=get('i 0;0 i');
  assert.throws(()=>timeEvolution(nonHermitian,1),/conjugate transpose/);
  close(seriesExp(scaleMatrix(c(0,-1),toNumeric(nonHermitian))),scaleMatrix(c(Math.E),I));
  assert.ok(gap(seriesExp(scaleMatrix(c(0,-1),toNumeric(nonHermitian))),I)>1);
  // H=X first, then H=Z. Both intervals last π/2, so the later operator multiplies on the left.
  const z=get('1 0;0 -1'), duration=Math.PI/2;
  const actual=matMul(timeEvolution(z,duration),timeEvolution(x,duration));
  close(actual,scaleMatrix(c(-1),matMul(Z,X)));
  close(timeEvolution(z,Math.PI),scaleMatrix(c(-1),I));
  assert.ok(gap(actual,timeEvolution(z,Math.PI))>spectralTolerance);
});

test('singular inverses and branch choices: two square roots and two logarithms of -1',()=>{
  const a=get('-1 0;0 -1');
  const u=matrixFunction(a,()=>c(0,1)),v=matrixFunction(a,()=>c(0,-1));
  close(matMul(u,u),toNumeric(a)); close(matMul(v,v),toNumeric(a));
  assert.ok(gap(u,v)>spectralTolerance);
  for(const angle of [Math.PI,-Math.PI])close(seriesExp(scaleMatrix(c(0,angle),I)),toNumeric(a));
  const zero=get('0 0;0 0');
  assert.throws(()=>matrixFunction(zero,z=>{
    if(z.re===0&&z.im===0)throw new Error('Reciprocal undefined at zero.');
    return c(1/z.re);
  }),/undefined/);
});

test('lab uses independent power and exponential paths; rejects invalid inputs',()=>{
  const rows=mathLab.run({h:'0 1;1 0',t:'0'});
  assert.equal(rows.find(r=>r.label==='H² via matrix multiplication (exact)')?.value,'[1, 0] [0, 1]');
  assert.equal(rows.find(r=>r.label==='e^(−iHt) via eigenvalues (approx.)')?.value,'[1, 0] [0, 1]');
  assert.equal(rows.find(r=>r.label==='e^(itX) via eigenvalues (approx.)')?.value,'[1, 0] [0, 1]');
  for (const r of rows.filter(r=>r.label.startsWith('max |'))) assert.match(r.value,/Yes\)$/);
  assert.equal(rows.filter(r=>r.label.startsWith('max |')).length,3);
  const nontrivial=mathLab.run({h:'2 i; -i 3',t:'1.234'}).filter(r=>r.label.startsWith('max |'));
  assert.equal(nontrivial.length,3);
  for(const r of nontrivial){assert.match(r.value,/Yes\)$/);assert.match(r.value,/^(?:0|(?:≈ )?[0-9.]+ × 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+) \(≤ 10⁻⁸: Yes\)$/);}
  for(const t of ['','11','nan','1e100','Infinity']) assert.throws(()=>mathLab.run({h:'0 1;1 0',t}));
  for(const t of ['10.00000000000000001','-10.00000000000000001'])
    assert.throws(()=>mathLab.run({h:'0 1;1 0',t}),/between/);
  for(const t of ['10.00000000000000000','-10.00000000000000000'])
    assert.doesNotThrow(()=>mathLab.run({h:'0 1;1 0',t}));
  assert.deepEqual(mathLab.run({h:'0 1;1 0',t:'−1'}),mathLab.run({h:'0 1;1 0',t:'-1'}));
  assert.throws(()=>mathLab.run({h:'1 1;0 1',t:'0'}),/Hermitian|conjugate transpose/);
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "[1, 0] [0, 1]");
});

test('Given a tiny time, then small parts show as plain decimals, not in e notation',()=>{
  // cos(1e-7) rounds to 1 and sin(1e-7) to 1e-7 at nine places; 99 times that is 0.0000099.
  const value=(h:string,label:string)=>runMathLab(mathLab,{h,t:'0.0000001'}).find(r=>r.label.startsWith(label))!.value;
  assert.equal(value('99 0; 0 -1','e^(−iHt)'),'[1 - 0.0000099i, 0] [0, 1 + 0.0000001i]');
  assert.equal(value('0 1; 1 0','cos(t)I'),'[1, 0.0000001i] [0.0000001i, 1]');
});

test('lab shows the hand-worked square on both paths',()=>{
  const shown=Object.fromEntries(mathLab.run({h:'1 2;2 1',t:'1'}).map(r=>[r.label,r.value]));
  for(const [label,value] of Object.entries({'H² via eigenvalues (approx.)':'[5, 4] [4, 5]','H² via matrix multiplication (exact)':'[5, 4] [4, 5]'}))assert.equal(shown[label],value,label);
});

test('the three printed checks are the computed ones',()=>{
  const text='100 100;100 100',h=parseSpectralMatrix(text),u=timeEvolution(h,10),x=parseSpectralMatrix('0 1;1 0');
  const h2='99 37;37 5',a=parseSpectralMatrix(h2);
  const unitary=matrixGap(matMul(dagger(u),u),I),square=matrixGap(matrixFunction(a,z=>mul(z,z)),toNumeric(multiply(a,a)));
  assert.ok(unitary>0&&square>0,'choose inputs with rounding errors');
  const shown=(h:string,t:string,label:string)=>mathLab.run({h,t}).find(r=>r.label===label)!.value;
  assert.equal(shown(text,'10','max |U†U − I|'),checkErrorText(unitary));
  assert.equal(shown(h2,'1','max |spectral H² − exact H²|'),checkErrorText(square));
  for(const t of [1,2,0.7,10])
    assert.equal(shown(text,String(t),'max |spectral exp − cosine-sine exp|'),checkErrorText(matrixGap(matrixFunction(x,z=>expi(t*z.re)),pauliXExponential(t))));
});

test('each wrong input gets its own message',()=>{
  assert.throws(()=>matrixFunction(parseSpectralMatrix('0 1;0 0'),z=>z),{name:'InputError',message:'This spectral calculation requires a normal matrix (AA† = A†A).'});
  for(const h of ['0 1;0 0','i 0;0 1'])
    assert.throws(()=>mathLab.run({h,t:'1'}),{name:'InputError',message:'For this time evolution, H must equal its conjugate transpose.'});
  for(const t of [NaN,Infinity,10.5,-10.5])
    assert.throws(()=>timeEvolution(parseSpectralMatrix('0 1;1 0'),t),{name:'InputError',message:'Enter a time between -10 and 10.'});
  assert.throws(()=>pauliXExponential(NaN),{name:'InputError',message:'The angle must be finite.'});
  assert.throws(()=>mathLab.run({h:'5',t:'1'}),{name:'InputError',message:'Hermitian matrix H: enter a 2 by 2 matrix.'});
  assert.throws(()=>mathLab.run({h:'0 1;1 0',t:'11'}),{name:'InputError',message:'Time: enter a decimal between -10 and 10.'});
  assert.throws(()=>mathLab.run({h:'0 1;1 0',t:'x'}),{name:'InputError',message:'Time: enter a decimal number of at most 24 characters.'});
});

test('every row of an uneven complex example matches a separate calculation',()=>{
  // Values from a separate Python program that builds them from H = I/2 + K, K² = 17/4 I, so e^(−iKt) = cos(wt)I − i sin(wt)K/w with w = √17/2.
  assert.deepEqual(mathLab.run({h:'2 1-i;1+i -1',t:'0.7'}).slice(0,5).map(r=>[r.label,r.value]),[
    ['H² via eigenvalues (approx.)','[6, 1 - i] [1 + i, 3]'],
    ['H² via matrix multiplication (exact)','[6, 1-i] [1+i, 3]'],
    ['e^(−iHt) via eigenvalues (approx.)','[-0.127822127 - 0.72160015i, -0.616927204 - 0.28697657i] [0.28697657 - 0.616927204i, 0.367103824 + 0.634255512i]'],
    ['e^(itX) via eigenvalues (approx.)','[0.764842187, 0.644217687i] [0.644217687i, 0.764842187]'],
    ['cos(t)I + i sin(t)X (approx.)','[0.764842187, 0.644217687i] [0.644217687i, 0.764842187]'],
  ]);
});

test('the limits named in the hints are the real ones',()=>{
  const hint=(key:string)=>mathLab.controls.find(x=>x.key===key)!.hint??'';
  const run=(input:Record<string,string>)=>mathLab.run({...defaults(mathLab),...input});
  assert.ok(hint('h').includes('between -100 and 100'));
  assert.ok(hint('t').includes('between -10 and 10 (up to 24 characters)'));
  for(const input of [{h:'100 100i;-100i -100'},{t:'10'},{t:'-10'},{t:'1.'+'0'.repeat(22)}] as Record<string,string>[])assert.ok(run(input).length>0,JSON.stringify(input));
  for(const input of [{h:'101 0;0 0'},{h:'0 101i;-101i 0'},{t:'10.1'},{t:'-10.1'},{t:'1.'+'0'.repeat(23)}] as Record<string,string>[])assert.throws(()=>run(input),{name:'InputError'},JSON.stringify(input));
});
