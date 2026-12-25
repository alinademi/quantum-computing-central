import { dagger, matMul, norm2, probs, type Matrix } from '../quantum.ts';
import { G, choice, kets, ket, gate, sequence, inverse, matrixGap, eye, fidelity, row, num, type Lab } from './gate-lab.ts';
import { makeGuess } from '../guess.ts';
/** Largest absolute entry of U†U − I, for a nonempty square matrix. */
export const unitaryError = (u: Matrix) => {
  if (!u.length || u.some(r => r.length !== u.length)) throw new RangeError('unitaryError requires a nonempty square matrix');
  return matrixGap(matMul(dagger(u),u),eye(u.length));
};
/** The exact error of the lab's gates is 0; a computed remainder below 10⁻¹⁵ is binary rounding and is named as such. */
export const unitaryText = (error: number): string => error === 0 ? '0' : error < 1e-15 ? '0, apart from computer rounding below 10⁻¹⁵' : num(error);
export const lab: Lab = {
  controls:[choice('start','Start state',kets),choice('gate','Gate',['H','X','S','T','Y','Z'])],
  run:v=>{const g=gate(v.gate);const steps=sequence(ket(v.start),[g,...inverse([g])],'This gate is the inverse of the first one. With no measurement in between, the start state is back.');steps.forEach(step=>{step.rows=[...(step.rows??[]),row('Total probability',norm2(step.state!))]});steps[1].rows!.push(row('Unitary check: largest size of an entry of U†U − I (0 means the gate is unitary)',unitaryText(unitaryError(G[v.gate]))));steps[2].rows!.push(row('Fidelity with the start state, |⟨ψ|φ⟩|² (1 means the same state)',fidelity(steps[0].state!,steps[2].state!)));return steps}
};

const returned = lab.run({ start: '+', gate: 'H' })[2].state!;
const returnedOdds = probs(returned);
export const guess = makeGuess({
  question: 'Start in |+⟩. Apply H and then its inverse, without measuring in between. Then measure. What do you get?',
  choices: ['Always 0', 'Always 1', '0 or 1, with chance 50% each'],
  answer: [returnedOdds[1] === 0, returnedOdds[0] === 0, Math.abs(returnedOdds[0] - .5) < 1e-12 && Math.abs(returnedOdds[1] - .5) < 1e-12].indexOf(true),
  why: 'H turns |+⟩ into |0⟩, and its inverse turns |0⟩ back into |+⟩, which gives 0 and 1 with equal chance. In the lab, set "Start state" to + and "Gate" to H, then go to step 3. Step 2 is the state in between, which gives 0 every time.',
});
