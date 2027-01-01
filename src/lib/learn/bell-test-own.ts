// "Cheat the Bell test": a team with no talking and no entanglement, where Alice may stay silent. No DOM.
// Honest card: both always answer 0, which wins three question pairs of four. Trick: the card also holds a random
// guess g of Alice's question; she answers 0 only if x = g, and Bob answers g AND y, so an answered round is won.
// With a share q of rounds played with the trick: silent q/2, lost (1 − q)/4, won the rest.
import { TSIRELSON, percent } from '../sims/bell-test.ts';

/** The slider: the share of rounds played with the trick, in percent. */
export const STEP = 10;
/** Rounds in the picture. At every step each kind of round is a whole number of these. */
export const ROUNDS = 40;
export const QUANTUM = TSIRELSON;

export type Rounds = { won: number; lost: number; silent: number };
/** 40 rounds as they come out on average. */
export const rounds = (q: number): Rounds => {
  const silent = q / 5, lost = (100 - q) / 10;
  return { won: ROUNDS - lost - silent, lost, silent };
};
/** Wins among the rounds that are counted: all 40, or only the answered ones. */
export const counted = (q: number, all: boolean): number => (all ? ROUNDS : ROUNDS - rounds(q).silent);
export const score = (q: number, all: boolean): number => rounds(q).won / counted(q, all);

export function report(q: number, all: boolean): string {
  const s = score(q, all), of = `${percent(s)}, ${rounds(q).won} of ${counted(q, all)}`;
  if (all) return q === 0
    ? `Every round counts: ${of} rounds. No trick yet, so no round is silent and nothing changes.`
    : `Every round counts: ${of} rounds. A silent round is lost, so the trick only hurts. Careful Bell tests count every round.`;
  if (q === 0) return `Your score: ${of} rounds. In a full count, no plan averages better. Try the trick. Can you pass ${percent(QUANTUM)}?`;
  if (s < QUANTUM) return `Your score: ${of} counted rounds. Above 75% with no word passed. The quantum pair still wins more: ${percent(QUANTUM)}.`;
  return `Your score: ${of} counted rounds. You beat the quantum ${percent(QUANTUM)} with a plan fixed in advance. Now count every round.`;
}

/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => Array.from({ length: 100 / STEP + 1 }, (_, i) => i * STEP).flatMap((q) => [report(q, false), report(q, true)]);
