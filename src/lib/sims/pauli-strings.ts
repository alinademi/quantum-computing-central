import { makeGuess } from '../guess.ts';
import { kron,matMul,scale } from '../quantum.ts';
import { G,choice,product,sequence,op,row,matrixGap,matrixRows, fidelity, runOps, type Lab } from './gate-lab.ts';
export function validatePauli(s:string){if(!/^[IXYZ]+$/.test(s))throw Error('Expected a nonempty IXYZ Pauli string');}
export const pauli=(s:string)=>{validatePauli(s);return [...s].map(x=>G[x]).reduce(kron);};
export const antiCount=(a:string,b:string)=>{validatePauli(a);validatePauli(b);if(a.length!==b.length)throw Error('Pauli lengths must match');return [...a].filter((x,i)=>x!=='I'&&b[i]!=='I'&&x!==b[i]).length;};
export const lab:Lab={
 controls:[choice('a','String P',['XZI','XXI','XYZ','ZII','YYI','IZZ','ZZI','III']),choice('b','String Q',['ZXI','ZZI','ZII','XXI','YYI','III','XYI','XYZ'])],
 run:v=>{
  const p=pauli(v.a),q=pauli(v.b),start=product('+','0','1'),first=op(v.a,p,0,1,2),second=op(v.b,q,0,1,2),s=sequence(start,[first,second],'Q follows P, so the resulting matrix is QP. The alternative order may differ by an invisible global sign.');
  const count=antiCount(v.a,v.b),sign=count%2?-1:1;
  s.at(-1)!.rows=[row('Sites with local minus sign',[...v.a].map((x,i)=>x!=='I'&&v.b[i]!=='I'&&x!==v.b[i]?'q'+i:'').filter(Boolean).join(', ')||'None'),row('Anticommuting site count',count),row('Relation',sign===-1?'PQ = −QP':'PQ = QP'),row('PQ vs QP: largest entry gap',matrixGap(matMul(p,q),matMul(q,p))),row('Output overlap with reversed order |⟨ψ|φ⟩|²',fidelity(s.at(-1)!.state!,runOps(start,[second,first]))),row('Gap PQ vs ±QP, with the sign from the count',matrixGap(matMul(p,q),matMul(q,p).map(r=>r.map(z=>scale(z,sign))))),...matrixRows(matMul(p,q)).map(r=>({...r,label:'PQ '+r.label.toLowerCase()})),...matrixRows(matMul(q,p)).map(r=>({...r,label:'QP '+r.label.toLowerCase()}))];
  return s;
 }
};

const count=lab.run({a:'XYZ',b:'YYI'}).at(-1)!.rows!.find(r=>r.label==='Anticommuting site count')!.value;
export const guess=makeGuess({question:'Swap the order of XYZ and YYI. How many sites give a minus sign?',choices:['0','1','2'],answer:['0','1','2'].indexOf(count),why:'Only the first site has two different letters with no I: X and Y. The second has Y twice, and the third has an I. In the lab, set “String P” to XYZ and “String Q” to YYI and go to the last step.'});
