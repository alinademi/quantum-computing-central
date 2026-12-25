import test from 'node:test';
import assert from 'node:assert/strict';
import { c, add, sub, mul, scale, abs, I, X, Y, Z, H, S, T, RX, RY, RZ, P, expi, matMul, dagger, matVec, fromBloch, bloch, norm2, rng, type Matrix, type C } from '../quantum.ts';
import { guess, su2Matrix, normalizeAxis, rotateVector, det2, withPhase, rotationStudy, mathLab } from './su2.ts';
import type { Point3 } from './spherical-coordinates.ts';
import { runMathLab, defaults } from './math-lab.ts';

const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,`${a} != ${b}`);
const zclose=(a:C,b:C)=>close(abs(sub(a,b)),0);
const mclose=(a:Matrix,b:Matrix)=>a.forEach((row,j)=>row.forEach((z,k)=>zclose(z,b[j][k])));
const pclose=(a:Point3,b:Point3)=>a.forEach((v,j)=>close(v,b[j]));
const vclose=(a:C[],b:C[])=>a.forEach((z,j)=>zclose(z,b[j]));
const smul=(s:C,m:Matrix)=>m.map(row=>row.map(z=>mul(s,z)));
const madd=(a:Matrix,b:Matrix)=>a.map((row,j)=>row.map((z,k)=>add(z,b[j][k])));
const pauli=(v:Point3)=>v.map((x,j)=>smul(c(x),[X,Y,Z][j])).reduce(madd);
const dot=(a:Point3,b:Point3)=>a.reduce((s,x,j)=>s+x*b[j],0);
const cross=([a,b,d]:Point3,[x,y,z]:Point3):Point3=>[b*z-d*y,d*x-a*z,a*y-b*x];
const identityMinus=smul(c(-1),I);
const rho=(r:Point3)=>smul(c(.5),madd(I,pauli(r)));

// Generic matrix exponential, independent of the cosine-sine simplification.
function exponential(m:Matrix): Matrix {
  let term=I, result=I;
  for(let k=1;k<=70;k++){
    term=smul(c(1/k),matMul(term,m));
    result=madd(result,term);
  }
  return result;
}

test('Text examples, myth and hypotheses: z quarter turn, full and double turn, global phase, non-unit axis',()=>{
  const z:Point3=[0,0,1], start=[c(Math.SQRT1_2),c(Math.SQRT1_2)];
  const v=su2Matrix(z,Math.PI/2), s=matVec(v,start);
  mclose(v,RZ(Math.PI/2));
  const phase=expi(-Math.PI/4);
  vclose(s,[scale(phase,Math.SQRT1_2),mul(c(0,Math.SQRT1_2),phase)]);
  pclose(bloch(start),[1,0,0]); pclose(bloch(s),[0,1,0]);
  pclose(rotateVector(z,Math.PI/2,[1,0,0]),[0,1,0]);
  mclose(su2Matrix(z,2*Math.PI),identityMinus);
  mclose(su2Matrix(z,4*Math.PI),I);
  vclose(matVec(su2Matrix(z,2*Math.PI),start),start.map(x=>scale(x,-1)));
  pclose(bloch(matVec(su2Matrix(z,2*Math.PI),start)),bloch(start));
  mclose(withPhase(su2Matrix(z,2*Math.PI),Math.PI),I);
  for(const angle of [0,Math.PI/2,Math.PI,2*Math.PI,4*Math.PI])
    mclose(withPhase(su2Matrix(z,angle),angle/2),P(angle));
  const notUnit=smul(c(0,-2),X);
  mclose(matMul(dagger(notUnit),notUnit),smul(c(4),I));
  assert.notDeepEqual(notUnit,I);
});

