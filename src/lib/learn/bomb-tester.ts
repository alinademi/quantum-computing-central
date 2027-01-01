// "Run a crate of bombs": each bomb is live or dud, unknown to the reader, who sends one photon at a time. No DOM.
// The photon is on the bomb side with chance r and the second splitter undoes the first (sims/bomb-tester.ts):
// live bomb: boom r, dark click r(1 − r), bright click (1 − r)²; dud: always bright.
// Each bomb is live with chance 1/2, so after m bright clicks the chance it is live is (1 − r)^2m / (1 + (1 − r)^2m).
import { mzShot, splitters } from '../sims/bomb-tester.ts';
import { rng } from '../quantum.ts';
import { pct } from '../draw.ts';

export const BOMBS = 12;
/** Chances that a photon is found on the bomb side. */
export const SHARES = [0.5, 0.2, 0.1] as const;
export type Bomb = { live: boolean; brights: number; end: null | 'dark' | 'boom' };
export type Click = 'boom' | 'bright' | 'dark';

export type Crate = { bombs: Bomb[]; rand: () => number };
/** Crate number n: the same number gives the same bombs and the same luck. */
export const crate = (n: number): Crate => {
  const rand = rng(40 + n);
  return { bombs: Array.from({ length: BOMBS }, () => ({ live: rand() < 0.5, brights: 0, end: null })), rand };
};

/** One photon at a bomb that is still whole and not proven. Changes the bomb; returns the click, or null if none was sent. */
export function send(c: Crate, i: number, r: number): Click | null {
  const bomb = c.bombs[i];
  if (bomb.end) return null;
  const click: Click = bomb.live ? (['boom', 'bright', 'dark'] as const)[mzShot('live', c.rand, ...splitters(r))] : 'bright';
  if (click === 'bright') bomb.brights++;
  else bomb.end = click;
  return click;
}

/** The chance a bomb is live, from its clicks only. */
export const chance = ({ brights, end }: Bomb, r: number): number => {
  if (end) return 1;
  const k = (1 - r) ** (2 * brights);
  return k / (1 + k);
};

export const tally = ({ bombs }: Crate) => {
  const live = bombs.filter((b) => b.live);
  return {
    live: live.length, proven: live.filter((b) => b.end === 'dark').length, boom: live.filter((b) => b.end === 'boom').length,
    unproven: live.filter((b) => !b.end).length, sent: bombs.reduce((n, b) => n + b.brights + (b.end ? 1 : 0), 0),
  };
};
/** The share of live bombs proven safely if each is tried until it answers: (1 − r)/(2 − r). Below 1/2 for every r > 0. */
export const best = (r: number): number => (1 - r) / (2 - r);

export const startText = `${BOMBS} bombs, each live or dud. Press a bomb to send one photon. Prove which are live, and keep them whole.`;
export const clickText = (click: Click, i: number, p: number): string => click === 'dark'
  ? `Dark click: bomb ${i + 1} is live, and it is whole. A dud never does this.`
  : click === 'boom' ? `Boom. Bomb ${i + 1} was live, and it is gone: the photon set it off.`
    : `Bright click on bomb ${i + 1}: now ${pct(p)} likely live, not zero. A dud always clicks bright, but a live one can too.`;
/** `compared`: the reader has opened crates at two different chances. */
export function openText(c: Crate, r: number, compared: boolean): string {
  const t = tally(c);
  if (!t.sent) return `Opened with no photon sent: ${t.live} were live and none is proven. Take a new crate and send some.`;
  return `${t.live} were live: ${t.proven} proven, ${t.boom} blown up, ${t.unproven} left. At ${pct(r)}, endless tries prove ${pct(best(r))} of them on average. ${compared ? 'A smaller chance proves more, but never half.' : 'Now pick another chance at the top.'}`;
}

/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => SHARES.flatMap((r) => {
  const c = crate(1);
  c.bombs.forEach((b) => { b.live = true; b.end = 'boom'; });
  return [startText, clickText('dark', 11, 1), clickText('boom', 11, 1), clickText('bright', 11, chance({ live: true, brights: 1, end: null }, r)), openText(c, r, false), openText(c, r, true), openText(crate(1), r, false)];
});
