import assert from 'node:assert/strict';
import test from 'node:test';
import { c, matMul, matVec } from '../quantum.ts';
import { guess, matrixVector, matrixMultiply, transpose, identity, determinant2, inverse2, parseMatrix2, mathLab, type IntMatrix, type Fraction } from './matrices.ts';
import { runMathLab } from './math-lab.ts';

test('all worked examples, including order of products and singular matrix counterexample',()=>{
  const a=parseMatrix2('1,1;0,1','A'),b=parseMatrix2('1,0;1,1','B'),v=[2n,3n];
  assert.deepEqual(matrixVector(a,v),[5n,3n]);
  assert.deepEqual(matrixMultiply(a,b),[[2n,1n],[1n,1n]]);
  assert.deepEqual(matrixMultiply(b,a),[[1n,1n],[1n,2n]]);
  assert.notDeepEqual(matrixMultiply(a,b),matrixMultiply(b,a));
  assert.deepEqual(transpose(a),[[1n,0n],[1n,1n]]);
  assert.deepEqual(identity(2),[[1n,0n],[0n,1n]]);
  assert.deepEqual(matrixVector(identity(2),v),v);
  assert.equal(determinant2(a),1n);
  assert.deepEqual(inverse2(a),[[{numerator:1n,denominator:1n},{numerator:-1n,denominator:1n}],[{numerator:0n,denominator:1n},{numerator:1n,denominator:1n}]]);
  assert.deepEqual(matrixVector([[1n,-1n],[0n,1n]],matrixVector(a,v)),v);
  const singular=[[1n,1n],[1n,1n]];
  assert.deepEqual(matrixVector(singular,[1n,-1n]),[0n,0n]);
  assert.equal(determinant2(singular),0n);
  assert.equal(inverse2(singular),null);
  assert.equal(mathLab.run({a:'1,1;0,1',b:'1,0;1,1',v:'2,3'}).at(-1)?.value,'[[1, -1]; [0, 1]]');
});

test('products, transpose and identities agree with an independent construction over random rectangular shapes',()=>{
  let state=7123;
  const r=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return BigInt(state%17-8);};
  const matrix=(m:number,n:number)=>Array.from({length:m},()=>Array.from({length:n},r));
  const numeric=(m:IntMatrix)=>m.map(row=>row.map(x=>c(Number(x))));
  for(let m=1;m<=4;m++)for(let n=1;n<=4;n++)for(let p=1;p<=4;p++){
    const a=matrix(m,n),b=matrix(n,p),v=Array.from({length:n},r);
    assert.deepEqual(matrixMultiply(a,b),matMul(numeric(a),numeric(b)).map(row=>row.map(x=>BigInt(x.re))));
    assert.deepEqual(matrixVector(a,v),matVec(numeric(a),v.map(x=>c(Number(x)))).map(x=>BigInt(x.re)));
    assert.deepEqual(transpose(transpose(a)),a);
    assert.deepEqual(transpose(matrixMultiply(a,b)),matrixMultiply(transpose(b),transpose(a)));
    assert.deepEqual(matrixMultiply(identity(m),a),a);
    assert.deepEqual(matrixMultiply(a,identity(n)),a);
  }
});

test('inverse entries are exact rational numbers; both products give identity independently',()=>{
  const matrices=[[[2n,0n],[0n,3n]],[[0n,2n],[3n,0n]],[[999999999n,999999998n],[999999998n,999999997n]]];
  for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++)for(let c=-2n;c<=2n;c++)for(let d=-2n;d<=2n;d++) matrices.push([[a,b],[c,d]]);
  const component=(a:bigint,x:Fraction,b:bigint,y:Fraction,want:bigint)=>{
    assert.ok(x.denominator>0n&&y.denominator>0n);
    assert.equal(a*x.numerator*y.denominator+b*y.numerator*x.denominator,want*x.denominator*y.denominator);
  };
  for(const a of matrices){
    const inv=inverse2(a);
    if(!inv){
      // Separate column-dependence check: 2D parallelogram area vanishes exactly.
      assert.equal(a[0][0]*a[1][1],a[0][1]*a[1][0]);
      continue;
    }
    for(let i=0;i<2;i++)for(let j=0;j<2;j++){
      const want=i===j?1n:0n;
      component(a[i][0],inv[0][j],a[i][1],inv[1][j],want);
      component(a[0][j],inv[i][0],a[1][j],inv[i][1],want);
    }
  }
  assert.equal(mathLab.run({a:'2,0;0,3',b:'1,0;1,1',v:'2,3'}).at(-1)?.value,'[[1/2, 0]; [0, 1/3]]');
  assert.match(mathLab.run({a:'1,1;1,1',b:'1,0;1,1',v:'2,3'}).at(-1)!.value,/No inverse/);
});

