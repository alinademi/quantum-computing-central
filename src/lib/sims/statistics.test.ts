import test from 'node:test';
import assert from 'node:assert/strict';
import {guess, GRID,binomialTails,confidenceInterval,equalTailPValue,estimate,samplingVariance,rejectNull,parseProbability,mathLab} from './statistics.ts';
import type {Rational} from './probability.ts';
import {defaults,runMathLab} from './math-lab.ts';

const R=(num:bigint,den=1n):Rational=>({num,den});
const alpha=R(1n,20n);
const equalRatio=(a:Rational,b:Rational)=>assert.equal(a.num*b.den,b.num*a.den);

// Independent enumeration of the 2^n individual ordered bit strings,
// not the binomial coefficient recurrence.
function countWeights(n:number,p:Rational):bigint[]{
  const sums=Array<bigint>(n+1).fill(0n);
  for(let x=0;x<2**n;x++){
    let w=1n,k=0;
    for(let j=0;j<n;j++){
      if((x>>j)&1){w*=p.num;k++;}
      else w*=p.den-p.num;
    }
    sums[k]+=w;
  }
  return sums;
}

test('worked ten-one example, zero and one chance cases, correlated copy counterexample',()=>{
  assert.deepEqual(estimate(10,10),R(1n));
  assert.deepEqual(samplingVariance(10,R(1n)),R(0n));
  assert.deepEqual(samplingVariance(10,R(1n,2n)),R(1n,40n));
  for(const k of [0,1])assert.deepEqual(samplingVariance(1,estimate(1,k)),R(0n));
  assert.deepEqual(samplingVariance(1,R(1n,2n)),R(1n,4n));
  const weights=countWeights(10,R(1n,2n));
  assert.equal(weights[10],1n);
  assert.equal(weights.reduce((x,y)=>x+y,0n),1024n);
  assert.deepEqual(equalTailPValue(10,10,R(1n,2n)),R(1n,512n));
  assert.ok(rejectNull(R(1n,512n),alpha));
  assert.deepEqual(confidenceInterval(10,10,alpha),{lower:691502n,upper:GRID,den:GRID});
  const L=Math.pow(1/40,1/10);
  assert.equal(L.toFixed(4),'0.6915');
  assert.ok(691502/1e6<=L&&L-691502/1e6<1e-6);
  assert.deepEqual(equalTailPValue(10,1,R(0n)),R(0n));
  assert.deepEqual(equalTailPValue(10,0,R(0n)),R(1n));
  assert.deepEqual(equalTailPValue(10,9,R(1n)),R(0n));
  assert.deepEqual(equalTailPValue(10,10,R(1n)),R(1n));
  // Correlated count is either 0 or 10 with equal probability.
  const phats=[estimate(10,0),estimate(10,10)].map(p=>Number(p.num)/Number(p.den));
  const mean=(phats[0]+phats[1])/2, variance=(phats[0]**2+phats[1]**2)/2-mean**2;
  assert.equal(mean,1/2);
  assert.equal(variance,1/4);
  assert.ok(variance>Number(samplingVariance(10,R(1n,2n)).num)/Number(samplingVariance(10,R(1n,2n)).den));
  assert.ok(confidenceInterval(10,0,alpha).upper<GRID/2n);
  assert.ok(confidenceInterval(10,10,alpha).lower>GRID/2n);
});

