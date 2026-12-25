import { makeGuess } from '../guess.ts';
import { choice,bits,bstate,ccx,sequence,details,row,type Lab } from './gate-lab.ts';
import { fredkin } from './fredkin.ts';
export const landauer=(t:number)=>{
 if(!Number.isFinite(t)||t<=0)throw new RangeError('Temperature must be finite and positive');
 return 1.380649e-23*t*Math.LN2;
};
// Uniform independent inputs give AND=1 with probability 1/4. H(input|output)=2-H(output).
const andErasure=2+.25*Math.log2(.25)+.75*Math.log2(.75);
export const lab:Lab={
 controls:[choice('input','a,b,target',['110',...bits(3).filter(x=>x!=='110')]),choice('gate','Reversible gate',['Toffoli','Fredkin']),choice('temp','Erasure temperature (K)',['300','77','4','1'])],
 run:v=>{const o=v.gate==='Fredkin'?fredkin:ccx(0,1,2),steps=sequence(bstate(v.input),[o,o],'The second use undoes the first. The input is back.');const [a,b,t]=[...v.input].map(Number),out=steps[1].state!.findIndex(z=>z.re*z.re+z.im*z.im>.99).toString(2).padStart(3,'0');steps[1].rows=[...(steps[1].rows??[]),row('Output bits',out),row('Third bit logic',v.gate==='Toffoli'?(t?'NAND(a,b)':'AND(a,b)'):!t?'AND(a,b)':!b?'NOT a':'1 for every a, because b and target are both 1')];for(const step of steps.slice(1))step.rows=[...(step.rows??[]),row('Information lost','0 bits lost, so the bound sets no smallest heat. Real hardware can still give off heat.')];return [details('Irreversible AND','Keep only a AND b, and throw a and b away. Two fair, independent input bits hold 2 bits of information, and their AND holds about 0.811 bits. So on average about 1.189 bits are lost. The heat row is a lower limit on the average heat of resetting one fair bit to 0, with a heat bath that was not linked to the bit before. It is not heat per AND gate.',[row('a AND b for this input',+v.input[0]&+v.input[1]),row('Bits lost on average, for fair independent inputs',andErasure),row('Lower limit on the average heat, one fair bit (J)',landauer(+v.temp).toExponential(4))]),...steps] }
};
const guessOutputs=['001','111','101'];
export const guess=makeGuess({question:'Put 110 through the Fredkin gate once. What comes out?',choices:guessOutputs,answer:guessOutputs.indexOf(lab.run({input:'110',gate:'Fredkin',temp:'300'})[2].rows!.find(r=>r.label==='Output bits')!.value),why:'The first bit is 1, so the gate swaps the last two bits, 1 and 0. The third bit is now a AND b. The bit b has moved, but nothing is lost: a second use brings 110 back. In the lab, set "a,b,target" to 110 and "Reversible gate" to Fredkin, and read "Output bits" in step 3.'});