test('shape, number and input errors; rectangular products require compatible dimensions',()=>{
  assert.throws(()=>matrixMultiply([[1n,2n]],[[1n,2n]]),/columns/);
  assert.throws(()=>matrixVector([[1n,2n]],[1n]),/columns/);
  assert.throws(()=>inverse2([[1n,2n]]),/2 by 2/);
  assert.throws(()=>transpose([[1n],[2n,3n]]),/equal row lengths/);
  assert.throws(()=>parseMatrix2('1,2;3','A'),/2 by 2/);
  assert.throws(()=>parseMatrix2('1,2.5;3,4','A'),/whole number/);
  assert.throws(()=>mathLab.run({a:'1,2;3,4',b:'1,2;3,4',v:'3'}),/two whole numbers/);
});

// Expected rows and messages: a separate exact calculation, not this lab's code.
test('Every row, label and alternate text on uneven inputs', () => {
  const cases: [Record<string, string>, [string, string][]][] = [
    [{ a: '2,-3;4,5', b: '-1,7;0,6', v: '3,-2' }, [
      ['Av (column)', '[12, 2]ᵀ'],
      ['AB', '[[-2, -4]; [-4, 58]]'],
      ['BA', '[[26, 38]; [24, 30]]'],
      ['Identity I', '[[1, 0]; [0, 1]]'],
      ['Transpose of A', '[[2, 4]; [-3, 5]]'],
      ['Determinant of A', '22'],
      ['Inverse of A', '[[5/22, 3/22]; [-2/11, 1/11]]'],
    ]],
    [{ a: '2,-3;-4,6', b: '1,2;3,4', v: '1,5' }, [
      ['Av (column)', '[-13, 26]ᵀ'],
      ['AB', '[[-7, -8]; [14, 16]]'],
      ['BA', '[[-6, 9]; [-10, 15]]'],
      ['Identity I', '[[1, 0]; [0, 1]]'],
      ['Transpose of A', '[[2, -4]; [-3, 6]]'],
      ['Determinant of A', '0'],
      ['Inverse of A', 'No inverse: determinant is zero.'],
    ]],
    [{ a: '1,4;2,3', b: '0,-1;2,5', v: '7,1' }, [
      ['Av (column)', '[11, 17]ᵀ'],
      ['AB', '[[8, 19]; [6, 13]]'],
      ['BA', '[[-2, -3]; [12, 23]]'],
      ['Identity I', '[[1, 0]; [0, 1]]'],
      ['Transpose of A', '[[1, 2]; [4, 3]]'],
      ['Determinant of A', '-5'],
      ['Inverse of A', '[[-3/5, 4/5]; [2/5, -1/5]]'],
    ]],
  ];
  for (const [input, rows] of cases) assert.deepEqual(runMathLab(mathLab, input).map(r => [r.label, r.value]), rows);
});

test('Each refused input gets its own message, with the true limit', () => {
  const cases: [Record<string, string>, string][] = [
    [{ a: '1,2', b: '1,0;1,1', v: '2,3' }, 'Matrix A: enter a 2 by 2 matrix like 1,2;3,4 (semicolon between rows).'],
    [{ a: '1,1;0,1', b: '1,2,3;4,5,6', v: '2,3' }, 'Matrix B: enter a 2 by 2 matrix like 1,2;3,4 (semicolon between rows).'],
    [{ a: '1,x;0,1', b: '1,0;1,1', v: '2,3' }, 'Matrix A row 1, column 2: enter a signed whole number with at most nine digits.'],
    [{ a: '1,1;0,1', b: '1,0;1.5,1', v: '2,3' }, 'Matrix B row 2, column 1: enter a signed whole number with at most nine digits.'],
    [{ a: '1,1;0,1', b: '1,0;1,1', v: '1' }, 'Vector v: enter two whole numbers separated by a comma.'],
    [{ a: '1,1;0,1', b: '1,0;1,1', v: '1,2,3' }, 'Vector v: enter two whole numbers separated by a comma.'],
    [{ a: '1,1;0,1', b: '1,0;1,1', v: '1,1234567890' }, 'Vector entry 2: enter a signed whole number with at most nine digits.'],
  ];
  for (const [input, message] of cases) assert.throws(() => runMathLab(mathLab, input), { name: 'InputError', message });
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "[5, 3]ᵀ");
});
