import assert from 'node:assert/strict';
import test from 'node:test';
import { defaults } from './math-lab.ts';
import { c, add, matMul, matVec, dagger, I, X, H, type Matrix } from '../quantum.ts';
import { g, multiply, adjoint, type GMatrix } from './conjugate-transpose.ts';
import { guess, isNormal, isHermitian, spectralDecomposition, parseSpectralMatrix, fromSpectrum, toNumeric, matrixGap, spectralTolerance, checkErrorText, formatApprox, mathLab } from './spectral-theorem.ts';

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
const get=(s:string)=>parseSpectralMatrix(s);
const zero=scaleMatrix(c(0),I);
test('worked spectral example: X has eigenvalues +1 and -1, Hadamard eigenvectors and weighted projectors',()=>{
  const s=spectralDecomposition(get('0 1;1 0'))!;
  assert.equal(s.pieces.length,2);
  close(s.d,[[c(1),c(0)],[c(0),c(-1)]]);
  close(s.u,H);
  close(s.pieces[0].projector,[[c(.5),c(.5)],[c(.5),c(.5)]]);
  close(s.pieces[1].projector,[[c(.5),c(-.5)],[c(-.5),c(.5)]]);
  close(fromSpectrum(s),X);
});
test('complex matrix distance and high-magnitude normal spectral fixtures',()=>{
  assert.equal(matrixGap([[c(0,1)]],[[c(0)]]),1);
  assert.equal(matrixGap([[c(3,4)]],[[c(0)]]),5);
  const s=spectralDecomposition(get('60+70i 30+20i;30+20i 60+70i'))!;
  assert.equal(s.pieces.length,2);
  // A=(60+70i)I+(30+20i)X; the + and - eigenvectors are (1,±1)/sqrt(2).
  const plus=s.pieces.find(p=>Math.hypot(p.value.re-90,p.value.im-90)<spectralTolerance)!;
  const minus=s.pieces.find(p=>Math.hypot(p.value.re-30,p.value.im-50)<spectralTolerance)!;
  assert.ok(plus&&minus);
  close(plus.projector,[[c(.5),c(.5)],[c(.5),c(.5)]]);
  close(minus.projector,[[c(.5),c(-.5)],[c(-.5),c(.5)]]);
});

test('counterexamples: diagonalizable nonsymmetric matrix is nonnormal; nilpotent matrix is defective',()=>{
  const a=get('1 1;0 2'), j=get('0 1;0 0');
  assert.equal(isNormal(a),false);
  assert.notDeepEqual(multiply(a,adjoint(a)),multiply(adjoint(a),a));
  assert.equal(spectralDecomposition(a),null);
  const A=toNumeric(a);
  assert.deepEqual(matVec(A,[c(1),c(0)]),[c(1),c(0)]);
  assert.deepEqual(matVec(A,[c(1),c(1)]),[c(2),c(2)]);
  // Distinct eigenvalues and independent eigenvectors establish ordinary diagonalizability.
  assert.equal(isNormal(j),false);
  const J=toNumeric(j);
  close(matMul(J,J),zero);
  assert.deepEqual(matVec(J,[c(1),c(0)]),[c(0),c(0)]);
  assert.deepEqual(matVec(J,[c(0),c(1)]),[c(1),c(0)]);
  assert.equal(spectralDecomposition(j),null);
  assert.match(mathLab.run({a:'0 1;0 0'}).at(-1)!.value,/impossible/);
});

test('repeated eigenvalues use one projector onto the whole eigenspace',()=>{
  for(const a of [get('4 0;0 4'),get('2+3i 0;0 2+3i'),get('0 0;0 0')]){
    const s=spectralDecomposition(a)!;
    assert.equal(s.pieces.length,1);
    close(s.pieces[0].projector,I);
    close(s.u,I);
    close(s.d,toNumeric(a));
    close(fromSpectrum(s),toNumeric(a));
  }
});

test('normal spectral reconstruction, unitary diagonalization and orthogonal completeness over random complex matrices',()=>{
  let seed=913;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%19-9);};
  for(let k=0;k<100;k++){
    const a=r(),d=r(),b=r(),im=r();
    const hermitian:GMatrix=[[g(a),g(b,im)],[g(b,-im),g(d)]];
    // Both H and iH+(2+3i)I are normal; the latter need not be Hermitian.
    const normal=hermitian.map((row,i)=>row.map((z,j)=>g(-z.im+(i===j?2n:0n),z.re+(i===j?3n:0n))));
    const other=hermitian.map((row,i)=>row.map((z,j)=>g(2n*z.re-3n*z.im+(i===j?2n:0n),3n*z.re+2n*z.im-(i===j?3n:0n))));
    for(const m of [hermitian,normal,other]){
      const s=spectralDecomposition(m)!;
      assert.ok(s);
      const M=toNumeric(m);
      close(matMul(dagger(s.u),s.u),I);
      close(matMul(s.u,dagger(s.u)),I);
      close(matMul(dagger(s.u),matMul(M,s.u)),s.d);
      close(matMul(M,s.u),matMul(s.u,s.d));
      close(fromSpectrum(s),M);
      close(s.pieces.reduce((sum,p)=>matrixSum(sum,p.projector),zero),I);
      for(const p of s.pieces){
        close(dagger(p.projector),p.projector);
        close(matMul(p.projector,p.projector),p.projector);
        close(matMul(M,p.projector),scaleMatrix(p.value,p.projector));
      }
      if(s.pieces.length===2)close(matMul(s.pieces[0].projector,s.pieces[1].projector),zero);
    }
  }
});

