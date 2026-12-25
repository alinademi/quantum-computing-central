import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { type GMatrix, g, multiply, parseGaussianMatrix as M } from './conjugate-transpose.ts';
import { guess, commutators, equalMatrices, isEigenvector, mathLab } from './commutators.ts';
import { defaults, runMathLab } from './math-lab.ts';

const X=M('0 1;1 0'), Y=M('0 -i;i 0'), Z=M('1 0;0 -1'), I=M('1 0;0 1'), O=M('0 0;0 0');
const scale=(m:GMatrix,r:bigint,im=0n):GMatrix=>m.map(row=>row.map(z=>g(r*z.re-im*z.im,r*z.im+im*z.re)));
const asQ=(m:GMatrix)=>m.map(r=>r.map(z=>q.c(Number(z.re),Number(z.im))));
const asG=(m:q.Matrix)=>m.map(r=>r.map(z=>g(BigInt(z.re),BigInt(z.im))));

test('explicit Pauli example: XZ and ZX act with different signs, plus and minus',()=>{
  const r=commutators(X,Z), v=M('1;0');
  assert.deepEqual(r.ab,M('0 -1;1 0'));
  assert.deepEqual(r.ba,M('0 1;-1 0'));
  assert.deepEqual(multiply(r.ab,v),M('0;1'));
  assert.deepEqual(multiply(r.ba,v),M('0;-1'));
  assert.deepEqual(multiply(r.commutator,v),M('0;2'));
  assert.deepEqual(r.commutator,M('0 -2;2 0'));
  assert.deepEqual(r.anticommutator,O);
  assert.equal(r.commute,false);
  assert.equal(r.anticommute,true);
});

test('complete Pauli rules, both orders and identity',()=>{
  for(const [a,b,c] of [[X,Y,Z],[Y,Z,X],[Z,X,Y]]){
    const r=commutators(a,b),rev=commutators(b,a);
    assert.deepEqual(r.ab,scale(c,0n,1n));
    assert.deepEqual(r.ba,scale(c,0n,-1n));
    assert.deepEqual(r.commutator,scale(c,0n,2n));
    assert.deepEqual(rev.commutator,scale(c,0n,-2n));
    assert.deepEqual(r.anticommutator,O);
  }
  for(const a of [I,X,Y,Z]){
    const r=commutators(a,a);
    assert.deepEqual(r.ab,I);
    assert.deepEqual(r.commutator,O);
    assert.deepEqual(r.anticommutator,scale(I,2n));
    assert.deepEqual(commutators(a,I).commutator,O);
    assert.deepEqual(commutators(a,I).anticommutator,scale(a,2n));
  }
});

test('shared eigenvectors vs complete basis; counterexamples for both hypotheses',()=>{
  const e0=M('1;0'), e1=M('0;1'), plus=M('1;1'),minus=M('1;-1');
  assert.equal(isEigenvector(Z,e0),true);
  assert.equal(isEigenvector(Z,e1),true);
  assert.equal(isEigenvector(X,e0),false);
  assert.equal(isEigenvector(X,e1),false);
  assert.equal(commutators(I,X).commute,true);
  assert.equal(commutators(I,X).bothHermitian,true);
  for(const v of [plus,minus]) {
    assert.equal(isEigenvector(I,v),true);
    assert.equal(isEigenvector(X,v),true);
  }
  assert.equal(multiply(X,plus)[0][0].re,1n);
  assert.equal(multiply(X,minus)[0][0].re,-1n);
  // Repeated eigenvalues of I do not make every chosen eigenvector an X eigenvector.
  assert.equal(isEigenvector(I,e0),true);
  const N=M('0 1;0 0');
  assert.equal(commutators(I,N).commute,true);
  assert.equal(commutators(I,N).bothHermitian,false);
  // N^2 = 0 implies its sole eigenvalue is 0; kernel has dimension 1.
  assert.deepEqual(multiply(N,N),O);
  assert.deepEqual(multiply(N,e0),M('0;0'));
  assert.deepEqual(multiply(N,e1),e0);
  assert.equal(isEigenvector(N,e0),true);
  assert.equal(isEigenvector(N,e1),false);
  // Noncommuting Hermitian pair, but common eigenvector in dimension 3.
  const A=M('0 0 0;0 0 1;0 1 0'),B=M('0 0 0;0 1 0;0 0 -1'),v=M('1;0;0');
  const p=commutators(A,B);
  assert.equal(p.bothHermitian,true);
  assert.equal(p.commute,false);
  assert.equal(isEigenvector(A,v) && isEigenvector(B,v),true);
});