test('Pauli product, SU(2) and matrix exponential, 3D rotation and density conjugation, random axes and angles',()=>{
  const random=rng(709);
  const sample=()=>Array.from({length:3},()=>2*random()-1) as Point3;
  const bases:Point3[]=[[1,0,0],[0,1,0],[0,0,1]];
  for(let j=0;j<110;j++){
    const a=sample(), b=sample(), n=normalizeAxis(a), angle=(random()-.5)*8*Math.PI;
    mclose(matMul(pauli(a),pauli(b)),madd(smul(c(dot(a,b)),I),smul(c(0,1),pauli(cross(a,b)))));
    mclose(matMul(pauli(n),pauli(n)),I);
    const v=su2Matrix(a,angle), vm=exponential(smul(c(0,-angle/2),pauli(n)));
    mclose(v,vm);mclose(matMul(dagger(v),v),I);zclose(det2(v),c(1));
    mclose(su2Matrix(a,2*Math.PI),identityMinus);mclose(su2Matrix(a,4*Math.PI),I);
    pclose(rotateVector(a,angle,n),n);
    const basisRot=bases.map(r=>rotateVector(a,angle,r));
    for(let k=0;k<3;k++)for(let l=0;l<3;l++)close(dot(basisRot[k],basisRot[l]),k===l?1:0);
    close(dot(basisRot[0],cross(basisRot[1],basisRot[2])),1);
    // Any Bloch radius up to one, not only pure states, has the stated conjugation.
    const r=normalizeAxis(b).map(x=>x*0.7) as Point3, rRot=rotateVector(a,angle,r);
    mclose(matMul(matMul(v,rho(r)),dagger(v)),rho(rRot));
    mclose(matMul(matMul(identityMinus,rho(r)),dagger(identityMinus)),rho(r));
    close(Math.hypot(...rRot),Math.hypot(...r));
    const gamma=(random()-.5)*8*Math.PI, theta=random()*Math.PI, phi=random()*2*Math.PI;
    const study=rotationStudy(a,angle,theta,phi,gamma);
    close(norm2(study.transformedV),1);close(norm2(study.transformedU),1);
    close(study.unitaryError,0);close(study.rotationError,0);
    pclose(study.rV,study.rRot);pclose(study.rU,study.rRot);
    zclose(det2(study.u),expi(2*gamma));
    // Composition respects the order of the matrices; negation leaves conjugation unchanged.
    const w=su2Matrix(b,-angle/3), product=matMul(w,v), state=fromBloch(theta,phi);
    pclose(bloch(matVec(product,state)),rotateVector(b,-angle/3,rotateVector(a,angle,bloch(state))));
    pclose(bloch(matVec(smul(c(-1),v),state)),bloch(matVec(v,state)));
  }
  for(const angle of [0,Math.PI/2,-Math.PI/3,2*Math.PI]){
    mclose(su2Matrix(bases[0],angle),RX(angle));mclose(su2Matrix(bases[1],angle),RY(angle));mclose(su2Matrix(bases[2],angle),RZ(angle));
  }
});

test('Every generated U(2) admits phase removal and SU(2) axis-angle reconstruction, including either square root',()=>{
  const random=rng(555);
  const cases:Matrix[]=[I,H,S,T,X,Y,Z,identityMinus];
  for(let j=0;j<100;j++){
    const [a,b,d,g]=Array.from({length:4},()=>8*Math.PI*(random()-.5));
    cases.push(smul(expi(g),matMul(RX(a),matMul(RY(b),RZ(d)))));
  }
  for(const u of cases){
    const det=det2(u);close(abs(det),1);
    const half=Math.atan2(det.im,det.re)/2;
    for(const gamma of [half,half+Math.PI]){
      const v=smul(expi(-gamma),u);
      zclose(det2(v),c(1));
      zclose(v[1][0],c(-v[0][1].re,v[0][1].im));
      zclose(v[1][1],c(v[0][0].re,-v[0][0].im));
      const q:Point3=[-v[0][1].im,-v[0][1].re,-v[0][0].im];
      close(v[0][0].re**2+dot(q,q),1);
      const angle=2*Math.atan2(Math.hypot(...q),v[0][0].re);
      const n:Point3=Math.hypot(...q)<1e-12?[1,0,0]:q;
      mclose(su2Matrix(n,angle),v);mclose(withPhase(su2Matrix(n,angle),gamma),u);
      const input=fromBloch(.4,1.3);
      pclose(bloch(matVec(u,input)),rotateVector(n,angle,bloch(input)));
    }
  }
});

