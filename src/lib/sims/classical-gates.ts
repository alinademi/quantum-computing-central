import { makeGuess } from '../guess.ts';
import { choice, details, row, type Lab } from './gate-lab.ts';
export const boolean = (name: string, a: number, b: number): number => {
  if ((a !== 0 && a !== 1) || (name !== 'NOT' && b !== 0 && b !== 1)) throw new RangeError('Boolean gate inputs must be bits');
  if (name === 'NOT') return a ^ 1;
  if (name === 'AND') return a & b;
  if (name === 'OR') return a | b;
  if (name === 'XOR') return a ^ b;
  if (name === 'NAND') return 1 ^ (a & b);
  throw Error('unknown Boolean gate');
};
export function nandTrace(name: string, a: number, b: number) {
  const trace: { a: number; b: number; out: number }[] = [];
  const n = (x: number, y: number) => { const out=boolean('NAND',x,y);trace.push({a:x,b:y,out});return out; };
  const evaluate=()=>{
  if (name === 'NOT') return n(a, a);
  if (name === 'AND') { const t=n(a,b);return n(t,t); }
  if (name === 'OR') return n(n(a,a), n(b,b));
  if (name === 'XOR') { const t = n(a,b); return n(n(a,t), n(b,t)); }
  if (name === 'NAND') return n(a,b);
  throw Error('unknown Boolean gate');
  };
  return {out:evaluate(),trace};
}
export const viaNand=(name:string,a:number,b:number)=>nandTrace(name,a,b).out;
export const lab: Lab = {
  controls: [choice('gate','Logic gate',['NOT','AND','OR','XOR','NAND']), choice('a','Input A',['0','1']), choice('b','Input B',['0','1'],v=>v.gate!=='NOT')],
  run: ({gate,a,b}) => {
    const not=gate==='NOT';
    // NOT has one input, so the start text must not name Input B.
    const start='Logic gate: '+gate+', Input A: '+a+(not?'':', Input B: '+b);
    return [
      details('Truth table','Each line shows '+(not?'input A':'input A, input B')+' and then the output bit. The next step uses the inputs you chose.', (not?['0','1']:['00','01','10','11']).map(s=>row(s,boolean(gate,+s[0],+(s[1]??'0'))))),
      details('Selected inputs','The same inputs always give the same output bit.',[row('A',a),...(not?[]:[row('B',b)]),row(gate,boolean(gate,+a,+b))]),
      details('NAND only','The same result, calculated using only NAND gates in order.',[...nandTrace(gate,+a,+b).trace.map((t,i)=>row('Gate '+(i+1),'NAND('+t.a+', '+t.b+') = '+t.out)),row('Output',viaNand(gate,+a,+b))])
    ].map(step=>({...step,start}));
  },
};

const same = ['00', '01', '10', '11'].filter(s => boolean('OR', +s[0], +s[1]) === boolean('NAND', +s[0], +s[1])).length;
export const guess = makeGuess({
  question: 'OR and NAND get the same two input bits. For how many of the four input pairs do they give the same output?',
  choices: ['0', '1', '2', '3'],
  answer: same,
  why: 'OR gives 0 only for 00, and NAND gives 0 only for 11. So they agree on 01 and 10. In the lab, set "Logic gate" to OR and then to NAND, and compare the two tables of step 1.',
});
