import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { guess, scalarSolution, exponentialSolution, qubitSolution, parseTime, mathLab, DISPLAY_TOLERANCE } from './calculus-odes.ts';
import { defaults,runMathLab } from './math-lab.ts';

function close(a:number,b:number,epsilon=DISPLAY_TOLERANCE){assert.ok(Math.abs(a-b)<=epsilon, `${a} differs from ${b}`);}
function closeState(a:q.State,b:q.State,epsilon=DISPLAY_TOLERANCE){a.forEach((z,j)=>{close(z.re,b[j].re,epsilon);close(z.im,b[j].im,epsilon);});}
const generator=(s:q.State)=>q.matVec(q.X,s).map(z=>q.mul(q.c(0,-1),z));

test('scalar initial-value solution, text figures and exact independent central differences',()=>{
  assert.deepEqual(scalarSolution(0n),{value:1n,rate:0n});
  assert.deepEqual(scalarSolution(2n),{value:5n,rate:4n});
  for(let t=-20n;t<=20n;t++){
    assert.equal(scalarSolution(t+1n).value-scalarSolution(t-1n).value,2n*scalarSolution(t).rate);
    assert.equal((t+1n)**2n-(t-1n)**2n,4n*t); // derivative of y=t², same as y=t²+1
  }
});
test('qubit evolution matches independent gate construction, generator, norms, and finite differences',()=>{
  closeState(qubitSolution(0).state,q.ket0());
  closeState(qubitSolution(Math.PI/2).state,[q.c(0),q.c(0,-1)]);
  assert.deepEqual(q.matMul(q.X,q.X),q.I);
  const random=q.rng(805);
  for(let j=0;j<100;j++){
    const t=200*random()-100,o=qubitSolution(t);
    closeState(o.state,q.matVec(q.RX(2*t),q.ket0()));
    closeState(o.rate,generator(o.state));close(o.normSquared,1);
    close(2*q.inner(o.state,o.rate).re,0);
    const h=1e-4;
    if(Math.abs(t)+h<=100){
      const p=qubitSolution(t+h).state,m=qubitSolution(t-h).state;
      const derivative=p.map((z,k)=>q.scale(q.sub(z,m[k]),1/(2*h)));
      closeState(derivative,o.rate);
    }
    const backwards=q.matVec(q.RX(-2*t),o.state);
    closeState(backwards,q.ket0());
  }
});
test('counterexamples for dropping Hermiticity or time-independence',()=>{
  const t=2;
  const y0=q.ket0(), growing=y0.map(z=>q.scale(z,Math.exp(t)));
  const H=q.I.map(r=>r.map(z=>q.mul(q.c(0,1),z)));
  const growthDerivative=q.matVec(H,growing).map(z=>q.mul(q.c(0,-1),z));
  closeState(growthDerivative,growing);
  close(q.norm2(growing),Math.exp(2*t));assert.ok(q.norm2(growing)>1);
  const correct=qubitSolution(t*t/2),wrong=qubitSolution(t*t);
  const dt=1e-5;
  const diff=(f:(time:number)=>q.State)=>f(t+dt).map((z,j)=>q.scale(q.sub(z,f(t-dt)[j]),1/(2*dt)));
  closeState(diff(u=>qubitSolution(u*u/2).state),generator(correct.state).map(z=>q.scale(z,t)));
  const wrongDerivative=diff(u=>qubitSolution(u*u).state),wanted=generator(wrong.state).map(z=>q.scale(z,t));
  assert.ok(q.norm2(wrongDerivative.map((z,i)=>q.sub(z,wanted[i])))>0.5);
});
test('input validation and numerical display',()=>{
  const rows=runMathLab(mathLab,defaults(mathLab));
  assert.ok(rows.some(r=>r.label==="Scalar derivative y'(t)"&&r.value==='4'));
  assert.ok(rows.some(r=>r.label==='Qubit squared norm'&&r.value==='≈ 1.00000000'));
  // Independent high-precision values at t=1: cos(1)=.540302305868...,
  // sin(1)=.841470984807...; check the actual 8-place displayed state and rate.
  const unitTime=runMathLab(mathLab,{t:'0',qt:'1'});
  assert.equal(unitTime.find(r=>r.label==='Qubit state from |0⟩')!.value,'≈ [0.54030231 + 0.00000000i, 0.00000000 - 0.84147098i]ᵀ');
  assert.equal(unitTime.find(r=>r.label==='Qubit rate of change')!.value,'≈ [-0.84147098 + 0.00000000i, 0.00000000 - 0.54030231i]ᵀ');
  // Every readout at settings that separate sign, magnitude and row mix-ups.
  // cos and sin of 1, 2.5 and 100 are known decimals, not computed here.
  const value=(t:string,qt:string)=>runMathLab(mathLab,{t,qt}).map(r=>r.value);
  assert.deepEqual(value('-3','-1').slice(0,5),['10','-6',
    '≈ [0.54030231 + 0.00000000i, 0.00000000 + 0.84147098i]ᵀ','≈ [0.84147098 + 0.00000000i, 0.00000000 - 0.54030231i]ᵀ','≈ 1.00000000']);
  assert.deepEqual(value('5','2.5').slice(0,5),['26','10',
    '≈ [-0.80114362 + 0.00000000i, 0.00000000 - 0.59847214i]ᵀ','≈ [-0.59847214 + 0.00000000i, 0.00000000 + 0.80114362i]ᵀ','≈ 1.00000000']);
  assert.deepEqual(value('0','100').slice(0,5),['1','0',
    '≈ [0.86231887 + 0.00000000i, 0.00000000 + 0.50636564i]ᵀ','≈ [0.50636564 + 0.00000000i, 0.00000000 - 0.86231887i]ᵀ','≈ 1.00000000']);
  // Close to π both the sine and the rate are about -3·10⁻¹⁵: shown as 0, without a minus sign.
  assert.deepEqual(value('0','3.14159265358979').slice(2,4),['≈ [-1.00000000 + 0.00000000i, 0.00000000 + 0.00000000i]ᵀ','≈ [0.00000000 + 0.00000000i, 0.00000000 + 1.00000000i]ᵀ']);
  assert.equal(value('0','0.00000012')[2],'≈ [1.00000000 + 0.00000000i, 0.00000000 - 0.00000012i]ᵀ');
  for(const t of ['','NaN','Infinity','101','-101','1e2','abc'])assert.throws(()=>parseTime(t));
  for(const t of ['-100','100','0','.5','-1.2'])assert.ok(Number.isFinite(parseTime(t)));
  for(const t of ['100.00000000000000001','-100.00000000000000001'])assert.throws(()=>parseTime(t),/between/);
  assert.equal(parseTime('100.00000000000000000'),100);
  assert.equal(parseTime('−100.00000000000000000'),-100);
  assert.equal(parseTime('−1'),-1);
  assert.throws(()=>qubitSolution(NaN));
  assert.throws(()=>runMathLab(mathLab,{t:'1/2',qt:'0'}),/Scalar time/);
  assert.throws(()=>runMathLab(mathLab,{t:'0',qt:'bad'}),/Qubit time/);
});

