// "Find the secret card with few questions": one of M cards is the secret one. The reader cuts the row and asks which side; the larger side always stays. No DOM.
// Fewest questions that always work: k with 2^(k−1) < M ≤ 2^k, that is log₂ M rounded up.
export const PILES = [4, 5, 8, 9] as const;
export const START = 3; // place in PILES
export const LARGEST = Math.max(...PILES);

/** What stays after a cut with `cut` cards on the left: the larger side, the left one if both are equal. */
export const keep = (cards: number, cut: number): { size: number; side: 'left' | 'right' } =>
  cut >= cards - cut ? { size: cut, side: 'left' } : { size: cards - cut, side: 'right' };
/** Counted by doubling, without a logarithm. */
export function fewest(cards: number): number {
  let k = 0;
  while (2 ** k < cards) k++;
  return k;
}

const log = (pile: number): string => {
  const k = fewest(pile);
  return 2 ** k === pile ? `log₂ ${pile} = ${k}.` : `log₂ ${pile} ≈ ${Math.log2(pile).toFixed(2)}, rounded up: ${k}.`;
};
export function report(pile: number, left: number, asked: number): string {
  if (!asked) return `${pile} cards, and one of them is the secret card. Where do you cut?`;
  if (left > 1) return `The larger side stays: ${left} cards. ${asked} question${asked === 1 ? '' : 's'} so far.`;
  const k = fewest(pile);
  return asked > k ? `Found, but it took ${asked} questions. ${k} are enough for ${pile} cards. Try again with other cuts.`
    : `Found with ${k} questions, the fewest that always work for ${pile} cards. ${k} answers tell ${2 ** k} cards apart, ${k - 1} answer${k === 2 ? '' : 's'} only ${2 ** (k - 1)}. ${log(pile)}`;
}
/** The longest reports, for the room the lab keeps. */
export const reports = (): string[] => [report(9, 9, 0), report(9, 2, 7), report(9, 1, 8), ...PILES.map((p) => report(p, 1, fewest(p)))];
