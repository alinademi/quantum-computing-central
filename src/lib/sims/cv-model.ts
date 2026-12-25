import { makeGuess } from '../guess.ts';
import { expi } from '../quantum.ts';
import { choice,details,row,deg,type Lab } from './gate-lab.ts';
export function gaussian(r:number,theta:number,d:number){
 if(![r,theta,d].every(Number.isFinite))throw Error('Expected finite Gaussian parameters');
 const a=Math.exp(-2*r)/2,b=Math.exp(2*r)/2,{re:co,im:si}=expi(theta);
 if(!(a>0&&b>0&&Number.isFinite(a)&&Number.isFinite(b)))throw Error('Squeezing outside finite numerical range');
 return {x:d*co,p:d*si,vx:a*co*co+b*si*si,vp:a*si*si+b*co*co,cov:(a-b)*co*si};
}
export const lab:Lab={
 controls:[choice('r','Squeezing r',['0','0.3','0.7','1']),choice('theta','Phase-space angle (degrees)',['0','45','90','135']),choice('d','Displacement along x before rotation',['0','1','2','−1'].map(x=>x.replace('−','-')))],
 run:v=>{const r=+v.r,a=deg(v.theta),d=+v.d;const stages=[['Vacuum',gaussian(0,0,0)],['Squeeze',gaussian(r,0,0)],['Displace',gaussian(r,0,d)],['Rotate',gaussian(r,a,d)]] as const;return stages.map(([title,g])=>details(title,'Gaussian single-mode model; [x,p]=i, with vacuum variances 1/2. These are computed quadrature statistics.',[row('Mean x',g.x),row('Mean p',g.p),row('Variance x',g.vx),row('Variance p',g.vp),row('Symmetric covariance',g.cov),row('Determinant of covariance',g.vx*g.vp-g.cov*g.cov),row('Δx Δp',Math.sqrt(g.vx*g.vp))]))}
};

export function quadratureShots(mean:number,variance:number,n:number,rand:()=>number){
 if(!Number.isFinite(mean)||!Number.isFinite(variance)||variance<=0||!Number.isSafeInteger(n)||n<0)throw Error('Invalid quadrature parameters');
 const unit=()=>{const u=rand();if(!Number.isFinite(u)||u<0||u>=1)throw Error('RNG must return a value in [0,1)');return u;};
 return Array.from({length:n},()=>mean+Math.sqrt(variance)*Math.sqrt(-2*Math.log1p(-unit()))*Math.cos(2*Math.PI*unit()));
}
// Three decimals; "=" only when the value is exactly that decimal.
const val=(x:number)=>{const t=+x.toFixed(3);return (Math.abs(x-t)<1e-12?'= '+t:'≈ '+x.toFixed(3)).replace('-','−');};
export function quadratureText(r:number,degrees:number,d:number){
 const g=gaussian(r,deg(degrees),d),db=20*r*Math.LOG10E;
 return 'Started as vacuum, then squeezed, displaced and rotated. Ideal means: x '+val(g.x)+', p '+val(g.p)+'. Ideal variances: x '+val(g.vx)+', p '+val(g.vp)+'. Covariance '+val(g.cov)+', determinant of the covariance matrix '+val(g.vx*g.vp-g.cov*g.cov)+'. Uncertainty product Δx·Δp '+val(Math.sqrt(g.vx*g.vp))+'. Squeezing '+(r?'≈ '+db.toFixed(1):'= 0')+' dB. Dots: 400 measurements of x and 400 of p, each on a fresh copy.';
}
const turned=gaussian(1,deg(45),0),product=Math.sqrt(turned.vx*turned.vp);
export const guess=makeGuess({question:'Squeeze vacuum with r = 1, then rotate by 45°. What happens to the uncertainty product Δx·Δp? For vacuum it is 1/2.',choices:['It stays 1/2','It becomes about 1.9','It becomes about 3.7'],answer:[.5,1.9,3.7].findIndex(x=>Math.abs(product-x)<.05),why:'Set "Squeezing r" to 1 and "Rotation (degrees)" to 45: the product is about 1.881. The long side of the ellipse now widens both x and p: each variance is the average of e⁻²/2 and e²/2. Without squeezing, or with rotation 0 or 90, the product is 1/2.'});
