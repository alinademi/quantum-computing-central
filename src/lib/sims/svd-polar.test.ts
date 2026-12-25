import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults } from './math-lab.ts';
import { c, add, sub, scale, mul, conj, tensor, norm2, abs, matMul, matVec, dagger, I, X, type Matrix, type State } from '../quantum.ts';
import { g, type GMatrix } from './conjugate-transpose.ts';
import { toNumeric, matrixGap, scaleMatrix } from './spectral-theorem.ts';
import { guess, singularValues, svd2, parseSvdMatrix, svdTolerance, mathLab } from './svd-polar.ts';

const near=(a:number,b:number)=>assert.ok(Math.abs(a-b)<=svdTolerance,`${a} != ${b}`);
const close=(a:Matrix,b:Matrix)=>assert.ok(matrixGap(a,b)<=svdTolerance,JSON.stringify({a,b}));
const get=(s:string)=>parseSvdMatrix(s);
const zero=scaleMatrix(c(0),I);
const column=(a:Matrix,j:number)=>a.map(row=>row[j]);
const diag=(a:number,b:number):Matrix=>[[c(a),c(0)],[c(0),c(b)]];

test('text example: defective N has singular values 2 and 0 and canonical polar factors',()=>{
  const a=get('0 2;0 0'),n=toNumeric(a),s=svd2(a);
  close(matMul(n,n),zero); // nonzero N²=0, so all its eigenvalues are zero.
  assert.deepEqual(s.values,[2,0]);assert.equal(s.rank,1);
  close(matMul(I,matMul(diag(2,0),X)),n);
  close(s.p,diag(0,2));
  close(s.w,[[c(0),c(1)],[c(0),c(0)]]);
  close(matMul(s.w,s.p),n);
  // Two different unitary extensions agree on the support of P.
  close(matMul(X,s.p),n);
  const other=[[c(0),c(1)],[c(-1),c(0)]];
  close(matMul(other,s.p),n);close(matMul(dagger(other),other),I);
  assert.ok(matrixGap(other,X)>svdTolerance);
});

test('zero, repeated and nearly singular values; rectangular support for singular values',()=>{
  const zeroS=svd2(get('0 0;0 0'));
  assert.deepEqual(zeroS.values,[0,0]);assert.equal(zeroS.rank,0);
  close(zeroS.p,zero);close(zeroS.w,zero);
  const repeated=svd2(get('0 1;1 0'));
  assert.deepEqual(repeated.values,[1,1]);assert.equal(repeated.rank,2);
  close(matMul(repeated.w,repeated.p),X);
  const nearSingular=svd2(get('100 99;99 98'));
  near(nearSingular.values[0]*nearSingular.values[1],1);
  assert.ok(nearSingular.values[1]>0);
  assert.deepEqual(singularValues(get('3 4')),[5]);
  assert.deepEqual(singularValues(get('3;4')),[5]);
  assert.deepEqual(singularValues(get('3 0 0;0 4 0')),[4,3]);
});

test('independent SVD and polar identities across random complex inputs',()=>{
  let seed=1971;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%201-100);};
  for(let k=0;k<240;k++){
    const z=()=>g(r(),r());
    const a:GMatrix=k%10===0?[[z(),g(0n)],[z(),g(0n)]]:[[z(),z()],[z(),z()]];
    const n=toNumeric(a), ah=dagger(n), s=svd2(a), uh=dagger(s.u), vh=dagger(s.v);
    close(matMul(uh,s.u),I);close(matMul(vh,s.v),I);
    close(matMul(s.u,matMul(s.sigma,vh)),n);
    close(matMul(matMul(ah,n),s.v),matMul(s.v,matMul(s.sigma,s.sigma)));
    const flat=n.flat(), d=sub(mul(n[0][0],n[1][1]),mul(n[0][1],n[1][0]));
    near(s.values[0]**2+s.values[1]**2,norm2(flat));near(s.values[0]*s.values[1],abs(d));
    assert.ok(s.values[0]>=s.values[1]&&s.values[1]>=0);
    assert.equal(s.rank,abs(d)>0?2:norm2(flat)>0?1:0);
    for(let j=0;j<2;j++){
      const av=matVec(n,column(s.v,j)),want=column(s.u,j).map(x=>scale(x,s.values[j]));
      av.forEach((x,i)=>near(abs(sub(x,want[i])),0));
    }
    close(dagger(s.p),s.p);close(matMul(s.p,s.p),matMul(ah,n));
    close(matMul(s.w,s.p),n);
    const support=matMul(dagger(s.w),s.w);
    close(support,dagger(support));close(matMul(support,support),support);
    close(matMul(support,s.p),s.p);
    if(s.rank===2)close(support,I);
    for(const v of [[c(1),c(0)],[c(0),c(1)],[c(1,2),c(-3,4)]]){
      const pv=matVec(s.p,v), q=v.reduce((total,x,i)=>add(total,mul(conj(x),pv[i])),c(0));
      assert.ok(q.re>=-svdTolerance);near(q.im,0);
    }
  }
});

