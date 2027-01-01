// "Find the row that gives the length": a row is made from a ket by one of two rules, then multiplied into the ket. No DOM.
// The row entry is the ket entry itself ("same") or its mirror image in the flat line ("mirrored": the conjugate).
// Only the conjugate row always gives |v1|² + |v2|², the squared length: that row is the bra.
import { lengthSquared, zadd, zconj, zmul, ztext, type ZComplex, type ZVector } from '../sims/vectors.ts';

export const RULES = ['same', 'mirrored'] as const;
export type Rule = (typeof RULES)[number];
/** Each part of a ket entry is a whole number from −3 to 3. */
export const LIMIT = 3;
export const START: ZVector = [[2n, 0n], [1n, 0n]];

export const row = (v: ZVector, rule: Rule): ZComplex[] => v.map((x) => (rule === 'same' ? x : zconj(x)));
/** The two products, then the place the sum lands. */
export function sum(v: ZVector, rule: Rule): { terms: ZComplex[]; total: ZComplex } {
  const terms = row(v, rule).map((r, k) => zmul(r, v[k]));
  return { terms, total: terms.reduce(zadd) };
}
export const lands = (v: ZVector, rule: Rule): boolean => {
  const [re, im] = sum(v, rule).total;
  return im === 0n && re === lengthSquared(v);
};

/** `missed`: the reader has seen the same-as-ket row miss. */
export function report(v: ZVector, rule: Rule, missed: boolean): string {
  const goal = lengthSquared(v);
  if (!goal) return 'Both entries are 0. Every rule lands on 0, so this ket tests nothing. Move an arrow.';
  const { total } = sum(v, rule), flat = v.every(([, im]) => !im);
  if (rule === 'same') {
    if (lands(v, rule)) return `Same: the sum lands on ${goal}, the squared length. Does it for every ket? Drag an arrow up or down.`;
    if (!total[0] && !total[1]) return 'Same: the sum lands on 0, but this ket is not zero. This row cannot measure length.';
    return `Same: the sum lands on ${ztext(total)}, not on ${goal}, the squared length.`;
  }
  const now = `Mirrored: the sum lands on ${goal}, the squared length`;
  if (flat) return `${now}. With flat arrows both rules make the same row. Move one up or down.`;
  return missed ? `${now}, as it does for every ket. This row is the bra ⟨v|.` : `${now}. Now try the other rule on this ket.`;
}

/** The longest reports, for the room the lab keeps. */
export const reports = (): string[] => [
  'Same: the sum lands on 36, the squared length. Does it for every ket? Drag an arrow up or down.',
  'Mirrored: the sum lands on 36, the squared length. With flat arrows both rules make the same row. Move one up or down.',
];
