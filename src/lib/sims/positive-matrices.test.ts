import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults } from './math-lab.ts';
import { g, gadd, gmul, adjoint, multiply, type GMatrix } from './conjugate-transpose.ts';
import { parseSpectralMatrix, spectralDecomposition, spectralTolerance, matrixGap, toNumeric, checkErrorText } from './spectral-theorem.ts';
import { matMul, dagger } from '../quantum.ts';
import { guess, positiveStatus, quadraticForm, complement, isEffect, mathLab } from './positive-matrices.ts';

const get=(s:string)=>parseSpectralMatrix(s);
test('text examples: negative entries can be PSD; positive entries can hide a negative direction',()=>{
  const a=get('1 -1;-1 1'), b=get('1 2;2 1'), identity=get('1 0;0 1');
  assert.equal(positiveStatus(a).psd,true); assert.equal(positiveStatus(a).pd,false);
  const specA=spectralDecomposition(a)!;
  assert.equal(specA.d[0][0].re,2); assert.equal(specA.d[1][1].re,0);
  assert.equal(positiveStatus(b).psd,false);
  const specB=spectralDecomposition(b)!;
  assert.equal(specB.d[0][0].re,3); assert.equal(specB.d[1][1].re,-1);
  assert.deepEqual(quadraticForm(b,[g(1n),g(-1n)]),g(-2n));
  assert.equal(positiveStatus(identity).pd,true);
});

test('non-Hermitian counterexample and zero boundary',()=>{
  const a=get('0 1;0 0'),zero=get('0 0;0 0');
  assert.deepEqual(multiply(a,a),zero); // nonzero nilpotent: sole eigenvalue is zero.
  assert.equal(positiveStatus(a).hermitian,false);
  assert.equal(positiveStatus(a).psd,false);
  assert.deepEqual(quadraticForm(a,[g(1n),g(0n,1n)]),g(0n,1n));
  const skew=get('1 1;-1 1');
  assert.equal(positiveStatus(skew).hermitian,false);
  assert.deepEqual(quadraticForm(skew,[g(1n),g(0n,1n)]),g(2n,2n));
  for (let x=-3n;x<=3n;x++) for(let y=-3n;y<=3n;y++)
    assert.deepEqual(quadraticForm(skew,[g(x),g(y)]),g(x*x+y*y));
  assert.equal(positiveStatus(zero).psd,true);
  assert.equal(positiveStatus(zero).pd,false);
  assert.match(mathLab.run({a:'0 0;0 0',v:'1 0'}).find(x=>x.label.startsWith('Density matrix'))!.value,/nonzero/);
});

test('random Gram matrices are PSD and their quadratic forms equal squared norms independently',()=>{
  let seed=193;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%9-4);};
  const z=()=>g(r(),r());
  for(let k=0;k<100;k++){
    const b:GMatrix=[[z(),z()],[z(),z()]],v=[z(),z()],a=multiply(adjoint(b),b);
    assert.equal(positiveStatus(a).psd,true);
    const bv=multiply(b,v.map(x=>[x])).flat();
    const squared=bv.reduce((sum,x)=>sum+x.re*x.re+x.im*x.im,0n);
    assert.deepEqual(quadraticForm(a,v),g(squared));
  }
});

test('independent literal complex Gram and quadratic-form fixtures',()=>{
  const b=get('1+i 2-i;3 1-i'), gram=get('11 4-6i;4+6i 7');
  const v=[g(1n,1n),g(2n,-1n)];
  // Bv=(3-2i,4), so |Bv|²=9+4+16=29.
  assert.deepEqual(multiply(adjoint(b),b),gram);
  assert.deepEqual(quadraticForm(gram,v),g(29n));
  assert.equal(positiveStatus(gram).pd,true);
  const a=get('3 1+i;1-i 2');
  // Av=(6+4i,6-2i), so v†Av=24; determinant 6-2=4.
  assert.deepEqual(quadraticForm(a,v),g(24n));
  assert.equal(positiveStatus(a).determinant,4n);
  assert.equal(positiveStatus(a).psd,true);
});

test('exact minor test agrees with independent eigenvalue construction for random Hermitian matrices',()=>{
  let seed=913;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%13-6);};
  for(let k=0;k<100;k++){
    const a=r(),d=r(),b=r(),im=r(),h=[[g(a),g(b,im)],[g(b,-im),g(d)]];
    const s=spectralDecomposition(h)!.d;
    const smallest=Math.min(s[0][0].re,s[1][1].re);
    const status=positiveStatus(h);
    assert.equal(status.psd,smallest>=-spectralTolerance);
    assert.equal(status.pd,smallest>spectralTolerance);
  }
});

