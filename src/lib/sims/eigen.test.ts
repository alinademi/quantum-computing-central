import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { guess, eigenpairs, formatRadical, formatVector, parseReal2, mathLab } from './eigen.ts';
import type { Radical, IntMatrix2 } from './eigen.ts';
import { defaults, runMathLab } from './math-lab.ts';

// Exact independent product in the polynomial ring with s² = delta; values
// are represented with denominator 2, so a product has denominator 4.
function product(x: Radical,y: Radical):[bigint,bigint]{
  assert.equal(x.delta,y.delta);
  return [x.r*y.r+x.q*y.q*x.delta,x.r*y.q+x.q*y.r];
}
function check(A:IntMatrix2){
  const r=eigenpairs(A), [[a,b],[c,d]]=A;
  for(const pair of r.pairs){
    const {lambda:L,vector:[x,y]}=pair;
    const [lr,lq]=product(L,L);
    assert.deepEqual([lr-2n*(a+d)*L.r+4n*(a*d-b*c),lq-2n*(a+d)*L.q],[0n,0n]);
    assert.deepEqual(product(L,x),[2n*(a*x.r+b*y.r),2n*(a*x.q+b*y.q)]);
    assert.deepEqual(product(L,y),[2n*(c*x.r+d*y.r),2n*(c*x.q+d*y.q)]);
    // At least one vector coordinate is a nonzero exact integer.
    assert.ok([x,y].some(v=>v.q===0n&&v.r!==0n));
  }
  assert.equal(r.trace,a+d);assert.equal(r.determinant,a*d-b*c);
  assert.equal(r.pairs.length,(a-d)**2n+4n*b*c===0n?1:2);
  if(r.pairs.length===2){
    const [l,m]=r.pairs.map(p=>p.lambda);
    assert.deepEqual([l.r+m.r,l.q+m.q],[2n*(a+d),0n]);
    assert.deepEqual(product(l,m),[4n*(a*d-b*c),0n]);
  }
}
test('worked examples and edge cases, independently multiplied',()=>{
  const A:IntMatrix2=[[2n,1n],[1n,2n]];
  check(A);
  const r=eigenpairs(A);
  assert.deepEqual(r.pairs.map(p=>formatRadical(p.lambda)),['3','1']);
  assert.deepEqual(r.pairs.map(p=>formatVector(p.vector)),['(1, 1)ᵀ','(1, -1)ᵀ']);
  assert.deepEqual([r.trace,r.determinant,r.delta],[4n,3n,4n]);
  const mat=[[q.c(2),q.c(1)],[q.c(1),q.c(2)]];
  assert.deepEqual(q.matVec(mat,[q.c(1),q.c(1)]),[q.c(3),q.c(3)]);
  assert.deepEqual(q.matVec(mat,[q.c(1),q.c(-1)]),[q.c(1),q.c(-1)]);
  assert.deepEqual(q.matVec(mat,[q.c(1),q.c(0)]),[q.c(2),q.c(1)]);
  const jordan:IntMatrix2=[[1n,1n],[0n,1n]];
  check(jordan);
  const jr=eigenpairs(jordan);assert.equal(jr.pairs.length,1);assert.equal(jr.scalar,false);assert.equal(formatVector(jr.pairs[0].vector),'(1, 0)ᵀ');assert.equal(formatRadical(jr.pairs[0].lambda),'1');
  const rotation:IntMatrix2=[[0n,-1n],[1n,0n]];
  check(rotation);assert.deepEqual(eigenpairs(rotation).pairs.map(p=>formatRadical(p.lambda)),['i','-i']);
  const singular:IntMatrix2=[[0n,0n],[0n,1n]];
  check(singular);assert.deepEqual(eigenpairs(singular).pairs.map(p=>formatRadical(p.lambda)),['0','1']);
  const scalar:IntMatrix2=[[2n,0n],[0n,2n]];
  check(scalar);assert.equal(eigenpairs(scalar).scalar,true);
  const irrational=eigenpairs([[1n,1n],[1n,0n]]);
  assert.deepEqual(irrational.pairs.map(p=>formatRadical(p.lambda)),['(1+√5)/2','(1-√5)/2']);
  assert.equal(formatRadical({r:2n,q:1n,delta:-8n}),'1+i√2');
  assert.equal(formatRadical({r:0n,q:1n,delta:12000000n}),'1000√3');
});

