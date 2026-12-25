import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';

import { checkLabs,state,value } from './gate-lab-checks.ts';
import {code} from './circuit-languages.ts';
const {labs,last}=await checkLabs(['circuit-languages']);
test('circuit languages are illustrative descriptions of the same Bell circuit',()=>{
 for(const opt of labs['circuit-languages'].controls[0].options)state(last('circuit-languages',{language:opt.value}).state!,[q.c(Math.SQRT1_2),q.c(0),q.c(0),q.c(Math.SQRT1_2)]);
});
test('examples actually differ in syntax and show the measurement explicitly',()=>{assert.equal(new Set(Object.values(code)).size,4);assert.match(code['OpenQASM 3'],/c = measure q/);assert.match(code['Cirq (Python)'],/cirq.measure/);assert.match(code['Qiskit (Python)'],/qc.measure/);assert.match(code['Q#'],/M\(q\[0\]\)/);});

test('alternate circuits expose noncommuting order and bit-order differences in every language',()=>{for(const opt of labs['circuit-languages'].controls[0].options){const language=opt.value;state(last('circuit-languages',{language,program:'CNOT before H'}).state!,[q.c(Math.SQRT1_2),q.c(0),q.c(Math.SQRT1_2),q.c(0)]);const r=last('circuit-languages',{language,program:'X on q0'});state(r.state!,q.basis(2,2));assert.equal(r.rows![1].value,'01');}});


test('literal edited programs parse in each language and produce the same asymmetric state',async()=>{
 const {compileStatements,parseStatements}=await import('./circuit-languages.ts');
 const cases:Record<string,string>={'OpenQASM 3':'x q[1];\ncx q[1], q[0];\nz q[0];','Qiskit (Python)':'qc.x(1)\nqc.cx(1, 0)\nqc.z(0)','Cirq (Python)':'cirq.X(b)\ncirq.CNOT(b, a)\ncirq.Z(a)','Q#':'X(q[1]);\nCNOT(q[1], q[0]);\nZ(q[0]);'};
 for(const [language,source] of Object.entries(cases)){const r=compileStatements(language,source);state(r.state!,[q.c(0),q.c(0),q.c(0),q.c(-1)]);assert.deepEqual(r.ops.map(o=>o.wires),[[1],[1,0],[0]]);assert.throws(()=>parseStatements(language,'not a gate'));assert.equal(compileStatements(language,'').ops.length,0);}
 assert.throws(()=>parseStatements('OpenQASM 3','cx q[0], q[0];'));
 assert.throws(()=>parseStatements('OpenQASM 3','xq[0];'));
 assert.throws(()=>parseStatements('Qiskit (Python)','q c.x(0)'));
 assert.throws(()=>parseStatements('Qiskit (Python)','qc.x(2)'));
 assert.throws(()=>parseStatements('Q#',Array(13).fill('H(q[0]);').join('\n')));
});

test('all short supported programs round-trip with an independent integer-amplitude oracle',async()=>{
 const {gateStatement,compileStatements,parseStatements,renderCode,programOps}=await import('./circuit-languages.ts');
 const g=await import('./gate-lab.ts');
 const choices=[...['H','X','Z'].flatMap(n=>[g.gate(n,0),g.gate(n,1)]),g.cx(0,1),g.cx(1,0)];
 for(const language of Object.keys(code)){
  function check(ops:typeof choices){
   let nums=[1,0,0,0],h=0;
   for(const {name,wires:[a,b]} of ops){const mask=2>>a;
    if(name==='H'){h++;nums=nums.map((v,i)=>i&mask?nums[i^mask]-v:v+nums[i^mask]);}
    else if(name==='X')nums=nums.map((_,i)=>nums[i^mask]);
    else if(name==='Z')nums=nums.map((v,i)=>i&mask?-v:v);
    else nums=nums.map((v,i)=>i&mask?nums[i^(2>>b)]:v);
   }
   const r=compileStatements(language,ops.map(o=>gateStatement(language,o)).join('\n'));
   state(r.state,nums.map(v=>q.c(v/Math.pow(Math.SQRT2,h))));
   assert.deepEqual(r.ops.map(o=>[o.name,o.wires]),ops.map(o=>[o.name,o.wires]));
   assert.equal(r.code,renderCode(language,ops));if(ops.length<3)for(const o of choices)check([...ops,o]);
  }check([]);
 }
 assert.throws(()=>parseStatements('Unknown',''));
 assert.throws(()=>programOps('Unknown'));
 assert.throws(()=>gateStatement('Q#',g.gate('T')));
 assert.throws(()=>gateStatement('Q#',g.cx(0,0)));
});

