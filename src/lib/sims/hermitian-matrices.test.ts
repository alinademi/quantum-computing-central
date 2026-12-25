import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { g, adjoint } from './conjugate-transpose.ts';
import type { GMatrix } from './conjugate-transpose.ts';
import { formatRadical } from './eigen.ts';
import { guess, isHermitian, hermitianPairs, pairInner, mathLab } from './hermitian-matrices.ts';
import { defaults, runMathLab } from './math-lab.ts';

test('text examples: real and complex Hermitian matrices, repeated roots and non-Hermitian counterexample',()=>{
  const H=[[g(2n),g(1n)],[g(1n),g(2n)]];
  const real=hermitianPairs(H);
  assert.deepEqual(real.pairs.map(p=>formatRadical(p.lambda)),['3','1']);
  assert.deepEqual(real.pairs.map(p=>[p.vector.first,formatRadical(p.vector.second)]),[[g(1n),'1'],[g(1n),'-1']]);
  assert.deepEqual(q.inner([q.c(1),q.c(1)],[q.c(1),q.c(-1)]),q.c(0));
  const M=[[g(2n),g(0n,1n)],[g(0n,-1n),g(2n)]];
  const complex=hermitianPairs(M);
  assert.deepEqual(complex.pairs.map(p=>formatRadical(p.lambda)),['3','1']);
  assert.deepEqual(complex.pairs.map(p=>[p.vector.first,formatRadical(p.vector.second)]),[[g(0n,1n),'1'],[g(0n,1n),'-1']]);
  assert.deepEqual(pairInner(complex.pairs[0].vector,complex.pairs[1].vector),{r:0n,q:0n,im:0n});
  const Hnum=[[q.c(2),q.c(0,1)],[q.c(0,-1),q.c(2)]];
  for(const [e,v] of [[3,[q.c(0,1),q.c(1)]],[1,[q.c(0,1),q.c(-1)]]] as [number,q.State][])
    assert.deepEqual(q.matVec(Hnum,v),v.map(z=>q.scale(z,e)));
  assert.deepEqual(q.inner([q.c(0,1),q.c(1)],[q.c(0,1),q.c(-1)]),q.c(0));
  const I=[[g(1n),g(0n)],[g(0n),g(1n)]];
  assert.equal(hermitianPairs(I).repeated,true);
  assert.deepEqual(q.matVec(q.I,[q.c(1),q.c(0)]),[q.c(1),q.c(0)]);
  assert.deepEqual(q.matVec(q.I,[q.c(1),q.c(1)]),[q.c(1),q.c(1)]);
  assert.deepEqual(q.inner([q.c(1),q.c(0)],[q.c(1),q.c(1)]),q.c(1));
  const bad=[[g(0n,1n),g(1n)],[g(0n),g(0n)]];
  assert.equal(isHermitian(bad),false);
  const badNum=[[q.c(0,1),q.c(1)],[q.c(0),q.c(0)]];
  assert.deepEqual(q.matVec(badNum,[q.c(1),q.c(0)]),[q.c(0,1),q.c(0)]);
  assert.deepEqual(q.matVec(badNum,[q.c(1),q.c(0,-1)]),[q.c(0),q.c(0)]);
  assert.deepEqual(q.inner([q.c(1),q.c(0)],[q.c(1),q.c(0,-1)]),q.c(1));
});

test('real roots, exact eigenvectors and orthogonality for all small Hermitian matrices',()=>{
  for(let a=-2n;a<=2n;a++)for(let d=-2n;d<=2n;d++)for(let x=-2n;x<=2n;x++)for(let y=-2n;y<=2n;y++){
    const A:GMatrix=[[g(a),g(x,y)],[g(x,-y),g(d)]];
    assert.ok(isHermitian(A));
    assert.deepEqual(adjoint(A),A);
    const result=hermitianPairs(A);
    for(const pair of result.pairs){
      const {lambda:L,vector:{first:b,second:v}}=pair;
      assert.ok(L.delta>=0n);
      const norm=x*x+y*y;
      // Characteristic polynomial, denominator 4.
      assert.equal(L.r*L.r+L.q*L.q*L.delta-2n*(a+d)*L.r+4n*(a*d-norm),0n);
      assert.equal(2n*L.r*L.q-2n*(a+d)*L.q,0n);
      // First component of H v = lambda v, multiplied by 2, both radical coefficients.
      assert.equal(2n*a*b.re+x*v.r,L.r*b.re);
      assert.equal(2n*a*b.im+y*v.r,L.r*b.im);
      assert.equal(x*v.q,L.q*b.re);
      assert.equal(y*v.q,L.q*b.im);
      // Second component, multiplied by 4, both radical coefficients.
      assert.equal(4n*(x*b.re+y*b.im)+2n*d*v.r,L.r*v.r+L.q*v.q*L.delta);
      assert.equal(4n*(x*b.im-y*b.re),0n);
      assert.equal(2n*d*v.q,L.r*v.q+L.q*v.r);
      assert.ok(b.re!==0n||b.im!==0n||v.r!==0n||v.q!==0n);
    }
    assert.deepEqual(pairInner(result.pairs[0].vector,result.pairs[1].vector),{r:0n,q:0n,im:0n});
    assert.equal(result.repeated,a===d&&x===0n&&y===0n);
  }
});
test('lab handles input and reports the exact Hermiticity and eigenvector data',()=>{
  const rows=runMathLab(mathLab,defaults(mathLab));
  assert.ok(rows.some(r=>r.value==='3; (i, 1)ᵀ'));
  assert.ok(rows.some(r=>r.value==='1; (i, -1)ᵀ'));
  assert.ok(rows.some(r=>r.label==='Inner product of listed vectors'&&r.value==='0'));
  assert.ok(runMathLab(mathLab,{a:'i 1; 0 0'}).some(r=>r.label==='Hermitian?'&&r.value==='No'));
  assert.ok(runMathLab(mathLab,{a:'1 0; 0 1'}).some(r=>r.value.startsWith('Repeated')));
  for(const a of ['', '1 2', '1 2; 3', '1.2 2; 3 4','1001 0; 0 1'])assert.throws(()=>runMathLab(mathLab,{a}));
  assert.equal(isHermitian([]),false);
  assert.equal(isHermitian([[g(1n),g(2n)]]),false);
  assert.throws(()=>hermitianPairs([[g(0n,1n),g(1n)],[g(0n),g(0n)]]));
});

