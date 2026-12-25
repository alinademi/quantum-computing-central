import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, outerProduct, outerAction, basisSum, mathLab, basisCases } from './outer-product.ts';
import { parseVector, zadd, zconj, zmul, lengthSquared, type ZComplex } from './vectors.ts';
import { defaults, runMathLab } from './math-lab.ts';
import * as q from '../quantum.ts';

const vec=(s:string)=>parseVector(s,'v');
const asC=([r,i]:ZComplex)=>q.c(Number(r),Number(i));
const isZero=([r,i]:ZComplex)=>r===0n&&i===0n;
const cc=([a,b]:ZComplex,[c,d]:ZComplex)=>assert.deepEqual([a,b],[c,d]);

test('worked example: rectangular outer product formula and matrix action',()=>{
  const a=vec('1,i'),b=vec('i,1'),x=vec('1,-i');
  assert.deepEqual(outerProduct(a,b),[vec('-i,1'),vec('1,i')]);
  assert.deepEqual(outerAction(a,b,x),vec('-2i,2'));
  assert.deepEqual(outerProduct(vec('1,2,3'),vec('i,-1')),[vec('-i,-1'),vec('-2i,-2'),vec('-3i,-3')]);
});

test('random complex columns: independent matrix construction, matrix action, rank at most one',()=>{
  const rng=q.rng(818);
  const next=():ZComplex=>[BigInt(Math.floor(rng()*9)-4),BigInt(Math.floor(rng()*9)-4)];
  for(let k=0;k<220;k++){
    const a=Array.from({length:k%3+1},next), b=Array.from({length:k%5+1},next), x=b.map(next);
    const A=outerProduct(a,b), expected=q.matMul(a.map(z=>[asC(z)]),q.dagger(b.map(z=>[asC(z)])));
    assert.deepEqual(A.map(row=>row.map(asC)),expected);
    assert.deepEqual(outerAction(a,b,x).map(asC),q.matVec(expected,x.map(asC)));
    // Every 2 x 2 minor vanishes, and some entry is nonzero iff both columns are nonzero.
    for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++)
      for(let l=0;l<b.length;l++)for(let m=0;m<b.length;m++)cc(zmul(A[i][l],A[j][m]),zmul(A[i][m],A[j][l]));
    assert.equal(A.some(row=>row.some(z=>!isZero(z))),a.some(z=>!isZero(z))&&b.some(z=>!isZero(z)));
    const reversed=outerProduct(b,a);
    A.forEach((row,i)=>row.forEach((z,j)=>cc(zconj(z),reversed[j][i])));
  }
});

test('completeness for arbitrary orthonormal complex pairs generated from exact numerator columns',()=>{
  const rng=q.rng(81);
  for(let k=0;k<180;k++){
    const next=():ZComplex=>[BigInt(Math.floor(rng()*9)-4),BigInt(Math.floor(rng()*9)-4)];
    const a=next(), b=next(), v=[a,b], u:ZComplex[]=[[-b[0],b[1]],zconj(a)];
    const n=lengthSquared(v);
    if(!n)continue;
    const M=outerProduct(v,v),N=outerProduct(u,u);
    M.forEach((row,i)=>row.forEach((z,j)=>cc(zadd(z,N[i][j]),[i===j?n:0n,0n])));
    // The normalization step is independently checked with the quantum engine.
    const V=q.normalize(v.map(asC)), U=q.normalize(u.map(asC));
    assert.ok(q.abs(q.inner(V,U))<1e-10);
  }
});