test('exact tails, sample mean expectation and variance agree with enumerating ordered outcomes',()=>{
  for(let n=1;n<=8;n++)for(let den=1n;den<=6n;den++)for(let a=0n;a<=den;a++){
    const p=R(a,den),weights=countWeights(n,p),total=den**BigInt(n);
    assert.equal(weights.reduce((x,y)=>x+y,0n),total);
    const first=weights.reduce((s,w,k)=>s+BigInt(k)*w,0n);
    const second=weights.reduce((s,w,k)=>s+BigInt(k*k)*w,0n);
    equalRatio(R(first,total*BigInt(n)),p);
    equalRatio(R(second*total-first*first,total*total*BigInt(n*n)),samplingVariance(n,p));
    for(let k=0;k<=n;k++){
      const lo=weights.slice(0,k+1).reduce((x,y)=>x+y,0n);
      const hi=weights.slice(k).reduce((x,y)=>x+y,0n);
      const t=binomialTails(n,k,p);
      assert.deepEqual(t,{lower:lo,upper:hi,den:total});
      const small=2n*(lo<hi?lo:hi);
      equalRatio(equalTailPValue(n,k,p),R(small>total?total:small,total));
    }
  }
});

test('exact interval endpoints bracket independently computed beta quantile fixtures; each tail bracket is tight',()=>{
  // Independent scipy.stats.beta.ppf reference endpoints rounded outward to 6 places.
  const data=[
    [10,0,R(1n,20n),0n,308498n],
    [10,10,R(1n,20n),691502n,GRID],
    [100,60,R(1n,20n),497209n,696706n],
    [20,12,R(1n,10n),393584n,782932n],
    [3,1,R(1n,100n),1669n,958600n],
    [1,0,R(1n,20n),0n,975000n],
    [1,1,R(1n,20n),25000n,GRID],
    [500,1,R(1n,20n),50n,11093n],
  ] as const;
  for(const [n,k,a,lower,upper] of data){
    const ci=confidenceInterval(n,k,a);
    assert.deepEqual(ci,{lower,upper,den:GRID});
    const below=(num:bigint,den:bigint)=>num*2n*a.den<=a.num*den;
    if(k>0){
      const here=binomialTails(n,k,R(lower,GRID)),next=binomialTails(n,k,R(lower+1n,GRID));
      assert.ok(below(here.upper,here.den));assert.ok(!below(next.upper,next.den));
    }
    if(k<n){
      const here=binomialTails(n,k,R(upper,GRID)),prev=binomialTails(n,k,R(upper-1n,GRID));
      assert.ok(below(here.lower,here.den));assert.ok(!below(prev.lower,prev.den));
    }
  }
});

test('exact null rejection and rounded interval noncoverage are bounded by alpha for all grid probabilities in small experiments',()=>{
  for(let n=1;n<=8;n++)for(const a of [R(1n,10n),alpha,R(1n,100n)]){
    const ci=Array.from({length:n+1},(_,k)=>confidenceInterval(n,k,a));
    for(let j=0n;j<=40n;j++){
      const p=R(j,40n),weights=countWeights(n,p);
      let rejected=0n,missed=0n;
      for(let k=0;k<=n;k++){
        const v=equalTailPValue(n,k,p);
        if(rejectNull(v,a))rejected+=weights[k];
        if(p.num*GRID<ci[k].lower*p.den||p.num*GRID>ci[k].upper*p.den){
          missed+=weights[k];
          assert.ok(rejectNull(v,a));
        }
      }
      const total=p.den**BigInt(n);
      assert.ok(rejected*a.den<=a.num*total);
      assert.ok(missed<=rejected);
    }
  }
  assert.equal(rejectNull(R(1n,20n),alpha),false);
  // n=1: p0 = α/2 at k=1 is exactly the accepted lower confidence endpoint.
  assert.deepEqual(equalTailPValue(1,1,R(1n,40n)),alpha);
});