test('Lab display and input validation at both full turn endpoints and phase-equivalent variants',()=>{
  const rows=runMathLab(mathLab,defaults(mathLab));
  const read=(label:string)=>rows.find(row=>row.label===label)?.value;
  assert.equal(read('SU(2) rotation matrix V'),'≈ [-1 + 0i, 0 + 0i] ; [0 + 0i, -1 + 0i]');
  assert.equal(read('Bloch vector after V'),read('Initial Bloch vector'));
  assert.equal(read('Bloch vector after U'),read('Initial Bloch vector'));
  assert.equal(runMathLab(mathLab,{...defaults(mathLab),alpha:'720'})[1].value,'≈ [1 + 0i, 0 + 0i] ; [0 + 0i, 1 + 0i]');
  assert.equal(runMathLab(mathLab,{...defaults(mathLab),gamma:'180'})[3].value,'≈ [1 + 0i, 0 + 0i] ; [0 + 0i, 1 + 0i]');
  for(const [key,value] of [['axis','0,0,0'],['axis','1,2'],['axis','1,2,101'],['axis','1,2,NaN'],
    ['alpha','721'],['theta','-1'],['theta','181'],['phi','-721'],['gamma','721'],['gamma',''],['alpha','1e2']])
    assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[key]:value}),RangeError);
});

test('normalization retains direction for finite extreme axes',()=>{
  for(const m of [Number.MIN_VALUE,Number.MAX_VALUE]){
    const axis:Point3=[m,m,0], n=normalizeAxis(axis);
    close(n[0],Math.SQRT1_2);close(n[1],Math.SQRT1_2);close(n[2],0);
    const d=det2(su2Matrix(axis,Math.PI));
    close(d.re,1);close(d.im,0);
  }
});
test('Unicode minus parses the same axis and angles as ASCII minus',()=>{
  const a={...defaults(mathLab),axis:'−1, 2, −3',alpha:'−90',phi:'−45',gamma:'−180'};
  const b=Object.fromEntries(Object.entries(a).map(([k,v])=>[k,v.replaceAll('−','-')]));
  assert.deepEqual(runMathLab(mathLab,a),runMathLab(mathLab,b));
});
test('negative angle range errors use the same Unicode minus as the hints',()=>{
  for(const key of ['alpha','phi','gamma'])
    assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[key]:'-721'}),/between −720 and 720/);
});
test('very small values show as plain decimals, not in e notation',()=>{
  // Independent values: half of 0.00001 degrees is 0.0000000872... radians.
  const rows=runMathLab(mathLab,{...defaults(mathLab),alpha:'0.00001'}).map(row=>row.value);
  assert.equal(rows[1],'≈ [1 - 0.0000000873i, 0 + 0i] ; [0 + 0i, 1 + 0.0000000873i]');
  assert.equal(rows[6],'≈ [0.7071067812 - 0.0000000617i, 0.7071067812 + 0.0000000617i]ᵀ');
  assert.equal(rows[9],'≈ (1, 0.0000001745, 0)');
});
test('each readout row shows its own quantity',()=>{
  // Values from a separate program: cosine-sine form, ket product and Rodrigues' formula written out by entries.
  const rows=runMathLab(mathLab,{axis:'1, 2, 2',alpha:'100',theta:'60',phi:'30',gamma:'40'});
  assert.deepEqual(rows.slice(0,14).map(row=>[row.label,row.value]),[
    ['Unit rotation axis','≈ (0.3333333333, 0.6666666667, 0.6666666667)'],
    ['SU(2) rotation matrix V','≈ [0.6427876097 - 0.5106962954i, -0.5106962954 - 0.2553481477i] ; [0.5106962954 - 0.2553481477i, 0.6427876097 + 0.5106962954i]'],
    ['Determinant of V','≈ 1 + 0i'],
    ['Matrix U including extra global phase','≈ [0.8206731275 + 0.0219598519i, -0.2270814337 - 0.5238772806i] ; [0.5553506847 + 0.1326612214i, 0.1641346255 + 0.8043919704i]'],
    ['Determinant of U','≈ 0.1736481777 + 0.984807753i'],
    ['Initial ket','≈ [0.8660254038 + 0i, 0.4330127019 + 0.25i]ᵀ'],
    ['Ket after V','≈ [0.3993694534 - 0.6805190307i, 0.5929370912 + 0.1606969024i]ᵀ'],
    ['Ket after U','≈ [0.7433639516 - 0.2645980855i, 0.350922186 + 0.5042335847i]ᵀ'],
    ['Initial Bloch vector','≈ (0.75, 0.4330127019, 0.5)'],
    ['Bloch vector after V','≈ (0.2548873235, 0.9353648173, 0.2452042228)'],
    ['Bloch vector after U','≈ (0.2548873235, 0.9353648173, 0.2452042228)'],
    ['Bloch vector from 3D rotation formula','≈ (0.2548873235, 0.9353648173, 0.2452042228)'],
    ['3D rotation error (vector distance)','≈ 0'],
    ['Unitarity error (largest entry of U†U − I)','≈ 0'],
  ]);
});
test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "≈ (1, 0, 0)");
});