test('exponential scalar solution and the fixed-energy eigenstate rule',()=>{
  // Independently integrate the constant-rate rule with the convergent
  // exponential series. The scalar formula in the text applies also to k=0.
  for (const k of [-2,0,1.5]) for(const t of [-1,0,0.7,2]){
    const sum=(x:number)=>{
      let term=1,total=1;
      for(let j=1;j<=70;j++){term*=x/j;total+=term;}
      return total;
    };
    const y0=3, exact=y0*sum(k*t);
    const solved=exponentialSolution(q.c(y0),q.c(k),t);
    closeState([solved.value],[q.c(exact)]);
    closeState([solved.rate],[q.c(k*exact)]);
    const h=1e-5;
    close((y0*sum(k*(t+h))-y0*sum(k*(t-h)))/(2*h),k*exact,1e-6);
    const {state,rate}=qubitSolution(t);
    // Columns of exp(-itX) are exchanged; add them for the +1 eigenstate.
    const phase=q.add(state[0],state[1]), phaseRate=q.add(rate[0],rate[1]);
    const exponential=exponentialSolution(q.c(1),q.c(0,-1),t);
    closeState([exponential.value],[phase]);closeState([exponential.rate],[phaseRate]);
    const independent=q.expi(-t);
    closeState([phase],[independent]);
    closeState([phaseRate],[q.mul(q.c(0,-1),independent)]);
  }
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "5");
});

// The whole text of every label, hint, error message and row that a reader can see.
const failure=(f:()=>unknown):string=>{try{f();}catch(e){return (e as Error).message;}return 'no error';};
const refusal=(v:Record<string,string>)=>failure(()=>runMathLab(mathLab,{...defaults(mathLab),...v}));
const table=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,{...defaults(mathLab),...v}).map(r=>[r.label,r.value]));
const controls=()=>mathLab.controls.map(({label,initial,hint})=>[label,initial,hint]);

test('every label, the 30-character limit, and every message',()=>{
  // cos 1 and sin 1 as in the test above.
  assert.deepEqual(table({qt:'1'}),{"Scalar y(t) for y'=2t, y(0)=1":'5',"Scalar derivative y'(t)":'4',
    'Qubit state from |0⟩':'≈ [0.54030231 + 0.00000000i, 0.00000000 - 0.84147098i]ᵀ','Qubit rate of change':'≈ [-0.84147098 + 0.00000000i, 0.00000000 - 0.54030231i]ᵀ',
    'Qubit squared norm':'≈ 1.00000000','Precision':'Scalar values exact; qubit numbers rounded to 8 decimal places; tested absolute tolerance 10⁻⁸ (runtime-dependent).'});
  assert.deepEqual(controls(),[['Scalar time t','2','Whole-number time with at most nine digits.'],
    ['Qubit time (reduced Planck constant ħ = 1, H = X)','1.5707963267948966','Decimal number from −100 to 100, up to 30 characters. The angle t is in radians; the starting value is π/2.']]);
  assert.equal(parseTime('1.'+'0'.repeat(28)),1);
  for(const qt of ['1.'+'0'.repeat(29),'1e2',''])assert.equal(refusal({qt}),'Qubit time: enter a decimal number of at most 30 characters.');
  for(const qt of ['100.1','-101'])assert.equal(refusal({qt}),'Qubit time: enter a decimal between -100 and 100.');
  assert.equal(table({t:'-999999999'})["Scalar derivative y'(t)"],'-1999999998');
  for(const t of ['1000000000','1/2'])assert.equal(refusal({t}),'Scalar time: enter a signed whole number with at most nine digits.');
  for(const t of [NaN,100.5,-100.5])assert.equal(failure(()=>qubitSolution(t)),'Enter a finite time between -100 and 100.');
  assert.equal(failure(()=>qubitSolution(-100)),'no error');
  assert.deepEqual(guess,{question:'With y′ = 2t and y(0) = 1, what is y(2)?',choices:['4','9','5'],answer:2,why:'At the starting t = 2, integrating gives y(t) = 1 + t², hence 5.'});
});
