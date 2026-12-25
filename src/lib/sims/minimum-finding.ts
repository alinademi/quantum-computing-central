import { makeGuess } from '../guess.ts';
import { choice,row,type Lab } from './gate-lab.ts';
import { searchSteps } from './algorithm-search.ts';
export const values=[9,4,6,1,8,3,1,7];
export const lab:Lab={controls:[choice('i','Current candidate index',values.map((x,i)=>[String(i),i+' (value '+x+')'])),choice('j','Grover rounds',['1','0','2','3','4'])],run:v=>{
 const i=+v.i;if(!/^\d+$/.test(v.i)||!Number.isInteger(i)||i<0||i>=values.length||!['0','1','2','3','4'].includes(v.j))throw Error('invalid minimum-finding setting');
 const steps=searchSteps(8,values.flatMap((x,k)=>x<values[i]?[k]:[]),+v.j);
 steps[0].rows!.push(row('Values by index',values.join(', ')),row('Current threshold',values[i]));return steps;}};

// Chance of a lower value after j rounds, from the lab's own last step.
const sure=(j:string)=>lab.run({i:'5',j}).at(-1)!.rows!.find(r=>r.label==='Marked probability')!.value==='1';
export const guess=makeGuess({question:'The current candidate is index 5 with value 3. How many Grover rounds make it certain to measure a lower value?',choices:['1','2','3'],answer:['1','2','3'].findIndex(sure),why:'Choose Current candidate index 5. Two of the eight values are below 3, so sin²θ = 1/4 and θ = 30°. With Grover rounds 1, the angle 3θ is 90° and the chance is 1. With 2 or 3 rounds it is only 1/4.'});