test('a real quadratic form requires Hermiticity: anti-Hermitian part identity',()=>{
  // 2K = (A-A†)/i is Hermitian, with v†(2K)v = 2 Im(v†Av).
  let seed=103;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%17-8);};
  const z=()=>g(r(),r());
  for(let k=0;k<50;k++){
    const a:GMatrix=[[z(),z()],[z(),z()]], ah=adjoint(a), v=[z(),z()];
    const twoK=a.map((row,i)=>row.map((x,j)=>gmul(g(0n,-1n),gadd(x,gmul(g(-1n),ah[i][j])))));
    assert.equal(positiveStatus(twoK).hermitian,true);
    assert.deepEqual(quadraticForm(twoK,v),g(2n*quadraticForm(a,v).im));
  }
});

test('density and measurement effects: trace one and a bound by identity are distinct requirements',()=>{
  const rho=get('1 0;0 0'), twoI=get('2 0;0 2');
  assert.equal(positiveStatus(rho).psd,true);
  assert.equal(rho[0][0].re+rho[1][1].re,1n);
  assert.equal(positiveStatus(twoI).psd,true);
  assert.equal(isEffect(twoI),false);
  const prod=multiply(rho,twoI);
  const trace=gadd(prod[0][0],prod[1][1]);
  assert.deepEqual(trace,g(2n)); // outside probability domain.
  assert.equal(isEffect(rho),true);
  assert.equal(positiveStatus(complement(rho)).psd,true);
  assert.equal(isEffect(get('0 0;0 0')),true);
  const result=mathLab.run({a:'1 -1;-1 1',v:'1 -1'});
  assert.match(result.find(r=>r.label==='max |U†AU − D|')!.value,/Yes\)$/);
  assert.equal(result.find(r=>r.label.startsWith('Density matrix'))!.value,'[1, -1] [-1, 1] / 2');
  assert.throws(()=>mathLab.run({a:'1 2 3',v:'1 0'}));
  assert.throws(()=>mathLab.run({a:'1 0;0 1',v:'1'}),/two entries/);
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "No");
});

test('lab shows hand-worked rows: a positive definite matrix, a projector and a matrix that is not Hermitian',()=>{
  const cases:[string,string,Record<string,string>][]=[
    ['2 i;-i 2','1 i',{'Hermitian?':'Yes','v†Av (exact)':'2','Positive semidefinite?':'Yes','Positive definite?':'Yes','Diagonal entries (exact)':'2, 2','Determinant (exact)':'3','Eigenvalues (approx.)':'3, 1',
      'Can A be one of two measurement effects?':'No: A and I − A must both be positive semidefinite.'}],
    ['1 0;0 0','0 1',{'v†Av (exact)':'0','Positive semidefinite?':'Yes','Positive definite?':'No','Determinant (exact)':'0','Eigenvalues (approx.)':'1, 0',
      'Can A be one of two measurement effects?':'Yes: A and I − A are both positive semidefinite.'}],
  ];
  for(const [a,v,rows] of cases){
    const shown=Object.fromEntries(mathLab.run({a,v}).map(r=>[r.label,r.value]));
    for(const [label,value] of Object.entries(rows))assert.equal(shown[label],value,a+' '+label);
  }
  assert.match(mathLab.run({a:'1 2;3 4',v:'1 1'}).find(r=>r.label==='Hermitian?')!.value,/^No/);
});

test('lab prints each answer of every yes or no row',()=>{
  const requires='Requires a nonzero positive semidefinite A.';
  const cases:[string,string,string,string,string,string][]=[
    // A, Hermitian, semidefinite, definite, density row, effect
    ['0 0;0 0','Yes','Yes','No',requires,'Yes'],['1 0;0 1','Yes','Yes','Yes','[1, 0] [0, 1] / 2','Yes'],
    ['1 -1;-1 1','Yes','Yes','No','[1, -1] [-1, 1] / 2','No'],['1 2;2 1','Yes','No','No',requires,'No'],
    ['-1 0;0 0','Yes','No','No',requires,'No'],['0 0;0 -1','Yes','No','No',requires,'No'],['-1 0;0 -1','Yes','No','No',requires,'No'],
  ];
  for(const [a,hermitian,psd,pd,density,effect] of cases){
    const shown=Object.fromEntries(mathLab.run({a,v:'1 0'}).map(r=>[r.label,r.value]));
    assert.deepEqual([shown['Hermitian?'],shown['Positive semidefinite?'],shown['Positive definite?'],shown['Density matrix A / trace(A)']],[hermitian,psd,pd,density],a);
    assert.equal(shown['Can A be one of two measurement effects?'],effect==='Yes'?'Yes: A and I − A are both positive semidefinite.':'No: A and I − A must both be positive semidefinite.',a);
  }
  // Not Hermitian: a triangle, a wrong sign of the imaginary part, and a complex diagonal entry in each place.
  for(const a of ['2 1;0 2','2 i;i 2','2+i 0;0 2','2 0;0 2+i']){
    const rows=mathLab.run({a,v:'1 0'});
    assert.deepEqual(rows.filter((_,j)=>j!==1).map(r=>r.value),['No: not positive semidefinite.','No','No'],a);
  }
});