test('normalization near bounds, invalid shape and entries',()=>{
  for(const m of [get('100 1;1 100'),get('100 i;-i 99'),get('100+100i 0;0 99+100i')]){
    const s=spectralDecomposition(m)!;
    close(fromSpectrum(s),toNumeric(m));
    close(matMul(dagger(s.u),matMul(toNumeric(m),s.u)),s.d);
  }
  assert.equal(isNormal(get('100 1;0 100')),false);
  for(const s of ['', '1 2 3', '101 0;0 1', '1.5 0;0 1'])assert.throws(()=>parseSpectralMatrix(s));
  assert.ok(mathLab.run({a:'0 1;1 0'}).some(r=>r.label==='Normal?'&&r.value.startsWith('Yes')));
});

test('lab reports both computed numerical reconstruction checks',()=>{
  const rows=mathLab.run({a:'2 i; -i 3'});
  for (const label of ['max |rebuilt − A|','max |U†AU − D|']) {
    const r=rows.find(r=>r.label===label);
    assert.ok(r);
    assert.match(r.value,/Yes\)$/);
    assert.match(r.value,/^(?:0|(?:≈ )?[0-9.]+ × 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+) \(≤ 10⁻⁸: Yes\)$/);
  }
});

test('numerical check reads zero exactly and uses compact scientific notation', () => {
  assert.equal(checkErrorText(0),'0 (≤ 10⁻⁸: Yes)');
  assert.equal(checkErrorText(4.441e-16),'≈ 4.44 × 10⁻¹⁶ (≤ 10⁻⁸: Yes)');
  assert.match(checkErrorText(1e-7),/No\)$/);
  assert.equal(checkErrorText(1.04e-8),'1.04 × 10⁻⁸ (≤ 10⁻⁸: No)');
  assert.equal(checkErrorText(3),'3 (≤ 10⁻⁸: No)');
  assert.equal(checkErrorText(1e-8),'1 × 10⁻⁸ (≤ 10⁻⁸: Yes)');
  assert.equal(checkErrorText(1.000001e-8),'1.000001 × 10⁻⁸ (≤ 10⁻⁸: No)');
  assert.equal(checkErrorText(0.999999e-8),'≈ 1 × 10⁻⁸ (≤ 10⁻⁸: Yes)');
});
test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "[1, 0] [0, -1]");
});

test('numbers show as plain decimals with nine places: tiny, zero, unit imaginary and signs',()=>{
  const shown:[number,number,string][]=[[1e-7,-2e-9,'0.0000001 - 0.000000002i'],[-1e-7,0,'-0.0000001'],[-1e-10,1e-10,'0'],
    [0,-1,'-i'],[2,1,'2 + i'],[0,-2.5e-7,'-0.00000025i'],[100,-1e-10,'100'],[-1.5,-3,'-1.5 - 3i'],[1e-10,-1.0000000001,'-i']];
  for(const [re,im,text] of shown)assert.equal(formatApprox(c(re,im)),text);
});

test('lab shows the hand-worked rows for X and for a matrix with unequal products',()=>{
  const shown=Object.fromEntries(mathLab.run({a:'0 1;1 0'}).map(r=>[r.label,r.value]));
  for(const [label,value] of Object.entries({'Eigenvalue 1 (approx.)':'1','Projector 1 (approx.)':'[0.5, 0.5] [0.5, 0.5]','Eigenvalue 2 (approx.)':'-1','Projector 2 (approx.)':'[0.5, -0.5] [-0.5, 0.5]',
    'U (columns are eigenvectors, approx.)':'[0.707106781, 0.707106781] [0.707106781, -0.707106781]','D (diagonal, approx.)':'[1, 0] [0, -1]','Rebuilt A from weighted projectors (approx.)':'[0, 1] [1, 0]','U†AU (approx.)':'[1, 0] [0, -1]'}))assert.equal(shown[label],value,label);
  const other=Object.fromEntries(mathLab.run({a:'1 1;0 2'}).map(r=>[r.label,r.value]));
  assert.equal(other['AA† (exact)'],'[2, 2] [2, 4]');
  assert.equal(other['A†A (exact)'],'[1, 1] [1, 5]');
});

