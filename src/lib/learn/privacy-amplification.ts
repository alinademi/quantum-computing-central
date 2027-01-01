// "Wire the mixer": two key bits, each the XOR of the secret bits wired to it, and a spy who knows one XOR of secret bits. No DOM.
// A set of secret bits is a mask below 16: bit i of the mask is b(i + 1). The four secret bits are fair and independent.
export const N = 4;
export type Wiring = readonly [k1: number, k2: number];
/** The start: just keep b1 and b2. */
export const START: Wiring = [0b0001, 0b0010];

export const names = (mask: number): string => Array.from({ length: N }, (_, i) => (mask >> i) & 1 ? `b${i + 1}` : '').filter(Boolean).join(' XOR ');
/** Two fair and independent key bits: both are wired, and not to the same bits. */
export const sound = ([p, q]: Wiring): boolean => p > 0 && q > 0 && p !== q;
/** What a spy who knows this XOR learns about a sound key, or nothing. */
export const learns = ([p, q]: Wiring, look: number): 'k1' | 'k2' | 'if k1 and k2 differ' | '' =>
  look === p ? 'k1' : look === q ? 'k2' : look === (p ^ q) ? 'if k1 and k2 differ' : '';
/** The single secret bits that would help her. */
export const leaks = (w: Wiring): number[] => [1, 2, 4, 8].filter((b) => learns(w, b));
const size = (mask: number) => [1, 2, 4, 8].filter((b) => mask & b).length;
/** She knows the wiring and picks the shortest XOR that helps. */
export const aim = ([p, q]: Wiring): number => [p, q, p ^ q].reduce((best, k) => (size(k) < size(best) ? k : best));

export const ALL: readonly Wiring[] = Array.from({ length: 256 }, (_, i) => [i & 15, i >> 4] as const).filter(sound);
export const pick = (random: () => number): Wiring => ALL[Math.floor(random() * ALL.length)];

export const first = (): string => 'You keep b1 and b2 and drop the rest. A spy who saw b1 knows k1. Wire the key so that no single bit helps her.';
export function wired(w: Wiring): string {
  const [p, q] = w;
  if (p === START[0] && q === START[1]) return first();
  if (!p || !q) return `${!p && !q ? 'k1 and k2 have' : !p ? 'k1 has' : 'k2 has'} no wire, so everyone knows ${!p && !q ? 'them' : 'it'}. Wire ${!p && !q ? 'them' : 'it'} to one or more of the secret bits.`;
  if (p === q) return 'k1 and k2 are always equal, so this is one key bit, not two. Change a wire of one of them.';
  const bad = leaks(w);
  return bad.length ? `Not safe yet. ${bad.map((b, i) => `${i ? 'a' : 'A'} look at ${names(b)} tells her ${learns(w, b)}`).join('; ')}.` : 'Safe against a look at any one bit. But what if she knows your wiring? Let her aim.';
}
export const aimed = (w: Wiring): string => `She knew your wiring and looked at ${names(aim(w))}: it tells her ${learns(w, aim(w))}. Can you stop her? If not, press the button that wires after her look.`;
/** So many random wirings before the finding. */
export const ENOUGH = 40, AT_ONCE = 20;
export const late = (look: number, helped: number, picks: number): string => `Her look, ${names(look)}, helps her with ${helped} of ${picks} wirings picked later.${picks >= ENOUGH ? ` On average it is 1 in ${ALL.length / ALL.filter((w) => learns(w, look)).length}. She can only aim at a wiring she knows.` : ' Press again.'}`;
/** Every kind of report, for the room the lab keeps. */
export const reports = (): string[] => [first(), ...Array.from({ length: 256 }, (_, i) => wired([i & 15, i >> 4])), ...ALL.map(aimed), late(3, 200, 1000), late(3, 10, 20)];
