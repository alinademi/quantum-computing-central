import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { type GMatrix, g, multiply, parseGaussianMatrix as M, adjoint } from './conjugate-transpose.ts';
import { guess, trace, shearBasis, mathLab } from './trace.ts';
import { defaults, runMathLab } from './math-lab.ts';

const A=M('1 2;3 4'),B=M('0 1;0 0'), I=M('1 0;0 1');
const asQ=(m:GMatrix)=>m.map(row=>row.map(z=>q.c(Number(z.re),Number(z.im))));
const independentTrace=(m:q.Matrix)=>g(BigInt(m.reduce((s,row,j)=>s+row[j].re,0)),BigInt(m.reduce((s,row,j)=>s+row[j].im,0)));

test('worked examples: trace, product orders and changed basis',()=>{
  assert.deepEqual(trace(A),g(5n));
  assert.deepEqual(trace(multiply(I,I)),g(2n));
  assert.equal(trace(I).re*trace(I).re,4n);
  assert.deepEqual(multiply(A,B),M('0 1;0 3'));
  assert.deepEqual(multiply(B,A),M('3 4;0 0'));
  assert.deepEqual(trace(multiply(A,B)),g(3n));
  assert.deepEqual(trace(multiply(B,A)),g(3n));
  const changed=shearBasis(A,1n);
  assert.deepEqual(changed.s,M('1 1;0 1'));
  assert.deepEqual(changed.sinv,M('1 -1;0 1'));
  assert.deepEqual(changed.transformed,M('-2 -4;3 7'));
  assert.deepEqual(trace(changed.transformed),g(5n));
  assert.deepEqual(trace(M('i 0;0 1')),g(1n,1n));
});

test('cyclicity for rectangular products and not arbitrary reordering',()=>{
  const row=M('1 2'),col=M('3;4');
  assert.deepEqual(multiply(row,col),M('11'));
  assert.deepEqual(multiply(col,row),M('3 6;4 8'));
  assert.deepEqual(trace(multiply(row,col)),g(11n));
  assert.deepEqual(trace(multiply(col,row)),g(11n));
  const e12=M('0 1;0 0'),e21=M('0 0;1 0'),e11=M('1 0;0 0');
  assert.deepEqual(trace(multiply(multiply(e12,e21),e11)),g(1n));
  assert.deepEqual(trace(multiply(multiply(e12,e11),e21)),g(0n));
  assert.deepEqual(trace(multiply(multiply(e21,e11),e12)),g(1n)); // cyclic permutation
});

test('seeded independent products verify cyclicity and complex trace',()=>{
  const rnd=q.rng(1234);
  const make=(rows:number,cols:number)=>Array.from({length:rows},()=>Array.from({length:cols},()=>g(BigInt(Math.floor(7*rnd())-3),BigInt(Math.floor(7*rnd())-3))));
  for(let m=1;m<=3;m++)for(let n=1;n<=3;n++)for(let k=0;k<24;k++){
    const a=make(m,n),b=make(n,m);
    const x=trace(multiply(a,b)),y=trace(multiply(b,a));
    assert.deepEqual(x,independentTrace(q.matMul(asQ(a),asQ(b))));
    assert.deepEqual(y,independentTrace(q.matMul(asQ(b),asQ(a))));
    assert.deepEqual(x,y);
  }
});

test('shear basis inverse and independent coordinate formula for many inputs',()=>{
  const rnd=q.rng(61);
  for(let j=0;j<50;j++){
    const a=Array.from({length:2},()=>Array.from({length:2},()=>g(BigInt(Math.floor(rnd()*5)-2),BigInt(Math.floor(rnd()*5)-2))));
    for(let t=-3n;t<=3n;t++){
      const r=shearBasis(a,t);
      assert.deepEqual(multiply(r.s,r.sinv),I);
      assert.deepEqual(multiply(r.sinv,r.s),I);
      // Write the new columns by applying A to the tilted axes and converting
      // back: (x,y) has new coordinates (x-ty,y).
      const v0=q.matVec(asQ(a),[q.c(1),q.c(0)]),v1=q.matVec(asQ(a),[q.c(Number(t)),q.c(1)]);
      const convert=(v:q.State)=>[q.sub(v[0],q.scale(v[1],Number(t))),v[1]];
      const x=convert(v0),y=convert(v1);
      assert.deepEqual(r.transformed,[0,1].map(i=>[x[i],y[i]].map(z=>g(BigInt(z.re),BigInt(z.im)))));
      assert.deepEqual(trace(r.transformed),trace(a));
    }
  }
  const r=shearBasis(A,1n);
  assert.notDeepEqual(trace(multiply(adjoint(r.s),multiply(A,r.s))),trace(A)); // dagger is not inverse for a nonunitary change
});