test('identity and hypotheses: complete orthonormal pairs sum to I, unit-only or orthogonal-only pairs need not',()=>{
  for(const id of ['standard','complex']){
    const s=basisSum(id);
    assert.equal(s.identity,true);
    assert.deepEqual(s.sum,[[[s.divisor,0n],[0n,0n]],[[0n,0n],[s.divisor,0n]]]);
  }
  const nonorthogonal=basisSum('nonorthogonal');
  assert.equal(nonorthogonal.identity,false);
  assert.deepEqual(nonorthogonal.sum,[vec('2,1-i'),vec('1+i,2')]);
  const unnormalized=basisSum('unnormalized');
  assert.equal(unnormalized.identity,false);
  assert.deepEqual(unnormalized.sum,[vec('4,0'),vec('0,1')]);
  // Dropping spanning leaves only projection onto the shorter list's span.
  assert.deepEqual(outerProduct(vec('1,0'),vec('1,0')),[vec('1,0'),vec('0,0')]);
  // The scalar inner product differs from the matrix outer product.
  assert.deepEqual(outerProduct(vec('1,0'),vec('0,1')),[vec('0,1'),vec('0,0')]);
  assert.deepEqual(outerAction(vec('1,0'),vec('0,1'),vec('0,1')),vec('1,0'));
  assert.deepEqual(q.inner([q.c(1),q.c(0)],[q.c(0),q.c(1)]),q.c(0));
});

test('calculator exercises all basis options, zero, rectangular and invalid input',()=>{
  const d=defaults(mathLab);
  assert.equal(runMathLab(mathLab,d)[1].value,'[-i, 1] ; [1, i]');
  assert.equal(runMathLab(mathLab,d)[2].value,'-2i');
  assert.equal(runMathLab(mathLab,d)[3].value,'[-2i, 2]ᵀ');
  for(const key of Object.keys(basisCases)) assert.equal(runMathLab(mathLab,{...d,basis:key})[6].value,key==='standard'||key==='complex'?'Yes.':'No. The chosen columns are not an orthonormal basis.');
  assert.equal(runMathLab(mathLab,{...d,a:'0'})[3].value,'[0]ᵀ');
  assert.equal(runMathLab(mathLab,{...d,a:'1,2,3'})[1].label,'Outer product |a⟩⟨b| (3 × 2)');
  assert.throws(()=>runMathLab(mathLab,{...d,x:'1'}),/same positive number/);
  assert.throws(()=>runMathLab(mathLab,{...d,a:'1.2'}),/whole-number/);
  assert.throws(()=>basisSum('unknown'),/listed bases/);
  assert.throws(()=>outerProduct([],vec('1')),/at least one/);
});

test('Each basis option has its own name', () => {
  assert.deepEqual(mathLab.controls[3].options, [
    { value: 'standard', label: 'Standard unit basis' }, { value: 'complex', label: 'Complex orthonormal basis' },
    { value: 'nonorthogonal', label: 'Two nonorthogonal unit columns' }, { value: 'unnormalized', label: 'Orthogonal but not unit columns' },
  ]);
});

