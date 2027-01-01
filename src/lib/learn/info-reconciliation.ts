// "Hunt the errors": two passes of Cascade by hand on 16 bits, 3 of them wrong. No DOM.
// An ask says whether Bob's count of 1s in a group is odd or even like Alice's: it differs when the group holds an odd
// number of wrong bits. A block that differs is halved until one bit is left, and that bit is flipped.

export const ALICE = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 0, 0, 1, 0] as const;
/** The places, 1 to 16, where Bob's bit is not Alice's at the start. */
export const WRONG = [3, 6, 7] as const;
export const PASSES: readonly (readonly (readonly number[])[])[] = [
  [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]],
  [[1, 3, 6, 9, 11, 13, 14, 16], [2, 4, 5, 7, 8, 10, 12, 15]],
];
export const name = (pass: number, block: number): string => (pass ? `Mixed block ${'AB'[block]}` : `Bits ${4 * block + 1} to ${4 * block + 4}`);

export type Game = {
  wrong: number[];
  /** Every group asked about, as a mask of places. */
  asked: number[];
  seen: boolean[][];
  /** The part of a block that still differs, while it is being halved. */
  part: (number[] | null)[][];
  flips: { bit: number; pass: number }[];
};
const nothing = () => PASSES.map((blocks) => blocks.map(() => null));
export const start = (): Game => ({ wrong: [...WRONG], asked: [], seen: PASSES.map((b) => b.map(() => false)), part: nothing(), flips: [] });
export const differs = (wrong: readonly number[], group: readonly number[]): boolean => group.filter((i) => wrong.includes(i)).length % 2 === 1;

/** What a listener knows for sure: the number of answers that do not follow from others (rank over GF(2)). */
export function told(asked: readonly number[]): number {
  const rows: number[] = [];
  for (const mask of asked) {
    let m = mask;
    for (const row of rows) m = Math.min(m, m ^ row);
    if (m) rows.push(m);
  }
  return rows.length;
}
const mask = (group: readonly number[]) => group.reduce((m, i) => m | (1 << (i - 1)), 0);
export const bit = (game: Game, place: number): number => ALICE[place - 1] ^ (game.wrong.includes(place) ? 1 : 0);

/** What the block's button does next. */
export function next(game: Game, pass: number, block: number): { flip: number } | 'half' | 'ask' {
  const part = game.part[pass][block];
  if (part?.length === 1) return { flip: part[0] };
  return game.seen[pass][block] && differs(game.wrong, PASSES[pass][block]) ? 'half' : 'ask';
}
export const label = (game: Game, pass: number, block: number): string => { const n = next(game, pass, block); return n === 'ask' ? 'Ask' : n === 'half' ? 'Ask half' : `Flip bit ${n.flip}`; };
export const status = (game: Game, pass: number, block: number): string => (!game.seen[pass][block] ? 'not asked' : differs(game.wrong, PASSES[pass][block]) ? 'differs' : 'matches');

const list = (g: readonly number[]) => (g.length === 1 ? `Bit ${g[0]}` : `Bits ${g.slice(0, -1).join(', ')} and ${g.at(-1)}`);
const count = (game: Game) => { const t = told(game.asked); return `Told the stranger: ${t} bit${t === 1 ? '' : 's'}.`; };

export function press(game: Game, pass: number, block: number): { game: Game; say: string } {
  const step = next(game, pass, block);
  if (typeof step === 'object') {
    const wrong = game.wrong.filter((i) => i !== step.flip);
    const g = { ...game, wrong, part: nothing() as Game['part'], flips: [...game.flips, { bit: step.flip, pass }] };
    // Blocks that were asked and matched, and no longer do: the reason to go back.
    const again = PASSES.flatMap((blocks, p) => blocks.flatMap((b, i) => (g.seen[p][i] && !differs(game.wrong, b) && differs(wrong, b) ? [`Pass ${p + 1}: ${name(p, i).replace(/^./, (c) => c.toLowerCase())} now differ${p ? 's' : ''}.`] : [])));
    return { game: g, say: [`Bit ${step.flip} flipped.`, ...again, count(g)].join(' ') };
  }
  const whole = PASSES[pass][block], from = step === 'ask' ? whole : game.part[pass][block] ?? whole;
  const group = step === 'ask' ? whole : from.slice(0, from.length / 2);
  const odd = differs(game.wrong, group), rest = from.slice(group.length);
  const seen = game.seen.map((b, p) => b.map((s, i) => s || (p === pass && i === block)));
  const part = game.part.map((b, p) => b.map((x, i) => (p === pass && i === block ? (step === 'ask' ? null : odd ? [...group] : rest) : x)));
  const g = { ...game, seen, part, asked: [...game.asked, mask(group)] };
  const said = step === 'ask'
    ? `${name(pass, block)} ${odd ? (pass ? 'differs' : 'differ: an odd number is wrong') : pass ? 'matches' : 'match'}${odd && pass ? ': an odd number is wrong' : ''}.`
    : `${list(group)} ${odd ? (group.length > 1 ? 'differ: look there.' : 'differs: it is wrong.') : `match${group.length > 1 ? '' : 'es'}: look in the other ${rest.length > 1 ? 'half' : 'one'}.`}`;
  return { game: g, say: `${said} ${count(g)}` };
}

export const START_SAY = `Some of Bob's bits are wrong, and nobody knows which. Ask about a block to begin. ${count(start())}`;

/** The last check: all 16 compared (real systems compare a short fingerprint). */
export function check(game: Game): string {
  if (game.wrong.length) {
    const hidden = PASSES[0].every((b, i) => game.seen[0][i] && !differs(game.wrong, b));
    return `The lists are not the same yet.${hidden ? ' Every block of pass 1 matches, so wrong bits hide in pairs. Look in pass 2.' : ''} ${count(game)}`;
  }
  // Bits 6 and 7 share a block of pass 1, so they hid there. Was the second one found by going back?
  const [first, second] = game.flips.filter((f) => f.bit === 6 || f.bit === 7);
  const how = first.pass === 1 && second.pass === 0 ? 'Mixing showed one, and fixing it gave away the other.' : 'Mixing split them. After one fix, pass 1 shows the other.';
  return `All 16 match. ${count(game)} Bits 6 and 7 hid as a pair. ${how}`;
}
/** The longest words of each kind, for the room the lab keeps. */
export const reports = (): string[] => [
  START_SAY,
  'Bit 16 flipped. Pass 1: bits 13 to 16 now differ. Pass 2: mixed block A now differs. Told the stranger: 12 bits.',
  'All 16 match. Told the stranger: 12 bits. Bits 6 and 7 hid as a pair. Mixing showed one, and fixing it gave away the other.',
];
