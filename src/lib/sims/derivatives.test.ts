import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, differenceRates,gradient,mathLab } from './derivatives.ts';
import { defaults,runMathLab } from './math-lab.ts';
import * as q from '../quantum.ts';
import { fraction } from './matrices.ts';

test('text examples use exact fractions and verify the kink limits',()=>{
  assert.deepEqual(differenceRates('square',2n,2n),{left:fraction(7n,2n),right:fraction(9n,2n),derivative:4n});
  assert.deepEqual(gradient(2n,1n),[4n,4n]);
  for(const k of [1n,2n,7n,1000n]){
    const r=differenceRates('absolute',0n,k);
    assert.deepEqual(r.left,fraction(-1n,1n));assert.deepEqual(r.right,fraction(1n,1n));assert.equal(r.derivative,null);
  }
  const G=(x:bigint,y:bigint)=>x===0n&&y===0n?fraction(0n,1n):fraction(x*y,x*x+y*y);
  for(const t of [-3n,-1n,1n,2n]){
    assert.deepEqual(G(t,0n),fraction(0n,1n));assert.deepEqual(G(0n,t),fraction(0n,1n));
    assert.deepEqual(G(t,t),fraction(1n,2n));
  }
});
test('finite difference quotient independently expands to 2x ± h; gradient coordinates from separate changes',()=>{
  const rng=q.rng(431);
  for(let j=0;j<200;j++){
    const x=BigInt(Math.floor(rng()*201)-100),y=BigInt(Math.floor(rng()*201)-100),k=BigInt(1+Math.floor(rng()*1000));
    const rates=differenceRates('square',x,k);
    assert.deepEqual(rates.left,fraction(2n*x*k-1n,k));
    assert.deepEqual(rates.right,fraction(2n*x*k+1n,k));
    assert.equal(rates.derivative,2n*x);
    const [a,b]=gradient(x,y);
    const F=(u:bigint,v:bigint)=>u*u+2n*v*v;
    assert.equal(F(x+1n,y)-F(x-1n,y),2n*a);
    assert.equal(F(x,y+1n)-F(x,y-1n),2n*b);
    // Exact first-order expansion: remainder is quadratic in the step.
    const p=BigInt(Math.floor(rng()*9)-4),r=BigInt(Math.floor(rng()*9)-4);
    const residual=F(x+p,y+r)-F(x,y)-a*p-b*r;
    assert.equal(residual,p*p+2n*r*r);
    assert.ok((a*p+b*r)**2n<=(a*a+b*b)*(p*p+r*r));
    // Central difference along the sim's gradient checks its predicted directional change.
    const along=F(x+a,y+b)-F(x-a,y-b);
    const independentNorm=(2n*x)**2n+(4n*y)**2n;
    assert.equal(along,2n*independentNorm);
    assert.equal(a*a+b*b,independentNorm);
    const abs=differenceRates('absolute',x,k);
    if(x!==0n)assert.equal(abs.derivative,x<0n?-1n:1n);
  }
});
test('lab validates the selected curve, point and positive step',()=>{
  const rows=runMathLab(mathLab,defaults(mathLab));
  assert.ok(rows.some(r=>r.label==='Slope from the right'&&r.value==='9/2'));
  assert.ok(rows.some(r=>r.label==='Gradient of F(x,y) = x² + 2y²'&&r.value==='(4, 4)'));
  assert.ok(runMathLab(mathLab,{curve:'absolute',x:'0',y:'1',k:'100'}).some(r=>r.value.includes('corner')));
  for(const k of ['0','-1','0.1','bad'])assert.throws(()=>runMathLab(mathLab,{curve:'square',x:'2',y:'1',k}));
  assert.throws(()=>runMathLab(mathLab,{curve:'unknown',x:'1',y:'0',k:'1'}));
  assert.throws(()=>runMathLab(mathLab,{curve:'square',x:'1.1',y:'0',k:'1'}));
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "4");
});

test('every readout matches slopes worked out by hand, on both curves and both sides of the corner',()=>{
  const rows=(curve:string,x:string,k:string,y:string)=>runMathLab(mathLab,{curve,x,k,y}).slice(0,5).map(row=>row.value);
  // x² at -3 with step 1/5: (9-10.24)·5 = -31/5 and (7.84-9)·5 = -29/5.
  assert.deepEqual(rows('square','-3','5','-2'),['1/5','-31/5','-29/5','-6','(-6, -8)']);
  assert.deepEqual(rows('square','2','1000','3'),['1/1000','3999/1000','4001/1000','4','(4, 12)']);
  assert.deepEqual(rows('square','0','1','0'),['1','-1','1','0','(0, 0)']);
  assert.deepEqual(rows('absolute','5','3','2'),['1/3','1','1','1','(10, 8)']);
  assert.deepEqual(rows('absolute','-1','1','7'),['1','-1','-1','-1','(-2, 28)']);
  assert.deepEqual(rows('absolute','0','4','1'),['1/4','-1','1','Does not exist at the corner','(0, 4)']);
});

// The whole text of every label, hint, error message and row that a reader can see.
const failure=(f:()=>unknown):string=>{try{f();}catch(e){return (e as Error).message;}return 'no error';};
const refusal=(v:Record<string,string>)=>failure(()=>runMathLab(mathLab,{...defaults(mathLab),...v}));
const table=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,{...defaults(mathLab),...v}).map(r=>[r.label,r.value]));
const controls=()=>mathLab.controls.map(({label,initial,hint})=>[label,initial,hint]);

test('every label and every message',()=>{
  assert.deepEqual(table({}),{'Step h':'1/2','Slope from the left':'7/2','Slope from the right':'9/2','Derivative at x':'4','Gradient of F(x,y) = x² + 2y²':'(4, 4)','Precision':'Exact rational arithmetic'});
  assert.deepEqual(controls(),[['One-variable curve','square',undefined],['Position x','2','Whole number with at most nine digits.'],
    ['Step denominator k (step = 1/k)','2','Positive whole number with at most nine digits; try a larger value.'],['Second coordinate y (for the gradient)','1','Whole number with at most nine digits.']]);
  assert.deepEqual(mathLab.controls[0].options,[{value:'square',label:'f(x) = x²'},{value:'absolute',label:'f(x) = |x|'}]);
  assert.equal(refusal({x:'-999999999',y:'999999999',k:'999999999'}),'no error');
  for(const bad of ['1000000000','1.1']){
    assert.equal(refusal({x:bad}),'Position x: enter a signed whole number with at most nine digits.');
    assert.equal(refusal({y:bad}),'Coordinate y: enter a signed whole number with at most nine digits.');
  }
  for(const k of ['0','-2','1000000000','0.1','x'])assert.equal(refusal({k}),'Step denominator must be a whole number from 1 to 999999999.');
  assert.equal(failure(()=>differenceRates('square',1n,0n)),'The step denominator must be positive.');
  assert.equal(failure(()=>differenceRates('cube' as 'square',1n,1n)),'Choose a listed curve.');
  assert.deepEqual(guess,{question:'For the starting curve f(x) = x² at x = 2, what is the exact derivative?',choices:['4','7/2','9/2'],answer:0,
    why:'At x = 2 the derivative is 2x = 4; the left and right finite-step slopes need not equal it.'});
});