test('all small real matrices satisfy the characteristic polynomial and Av = λv exactly',()=>{
  for(let a=-3n;a<=3n;a++)for(let b=-3n;b<=3n;b++)for(let c=-3n;c<=3n;c++)for(let d=-3n;d<=3n;d++)check([[a,b],[c,d]]);
});
test('lab allows bounded whole-number matrices and reports exact output',()=>{
  const r=runMathLab(mathLab,defaults(mathLab));
  assert.deepEqual(r.slice(0,3),[{label:'Trace t = a + d',value:'4'},{label:'Determinant ad − bc',value:'3'},{label:'Discriminant Δ = t² − 4(ad − bc)',value:'4'}]);
  assert.ok(r.some(row=>row.value==='3; (1, 1)ᵀ'));
  assert.ok(r.some(row=>row.value==='1; (1, -1)ᵀ'));
  assert.deepEqual(parseReal2('-1000 1000; 0 -5'),[[-1000n,1000n],[0n,-5n]]);
  for(const a of ['1 2','1 2; 3','1,1 2; 3 4','1.5 2; 3 4','1001 2; 3 4',''])assert.throws(()=>runMathLab(mathLab,{a}));
  assert.throws(()=>runMathLab(mathLab,{a:'i 0; 0 0'}),/real whole numbers/);
  assert.throws(()=>runMathLab(mathLab,{a:'bad 0; 0 0'}),/real whole numbers/);
  assert.ok(runMathLab(mathLab,{a:'0 0; 0 0'}).some(row=>row.value==='Every nonzero vector'));
});

