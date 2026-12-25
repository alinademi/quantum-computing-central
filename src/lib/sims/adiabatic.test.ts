import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { evolution,path,avoidedPath,adiabaticScale } from './adiabatic.ts';

import { checkLabs,close,state } from './gate-lab-checks.ts';
const {run}=await checkLabs(['adiabatic']);
test('adiabatic midpoint evolution maintains norm, converges under step refinement and follows the gapped ground state at long time',()=>{
 for(const t of [1,5,20,50,100]){
  const a=evolution(t,1000).at(-1)!.psi,b=evolution(t,2000).at(-1)!.psi;
  assert.ok(g.fidelity(a,b)>1-1e-5);close(q.norm2(a),1);
 }
 assert.ok(q.probs(evolution(100).at(-1)!.psi)[0]>.99);
 assert.ok(q.probs(evolution(1).at(-1)!.psi)[0]<.8);
});
test('gap minimum and non-monotonic finite-time following',()=>{const p=path(5);close(Math.min(...p.map(s=>s.gap)),Math.SQRT2);assert.ok(p.at(-1)!.ground>.9999);assert.ok(Math.min(...p.map(s=>s.ground))<.97);assert.ok(path(20).at(-1)!.ground<p.at(-1)!.ground);});
test('adjustable avoided crossing has an exact ground start and inverse-square time scale',()=>{
 for(const [gap,t] of [[1,12.5],[.5,49],[.25,192]]){
  const p=avoidedPath(t,gap),fine=avoidedPath(t,gap,16000);
  close(Math.min(...p.map(x=>x.gap)),gap);
  const initial=p[0].psi,r=Math.hypot(1,gap/2),h=q.Z.map((row,i)=>row.map((z,j)=>q.add(q.scale(z,-1),q.scale(q.X[i][j],-gap/2))));
  state(q.matVec(h,initial),initial.map(v=>q.scale(v,-r)));
  assert.ok(Math.abs(p.at(-1)!.ground-fine.at(-1)!.ground)<1e-5);
  assert.ok(p.at(-1)!.ground>.985);
 }
 close(adiabaticScale(.25)/adiabaticScale(.5),4);
 assert.ok(avoidedPath(12.5,.25).at(-1)!.ground<.8);
});

test('instantaneous gaps differ from the minimum gap on both paths',()=>{
 const p=path(5);
 close(p[0].gap,2);close(p.at(-1)!.gap,2);close(p[5].gap,Math.SQRT2);
 const lab=run('adiabatic',{time:'5'});
 lab.forEach((step,i)=>{
  close(Number(step.rows!.find(r=>r.label==='Instantaneous energy gap')!.value),p[i].gap,1e-5);
  close(Number(step.rows!.find(r=>r.label==='Minimum gap')!.value),Math.SQRT2,1e-5);
 });
 for(const minimum of [1,.5,.25]){
  const a=avoidedPath(1,minimum);
  close(a[0].gap,Math.sqrt(4+minimum**2));close(a.at(-1)!.gap,a[0].gap);close(a[5].gap,minimum);
 }
});

test('each displayed refinement difference compares the same time and Hamiltonian',()=>{for(const t of [1,5,20,50,100]){const coarse=path(t),fine=path(t,2000);run('adiabatic',{time:String(t)}).forEach((step,i)=>close(Number(step.rows!.find(r=>r.label.startsWith('Probability change on doubling'))!.value),Math.abs(coarse[i].ground-fine[i].ground),1e-8));}});