// Expected rows and messages: a separate exact calculation, not this lab's code.
test('Every row, label and alternate text on uneven inputs', () => {
  const cases: [Record<string, string>, [string, string][]][] = [
    [{ a: '1+i, 2', b: '3, -i, 1-2i', x: 'i, 2, 1+i', basis: 'standard' }, [
      ['Bra ⟨b|', '[3, i, 1 + 2i]'],
      ['Outer product |a⟩⟨b| (2 × 3)', '[3 + 3i, -1 + i, -1 + 3i] ; [6, 2i, 2 + 4i]'],
      ['⟨b|x⟩', '-1 + 8i'],
      ['Matrix times x', '[-9 + 7i, -2 + 16i]ᵀ'],
      ['Columns for the identity check', '[1, 0]ᵀ; [0, 1]ᵀ'],
      ['Sum of the two outer products', '[1, 0] ; [0, 1]'],
      ['Sum is the identity?', 'Yes.'],
      ['Arithmetic', 'Exact complex integers and fractions.'],
    ]],
    [{ a: '1+i, 2', b: '3, -i, 1-2i', x: 'i, 2, 1+i', basis: 'complex' }, [
      ['Bra ⟨b|', '[3, i, 1 + 2i]'],
      ['Outer product |a⟩⟨b| (2 × 3)', '[3 + 3i, -1 + i, -1 + 3i] ; [6, 2i, 2 + 4i]'],
      ['⟨b|x⟩', '-1 + 8i'],
      ['Matrix times x', '[-9 + 7i, -2 + 16i]ᵀ'],
      ['Columns for the identity check', '[1, i]ᵀ / √2; [i, 1]ᵀ / √2'],
      ['Sum of the two outer products', '[1, 0] ; [0, 1]'],
      ['Sum is the identity?', 'Yes.'],
      ['Arithmetic', 'Exact complex integers and fractions.'],
    ]],
    [{ a: '1+i, 2', b: '3, -i, 1-2i', x: 'i, 2, 1+i', basis: 'nonorthogonal' }, [
      ['Bra ⟨b|', '[3, i, 1 + 2i]'],
      ['Outer product |a⟩⟨b| (2 × 3)', '[3 + 3i, -1 + i, -1 + 3i] ; [6, 2i, 2 + 4i]'],
      ['⟨b|x⟩', '-1 + 8i'],
      ['Matrix times x', '[-9 + 7i, -2 + 16i]ᵀ'],
      ['Columns for the identity check', '[1, 1]ᵀ / √2; [1, i]ᵀ / √2'],
      ['Sum of the two outer products', '[1, (1 - i)/2] ; [(1 + i)/2, 1]'],
      ['Sum is the identity?', 'No. The chosen columns are not an orthonormal basis.'],
      ['Arithmetic', 'Exact complex integers and fractions.'],
    ]],
    [{ a: '1+i, 2', b: '3, -i, 1-2i', x: 'i, 2, 1+i', basis: 'unnormalized' }, [
      ['Bra ⟨b|', '[3, i, 1 + 2i]'],
      ['Outer product |a⟩⟨b| (2 × 3)', '[3 + 3i, -1 + i, -1 + 3i] ; [6, 2i, 2 + 4i]'],
      ['⟨b|x⟩', '-1 + 8i'],
      ['Matrix times x', '[-9 + 7i, -2 + 16i]ᵀ'],
      ['Columns for the identity check', '[2, 0]ᵀ; [0, 1]ᵀ'],
      ['Sum of the two outer products', '[4, 0] ; [0, 1]'],
      ['Sum is the identity?', 'No. The chosen columns are not an orthonormal basis.'],
      ['Arithmetic', 'Exact complex integers and fractions.'],
    ]],
  ];
  for (const [input, rows] of cases) assert.deepEqual(runMathLab(mathLab, input).map(r => [r.label, r.value]), rows);
});

test('Each refused input gets its own message, with the true limit', () => {
  const cases: [Record<string, string>, string][] = [
    [{ a: '1,x', b: 'i, 1', x: '1, -i', basis: 'complex' }, 'Ket a, entry 2: enter whole-number coordinates such as 3, i or 3-2i (at most 9 digits per part).'],
    [{ a: '1, i', b: 'x,1', x: '1, -i', basis: 'complex' }, 'Ket b, entry 1: enter whole-number coordinates such as 3, i or 3-2i (at most 9 digits per part).'],
    [{ a: '1, i', b: 'i, 1', x: 'x,1', basis: 'complex' }, 'Input ket x, entry 1: enter whole-number coordinates such as 3, i or 3-2i (at most 9 digits per part).'],
    [{ a: '1, i', b: 'i, 1', x: '1', basis: 'complex' }, 'Both vectors must have the same positive number of entries.'],
    [{ a: '1, i', b: 'i, 1', x: '1, -i', basis: 'other' }, 'Choose a listed value for Basis for the identity check.'],
  ];
  for (const [input, message] of cases) assert.throws(() => runMathLab(mathLab, input), { name: 'InputError', message });
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "−2i");
});