test('complex Schmidt coefficient construction uses the conjugate right singular vectors',()=>{
  const a=get('1 i;2+i -1'),n=toNumeric(a),s=svd2(a);
  const magnitude=Math.sqrt(norm2(n.flat()));
  let psi:State=n.flat().map(()=>c(0));
  for(let j=0;j<2;j++){
    const term=tensor(column(s.u,j),column(s.v,j).map(conj));
    psi=psi.map((x,i)=>add(x,scale(term[i],s.values[j]/magnitude)));
  }
  psi.forEach((x,i)=>near(abs(sub(x,scale(n.flat()[i],1/magnitude))),0));
  near(norm2(psi),1);near(s.values.reduce((total,x)=>total+(x/magnitude)**2,0),1);
});

test('invalid inputs; lab returns the actual matrix products',()=>{
  for(const text of ['','1 2 3;4 5 6;7 8 9','101 0;0 1','1.5 0;0 1'])assert.throws(()=>parseSvdMatrix(text));
  assert.throws(()=>svd2(get('3 4')),/2 by 2/);
  // The lab takes 2 by 2 only, so no shape error may offer another shape.
  for(const text of ['5','3 4','3;4'])
    assert.throws(()=>mathLab.run({a:text}),{name:'InputError',message:'This decomposition calculator needs a 2 by 2 matrix.'});
  for(const text of ['1 2 3;4 5 6','1 2;3 4;5 6','1 2 3;4 5 6;7 8 9'])
    assert.throws(()=>mathLab.run({a:text}),{name:'InputError',message:'Matrix A: use at most 2 rows and 2 columns.'});
  for(const text of ['101 0;0 1','x 0;0 1'])assert.throws(()=>mathLab.run({a:text}),/parts from -100 to 100/);
  const rows=mathLab.run({a:'0 2;0 0'});
  assert.equal(rows.find(x=>x.label.startsWith('Rank'))!.value,'1');
  assert.equal(rows.find(x=>x.label==='UΣV† (approx.)')!.value,'[0, 2] [0, 0]');
  assert.equal(rows.find(x=>x.label==='WP (approx.)')!.value,'[0, 2] [0, 0]');
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "2, 0");
});

test('lab shows the hand-worked factors of 0 2;1 0, and the shown U, Σ and V† multiply back to it',()=>{
  const shown=Object.fromEntries(mathLab.run({a:'0 2;1 0'}).map(r=>[r.label,r.value]));
  for(const [label,value] of Object.entries({'Singular values (approx.)':'2, 1','Σ (approx.)':'[2, 0] [0, 1]','Positive polar factor P (approx.)':'[1, 0] [0, 2]','Canonical partial isometry W (approx.)':'[0, 1] [1, 0]'}))assert.equal(shown[label],value,label);
  // U and V may change sign together, so check what must hold instead of one choice.
  const m=(label:string)=>{const [a,b,d,e]=shown[label].match(/-?[\d.]+/g)!.map(Number);return [[c(a),c(b)],[c(d),c(e)]];};
  const u=m('U (approx.)'),vd=m('V† (approx.)');
  assert.deepEqual(matMul(matMul(u,m('Σ (approx.)')),vd).map(r=>r.map(z=>z.re+0)),[[0,2],[1,0]]);
  assert.ok(matrixGap(matMul(dagger(u),u),I)<svdTolerance&&matrixGap(matMul(vd,dagger(vd)),I)<svdTolerance);
});

