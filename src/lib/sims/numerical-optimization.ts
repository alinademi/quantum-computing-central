import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, numericInput, type MathLab } from './math-lab.ts';
import { fraction } from './matrices.ts';
import type { Fraction } from './matrices.ts';
import { fractionText } from './derivatives.ts';

export type Objective='quadratic'|'unequal-wells';
export function parseRational(text:string,label:string):Fraction{
  const parts=numericInput(text).match(/^([+-]?)0*(\d+)(?:\/0*(\d+))?$/);
  if(!parts)throw new InputError(label+': enter a whole number or fraction like 1/4.');
  const [,sign,top,bottom='1']=parts;
  if(top.length>4||bottom.length>4||Number(top)>1000||Number(bottom)<1||Number(bottom)>1000)throw new InputError(label+': use a numerator from -1000 to 1000 and a positive denominator up to 1000.');
  return fraction(BigInt(sign+top),BigInt(bottom));
}
const add=(a:Fraction,b:Fraction):Fraction=>fraction(a.numerator*b.denominator+b.numerator*a.denominator,a.denominator*b.denominator);
const scale=(a:Fraction,b:Fraction):Fraction=>fraction(a.numerator*b.numerator,a.denominator*b.denominator);
const subtract=(a:Fraction,b:Fraction):Fraction=>add(a,fraction(-b.numerator,b.denominator));
const compare=(a:Fraction,b:Fraction):bigint=>a.numerator*b.denominator-b.numerator*a.denominator;

export function cost(kind:Objective,{numerator:p,denominator:q}:Fraction):Fraction{
  if(kind==='quadratic')return fraction(p*p,q*q);
  if(kind==='unequal-wells')return fraction(3n*p**4n-16n*p**3n*q+18n*p*p*q*q,q**4n);
  throw new InputError('Choose a listed cost.');
}
export function slope(kind:Objective,{numerator:p,denominator:q}:Fraction):Fraction{
  if(kind==='quadratic')return fraction(2n*p,q);
  if(kind==='unequal-wells')return fraction(12n*p*(p-q)*(p-3n*q),q**3n);
  throw new InputError('Choose a listed cost.');
}
export function gradientStep(kind:Objective,x:Fraction,eta:Fraction,error:Fraction){
  if(eta.numerator<=0n)throw new InputError('Choose a positive step size.');
  const trueSlope=slope(kind,x),estimatedSlope=add(trueSlope,error);
  const next=subtract(x,scale(eta,estimatedSlope)),before=cost(kind,x),after=cost(kind,next);
  const change=compare(after,before);
  return {trueSlope,estimatedSlope,next,before,after,trend:change<0n?'Decreased':change>0n?'Increased':'Unchanged'};
}

/** Short exact values as they are; longer ones rounded to 7 digits so they can be read. */
export function readable(f:Fraction):string{
  const exact=fractionText(f);
  if(exact.length<=12)return exact;
  const value=Number(f.numerator)/Number(f.denominator),[digits,power]=value.toExponential(6).split('e');
  if(Math.abs(Number(power))<=6)return '≈ '+value.toPrecision(7);
  return '≈ '+digits+' × 10'+[...power.replace('+','')].map(d=>d==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]).join('');
}

export const mathLab:MathLab={
  controls:[
    {key:'kind',label:'True cost D(x)',initial:'quadratic',options:[{value:'quadratic',label:'x² (one valley)'},{value:'unequal-wells',label:'3x⁴ − 16x³ + 18x² (two unequal valleys)'}]},
    {key:'x',label:'Starting point x',initial:'2',hint:'Whole number or fraction like 1/2, not a decimal. Numbers up to 1000 in size.'},
    {key:'eta',label:'Step size η',initial:'1/4',hint:'Positive whole number or fraction. Numbers up to 1000.'},
    {key:'noise',label:'Error added to the slope',initial:'0',hint:'Whole number or fraction, may be negative like −1/2. Numbers up to 1000 in size.'},
  ],
  run:({kind,x,eta,noise})=>{
    const r=gradientStep(kind as Objective,parseRational(x,'Starting point'),parseRational(eta,'Step size'),parseRational(noise,'Slope error'));
    return [
      {label:'True starting cost',value:readable(r.before)},
      {label:'True slope',value:readable(r.trueSlope)},
      {label:'Slope used for the update',value:readable(r.estimatedSlope)},
      {label:'Next point',value:readable(r.next)},
      {label:'True cost at next point',value:readable(r.after)},
      {label:'True cost change',value:r.trend},
      {label:'Precision',value:'Calculated with exact fractions. A long result is shown rounded to 7 digits (≈). The added error is a value you choose, not sampled shots.'},
    ];
  }
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Next point")?.value;
const guessChoices = ["3", "1", "0"] as const;
export const guess = makeGuess({
  question: "For f(x) = x², start at x = 2 with step size 1/4 and no slope error. What is the next point?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At the starting x and step size, gradient descent subtracts (1/4) × 4 from 2.",
});