// Independent explicit component equations; no production gates, eigenkets, or integration helpers.
type Vec = [number,number,number,number];
type Field = (s:number)=>[number,number];
const refGround=(x:number,z:number):Vec=>{const r=Math.hypot(x,z);return [Math.sqrt((1-z/r)/2),0,Math.sqrt((1+z/r)/2),0];};
const refProb=(v:Vec,x:number,z:number)=>{const g=refGround(x,z);return (g[0]*v[0]+g[2]*v[2])**2+(g[0]*v[1]+g[2]*v[3])**2;};
function refPath(time:number,steps:number,field:Field,rk4=false){
 let v=refGround(...field(0));const out=[v],ds=1/steps;
 const add=(a:Vec,b:Vec,f:number)=>a.map((x,i)=>x+f*b[i]) as Vec;
 const deriv=(a:Vec,s:number):Vec=>{const [x,z]=field(s),[ar,ai,br,bi]=a;return [time*(z*ai+x*bi),-time*(z*ar+x*br),time*(x*ai-z*bi),-time*(x*ar-z*br)];};
 for(let k=0;k<steps;k++){
  if(rk4){const s=k*ds,a=deriv(v,s),b=deriv(add(v,a,ds/2),s+ds/2),c=deriv(add(v,b,ds/2),s+ds/2),d=deriv(add(v,c,ds),s+ds);v=v.map((x,i)=>x+ds*(a[i]+2*b[i]+2*c[i]+d[i])/6) as Vec;}
  else {const [x,z]=field((k+.5)*ds),r=Math.hypot(x,z),co=Math.cos(time*ds*r),si=Math.sin(time*ds*r)/r,[ar,ai,br,bi]=v;v=[co*ar+si*(z*ai+x*bi),co*ai-si*(z*ar+x*br),co*br+si*(x*ai-z*bi),co*bi-si*(x*ar-z*br)];}
  if((k+1)%(steps/10)===0)out.push(v);
 }return out;
}
test('each menu setting agrees with explicit component midpoint evolution and independent RK4',async()=>{
 const {avoidedSteps,guess,avoidedGuess}=await import('./adiabatic.ts');
 const configs=[...[1,5,20,50,100].map(time=>({time,steps:1000,field:(s:number):[number,number]=>[-(1-s),-s],actual:path(time)})),...[1,5,12.5,49,192,300].flatMap(time=>[1,.5,.25].map(gap=>({time,steps:avoidedSteps(time),field:(s:number):[number,number]=>[-gap/2,2*s-1],actual:avoidedPath(time,gap)})))];
 for(const {time,steps,field,actual} of configs){
  const mid=refPath(time,steps,field),ode=refPath(time,Math.max(10000,Math.ceil(time*100/10)*10),field,true);
  for(let i=0;i<11;i++){const s=i/10,[x,z]=field(s),a=actual[i];const v=mid[i];
   // Component agreement at 1e−10, fine ODE comparator inequality follows integrated norm of H-H_mid.
   state(a.psi,[q.c(v[0],v[1]),q.c(v[2],v[3])]);
   close(a.ground,refProb(v,x,z),1e-10);close(a.gap,2*Math.hypot(x,z),1e-12);
   const exact=ode[i],err=Math.hypot(...v.map((y,j)=>y-exact[j]));
   assert.ok(err<=time*Math.hypot(field(1)[0]-field(0)[0],field(1)[1]-field(0)[1])/(4*steps)+1e-7);
   assert.ok(a.psi.every(y=>q.abs2(y)>0));close(q.norm2(a.psi),1,1e-10);
  }
 }
 assert.equal(guess.answer,1);assert.equal(avoidedGuess.choices[avoidedGuess.answer],'About 70%');
});
test('invalid paths rejected, zero runtime leaves the initial state unchanged',async()=>{
 for(const t of [-1,Infinity,NaN])assert.throws(()=>evolution(t));
 for(const n of [0,7,10.5,NaN])assert.throws(()=>evolution(1,n));
 for(const gap of [0,-1,Infinity,NaN]){assert.throws(()=>avoidedPath(1,gap));assert.throws(()=>adiabaticScale(gap));}
 for(const a of path(0))state(a.psi,[q.c(Math.SQRT1_2),q.c(Math.SQRT1_2)]);
 const a=avoidedPath(0,.5);for(const b of a)state(b.psi,a[0].psi);
});

// Final and lowest probability of the first lab, from a separate Runge-Kutta run with 200000 steps.
const FINALS:[number,number,string,string][]=[
 [1,1,'≈ 26%','≈ 26%'],[1,5,'≈ 88%','≈ 79%'],[1,12.5,'≈ 99.1%','≈ 96%'],[1,49,'>99.9%','≈ 99.8%'],[1,192,'>99.9%','>99.9%'],[1,300,'>99.9%','>99.9%'],
 [.5,1,'≈ 8%','≈ 8%'],[.5,5,'≈ 39%','≈ 34%'],[.5,12.5,'≈ 69%','≈ 63%'],[.5,49,'≈ 99.2%','≈ 97%'],[.5,192,'>99.9%','≈ 99.8%'],[.5,300,'>99.9%','≈ 99.9%'],
 [.25,1,'≈ 2%','≈ 2%'],[.25,5,'≈ 11%','≈ 10%'],[.25,12.5,'≈ 26%','≈ 23%'],[.25,49,'≈ 70%','≈ 63%'],[.25,192,'≈ 99.1%','≈ 97%'],[.25,300,'≈ 99.9%','≈ 99%']];