test('independent quantum.ts products on seeded mixed complex entries',()=>{
  const rand=q.rng(77);
  const random=()=>Array.from({length:3},()=>Array.from({length:3},()=>g(BigInt(Math.floor(rand()*7)-3),BigInt(Math.floor(rand()*7)-3))));
  for(let k=0;k<80;k++){
    const a=random(),b=random(),r=commutators(a,b),ab=q.matMul(asQ(a),asQ(b)),ba=q.matMul(asQ(b),asQ(a));
    assert.deepEqual(r.ab,asG(ab));
    assert.deepEqual(r.ba,asG(ba));
    assert.deepEqual(r.commutator,asG(ab.map((row,i)=>row.map((z,j)=>q.sub(z,ba[i][j])))));
    assert.deepEqual(r.anticommutator,asG(ab.map((row,i)=>row.map((z,j)=>q.add(z,ba[i][j])))));
  }
});

test('lab defaults, exact large entries, invalid shapes and zero vector',()=>{
  const r=runMathLab(mathLab,defaults(mathLab));
  assert.equal(r.find(x=>x.label.startsWith('Common eigenbasis'))?.value,'No complete common eigenbasis.');
  assert.equal(commutators(M('1000 0;0 1000'),M('1000 0;0 1000')).ab[0][0].re,1_000_000n);
  assert.throws(()=>commutators(M('1 2'),X),/square/);
  assert.throws(()=>commutators(X,M('1')),/same size/);
  assert.throws(()=>isEigenvector(X,M('0;0')),/zero vector/);
  assert.throws(()=>isEigenvector(X,M('1')),/column vector/);
  assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),a:'bad'}));
});

test('complex eigenvector checks use both real and imaginary coordinates',()=>{
  const y=M('0 -i;i 0');
  assert.equal(isEigenvector(y,M('1;i')),true);
  assert.equal(isEigenvector(y,M('1;-i')),true);
  assert.equal(isEigenvector(y,M('1;1')),false);
  assert.equal(isEigenvector(M('2+i 0;0 2+i'),M('1;1-i')),true);
  assert.equal(isEigenvector(M('0 0;0 1'),M('1;0')),true);
  const p=commutators(M('1 0;0 0'),M('0 0;0 1'));
  assert.deepEqual(p.commutator,M('0 0;0 0'));
  assert.deepEqual(p.anticommutator,M('0 0;0 0'));
});
test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "No");
});

test('lab shows the hand-worked rows for X and Z, and for a shared eigenvector',()=>{
  const shown=Object.fromEntries(mathLab.run({a:'0 1;1 0',b:'1 0;0 -1',v:'1;0'}).map(r=>[r.label,r.value]));
  for(const [label,value] of Object.entries({'AB':'[0, -1] [1, 0]','BA':'[0, 1] [-1, 0]','Commutator [A,B] = AB − BA':'[0, -2] [2, 0]','Anticommutator {A,B} = AB + BA':'[0, 0] [0, 0]',
    'Commute?':'No','Anticommute?':'Yes','v a common eigenvector?':'No'}))assert.equal(shown[label],value,label);
  const both=Object.fromEntries(mathLab.run({a:'0 1;1 0',b:'2 1;1 2',v:'1;1'}).map(r=>[r.label,r.value]));
  assert.equal(both['Commute?'],'Yes');assert.equal(both['Anticommute?'],'No');
  assert.match(both['v a common eigenvector?'],/^Yes/);
});

test('lab prints each answer about a shared basis and a shared eigenvector',()=>{
  const answer=(a:string,b:string,v:string,label:string)=>mathLab.run({a,b,v}).find(r=>r.label===label)!.value;
  const basis=(a:string,b:string)=>answer(a,b,'1;0','Common eigenbasis?');
  const yes='Yes, a common orthonormal eigenbasis exists.',unknown='They commute, but that alone does not prove an eigenbasis exists.';
  assert.equal(basis('1 0;0 1','0 1;1 0'),yes);
  // The myth of the lesson: I commutes with N, but N has no eigenbasis. Either order.
  assert.equal(basis('1 0;0 1','0 1;0 0'),unknown);
  assert.equal(basis('0 1;0 0','1 0;0 1'),unknown);
  assert.equal(basis('0 1;1 0','1 0;0 -1'),'No complete common eigenbasis.');
  // (1, 0) is an eigenvector of Z only, whichever input holds Z.
  assert.equal(answer('1 0;0 -1','0 1;1 0','1;0','v a common eigenvector?'),'No');
  assert.equal(answer('0 1;1 0','1 0;0 -1','1;0','v a common eigenvector?'),'No');
  assert.equal(answer('1 0;0 1','0 1;1 0','1;1','v a common eigenvector?'),'Yes');
});

