import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { guess, g, adjoint, multiply, parseGaussianMatrix, formatMatrix, mathLab } from './conjugate-transpose.ts';
import type { GMatrix } from './conjugate-transpose.ts';
import { defaults, runMathLab } from './math-lab.ts';

const num = (m: GMatrix): q.Matrix => m.map(row => row.map(z => q.c(Number(z.re), Number(z.im))));
const exact = (m: q.Matrix): GMatrix => m.map(row => row.map(z => g(BigInt(z.re), BigInt(z.im))));

test('worked example: transpose plus conjugation, 5i becomes -5i', () => {
  const A = [[g(0n,1n),g(2n)]], B = [[g(3n)],[g(0n,1n)]];
  assert.deepEqual(adjoint(A), [[g(0n,-1n)],[g(2n)]]);
  assert.deepEqual(adjoint(B), [[g(3n),g(0n,-1n)]]);
  assert.deepEqual(multiply(A,B), [[g(0n,5n)]]);
  assert.deepEqual(adjoint(multiply(A,B)), [[g(0n,-5n)]]);
  assert.deepEqual(multiply(adjoint(B),adjoint(A)), [[g(0n,-5n)]]);
  assert.deepEqual(multiply(adjoint(A),adjoint(B)).map(row=>row.length), [2,2]);
  assert.deepEqual(adjoint([[g(2n)]]), [[g(2n)]]);
  const two = [[g(2n)]];
  assert.deepEqual(multiply(adjoint(two), two), [[g(4n)]]); // adjoint is not inverse

  assert.throws(()=>multiply(A,A), /columns/);
  assert.equal(formatMatrix(multiply(A,B)), '[5i]');
});

test('all rectangular shapes: independent matrix construction, double dagger, product rule, inner product rule', () => {
  const rand = q.rng(207);
  const int = () => BigInt(Math.floor(rand()*11)-5);
  const matrix = (m:number,n:number):GMatrix => Array.from({length:m},()=>Array.from({length:n},()=>g(int(),int())));
  for (let m=1;m<=3;m++) for(let n=1;n<=3;n++) for(let p=1;p<=3;p++) {
    const A=matrix(m,n),B=matrix(n,p),ad=adjoint(A),bd=adjoint(B);
    assert.deepEqual(ad,exact(q.dagger(num(A))));
    assert.deepEqual(adjoint(ad),A);
    assert.deepEqual(multiply(A,B),exact(q.matMul(num(A),num(B))));
    assert.deepEqual(adjoint(multiply(A,B)),multiply(bd,ad));
    const u=num(matrix(1,m))[0],v=num(matrix(1,n))[0];
    const left=q.inner(u,q.matVec(num(A),v));
    const right=q.inner(q.matVec(num(ad),u),v);
    assert.equal(left.re,right.re); assert.equal(left.im,right.im);
  }
});

test('lab parses valid integers and rejects nonrectangular, oversized and incompatible matrices', () => {
  const rows=runMathLab(mathLab,defaults(mathLab));
  assert.equal(rows.find(r=>r.label==='AB')?.value,'[5i]');
  assert.equal(rows.find(r=>r.label==='(AB)†')?.value,'[-5i]');
  assert.equal(rows.find(r=>r.label==='B†A†')?.value,'[-5i]');
  assert.deepEqual(parseGaussianMatrix('-1000+1000i +2; 0 1-2i'),[[g(-1000n,1000n),g(2n)],[g(0n),g(1n,-2n)]]);
  assert.deepEqual(parseGaussianMatrix('i 2-i; -i 1'),[[g(0n,1n),g(2n,-1n)],[g(0n,-1n),g(1n)]]);
  assert.throws(()=>runMathLab(mathLab,{a:'1',b:'bad'}),/Matrix B, row 1, column 1/);
  for(const input of ['','1 2; 3','1.5','1001','1+1001i','1,1','1 2 3 4','1;1;1;1']) assert.throws(()=>parseGaussianMatrix(input));
  assert.throws(()=>runMathLab(mathLab,{a:'1 2',b:'1 2'}),/columns/);
  assert.throws(()=>adjoint([]),/matrix/);
});

