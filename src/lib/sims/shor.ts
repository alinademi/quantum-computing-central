import { makeGuess } from '../guess.ts';
import { choice,details,row,type Lab } from './gate-lab.ts';
import { gcd,orbit,powMod } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('N','Odd composite',['15','21','35','33']),choice('a','Base',['2','3','4','5','7','8','11','13'])],run:v=>{
 const N=+v.N,a=+v.a;
 if(![15,21,35,33].includes(N)||![2,3,4,5,7,8,11,13].includes(a))throw Error('Unsupported factoring lab input.');
 const g=gcd(a,N),start=[row('N',N),row('Base a',a),row('gcd(a,N)',g)];
 if(g>1)return [details('Classical shortcut','The selected base shares a factor with N.',[...start,row('Factor',g),row('Other factor',N/g)])];
 const r=orbit(a,N).length,steps=[details('Order-finding benchmark','The tiny order is enumerated classically, as a stand-in for order finding.',[...start,row('Order r',r)])];
 if(r%2)return [...steps,details('Retry','The order is odd, so there is no halfway power. Try another base.',[row('Order',r)])];
 const x=powMod(a,r/2,N),g1=gcd(x-1,N),g2=gcd(x+1,N);
 return [...steps,details(g1>1&&g1<N&&g2>1&&g2<N?'Factors':'Retry',x===N-1?'Halfway the residue is N − 1, which is −1 mod N, so the gcds are 1 and N. Try another base.':'Halfway the residue is not 1 and not −1 mod N, so both gcds are factors of N.',[row('Half-order residue',x),row('gcd(x−1,N)',g1),row('gcd(x+1,N)',g2)])];}};

const choices=['The factors 3 and 11','Only the factor 11','No factor, try another base'];
const end=lab.run({N:'33',a:'2'}).at(-1)!;
export const guess=makeGuess({question:'For N = 33 and base 2 the order is 10, and 2⁵ = 32. What does this base give?',choices,answer:end.title==='Retry'?2:end.rows!.some(x=>x.value==='3')?0:1,why:'32 is −1 mod 33. Then gcd(31, 33) = 1 and gcd(33, 33) = 33, so nothing splits. Set Odd composite to 33 and Base to 2, and read the two gcd rows.'});