test('each wrong shape gets its own message',()=>{
  const sizes={name:'InputError',message:'A and B must be square matrices of the same size.'};
  for(const [a,b] of [['1 2 3;4 5 6','1 0;0 1'],['1 0;0 1','1 2 3;4 5 6'],['1 0;0 1','1'],['1 2','1 2']])assert.throws(()=>mathLab.run({a,b,v:'1;0'}),sizes,a+' and '+b);
  assert.throws(()=>commutators([],[]),sizes);
  const entries={name:'InputError',message:'Enter a column vector with as many entries as the matrix has rows.'};
  assert.throws(()=>mathLab.run({a:'1 0;0 1',b:'1 0;0 1',v:'1;0;0'}),entries);
  assert.throws(()=>isEigenvector(M('1 2 3;4 5 6'),M('1;0')),entries);
  assert.throws(()=>isEigenvector(X,M('1 0;0 1')),entries);
  assert.throws(()=>mathLab.run({a:'1 0;0 1',b:'1 0;0 1',v:'0;0'}),{name:'InputError',message:'The zero vector is not an eigenvector.'});
  for(const [key,start] of [['a','Matrix A, row 1'],['b','Matrix B, row 1'],['v','Vector v, row 1']])
    assert.throws(()=>mathLab.run({...defaults(mathLab),[key]:'x'}),(e:Error)=>e.message.startsWith(start));
  assert.ok(!equalMatrices(M('1'),M('1;0'))&&!equalMatrices(M('1'),M('1 0'))&&equalMatrices(X,X));
});

test('every row of an uneven complex example matches a separate calculation',()=>{
  // Values from a separate Python program that builds them from the entries.
  assert.deepEqual(mathLab.run({a:'1 2+i;i 3',b:'2 1;1-i -1',v:'1;0'}).slice(0,8).map(r=>[r.label,r.value]),[
    ['AB','[5-i, -1-i] [3-i, -3+i]'],
    ['BA','[2+i, 7+2i] [1-2i, -i]'],
    ['Commutator [A,B] = AB − BA','[3-2i, -8-3i] [2+i, -3+2i]'],
    ['Anticommutator {A,B} = AB + BA','[7, 6+i] [4-3i, -3]'],
    ['Commute?','No'],
    ['Anticommute?','No'],
    ['v a common eigenvector?','No'],
    ['Common eigenbasis?','No complete common eigenbasis.'],
  ]);
  // By hand: this matrix sends (0, 1, 0) to (0, 0, 1), and (0, 1, 1) to itself. The first entry of v is 0.
  const swap='0 0 0;0 0 1;0 1 0',shared=(v:string)=>mathLab.run({a:swap,b:swap,v}).find(r=>r.label==='v a common eigenvector?')!.value;
  assert.equal(shared('0;1;0'),'No');
  assert.equal(shared('0;1;1'),'Yes');
});

test('the limits named in the hints are the real ones',()=>{
  const hint=(key:string)=>mathLab.controls.find(x=>x.key===key)!.hint??'';
  const run=(input:Record<string,string>)=>mathLab.run({...defaults(mathLab),...input});
  assert.ok(hint('a').includes('Up to 3 by 3'));
  assert.ok(hint('b').includes('from -1000 to 1000'));
  assert.ok(hint('v').includes('Must be nonzero'));
  for(const input of [{b:'1000 -1000;1000i -1000i'},{a:'1 0 0;0 1 0;0 0 1',b:'1 0 0;0 1 0;0 0 1',v:'1;0;0'}] as Record<string,string>[])assert.ok(run(input).length>0,JSON.stringify(input));
  for(const input of [{b:'1001 0;0 0'},{b:'0 0;0 -1001i'},{a:'1 0 0 0;0 1 0 0;0 0 1 0;0 0 0 1'},{v:'0;0'}] as Record<string,string>[])assert.throws(()=>run(input),{name:'InputError'},JSON.stringify(input));
});