// Expected rows and messages: a separate exact calculation, not this lab's code.
test('Every row, label and alternate text on uneven inputs', () => {
  const cases: [Record<string, string>, [string, string][]][] = [
    [{ a: '3 1-2i; 1+2i -1' }, [
      ['H†', '[3, 1-2i] [1+2i, -1]'],
      ['Hermitian?', 'Yes'],
      ['Eigenvalue and vector 1', '4; (1-2i, 1)ᵀ'],
      ['Eigenvalue and vector 2', '-2; (1-2i, -5)ᵀ'],
      ['Inner product of listed vectors', '0'],
      ['Eigenvalue type', 'Distinct real numbers'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '1 2-i; 2+i 2' }, [
      ['H†', '[1, 2-i] [2+i, 2]'],
      ['Hermitian?', 'Yes'],
      ['Eigenvalue and vector 1', '(3+√21)/2; (2-i, (1+√21)/2)ᵀ'],
      ['Eigenvalue and vector 2', '(3-√21)/2; (2-i, (1-√21)/2)ᵀ'],
      ['Inner product of listed vectors', '0'],
      ['Eigenvalue type', 'Distinct real numbers'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '4 0; 0 -1' }, [
      ['H†', '[4, 0] [0, -1]'],
      ['Hermitian?', 'Yes'],
      ['Eigenvalue and vector 1', '4; (1, 0)ᵀ'],
      ['Eigenvalue and vector 2', '-1; (0, 1)ᵀ'],
      ['Inner product of listed vectors', '0'],
      ['Eigenvalue type', 'Distinct real numbers'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '4 0; 0 4' }, [
      ['H†', '[4, 0] [0, 4]'],
      ['Hermitian?', 'Yes'],
      ['Eigenvalue and vector 1', '4; (1, 0)ᵀ'],
      ['Eigenvalue and vector 2', '4; (0, 1)ᵀ'],
      ['Inner product of listed vectors', '0'],
      ['Eigenvalue type', 'Repeated; every nonzero vector is an eigenvector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '1 2+i; 3 i' }, [
      ['H†', '[1, 3] [2-i, -i]'],
      ['Hermitian?', 'No'],
      ['Eigenvalue guarantee', 'Only Hermitian matrices are solved in this lab.'],
    ]],
    [{ a: '1 2+i; 5-i 2' }, [
      ['H†', '[1, 5+i] [2-i, 2]'],
      ['Hermitian?', 'No'],
      ['Eigenvalue guarantee', 'Only Hermitian matrices are solved in this lab.'],
    ]],
    [{ a: '1 2+i; 2+i 2' }, [
      ['H†', '[1, 2-i] [2-i, 2]'],
      ['Hermitian?', 'No'],
      ['Eigenvalue guarantee', 'Only Hermitian matrices are solved in this lab.'],
    ]],
    [{ a: 'i 0; 0 1' }, [
      ['H†', '[-i, 0] [0, 1]'],
      ['Hermitian?', 'No'],
      ['Eigenvalue guarantee', 'Only Hermitian matrices are solved in this lab.'],
    ]],
  ];
  for (const [input, rows] of cases) assert.deepEqual(runMathLab(mathLab, input).map(r => [r.label, r.value]), rows);
});

test('Each refused input gets its own message, with the true limit', () => {
  const cases: [Record<string, string>, string][] = [
    [{ a: '1' }, 'Enter a matrix with two rows and two columns.'],
    [{ a: '1 2' }, 'Enter a matrix with two rows and two columns.'],
    [{ a: '1; 2' }, 'Enter a matrix with two rows and two columns.'],
    [{ a: '1 x; 0 1' }, 'Complex matrix H, row 1, column 2: enter whole-number coordinates such as 3, i or 3-2i (parts from -1000 to 1000).'],
    [{ a: '1 2 3; 1 2 3; 1 2 3' }, 'Complex matrix H: use at most 2 rows and 2 columns.'],
  ];
  for (const [input, message] of cases) assert.throws(() => runMathLab(mathLab, input), { name: 'InputError', message });
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "0");
});
