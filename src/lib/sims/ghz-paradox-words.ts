// What the GHZ game tool says: the lines beside the teams and the readout. No DOM.
// Apart from ghz-paradox.ts, because the secret-sharing lesson uses that file too.
import { pct } from '../draw.ts';
import { makeGuess } from '../guess.ts';
import { BASIS, PLAYERS, QUESTIONS, about, answers, needOdd, planOf, planWins, score, sumText, tally, trio, wins, type Plan, type Round, type Tally } from './ghz-paradox.ts';

/** Most rounds the tool holds. */
export const MAX = 200;

/** The line under the table of questions. The rule for every plan waits for the first change of plan: at the start it would rule out an answer to the Guess. */
export const scoreLine = (w: number, changed: boolean): string => `Your plan wins ${w} of 4.${changed ? ' Every plan loses 1 or 3 of them.' : ''}`;

/** The line under the classical team's wins: what a plan that wins w questions should win in n rounds. */
export const expectLine = (n: number, w: number): string =>
  `its plan wins ${w} of 4 questions${n ? `, so expect about ${about((n * w) / 4)}` : ''}`;

/** How often each quantum player answered 1. */
export const onesLine = (t: Tally): string => (t.n ? PLAYERS.map((name, p) => `${name} ${pct(t.ones[p] / t.n)}`).join(', ') : 'none yet');

/** What the readout says for a plan and the rounds played so far. */
export function readout(rounds: readonly Round[], plan: Plan): string {
  const w = score(plan), t = tally(rounds, plan), won = planWins(plan);
  let txt = `Your plan wins ${w} of the 4 questions; it loses ${QUESTIONS.filter((_, k) => !won[k]).map(trio).join(', ')}. `;
  if (w === 3) txt += 'That is the best any plan can do: every plan loses 1 or 3. ';
  if (!t.n) return txt + 'Press Play to let the referee ask.';
  txt += `${t.n} ${t.n === 1 ? 'round' : 'rounds'}. Classical team won ${t.classical} (${pct(t.classical / t.n)}), expected about ${about((t.n * w) / 4)}. Quantum team, three qubits started as 000 and made into the GHZ state by a Hadamard gate and two CNOTs: won ${t.quantum} of ${t.n}. `;
  const s = rounds[rounds.length - 1], q = QUESTIONS[s.q], c = answers(plan, q);
  txt += `Last round: asked ${trio(q)}, so the sum must be ${needOdd(q) ? 'odd' : 'even'}. Your plan said ${trio(c)}, ${sumText(c)}: ${wins(q, c) ? 'won' : 'lost'}. `;
  txt += `The GHZ qubits, measured in ${q.map((b) => BASIS[b]).join(', ')}, gave ${trio(s.a)}, ${sumText(s.a)}: ${wins(q, s.a) ? 'won' : 'lost'}.`;
  return t.n >= MAX ? txt + ' The grid is full. Press Clear to start again.' : txt;
}

/** The plan that always answers 1. */
const allOnes = planOf(63);
export const guess = makeGuess({
  question: 'All three players answer 1 to every question. How many of the four questions does this plan win?',
  choices: ['1 of 4', '2 of 4', '3 of 4'],
  answer: score(allOnes) - 1,
  why: 'Under “Classical team: your plan”, make every answer 1. Three 1s make an odd sum, so the plan wins 0 1 1, 1 0 1 and 1 1 0, and loses only 0 0 0. No plan wins all four.',
});
