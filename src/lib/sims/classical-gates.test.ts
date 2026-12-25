import test from 'node:test';
import assert from 'node:assert/strict';
import { boolean, viaNand } from './classical-gates.ts';

import { checkLabs } from './gate-lab-checks.ts';
const {run}=await checkLabs(['classical-gates']);
test('classical truth tables and NAND universality',()=>{
 const tables:Record<string,number[]>={NOT:[1,1,0,0],AND:[0,0,0,1],OR:[0,1,1,1],XOR:[0,1,1,0],NAND:[1,1,1,0]};
 for(const [name,expected] of Object.entries(tables))for(let i=0;i<4;i++){assert.equal(boolean(name,i>>1,i&1),expected[i]);assert.equal(viaNand(name,i>>1,i&1),expected[i]);}
});

test('a unary NOT truth table has two rows and no unused input',()=>{const steps=run('classical-gates',{gate:'NOT',a:'1',b:'1'});assert.deepEqual(steps[0].rows!.map(r=>[r.label,r.value]),[['0','1'],['1','0']]);assert.deepEqual(steps[1].rows!.map(r=>r.label),['A','NOT']);});

test('NAND trace is a concrete four-gate XOR circuit and the Guess agrees with the 11 NAND truth-table entry', async () => {
 const {nandTrace,guess}=await import('./classical-gates.ts');
 assert.deepEqual(nandTrace('XOR',1,0),{out:1,trace:[{a:1,b:0,out:1},{a:1,b:1,out:0},{a:0,b:1,out:1},{a:0,b:1,out:1}]});
 assert.equal(guess.choices[guess.answer],'2');
 assert.throws(()=>nandTrace('unknown',0,1), /unknown/);
 assert.throws(()=>boolean('NAND',2,1), RangeError);
});

// Expected values: the products and sums of the lesson, with NAND(x, y) = 1 - xy written out here, not the lab functions.
test('every setting: each text, table line, NAND step and output of the lab', () => {
  const out: Record<string,(a:number,b:number)=>number> = { NOT: a=>1-a, AND: (a,b)=>a*b, OR: (a,b)=>a+b-a*b, XOR: (a,b)=>(a+b)%2, NAND: (a,b)=>1-a*b };
  const wires: Record<string,(a:number,b:number)=>[number,number][]> = {
    NOT: a=>[[a,a]],
    NAND: (a,b)=>[[a,b]],
    AND: (a,b)=>[[a,b],[1-a*b,1-a*b]],
    OR: (a,b)=>[[a,a],[b,b],[1-a,1-b]],
    XOR: (a,b)=>[[a,b],[a,1-a*b],[b,1-a*b],[1-a*(1-b),1-b*(1-a)]],
  };
  for (const gate of Object.keys(out)) for (const a of [0,1]) for (const b of [0,1]) {
    const one = gate === 'NOT', got = run('classical-gates',{gate,a:String(a),b:String(b)}), pair = (x:string|number,y:string|number)=>({label:String(x),value:String(y)});
    const table = one ? [pair(0,1),pair(1,0)] : [0,1].flatMap(x=>[0,1].map(y=>pair(`${x}${y}`,out[gate](x,y))));
    const start = `Logic gate: ${gate}, Input A: ${a}` + (one ? '' : `, Input B: ${b}`);
    assert.deepEqual(got, [
      { title: 'Truth table', note: `Each line shows ${one ? 'input A' : 'input A, input B'} and then the output bit. The next step uses the inputs you chose.`, rows: table, start },
      { title: 'Selected inputs', note: 'The same inputs always give the same output bit.', rows: [pair('A',a), ...(one ? [] : [pair('B',b)]), pair(gate,out[gate](a,b))], start },
      { title: 'NAND only', note: 'The same result, calculated using only NAND gates in order.', rows: [...wires[gate](a,b).map(([x,y],i)=>pair(`Gate ${i+1}`,`NAND(${x}, ${y}) = ${1-x*y}`)), pair('Output',out[gate](a,b))], start },
    ]);
  }
});

test('controls, Guess text and refused inputs', async () => {
  const { lab, guess, nandTrace } = await import('./classical-gates.ts');
  assert.deepEqual(lab.controls.map(c=>[c.label,c.options.map(o=>o.value).join(' ')]), [['Logic gate','NOT AND OR XOR NAND'],['Input A','0 1'],['Input B','0 1']]);
  assert.equal(lab.controls[2].active!({gate:'NOT'}), false);
  for (const gate of ['AND','OR','XOR','NAND']) assert.equal(lab.controls[2].active!({gate}), true);
  assert.equal(guess.question, 'OR and NAND get the same two input bits. For how many of the four input pairs do they give the same output?');
  assert.deepEqual(guess.choices, ['0','1','2','3']);
  assert.equal(guess.why, 'OR gives 0 only for 00, and NAND gives 0 only for 11. So they agree on 01 and 10. In the lab, set "Logic gate" to OR and then to NAND, and compare the two tables of step 1.');
  // By hand, pairs 00, 01, 10, 11: OR is 0 1 1 1 and NAND is 1 1 1 0, so they agree twice.
  assert.equal([[0,1],[1,1],[1,1],[1,0]].filter(([or,nand])=>or===nand).length, Number(guess.choices[guess.answer]));
  for (const [name,a,b] of [['NAND',2,1],['NAND',1,2],['AND',0,-1],['NOT',2,0]] as const) assert.throws(()=>boolean(name,a,b), { name: 'RangeError', message: 'Boolean gate inputs must be bits' });
  assert.equal(boolean('NOT',1,7), 0); // NOT has no second input
  assert.throws(()=>boolean('NOR',0,0), /^Error: unknown Boolean gate$/);
  assert.throws(()=>nandTrace('NOR',0,0), /^Error: unknown Boolean gate$/);
});