test('calculator precision, valid and invalid inputs',()=>{
  const d=defaults(mathLab),rows=runMathLab(mathLab,d);
  assert.equal(rows[0].value,'1');
  assert.equal(rows[1].value,'1/2');
  assert.equal(rows[2].value,'√(1/40) ≈ 0.158114');
  assert.equal(rows[3].value,'0');
  assert.equal(rows[4].value,'[0.691502, 1.000000] (outward rounded)');
  assert.equal(rows[5].value,'1/512 (exact)');
  assert.match(rows[7].value,/^Reject/);
  assert.deepEqual(parseProbability('.5'),R(1n,2n));
  assert.deepEqual(parseProbability('0.125'),R(1n,8n));
  assert.deepEqual(parseProbability('100/100'),R(1n));
  assert.deepEqual(parseProbability('0'),R(0n));
  assert.match(runMathLab(mathLab,{...d,p0:'1'})[7].value,/^Do not reject/);
  assert.match(runMathLab(mathLab,{...d,n:'500',k:'500'})[5].value,/0 < p-value < 0.000001/);
  for(const p0 of ['','1/0','2','1.1','-0.3','1e-2','0.123456789'])assert.throws(()=>runMathLab(mathLab,{...d,p0}));
  for(const n of ['0','501','1.2','-2'])assert.throws(()=>runMathLab(mathLab,{...d,n}));
  for(const k of ['-1','11','2.5'])assert.throws(()=>runMathLab(mathLab,{...d,k}));
});

test('every readout keeps its own row and follows the confidence choice',()=>{
  const show=(n:string,k:string,p0:string,confidence:string)=>runMathLab(mathLab,{n,k,p0,confidence}).map(r=>r.label.replace(/^(\d+%).*/,'$1')+': '+r.value.replace(/\..*this level.*|\. This is not proof.*|\. The count.*/,''));
  // n=10, k=1, p₀=1/2. Tails: P(K<=1)=11/1024, so p = 22/1024 = 11/512 = 0.0215: rejected at 5%, kept at 1%.
  // Interval ends solve P(K>=1)=α/2 and P(K<=1)=α/2: 1-0.975^(1/10) = 0.0025285, 1-0.995^(1/10) = 0.0005011.
  const five=show('10','1','1/2','95'),one=show('10','1','1/2','99'),ten=show('10','1','1/2','90');
  assert.deepEqual(five.slice(0,4),['Observed fraction of ones (sample mean): 1/10','Observed fraction minus the claimed probability: -2/5',
    'Standard error if p₀ is true: √(1/40) ≈ 0.158114','Plug-in standard error estimate: √(9/1000) ≈ 0.0948683']);
  assert.match(five[4],/^95%: \[0\.002528, 0\.44/);assert.match(one[4],/^99%: \[0\.000501, 0\.54/);assert.match(ten[4],/^90%: \[0\.005116, 0\.39/);
  for(const rows of [five,one,ten])assert.equal(rows[5],'Equal-tailed two-sided p-value: 11/512 (exact)');
  assert.deepEqual([ten[6],five[6],one[6]],['Significance level α: 1/10','Significance level α: 1/20','Significance level α: 1/100']);
  assert.match(five[7],/: Reject/);assert.match(ten[7],/: Reject/);assert.match(one[7],/: Do not reject/);
});
test('rounded p-values and long fractions match independent sums',()=>{
  const d={n:'100',k:'60',p0:'1/2',confidence:'95'};
  // 2·Σ_{j>=60} C(100,j)/2^100 = 0.0568879..., summed here with factorials.
  const fact=(m:number):bigint=>m<2?1n:BigInt(m)*fact(m-1);
  let sum=0n;for(let j=60;j<=100;j++)sum+=fact(100)/(fact(j)*fact(100-j));
  assert.equal(Math.round(Number(2n*sum*10n**9n/2n**100n)/1e3),56888);
  assert.equal(runMathLab(mathLab,d)[5].value,'≈ 0.056888 (rounded to 6 decimal places)');
  // n=20, k=20, p₀=1/2: p = 2^-19 = 0.0000019073... stays above the small-value cut-off and rounds up.
  assert.equal(runMathLab(mathLab,{...d,n:'20',k:'20'})[5].value,'1/524288 (exact)');
  // One shot, no ones, p₀ = 1-10⁻⁸... has p = 2·10⁻⁸.
  assert.equal(runMathLab(mathLab,{...d,n:'1',k:'0',p0:'0.99999999'})[5].value,'1/50000000 (exact)');
  // 24 ones in 24 shots at p₀ = 0.6: p = 2·0.6^24 = 0.0000094769...
  assert.equal(runMathLab(mathLab,{...d,n:'24',k:'24',p0:'0.6'})[5].value,'≈ 0.000009 (rounded to 6 decimal places)');
  const long=runMathLab(mathLab,{...d,n:'499',k:'60',p0:'0.12345678'}).map(r=>r.value);
  assert.equal(long[1],'≈ -0.00321630');assert.equal(long[2],'≈ 0.0147263');
  assert.equal(runMathLab(mathLab,{...d,n:'500',k:'499',p0:'0.99999999'})[2].value,'≈ 0.00000447214');
  // 1/3 against 33333332/99999999 differs by 1/99999999.
  assert.equal(runMathLab(mathLab,{...d,n:'3',k:'1',p0:'33333332/99999999'})[1].value,'1/99999999');
  assert.equal(runMathLab(mathLab,{...d,n:'499',k:'166',p0:'33266533/99999999'})[1].value,'≈ -0.000000002665');
});
test('shot count errors name the real limit',()=>{
  for(const n of ['501','1000','99999'])assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),n}),/from 1 to 500/);
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "1/512 (exact)");
});

