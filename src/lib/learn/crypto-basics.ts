// "Read two notes that share one pad": slide a guessed word along two secret texts made with one pad. No DOM.
// c1 = p1 ⊕ k and c2 = p2 ⊕ k, so c1 ⊕ c2 = p1 ⊕ p2, and (c1 ⊕ c2) ⊕ guess is the other note wherever the guess is right.
import { rng } from '../quantum.ts';

export const NOTES = ['MEET ME AT THE HARBOUR AT NINE', 'THE KEY IS UNDER THE BLUE POTS'] as const;
export const LENGTH = NOTES[0].length;
export const START = { guess: ' THE ', at: 1 } as const;
/** The longest guess. */
export const LONGEST = 15;

const pad = (seed: number): number[] => { const r = rng(seed); return Array.from({ length: LENGTH }, () => Math.floor(r() * 256)); };
const PAD = pad(11), NEW_PAD = pad(12);
export const codes = (text: string): number[] => [...text].map((c) => c.charCodeAt(0));
const xor = (a: number[], b: number[]) => a.map((x, i) => x ^ b[i]);
/** The two secret texts. With `fresh`, note 2 has a pad of its own. */
export const secrets = (fresh = false): [number[], number[]] => [xor(codes(NOTES[0]), PAD), xor(codes(NOTES[1]), fresh ? NEW_PAD : PAD)];
export const joined = (fresh = false): number[] => xor(...secrets(fresh));
export const hex = (bytes: number[]): string => bytes.map((b) => b.toString(16).padStart(2, '0')).join(' ');

/** Capitals and spaces only, as they were typed; anything else is dropped. */
export const clean = (text: string): string => text.toUpperCase().replace(/[^A-Z ]/g, '').slice(0, LONGEST);
export const places = (guess: string): number => LENGTH - Math.max(1, guess.length) + 1;
/** What the other note would say if the guess stood at `at`, counting from 1. */
export const slide = (guess: string, at: number, fresh = false): number[] => codes(guess).map((c, i) => c ^ joined(fresh)[at - 1 + i]);
const plain = (c: number): boolean => c === 32 || (c >= 65 && c <= 90);
export const readable = (bytes: number[]): boolean => bytes.every(plain);
/** Any other sign shows as a dot, a space as ␣. */
export const shown = (bytes: number[]): string => bytes.map((c) => (c === 32 ? '␣' : plain(c) ? String.fromCharCode(c) : '·')).join('');
/** The note that really holds the guess at this place, 1 or 2, or 0. Very short guesses are not judged. */
export const holds = (guess: string, at: number): 0 | 1 | 2 => (guess.length < 4 ? 0 : NOTES[0].startsWith(guess, at - 1) ? 1 : NOTES[1].startsWith(guess, at - 1) ? 2 : 0);

export function report(guess: string, at: number, fresh: boolean): string {
  if (!guess) return 'Type a word of capitals and spaces, then slide it along.';
  const out = slide(guess, at, fresh), said = `Place ${at}: “${shown(out).replaceAll('␣', ' ')}”.`;
  if (fresh) return `${said} Note 2 has its own pad now, so the pad does not drop out. This says nothing about either note.`;
  if (!readable(out)) return `${said} A dot is no capital or space, so your word is not at this place in either note. Slide on.`;
  const note = holds(guess, at);
  if (note) return `${said} A real hit: your word is in note ${note}, and the bottom row is note ${3 - note}. The pad dropped out.${guess.length < LONGEST ? ' Can you make the guess longer?' : ''}`;
  return `${said} Only capitals and spaces. Is it words? Try other places, or a longer guess.`;
}
/** The longest report of each kind, for the room the lab keeps. */
export const reports = (): string[] => [true, false].map((fresh) => report('HARBOUR AT NIN', 16, fresh)).concat(report('HARBOUR AT NINE', 16, true), report('THE ', 1, false), report('MMMMMMMMMMMMMMM', 1, false));
