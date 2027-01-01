// "Ask the same question both ways round": P(second | first) against P(first | second), read off a square of area 1. No DOM.
// Whole percents in, so every comparison is exact: areas are counted in ten-thousandths of the square.
export type Cuts = { first: number; when0: number };
/** The share of pairs with first bit 1, and among the others the share with second bit 1, in percent. */
export const START: Cuts = { first: 20, when0: 30 };
/** Among the pairs with first bit 1, this percent has second bit 1. It stays, so the first question keeps its answer. */
export const WHEN1 = 90;
export const RANGE = { min: 5, max: 95, step: 5 } as const;

export function areas({ first, when0 }: Cuts) {
  const both = first * WHEN1, onlyFirst = first * (100 - WHEN1), onlySecond = (100 - first) * when0;
  return { both, onlyFirst, onlySecond, none: 10_000 - both - onlyFirst - onlySecond };
}
/** The two chances: second bit 1 if the first is, and first bit 1 if the second is. */
export function chances(cuts: Cuts): { down: number; back: number } {
  const { both, onlyFirst, onlySecond } = areas(cuts);
  return { down: both / (both + onlyFirst), back: both / (both + onlySecond) };
}
/** One decimal, and none where the percent is whole. */
export const show = (p: number): string => `${+(p * 100).toFixed(1)}%`;

export function report(cuts: Cuts): string {
  const { onlyFirst, onlySecond } = areas(cuts), { down, back } = chances(cuts);
  return onlyFirst === onlySecond
    ? `Both chances are ${show(down)}. The first bit is 1 as often as the second, so the two wholes are equally big.`
    : `The full color is ${show(down)} of one whole and ${show(back)} of the other. Same piece, other whole. Can you make the two chances equal?`;
}
/** One report of each kind, for the room the lab keeps. */
export const reports = (): string[] => [report(START), report({ first: 50, when0: 10 })];