test('lab prints the answer for a matrix that is not normal, and only three rows',()=>{
  // The last two are not normal only in the imaginary parts of AA† and A†A.
  for(const a of ['0 1;0 0','1 1;0 2','1 1;i 0','i 1;1 0']){
    const rows=mathLab.run({a});
    assert.equal(rows.length,3,a);
    assert.equal(rows[2].value,'No: a unitary diagonalization is impossible.',a);
  }
  assert.ok(!isHermitian(parseSpectralMatrix('i 0;0 1')));
  assert.equal(formatApprox(c(0,2)),'2i');
});

test('each wrong input gets its own message, and the printed checks are the computed ones',()=>{
  const shape={name:'InputError',message:'Matrix A: enter a 2 by 2 matrix.'},range={name:'InputError',message:'Matrix A: keep each real and imaginary part between -100 and 100.'};
  for(const a of ['5','1 2','1;2'])assert.throws(()=>mathLab.run({a}),shape,a);
  for(const part of [101n,-101n])for(const z of [g(part),g(0n,part)])
    assert.throws(()=>isNormal([[z,g(0n)],[g(0n),g(0n)]]),range);
  for(const part of [100n,-100n])for(const z of [g(part),g(0n,part)])
    assert.ok(isNormal([[z,g(0n)],[g(0n),g(0n)]]));
  const text='100 99;99 98',a=parseSpectralMatrix(text),s=spectralDecomposition(a)!;
  const gaps=[matrixGap(fromSpectrum(s),toNumeric(a)),matrixGap(matMul(dagger(s.u),matMul(toNumeric(a),s.u)),s.d)];
  assert.ok(gaps.every(x=>x>0),'choose an input with rounding errors');
  assert.deepEqual(mathLab.run({a:text}).filter(r=>r.label.startsWith('max')).map(r=>r.value),gaps.map(checkErrorText));
});

test('every row of an uneven complex example matches a separate calculation',()=>{
  // Values from a separate Python program that builds them from A = 3I + (1+i)H, H = (1 2-i; 2+i -1), H² = 6I.
  assert.deepEqual(mathLab.run({a:'4+i 3+i;1+3i 2-i'}).slice(0,11).map(r=>[r.label,r.value]),[
    ['AA† (exact)','[27, 12-6i] [12+6i, 15]'],
    ['A†A (exact)','[27, 12-6i] [12+6i, 15]'],
    ['Normal?','Yes: the products agree.'],
    ['Eigenvalue 1 (approx.)','5.449489743 + 2.449489743i'],
    ['Projector 1 (approx.)','[0.704124145, 0.40824829 - 0.204124145i] [0.40824829 + 0.204124145i, 0.295875855]'],
    ['Eigenvalue 2 (approx.)','0.550510257 - 2.449489743i'],
    ['Projector 2 (approx.)','[0.295875855, -0.40824829 + 0.204124145i] [-0.40824829 - 0.204124145i, 0.704124145]'],
    ['U (columns are eigenvectors, approx.)','[0.839121055, -0.486518945 + 0.243259472i] [0.486518945 + 0.243259472i, 0.839121055]'],
    ['D (diagonal, approx.)','[5.449489743 + 2.449489743i, 0] [0, 0.550510257 - 2.449489743i]'],
    ['Rebuilt A from weighted projectors (approx.)','[4 + i, 3 + i] [1 + 3i, 2 - i]'],
    ['U†AU (approx.)','[5.449489743 + 2.449489743i, 0] [0, 0.550510257 - 2.449489743i]'],
  ]);
  // By hand: (1, -i) and (1, i), each over √2, belong to i and -i. Each column of U is one of them.
  const turn=mathLab.run({a:'0 -1;1 0'});
  assert.equal(turn.find(r=>r.label.startsWith('U (columns'))!.value,'[0.707106781, 0.707106781] [-0.707106781i, 0.707106781i]');
  assert.equal(turn.find(r=>r.label.startsWith('D (diagonal'))!.value,'[i, 0] [0, -i]');
});

test('the limits named in the hints are the real ones',()=>{
  const hint=(key:string)=>mathLab.controls.find(x=>x.key===key)!.hint??'';
  const run=(input:Record<string,string>)=>mathLab.run({...defaults(mathLab),...input});
  assert.ok(hint('a').includes('between -100 and 100'));
  for(const input of [{a:'100 0;0 -100'},{a:'100i 0;0 -100i'}] as Record<string,string>[])assert.ok(run(input).length>0,JSON.stringify(input));
  for(const input of [{a:'101 0;0 0'},{a:'-101 0;0 0'},{a:'101i 0;0 0'},{a:'-101i 0;0 0'}] as Record<string,string>[])assert.throws(()=>run(input),{name:'InputError'},JSON.stringify(input));
});