test('each wrong input gets its own message, and the printed check is the computed one',()=>{
  const shape={name:'InputError',message:'Enter a 2 by 2 matrix.'},pair={name:'InputError',message:'Enter two entries for the test vector, separated by a space.'};
  for(const bad of [[[g(1n),g(0n)]],[[g(1n)],[g(1n)]]])assert.throws(()=>positiveStatus(bad),shape);
  assert.throws(()=>quadraticForm(parseSpectralMatrix('1 0;0 1'),[g(1n)]),{name:'InputError',message:'Enter a vector with two entries.'});
  assert.throws(()=>mathLab.run({a:'1 0;0 1',v:'1'}),pair);
  assert.throws(()=>mathLab.run({a:'1 0;0 1',v:'x'}),/^InputError: Test vector v, row 1/);
  const a=parseSpectralMatrix('2 i;-i 2'),s=spectralDecomposition(a)!;
  const gap=matrixGap(matMul(dagger(s.u),matMul(toNumeric(a),s.u)),s.d);
  assert.ok(gap>0,'choose an input with a rounding error');
  assert.equal(mathLab.run({a:'2 i;-i 2',v:'1 0'}).find(r=>r.label==='max |U†AU − D|')!.value,checkErrorText(gap));
});

test('every row of an uneven complex example matches a separate calculation',()=>{
  // Values from a separate Python program that builds them from the entries; the eigenvalues are 5/2 ± √21/2.
  assert.deepEqual(mathLab.run({a:'3 1-2i;1+2i 2',v:'1+i 2'}).slice(0,9).map(r=>[r.label,r.value]),[
    ['Hermitian?','Yes'],
    ['v†Av (exact)','10'],
    ['Positive semidefinite?','Yes'],
    ['Positive definite?','Yes'],
    ['Diagonal entries (exact)','3, 2'],
    ['Determinant (exact)','1'],
    ['Eigenvalues (approx.)','4.791287847, 0.208712153'],
    ['Density matrix A / trace(A)','[3, 1-2i] [1+2i, 2] / 5'],
    ['Can A be one of two measurement effects?','No: A and I − A must both be positive semidefinite.'],
  ]);
  // By hand: the traces are 2 + 1 = 3, 1 + 0 = 1 and 0 + 1 = 1.
  for(const [a,diagonal,density] of [['2 1;1 1','2, 1','[2, 1] [1, 1] / 3'],['1 0;0 0','1, 0','[1, 0] [0, 0] / 1'],['0 0;0 1','0, 1','[0, 0] [0, 1] / 1']]){
    const shown=Object.fromEntries(mathLab.run({a,v:'1 0'}).map(r=>[r.label,r.value]));
    assert.deepEqual([shown['Diagonal entries (exact)'],shown['Density matrix A / trace(A)']],[diagonal,density],a);
  }
});

test('the limits named in the hints are the real ones',()=>{
  const hint=(key:string)=>mathLab.controls.find(x=>x.key===key)!.hint??'';
  const run=(input:Record<string,string>)=>mathLab.run({...defaults(mathLab),...input});
  assert.ok(hint('a').includes('between -100 and 100'));
  assert.ok(hint('v').includes('between -1000 and 1000'));
  for(const input of [{a:'100 100i;-100i -100'},{v:'1000 -1000'},{v:'1000i -1000i'}] as Record<string,string>[])assert.ok(run(input).length>0,JSON.stringify(input));
  for(const input of [{a:'101 0;0 0'},{a:'0 101i;-101i 0'},{v:'1001 0'},{v:'0 -1001i'}] as Record<string,string>[])assert.throws(()=>run(input),{name:'InputError'},JSON.stringify(input));
});