// Programs written by hand from the official docs of each language (docs/audits/stops/circuit-languages.md, source manifest).
const whole:Record<string,(body:string[])=>string>={
 'OpenQASM 3':b=>['OPENQASM 3.0;','include "stdgates.inc";','qubit[2] q;','bit[2] c;','reset q;',...b,'c = measure q;'].join('\n'),
 'Qiskit (Python)':b=>['from qiskit import QuantumCircuit','qc = QuantumCircuit(2, 2)',...b,'qc.measure([0, 1], [0, 1])'].join('\n'),
 'Cirq (Python)':b=>'import cirq\na, b = cirq.LineQubit.range(2)\ncircuit = cirq.Circuit('+[...b,'cirq.measure(a,b,key="m")'].join(', ')+')',
 'Q#':b=>['import Std.Intrinsic.*;','operation Main() : (Result, Result) {','    use q = Qubit[2];',...b.map(x=>'    '+x),'    let a = M(q[0]);','    let b = M(q[1]);','    ResetAll(q);','    return (a, b);','}'].join('\n'),
};
const bell:Record<string,string[]>={'OpenQASM 3':['h q[0];','cx q[0], q[1];'],'Qiskit (Python)':['qc.h(0)','qc.cx(0, 1)'],'Cirq (Python)':['cirq.H(a)','cirq.CNOT(a, b)'],'Q#':['H(q[0]);','CNOT(q[0], q[1]);']};
const flips:Record<string,string[]>={'OpenQASM 3':['x q[0];','x q[1];'],'Qiskit (Python)':['qc.x(0)','qc.x(1)'],'Cirq (Python)':['cirq.X(a)','cirq.X(b)'],'Q#':['X(q[0]);','X(q[1]);']};
test('the whole program shown is a program the language can start: Q# has Main as its entry point',async()=>{
 const {compileStatements,lab}=await import('./circuit-languages.ts');
 assert.deepEqual(lab.controls.map(c=>[c.label,c.options.length]),[['Language',4],['Circuit',4]]);
 assert.deepEqual(Object.keys(code),Object.keys(whole));
 for(const [language,program] of Object.entries(whole)){
  assert.equal(code[language].replace('(a,b), cirq.measure','(a, b), cirq.measure'),program(bell[language]));
  for(const body of [[],bell[language],[...bell[language]].reverse(),...flips[language].map(x=>[x])])assert.equal(compileStatements(language,body.join('\n')).code.replace('\n\n','\n'),program(body));
  for(const [preset,body] of [['Bell pair',bell[language]],['CNOT before H',[...bell[language]].reverse()],['X on q0',[flips[language][0]]],['X on q1',[flips[language][1]]]] as const){
   const steps=lab.run({language,program:preset});
   assert.deepEqual(steps[0].rows,[{label:'Code (illustrative, not executed here)',value:program([...body])}]);
   assert.match(steps.at(-1)!.note,/The selected gates have the same mathematical meaning in each language. q0 is displayed first here\./);
   const last=steps.at(-1)!.rows!.filter(r=>!r.label.startsWith('Matrix row')).map(r=>r.label+' '+r.value);
   assert.deepEqual(last,preset==='X on q0'?['Lab q0-first result 10','Qiskit classical bit string 01']:preset==='X on q1'?['Lab q0-first result 01','Qiskit classical bit string 10']:[]);
  }
 }
});
test('an error names the line, shows it, and gives the syntax that works',async()=>{
 const {parseStatements}=await import('./circuit-languages.ts');
 const say=(language:string,source:string)=>{try{parseStatements(language,source);}catch(e){return (e as Error).message;}return 'no error';};
 const names:Record<string,string>={'OpenQASM 3':'q[0] and q[1]','Qiskit (Python)':'qubits 0 and 1','Cirq (Python)':'a and b','Q#':'q[0] and q[1]'};
 for(const language of Object.keys(whole)){
  const [h,cnot]=bell[language],help=(line:number,text:string)=>'Line '+line+': cannot read “'+text+'”. Write one statement per line, H, X, Z or CNOT, only on '+names[language]+' and with no comment. “'+h+'” and “'+cnot+'” work.';
  for(const bad of ['// flip',h.replace(/[0a]/,'2'),h.replace(/cirq|q/,'r'),'t'+h,h+' '+cnot,cnot+' # c','<b>'])if(bad!==h)assert.equal(say(language,h+'\n\n  '+bad),help(3,bad.length>40?bad.slice(0,40)+'…':bad),language+' '+bad);
  assert.equal(say(language,'y'.repeat(40)),help(1,'y'.repeat(40)));
  assert.equal(say(language,'y'.repeat(41)),help(1,'y'.repeat(40)+'…'));
  const same=cnot.replace('1','0').replace('(a, b)','(b, b)');
  assert.equal(say(language,h+'\n'+same),'Line 2: CNOT needs two different qubits.');
  assert.equal(say(language,Array(12).fill(h).join('\r\n')),'no error');
  assert.equal(say(language,Array(13).fill(h).join('\n')),'Use at most 12 gate statements.');
 }
 assert.equal(say('OpenQASM 3','h q[0]'),'Line 1: cannot read “h q[0]”. Write one statement per line, H, X, Z or CNOT, only on q[0] and q[1] and with no comment. “h q[0];” and “cx q[0], q[1];” work.');
});
test('the readout says the order of the bits, one gate in the singular, and the Guess names the control',async()=>{
 const {readout,guess}=await import('./circuit-languages.ts');
 assert.equal(readout(1,[0,0,100,0],[0,0,1,0]),'Started as |00⟩. 1 gate; 100 shots, q0 first: 00 0 (ideal 0%); 01 0 (ideal 0%); 10 100 (ideal 100%); 11 0 (ideal 0%). Counts from the Qiskit program show q1 first.');
 assert.equal(readout(2,[51,0,0,49],[.5,0,0,.5]),'Started as |00⟩. 2 gates; 100 shots, q0 first: 00 51 (ideal 50%); 01 0 (ideal 0%); 10 0 (ideal 0%); 11 49 (ideal 50%). Counts from the Qiskit program show q1 first.');
 assert.equal(readout(0,[100,0,0,0],[1,0,0,0]).slice(0,27),'Started as |00⟩. 0 gates; 1');
 assert.equal(guess.question,'What result does X on q0 produce in this lab?');
 assert.deepEqual(guess.choices,['01','10','11']);assert.equal(guess.answer,1);
 assert.equal(guess.why,'X flips q0, and this lab shows q0 first. Counts from the Qiskit program show q1 first, so there the same result reads 01. Set “Load an example” to “X on q0” to see it.');
});
test('programs outside the menu are refused, 12 gates are still shown',async()=>{
 const {renderCode,gateStatement,compileStatements}=await import('./circuit-languages.ts');const {gate,cx}=await import('./gate-lab.ts');
 for(const language of Object.keys(whole)){
  assert.equal(compileStatements(language,Array(12).fill(bell[language][0]).join('\n')).code,whole[language](Array(12).fill(bell[language][0])));
  assert.throws(()=>renderCode(language,Array(13).fill(gate('H'))),/Unsupported program/);
  assert.throws(()=>gateStatement(language,{...cx(0,1),name:'H'}),/Invalid supported gate/);assert.throws(()=>gateStatement(language,gate('H',2)),/Invalid supported gate/);
 }
 assert.throws(()=>renderCode('Unknown',[]),/Unsupported program/);assert.throws(()=>gateStatement('Unknown',gate('H')),/Unknown language/);
});