// Expected rows and messages: a separate exact calculation, not this lab's code.
test('Every row, label and alternate text on uneven inputs', () => {
  const cases: [Record<string, string>, [string, string][]][] = [
    [{ a: '2 -1; 3 5' }, [
      ['Trace t = a + d', '7'],
      ['Determinant ad − bc', '13'],
      ['Discriminant Δ = t² − 4(ad − bc)', '-3'],
      ['Eigenvalue and vector 1', '(7+i√3)/2; (-1, (3+i√3)/2)ᵀ'],
      ['Eigenvalue and vector 2', '(7-i√3)/2; (-1, (3-i√3)/2)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of either listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '1 2; 3 4' }, [
      ['Trace t = a + d', '5'],
      ['Determinant ad − bc', '-2'],
      ['Discriminant Δ = t² − 4(ad − bc)', '33'],
      ['Eigenvalue and vector 1', '(5+√33)/2; (2, (3+√33)/2)ᵀ'],
      ['Eigenvalue and vector 2', '(5-√33)/2; (2, (3-√33)/2)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of either listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '3 0; 2 -4' }, [
      ['Trace t = a + d', '-1'],
      ['Determinant ad − bc', '-12'],
      ['Discriminant Δ = t² − 4(ad − bc)', '49'],
      ['Eigenvalue and vector 1', '3; (7, 2)ᵀ'],
      ['Eigenvalue and vector 2', '-4; (0, 2)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of either listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '0 0; 2 -5' }, [
      ['Trace t = a + d', '-5'],
      ['Determinant ad − bc', '0'],
      ['Discriminant Δ = t² − 4(ad − bc)', '25'],
      ['Eigenvalue and vector 1', '0; (5, 2)ᵀ'],
      ['Eigenvalue and vector 2', '-5; (0, 2)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of either listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '3 2; 0 3' }, [
      ['Trace t = a + d', '6'],
      ['Determinant ad − bc', '9'],
      ['Discriminant Δ = t² − 4(ad − bc)', '0'],
      ['Eigenvalue and vector 1', '3; (2, 0)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of the listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '3 0; 2 3' }, [
      ['Trace t = a + d', '6'],
      ['Determinant ad − bc', '9'],
      ['Discriminant Δ = t² − 4(ad − bc)', '0'],
      ['Eigenvalue and vector 1', '3; (0, 2)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of the listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '2 0; 3 1' }, [
      ['Trace t = a + d', '3'],
      ['Determinant ad − bc', '2'],
      ['Discriminant Δ = t² − 4(ad − bc)', '1'],
      ['Eigenvalue and vector 1', '2; (1, 3)ᵀ'],
      ['Eigenvalue and vector 2', '1; (0, 3)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of either listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '3 0; 0 -2' }, [
      ['Trace t = a + d', '1'],
      ['Determinant ad − bc', '-6'],
      ['Discriminant Δ = t² − 4(ad − bc)', '25'],
      ['Eigenvalue and vector 1', '3; (1, 0)ᵀ'],
      ['Eigenvalue and vector 2', '-2; (0, 1)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of either listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '-3 0; 0 -3' }, [
      ['Trace t = a + d', '-6'],
      ['Determinant ad − bc', '9'],
      ['Discriminant Δ = t² − 4(ad − bc)', '0'],
      ['Eigenvalue and vector 1', '-3; (1, 0)ᵀ'],
      ['Eigenvectors', 'Every nonzero vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '1 -2; 2 1' }, [
      ['Trace t = a + d', '2'],
      ['Determinant ad − bc', '5'],
      ['Discriminant Δ = t² − 4(ad − bc)', '-16'],
      ['Eigenvalue and vector 1', '1+2i; (-2, 2i)ᵀ'],
      ['Eigenvalue and vector 2', '1-2i; (-2, -2i)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of either listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '0 -1; 1 0' }, [
      ['Trace t = a + d', '0'],
      ['Determinant ad − bc', '1'],
      ['Discriminant Δ = t² − 4(ad − bc)', '-4'],
      ['Eigenvalue and vector 1', 'i; (-1, i)ᵀ'],
      ['Eigenvalue and vector 2', '-i; (-1, -i)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of either listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '1 4; 3 1' }, [
      ['Trace t = a + d', '2'],
      ['Determinant ad − bc', '-11'],
      ['Discriminant Δ = t² − 4(ad − bc)', '48'],
      ['Eigenvalue and vector 1', '1+2√3; (4, 2√3)ᵀ'],
      ['Eigenvalue and vector 2', '1-2√3; (4, -2√3)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of either listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '0 -3; 1 0' }, [
      ['Trace t = a + d', '0'],
      ['Determinant ad − bc', '3'],
      ['Discriminant Δ = t² − 4(ad − bc)', '-12'],
      ['Eigenvalue and vector 1', 'i√3; (-3, i√3)ᵀ'],
      ['Eigenvalue and vector 2', '-i√3; (-3, -i√3)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of either listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '0 9; 5 1' }, [
      ['Trace t = a + d', '1'],
      ['Determinant ad − bc', '-45'],
      ['Discriminant Δ = t² − 4(ad − bc)', '181'],
      ['Eigenvalue and vector 1', '(1+√181)/2; (9, (1+√181)/2)ᵀ'],
      ['Eigenvalue and vector 2', '(1-√181)/2; (9, (1-√181)/2)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of either listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '0 9; 9 9' }, [
      ['Trace t = a + d', '9'],
      ['Determinant ad − bc', '-81'],
      ['Discriminant Δ = t² − 4(ad − bc)', '405'],
      ['Eigenvalue and vector 1', '(9+9√5)/2; (9, (9+9√5)/2)ᵀ'],
      ['Eigenvalue and vector 2', '(9-9√5)/2; (9, (9-9√5)/2)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of either listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
    [{ a: '0 -7; 7 7' }, [
      ['Trace t = a + d', '7'],
      ['Determinant ad − bc', '49'],
      ['Discriminant Δ = t² − 4(ad − bc)', '-147'],
      ['Eigenvalue and vector 1', '(7+7i√3)/2; (-7, (7+7i√3)/2)ᵀ'],
      ['Eigenvalue and vector 2', '(7-7i√3)/2; (-7, (7-7i√3)/2)ᵀ'],
      ['Eigenvectors', 'All nonzero multiples of either listed vector'],
      ['Precision', 'Exact; square roots are left symbolic'],
    ]],
  ];
  for (const [input, rows] of cases) assert.deepEqual(runMathLab(mathLab, input).map(r => [r.label, r.value]), rows);
});

test('Each refused input gets its own message, with the true limit', () => {
  const cases: [Record<string, string>, string][] = [
    [{ a: '1 2; 3' }, 'Real matrix A: enter four real whole numbers from -1000 to 1000, with a space between entries: a b; c d.'],
    [{ a: '1001 2; 3 4' }, 'Real matrix A: enter four real whole numbers from -1000 to 1000, with a space between entries: a b; c d.'],
    [{ a: '2,1;1,2' }, 'Real matrix A: enter four real whole numbers from -1000 to 1000, with a space between entries: a b; c d.'],
    [{ a: '' }, 'Real matrix A: enter four real whole numbers from -1000 to 1000, with a space between entries: a b; c d.'],
    [{ a: 'i 0; 0 0' }, 'Real matrix A: enter a two-row, two-column matrix of real whole numbers.'],
    [{ a: '1 0; 0 2i' }, 'Real matrix A: enter a two-row, two-column matrix of real whole numbers.'],
    [{ a: '1 2' }, 'Real matrix A: enter a two-row, two-column matrix of real whole numbers.'],
    [{ a: '1 2 3; 4 5 6' }, 'Real matrix A: enter a two-row, two-column matrix of real whole numbers.'],
    [{ a: '1 2; 3 4; 5 6' }, 'Real matrix A: enter a two-row, two-column matrix of real whole numbers.'],
  ];
  for (const [input, message] of cases) assert.throws(() => runMathLab(mathLab, input), { name: 'InputError', message });
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "3; (1, 1)ᵀ");
});