test('lab readout equals hand-built nonunitary conjugate transpose',()=>{
  const r=runMathLab(mathLab,{a:'2+i 3; -i 4-2i',b:'1 0; 0 1'});
  const expected='[2-i, i] [3, 4+2i]';
  assert.equal(r.find(x=>x.label==='A†')?.value,expected);
  assert.equal(r.find(x=>x.label==='(AB)†')?.value,expected);
  assert.equal(r.find(x=>x.label==='B†A†')?.value,expected);
});
test('rational complex readouts reduce common factors without rounding', async()=>{
  const {formatGOver}=await import('./conjugate-transpose.ts');
  assert.equal(formatGOver(g(50n),4n),'25/2');
  assert.equal(formatGOver(g(45n),81n),'5/9');
  assert.equal(formatGOver(g(6n,-3n),9n),'(2-i)/3');
  assert.equal(formatGOver(g(0n,-4n),2n),'-2i');
});

// Expected rows and messages: a separate exact calculation, not this lab's code.
test('Every row, label and alternate text on uneven inputs', () => {
  const cases: [Record<string, string>, [string, string][]][] = [
    [{ a: '1-2i 3; i -4+i; 2 5i', b: '2+i -i 4; 3 1-i 0' }, [
      ['A†', '[1+2i, -i, 2] [3, -4-i, -5i]'],
      ['B†', '[2-i, 3] [i, 1+i] [4, 0]'],
      ['AB', '[13-3i, 1-4i, 4-8i] [-13+5i, -2+5i, 4i] [4+17i, 5+3i, 8]'],
      ['(AB)†', '[13+3i, -13-5i, 4-17i] [1+4i, -2-5i, 5-3i] [4+8i, -4i, 8]'],
      ['B†A†', '[13+3i, -13-5i, 4-17i] [1+4i, -2-5i, 5-3i] [4+8i, -4i, 8]'],
      ['Precision', 'Exact integer arithmetic'],
    ]],
    [{ a: '-i 1000', b: '-1000i; -1' }, [
      ['A†', '[i] [1000]'],
      ['B†', '[1000i, -1]'],
      ['AB', '[-2000]'],
      ['(AB)†', '[-2000]'],
      ['B†A†', '[-2000]'],
      ['Precision', 'Exact integer arithmetic'],
    ]],
    [{ a: '1                                                                                                                                                                                                      1', b: '1; 1' }, [
      ['A†', '[1] [1]'],
      ['B†', '[1, 1]'],
      ['AB', '[2]'],
      ['(AB)†', '[2]'],
      ['B†A†', '[2]'],
      ['Precision', 'Exact integer arithmetic'],
    ]],
  ];
  for (const [input, rows] of cases) assert.deepEqual(runMathLab(mathLab, input).map(r => [r.label, r.value]), rows);
});

test('Each refused input gets its own message, with the true limit', () => {
  const cases: [Record<string, string>, string][] = [
    [{ a: 'i 2', b: '1 2' }, 'A must have as many columns as B has rows for their product.'],
    [{ a: '1 x', b: '3; i' }, 'Matrix A, row 1, column 2: enter whole-number coordinates such as 3, i or 3-2i (parts from -1000 to 1000).'],
    [{ a: 'i 2', b: '1; x' }, 'Matrix B, row 2, column 1: enter whole-number coordinates such as 3, i or 3-2i (parts from -1000 to 1000).'],
    [{ a: '1 2; 3', b: '3; i' }, 'Matrix A: use equal-length nonempty rows.'],
    [{ a: 'i 2', b: '1;1;1;1' }, 'Matrix B: use at most 3 rows and 3 columns.'],
    [{ a: '1                                                                                                                                                                                                        1', b: '3; i' }, 'Matrix A: use at most 200 characters.'],
    [{ a: '1001 1', b: '3; i' }, 'Matrix A, row 1, column 1: use real and imaginary parts from -1000 to 1000.'],
    [{ a: '1,2', b: '3; i' }, 'Matrix A: do not use a comma. Put a space between entries in a row and a semicolon between rows. Write a complex number as 1+2i.'],
  ];
  for (const [input, message] of cases) assert.throws(() => runMathLab(mathLab, input), { name: 'InputError', message });
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "[-5i]");
});