test('each wrong input gets its own message',()=>{
  const refuse=(run:()=>unknown,message:string)=>assert.throws(run,{name:'InputError',message});
  const z:Point3=[0,0,1];
  refuse(()=>normalizeAxis([0,1] as unknown as Point3),'Enter three finite axis coordinates.');
  refuse(()=>normalizeAxis([0,NaN,1]),'Enter three finite axis coordinates.');
  refuse(()=>normalizeAxis([0,0,0]),'The rotation axis needs a nonzero length.');
  refuse(()=>su2Matrix(z,NaN),'The rotation angle must be finite.');
  refuse(()=>rotateVector(z,NaN,z),'Angle and vector coordinates must be finite.');
  refuse(()=>rotateVector(z,1,[0,NaN,1]),'Angle and vector coordinates must be finite.');
  for(const [theta,phi,gamma] of [[NaN,0,0],[-0.1,0,0],[3.2,0,0],[1,NaN,0],[1,0,NaN]])
    refuse(()=>rotationStudy(z,1,theta,phi,gamma),'The initial polar angle must be from 0 to pi; azimuth and phase must be finite.');
  assert.ok(Math.abs(rotationStudy(z,1,0,0,0).r[2]-1)<1e-9&&Math.abs(rotationStudy(z,1,Math.PI,0,0).r[2]+1)<1e-9);
  const start={axis:'0, 0, 1',alpha:'360',theta:'90',phi:'0',gamma:'0'};
  for(const axis of ['1, 2','1, 2, 3, 4'])refuse(()=>mathLab.run({...start,axis}),'Enter exactly three axis coordinates separated by commas.');
  refuse(()=>mathLab.run({...start,axis:'0, 0, 0'}),'The rotation axis needs a nonzero length.');
  refuse(()=>mathLab.run({...start,axis:'0, 101, 0'}),'Axis coordinate 2 must be between −100 and 100.');
  refuse(()=>mathLab.run({...start,alpha:'721'}),'Rotation angle must be between −720 and 720.');
  refuse(()=>mathLab.run({...start,theta:'181'}),'Polar angle must be between 0 and 180.');
  refuse(()=>mathLab.run({...start,phi:'721'}),'Azimuth must be between −720 and 720.');
  refuse(()=>mathLab.run({...start,gamma:'721'}),'Global phase must be between −720 and 720.');
});

test('the limits named in the hints are the real ones',()=>{
  const hint=(key:string)=>mathLab.controls.find(x=>x.key===key)!.hint??'';
  const run=(input:Record<string,string>)=>mathLab.run({...defaults(mathLab),...input});
  assert.ok(hint('axis').includes('from −100 to 100, not all zero'));
  assert.ok(hint('theta').includes('From 0° to 180°'));
  assert.ok(hint('alpha').includes('From −720° to 720°'));
  assert.ok(hint('phi').includes('From −720° to 720°'));
  assert.ok(hint('gamma').includes('From −720° to 720°'));
  for(const input of [{axis:'100, −100, 100'},{theta:'0'},{theta:'180'},{alpha:'720'},{alpha:'−720'},{phi:'720'},{phi:'−720'},{gamma:'720'},{gamma:'−720'}] as Record<string,string>[])assert.ok(run(input).length>0,JSON.stringify(input));
  for(const input of [{axis:'100.1, 0, 0'},{axis:'0, −100.1, 0'},{axis:'0, 0, 0'},{theta:'-0.1'},{theta:'180.1'},{alpha:'720.1'},{alpha:'−720.1'},{phi:'720.1'},{phi:'−720.1'},{gamma:'720.1'},{gamma:'−720.1'}] as Record<string,string>[])assert.throws(()=>run(input),{name:'InputError'},JSON.stringify(input));
});