test('columns of equal length are not taken for equal singular values, and wide and tall shapes use the right products',()=>{
  // Both columns have length 1, but the second is 1 or i times the first: the values are √2 and 0, not 1 and 1.
  for(const text of ['1 1;0 0','1 i;0 0']){
    const a=parseSvdMatrix(text),s=svd2(a);
    assert.ok(Math.abs(s.values[0]-Math.SQRT2)<svdTolerance);assert.equal(s.values[1],0);assert.equal(s.rank,1);
    assert.ok(matrixGap(matMul(s.u,matMul(s.sigma,dagger(s.v))),toNumeric(a))<svdTolerance,text);
  }
  for(const text of ['1 0 1;0 2 0','1 0;0 2;1 0']){
    const [first,second]=singularValues(parseSvdMatrix(text));
    assert.ok(Math.abs(first-2)<svdTolerance&&Math.abs(second-Math.SQRT2)<svdTolerance,text);
  }
});

test('each wrong input gets its own message',()=>{
  const shape={name:'InputError',message:'Use one to three rows and columns, with at most two in the smaller dimension.'},one=g(1n);
  const matrix=(m:number,n:number)=>Array.from({length:m},()=>Array<ReturnType<typeof g>>(n).fill(one));
  for(const bad of [[],[[]],matrix(4,1),matrix(1,4),matrix(3,3),[[one],[one,one]]])assert.throws(()=>singularValues(bad),shape);
  for(const part of [101n,-101n])for(const z of [g(part),g(0n,part)])
    assert.throws(()=>singularValues([[z]]),{name:'InputError',message:'Keep each real and imaginary part between -100 and 100.'});
  for(const part of [100n,-100n])for(const z of [g(part),g(0n,part)])assert.deepEqual(singularValues([[z]]),[100]);
  assert.throws(()=>parseSvdMatrix('x'),/^InputError: Matrix A, row 1/);
});

test('every row of an uneven complex example matches a separate calculation',()=>{
  const shown=Object.fromEntries(mathLab.run({a:'2 i;1 2'}).map(r=>[r.label,r.value]));
  // Values from a separate Python program: s² are the eigenvalues of A†A, P = (A†A + s₁s₂I)/(s₁ + s₂) and W = AP⁻¹.
  for(const [label,value] of Object.entries({
    'Singular values (approx.)':'2.797932652, 1.473625758','Rank (exact)':'2','Σ (approx.)':'[2.797932652, 0] [0, 1.473625758]',
    'UΣV† (approx.)':'[2, i] [1, 2]','WP (approx.)':'[2, i] [1, 2]',
    'Positive polar factor P (approx.)':'[2.135779205, 0.468213192 + 0.468213192i] [0.468213192 - 0.468213192i, 2.135779205]',
    'Canonical partial isometry W (approx.)':'[0.92244671 - 0.113558379i, -0.227116759 + 0.290885786i] [0.290885786 + 0.227116759i, 0.92244671 - 0.113558379i]',
  }))assert.equal(shown[label],value,label);
  // U and V have free phases, so check that the shown factors are unitary and multiply back to A.
  const entry=(t:string)=>{const im=/([+-]?) ?([\d.]*)i$/.exec(t);return c(Number(t.replace(/ ?[+-]? ?[\d.]*i$/,'')||0),im?Number(im[1]+(im[2]||'1')):0);};
  const m=(label:string)=>shown[label].slice(1,-1).split('] [').map((row:string)=>row.split(', ').map(entry));
  const u=m('U (approx.)'),vd=m('V† (approx.)'),a=toNumeric(parseSvdMatrix('2 i;1 2'));
  assert.ok(matrixGap(matMul(matMul(u,m('Σ (approx.)')),vd),a)<svdTolerance);
  assert.ok(matrixGap(matMul(dagger(u),u),I)<svdTolerance&&matrixGap(matMul(vd,dagger(vd)),I)<svdTolerance);
});

test('the limits named in the hints are the real ones',()=>{
  const hint=(key:string)=>mathLab.controls.find(x=>x.key===key)!.hint??'';
  const run=(input:Record<string,string>)=>mathLab.run({...defaults(mathLab),...input});
  assert.ok(hint('a').includes('from -100 to 100'));
  assert.ok(hint('a').includes('2 by 2'));
  for(const input of [{a:'100 -100;100i -100i'}] as Record<string,string>[])assert.ok(run(input).length>0,JSON.stringify(input));
  for(const input of [{a:'101 0;0 0'},{a:'0 0;0 -101i'},{a:'1 2 3;4 5 6'}] as Record<string,string>[])assert.throws(()=>run(input),{name:'InputError'},JSON.stringify(input));
});