test('lab defaults, malformed and rectangular input, large exact shear',()=>{
  const rows=runMathLab(mathLab,defaults(mathLab));
  assert.equal(rows[0].value,'5');
  assert.equal(rows.at(-1)?.value,'5');
  assert.deepEqual(trace(shearBasis(A,999_999_999n).transformed),g(5n));
  assert.throws(()=>trace(M('1 2')),/square/);
  assert.throws(()=>trace([]),/square/);
  assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),b:'1'}),/2 by 2/);
  assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),t:'1.2'}));
  assert.deepEqual(runMathLab(mathLab,{...defaults(mathLab),t:'−1'}),runMathLab(mathLab,{...defaults(mathLab),t:'-1'}));
  assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),a:'2.1'}));
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "5");
});

test('lab shows the hand-worked products and the matrix in new coordinates',()=>{
  const shown=Object.fromEntries(mathLab.run({a:'1 2;3 4',b:'0 1;0 0',t:'1'}).map(r=>[r.label,r.value]));
  for(const [label,value] of Object.entries({'AB':'[0, 1] [0, 3]','BA':'[3, 4] [0, 0]','Trace of AB':'3','Trace of BA':'3','New basis columns S':'[1, 1] [0, 1]','Same map in new coordinates S⁻¹AS':'[-2, -4] [3, 7]'}))assert.equal(shown[label],value,label);
});

test('each wrong input gets its own message',()=>{
  assert.throws(()=>trace(M('1 2')),{name:'InputError',message:'Trace needs a square matrix with at least one row.'});
  for(const bad of ['1 2','1;2','5'])
    assert.throws(()=>shearBasis(M(bad),1n),{name:'InputError',message:'The basis change in this lab needs a 2 by 2 matrix.'});
  for(const key of ['a','b'])for(const bad of ['1 2','1;2','5'])
    assert.throws(()=>mathLab.run({...defaults(mathLab),[key]:bad}),{name:'InputError',message:'This lab needs two 2 by 2 matrices.'});
  for(const [key,start] of [['a','Matrix A, row 1'],['b','Matrix B, row 1'],['t','Basis tilt t']])
    assert.throws(()=>mathLab.run({...defaults(mathLab),[key]:'x'}),(e:Error)=>e.message.startsWith(start));
});

test('every row of an uneven complex example matches a separate calculation',()=>{
  // Values from a separate Python program that builds them from the entries.
  assert.deepEqual(mathLab.run({a:'1 2+i;i 3',b:'2 1;1-i -1',t:'-2'}).slice(0,8).map(r=>[r.label,r.value]),[
    ['Trace of A','4'],
    ['AB','[5-i, -1-i] [3-i, -3+i]'],
    ['BA','[2+i, 7+2i] [1-2i, -i]'],
    ['Trace of AB','2'],
    ['Trace of BA','2'],
    ['New basis columns S','[1, -2] [0, 1]'],
    ['Same map in new coordinates S⁻¹AS','[1+2i, 6-3i] [i, 3-2i]'],
    ['Trace of S⁻¹AS','4'],
  ]);
});

test('the limits named in the hints are the real ones',()=>{
  const hint=(key:string)=>mathLab.controls.find(x=>x.key===key)!.hint??'';
  const run=(input:Record<string,string>)=>mathLab.run({...defaults(mathLab),...input});
  assert.ok(hint('a').includes('2 by 2'));
  assert.ok(hint('b').includes('from -1000 to 1000'));
  assert.ok(hint('t').includes('up to nine digits'));
  for(const input of [{b:'1000 -1000;1000i -1000i'},{t:'999999999'},{t:'-999999999'}] as Record<string,string>[])assert.ok(run(input).length>0,JSON.stringify(input));
  for(const input of [{b:'1001 0;0 0'},{b:'0 0;0 -1001i'},{t:'1000000000'},{a:'1 0 0;0 1 0;0 0 1'}] as Record<string,string>[])assert.throws(()=>run(input),{name:'InputError'},JSON.stringify(input));
});