// The whole text of every label, hint, error message and row that a reader can see.
const failure=(f:()=>unknown):string=>{try{f();}catch(e){return (e as Error).message;}return 'no error';};
const refusal=(v:Record<string,string>)=>failure(()=>runMathLab(mathLab,{...defaults(mathLab),...v}));
const table=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,{...defaults(mathLab),...v}).map(r=>[r.label,r.value]));
const controls=()=>mathLab.controls.map(({label,initial,hint})=>[label,initial,hint]);

test('every label, both decisions in full, and every message',()=>{
  const notes='Tails are calculated with exact fractions; numbers marked ≈ are rounded. Each confidence endpoint is rounded outward by less than 0.000001. Assumes a fixed shot count and independent shots sharing one fixed probability.';
  assert.deepEqual(table({}),{'Observed fraction of ones (sample mean)':'1','Observed fraction minus the claimed probability':'1/2','Standard error if p₀ is true':'√(1/40) ≈ 0.158114','Plug-in standard error estimate':'0',
    '95% Clopper-Pearson confidence interval':'[0.691502, 1.000000] (outward rounded)','Equal-tailed two-sided p-value':'1/512 (exact)','Significance level α':'1/20',
    'Decision for H₀: p = p₀':'Reject at this level. The count is unusually extreme under the claim.','Precision and assumptions':notes});
  assert.equal(table({k:'5'})['Decision for H₀: p = p₀'],'Do not reject at this level. This is not proof of the claim.');
  assert.equal(table({k:'5'})['Equal-tailed two-sided p-value'],'1 (exact)');
  assert.deepEqual(controls(),[['Number of shots n','10','1 to 500 independent shots with the same probability.'],['Count of ones k','10','A whole number from 0 to n.'],
    ['Claimed probability p₀','1/2','Enter a probability from 0 to 1, as a decimal (up to eight places) or fraction (up to eight digits per part).'],['Confidence level','95',undefined]]);
  assert.deepEqual(mathLab.controls[3].options,[{value:'90',label:'90%'},{value:'95',label:'95%'},{value:'99',label:'99%'}]);
  for(const n of ['0','501','-2','1.2','x','1234567890'])assert.equal(refusal({n}),'Number of shots n must be a whole number from 1 to 500.');
  for(const k of ['-1','11','2.5','x'])assert.equal(refusal({k}),'Count of ones k must be a whole number from 0 to 10.');
  for(const p0 of ['','x','.','+','++1','-0.3','1e-2','0.123456789','1/123456789','123456789/1','0+.5','+ 0.5'])
    assert.equal(refusal({p0}),'Enter a probability from 0 to 1 as a fraction with up to 8 digits per part, such as 1/2, or a decimal with up to 8 places.');
  for(const p0 of ['2','1.1','3/2','12','+12.5','99999999999'])assert.equal(refusal({p0}),'The probability must be between 0 and 1.');
  assert.equal(refusal({p0:'1/0'}),'The denominator must be positive.');
  for(const p0 of ['0.12345678','12345678/99999999'])assert.equal(refusal({p0}),'no error');
  for(const n of [0,501,1.5])assert.equal(failure(()=>estimate(n,0)),'Choose 1 to 500 shots.');
  for(const k of [-1,4,1.5])assert.equal(failure(()=>estimate(3,k)),'The count of ones must be a whole number from 0 to the shot count.');
  for(const p of [R(-1n,2n),R(3n,2n),R(0n,0n)])assert.equal(failure(()=>samplingVariance(1,p)),'The probability must be between 0 and 1.');
  for(const a of [R(0n),R(1n)])assert.equal(failure(()=>confidenceInterval(1,1,a)),'The significance level must be strictly between 0 and 1.');
  assert.deepEqual(guess,{question:'Under a fair independent coin model, what is the equal-tailed two-sided p-value for 10 ones in 10 fixed shots?',choices:['1/512 (exact)','1/1024 (exact)','0'],answer:0,
    why:'At the starting n = k = 10 and p₀ = 1/2, both all-zero and all-one outcomes have probability 1/1024, so the two-sided value doubles that.'});
});
test('every usual way to write a probability is read, and no ones give a plug-in error of 0',()=>{
  const read:[string,Rational][]=[['01',R(1n)],['1.',R(1n)],['0.',R(0n)],['000',R(0n)],['00.5',R(1n,2n)],['+0.5',R(1n,2n)],['+.5',R(1n,2n)],['+1/2',R(1n,2n)],[' 01.00000000 ',R(1n)],[' +0.5',R(1n,2n)],['0.00000001',R(1n,100000000n)]];
  for(const [text,p] of read)assert.deepEqual(parseProbability(text),p);
  assert.deepEqual(table({p0:'+00.5'}),table({p0:'1/2'}));
  const none=table({k:'0'});
  assert.equal(none['Plug-in standard error estimate'],'0');assert.equal(none['Standard error if p₀ is true'],'√(1/40) ≈ 0.158114');assert.equal(none['Observed fraction of ones (sample mean)'],'0');
});
test('exact values up to 12 characters, and the 0.000001 cut-off of the p-value',()=>{
  const p='Equal-tailed two-sided p-value',gap='Observed fraction minus the claimed probability',se='Standard error if p₀ is true';
  // All n shots are ones, so p = 2·p₀ⁿ. 2·0.0007071² = 0.00000099998, 2·0.0007072² = 0.00000100026.
  assert.equal(table({n:'2',k:'2',p0:'0.0007071'})[p],'0 < p-value < 0.000001');
  assert.equal(table({n:'2',k:'2',p0:'0.0007072'})[p],'≈ 0.000001 (rounded to 6 decimal places)');
  assert.equal(table({n:'1',k:'1',p0:'50/99999999'})[p],'100/99999999 (exact)');
  assert.equal(table({n:'1',k:'1',p0:'500/99999999'})[p],'≈ 0.000010 (rounded to 6 decimal places)');
  assert.equal(table({n:'1',k:'1',p0:'99999899/99999999'})[gap],'100/99999999');
  assert.equal(table({n:'1',k:'1',p0:'99998999/99999999'})[gap],'≈ 0.0000100000');
  // √(1·1000)/1001 = 31.6227766/1001 and √(11·998)/1009 = 104.775951/1009.
  assert.equal(table({n:'1',k:'1',p0:'1/1001'})[se],'√(1000/1002001) ≈ 0.0315912');
  assert.equal(table({n:'1',k:'1',p0:'11/1009'})[se],'≈ 0.103841');
});
