// The Guess of the circuit-cost lesson. Apart from circuit-cost.ts, because the reviewed circuit-optimization lesson tracks that file.
import { makeGuess } from '../guess.ts';
import { lab } from './circuit-cost.ts';

const recipe = 'SWAP and phase';
const layersUsed = (mode: string): string =>
  lab.run({ recipe, mode })[1].rows!.find((r) => r.label === 'Layers in this schedule')!.value;
const choices = ['2', '3', '5'];
export const guess = makeGuess({
  question: 'Three CNOTs, all on q0 and q1, then T and T† on q2: five gates. What is the smallest number of layers, if the order on each wire stays the same?',
  choices,
  answer: choices.indexOf(layersUsed('Parallel on disjoint wires')),
  why: `Set Circuit to ${recipe} and Schedule to Parallel on disjoint wires: 3 layers. The three CNOTs share wires, so they need three layers. T and T† are on another wire and fit into the first two.`,
});
