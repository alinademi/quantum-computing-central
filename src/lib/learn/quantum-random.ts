// "Catch the seed": the reader guesses bits and crosses out every seed that would have made other bits. No DOM.
// The program is the lesson's weak generator (lcgBits), with a hidden seed from 1 to 100.
// The other source is the browser's secret generator, which no seed here runs.
import { lcgBits, type Bit } from '../sims/quantum-random.ts';

export const SEEDS = 100;
/** Bits shown in each row. */
export const SHOWN = 8;
export type Source = 'program' | 'browser';
export type Game = { source: Source; bits: Bit[]; right: number };

export const start = (source: Source): Game => ({ source, bits: [], right: 0 });
/** The reader guesses, then the next bit comes. */
export const guessed = (game: Game, guess: Bit, bit: Bit): Game => ({ ...game, bits: [...game.bits, bit], right: game.right + (guess === bit ? 1 : 0) });

/** The seeds from 1 to 100 whose first bits are exactly these. */
export function fitting(bits: readonly Bit[]): number[] {
  return Array.from({ length: SEEDS }, (_, i) => i + 1).filter((seed) => lcgBits(seed, bits.length).every((b, k) => b === bits[k]));
}

/** The next bits the reader can know: only for the program, and only once one seed fits. */
export function coming({ source, bits }: Game): Bit[] | null {
  const left = fitting(bits);
  return source === 'program' && left.length === 1 ? lcgBits(left[0], bits.length + SHOWN).slice(bits.length) : null;
}

export const first = (source: Source): string => source === 'program'
  ? 'All 100 seeds can still be the one. Guess the next bit, then see which seeds can stay.'
  : 'Now your browser’s secret generator makes the bits, not these seeds. Guess the next one.';

export function report(game: Game, guess: Bit | null): string {
  const n = game.bits.length;
  if (!n || guess === null) return first(game.source);
  const bit = game.bits[n - 1], left = fitting(game.bits), s = left.length;
  const head = `Bit ${n} was ${bit}: ${guess === bit ? 'right' : 'wrong'}.`, score = `Right so far: ${game.right} of ${n}.`;
  if (game.source === 'program') return s === 1
    ? `${head} Only seed ${left[0]} fits, so you know every bit to come. ${score}`
    : `${head} ${s} seeds still fit. ${score}`;
  if (s === 0) return `${head} No seed fits, so this search does not catch these bits. That proves nothing about their source.`;
  return `${head} ${s === 1 ? `Seed ${left[0]} still fits` : `${s} seeds still fit`}, by chance. ${score}`;
}

/** The longest reports, for the room the lab keeps. */
export const reports = (): string[] => [
  first('program'), first('browser'),
  'Bit 100 was 0: wrong. Only seed 100 fits, so you know every bit to come. Right so far: 100 of 100.',
  'Bit 100 was 0: wrong. No seed fits, so this search does not catch these bits. That proves nothing about their source.',
];
