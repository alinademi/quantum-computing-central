import { makeGuess } from '../guess.ts';
import { RY } from '../quantum.ts';
import { search } from './solovay-kitaev.ts';
// Kept apart from universal.ts: solovay-kitaev.ts runs a long search when it loads, and the page's gate lab loads universal.ts in the browser.
const choices=['No gate at all','One T gate','Four gates that do not cancel'];
export const searchGuess=makeGuess({question:'You want a turn of 17° about the y axis and may use at most four gates from H, T and T†. What comes nearest?',choices,answer:[0,1,4].indexOf(search(RY(17*Math.PI/180),4).word.length),why:'Doing nothing is wrong by only 17°. T turns by 45° and H by 180°, so short lists of them miss by more. In the lab, set "Target axis" to Y, "Target angle" to 17 and "Gate budget" to 4: the best word is the identity. Longer lists give small turns, so 28 gates come much nearer.'});