test('the first lab prints the final and lowest probability, the time scale and the step check of every setting',async()=>{
 const {avoidedText,compareText,avoidedSteps}=await import('./adiabatic.ts');
 assert.equal(FINALS.length,18);
 for(const [gap,time,end,low] of FINALS){
  const t=avoidedText(time,gap),scale={1:2,.5:8,.25:32}[gap as 1|.5|.25];
  assert.equal(t.read,`Started in the ground state at s = 0. Minimum gap ${gap}, total time T = ${time}. Ground-state probability at the end: ${end}. Lowest of the 11 plotted points: ${low}. Rough time scale, 2/(minimum gap)² = ${scale}.`);
  // Own integrator with 2000 and 4000 steps: the end values differ by 4.272e-9 (6000 steps would give 5.064e-9).
  if(time===12.5&&gap===1)assert.equal(t.check,'Computed with 2000 short steps. Twice as many steps change the final probability by ≈ 4.3 × 10⁻⁹. This is a check, not an error bound.');
  assert.match(t.check,new RegExp(`^Computed with ${time<=50?2000:time===192?7680:12000} short steps\\. Twice as many steps change the final probability by ≈ \\d\\.\\d × 10⁻(⁷|⁸|⁹|¹⁰)\\. This is a check, not an error bound\\.$`));
  assert.equal(avoidedSteps(time),time<=50?2000:time===192?7680:12000);
  assert.deepEqual(t.path,avoidedPath(time,gap));assert.equal(t.rows.length,11);
  t.rows.forEach((r,i)=>{
   assert.equal(r.s,`s = ${(i/10).toFixed(1)}`);
   const m=/^Ground-state probability (1|≈ 0\.\d+); gap (≈ )?([\d.]+)$/.exec(r.value)!;assert.ok(m,r.value);
   assert.equal(m[1]==='1',i===0);
   const g=2*Math.hypot(i/5-1,gap/2);close(+m[3],g,5e-6*g);assert.equal(!m[2],Math.abs(+m[3]-g)<1e-12);
  });
 }
 assert.equal(avoidedText(300,.5).rows[1].value,'Ground-state probability ≈ 0.99999983; gap ≈ 1.67631');
 assert.equal(compareText(),'Three runs that end near 99%: minimum gap 1, T = 12.5: ≈ 99.1%; minimum gap 0.5, T = 49: ≈ 99.2%; minimum gap 0.25, T = 192: ≈ 99.1%.');
});
test('a rounded probability never shows as an exact 1',async()=>{
 const {probText,guess}=await import('./adiabatic.ts');
 for(const [p,t] of [[1,'1'],[1+2e-16,'1'],[0.9999999693,'≈ 0.99999997'],[.5,'0.5'],[.577618288,'≈ 0.577618']] as const)assert.equal(probText(p),t);
 const row=(time:string,i:number)=>run('adiabatic',{time})[i].rows!.find(r=>r.label==='Ground-state probability')!.value;
 assert.equal(row('5',10),'≈ 0.99999997');assert.equal(row('5',0),'1');assert.equal(row('1',10),'≈ 0.577618');assert.equal(row('5',5),'≈ 0.963939');
 for(const time of ['1','5','20','50','100'])for(let i=1;i<11;i++)assert.match(row(time,i),/^≈ 0\./);
 assert.equal(guess.choices[guess.answer],'Between 50% and 60%');
});
test('the rough time scale rows are labelled with their formula',()=>{
 for(const s of run('adiabatic',{time:'1'}))close(Number(s.rows!.find(r=>r.label==='Rough time scale, ‖dH/ds‖ / (minimum gap)²')!.value),Math.SQRT1_2,1e-6);
});
test('fixed words, labels named in the Guess, and the limits of the inputs',async()=>{
 const m=await import('./adiabatic.ts');
 assert.equal(m.lab.controls[0].label,'Total evolution time (ħ = 1)');
 m.lab.run({time:'20'}).forEach((s,i)=>{assert.equal(s.title,'s = '+(i/10).toFixed(1));assert.equal(s.start,'|+⟩');assert.equal(s.note,'The ground state of this moment has its Bloch arrow along (1−s, 0, s). Computed with 1000 short steps.');});
 for(const s of [-.1,1.1,NaN,Infinity])assert.throws(()=>m.avoidedGround(s,1),/^Error: Expected s in \[0,1\]$/);
 for(const s of [0,1])assert.doesNotThrow(()=>m.avoidedGround(s,1));
 for(const t of [-1,NaN,Infinity])assert.throws(()=>m.avoidedSteps(t),/^Error: Expected finite nonnegative time$/);
 for(const n of [15,2**53,5])assert.throws(()=>m.path(1,n),/^Error: Expected a positive step count divisible by 10$/);
 assert.equal(m.path(1,10).length,11);assert.throws(()=>m.path(-1),/^Error: Expected finite nonnegative time$/);
 assert.throws(()=>m.adiabaticScale(0),/^Error: Expected positive finite gap$/);
 assert.equal(m.avoidedPath(1,1,10).length,11);
 assert.equal(m.avoidedGuess.question,'With minimum gap 1 and total time 12.5, a run ends in the ground state about 99% of the time. Keep the time and halve the gap to 0.5. How likely is the ground state at the end now?');
 assert.equal(m.guess.question,'The rough time scale of this path is about 0.71. How likely is the ground state at the end of a run with total time 1?');
 assert.deepEqual(m.avoidedGuess.choices,['Still about 99%','About 70%','Less than 10%']);assert.equal(m.avoidedGuess.why,'Set "Minimum gap" to 0.5 and keep "Total evolution time (ħ = 1)" at 12.5: about 69%. The gap is squared in the rough time scale, so that scale grows from 2 to 8, and 12.5 is no longer much larger.');
 // Independent end values (Runge-Kutta, 60000 steps).
 assert.ok(Math.abs(m.avoidedPath(12.5,1).at(-1)!.ground-.99148954)<1e-6);assert.ok(Math.abs(m.avoidedPath(12.5,.5).at(-1)!.ground-.69223814)<1e-6);
 assert.deepEqual(m.guess.choices,['More than 95%, because 1 is more than 0.71','Between 50% and 60%','Less than 10%']);assert.match(m.guess.why,/^Set "Total evolution time \(ħ = 1\)" to 1 and go to the last step: about 58%\./);
});
