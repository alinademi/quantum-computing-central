// "Can a spy pass the test?": E91 runs in hundreds of pairs, with the score and the wrong key bits as counted.
// The spy measures Bob's qubit along 0° on a share of pairs, as in the lesson's model. No DOM.
import { ALICE, BOB, TEST_PAIRS, correlation, pairKind } from '../sims/e91.ts';

export const SHARES = [0, 0.5, 1] as const;
export const SHARE_NAMES = ['none', 'half', 'all'];
export const BATCH = 100;

/** Settings in degrees and the bit each side reads. */
export type Round = { a: number; b: number; x: 0 | 1; y: 0 | 1 };
/** `test`: for each of the four test settings, how often the bits were the same and how often they differed. */
export type Run = { test: [number, number][]; wrong: number; bits: number };
export const fresh = (): Run => ({ test: TEST_PAIRS.map(() => [0, 0]), wrong: 0, bits: 0 });

/** Each side reads 0 or 1 with chance one half; they agree with chance (1 + E)/2. */
export function draw(spied: number, rand: () => number): Round {
  const a = ALICE[Math.floor(rand() * 3)], b = BOB[Math.floor(rand() * 3)];
  const x = rand() < 0.5 ? 0 : 1;
  const y = rand() < (1 + correlation(a, b, { spied, angle: 0 })) / 2 ? x : 1 - x;
  return { a, b, x, y: y as 0 | 1 };
}

/** Same angle: a key bit, and Bob flips his, so equal bits make an error. A test pair goes to its box. */
export function file(run: Run, r: Round): Run {
  const kind = pairKind(r.a, r.b), same = r.x === r.y;
  if (kind === 'key') return { ...run, bits: run.bits + 1, wrong: run.wrong + Number(same) };
  if (kind !== 'test') return run;
  const i = TEST_PAIRS.findIndex(([a, b]) => a === r.a && b === r.b);
  return { ...run, test: run.test.map((box, j) => (j === i ? [box[0] + Number(same), box[1] + Number(!same)] : box)) };
}
export function send(run: Run, spied: number, rand: () => number): Run {
  for (let i = 0; i < BATCH; i++) run = file(run, draw(spied, rand));
  return run;
}

export const tests = (run: Run): number => run.test.reduce((n, [same, differ]) => n + same + differ, 0);
/** E of one box, or null while it is empty. */
export const boxValue = ([same, differ]: [number, number]): number | null => (same + differ ? (same - differ) / (same + differ) : null);
/** The score |S|, or null until every test box has a pair. */
export function score(run: Run): number | null {
  const e = run.test.map(boxValue);
  return e.some((v) => v === null) ? null : Math.abs(TEST_PAIRS.reduce((sum, [, , sign], i) => sum + sign * e[i]!, 0));
}
/** Two places, three where two would hide that it is above 2. */
export const shown = (s: number): string => s.toFixed(s > 2 && s < 2.005 ? 3 : 2);

export const START = 'Send pairs and watch the score. Then let a spy read some of them. Can the score still pass 2?';

/** After each hundred pairs. */
export function report(run: Run, spied: number): string {
  const s = score(run);
  if (s === null) return 'The score needs all four pairs of test angles. Send more.';
  const n = tests(run), head = `Score ${shown(s)} from ${n} test pairs.`, few = n < 200;
  let then: string;
  if (spied === 0) then = s > 2 * Math.SQRT2 && few ? 'No spy. Above 2.83 is luck from few pairs.' : few ? 'No spy, yet few pairs make it jump.' : 'No spy. In the long run it goes to 2.83.';
  else if (spied === 1) then = s > 2 ? 'Every pair was spied: passing 2 here is luck.' : 'Every pair was spied, and it does not pass 2.';
  else then = s > 2 ? `Half were spied, yet it passes 2. So passing 2 does not rule a spy out. ${run.wrong} of ${run.bits} key bits are wrong.` : 'Half were spied. Send more: where does it settle?';
  return `${head} ${then}`;
}

/** The longest reports of every kind, for the room the lab keeps. */
export const reports = (): string[] => {
  const run = (same: number, differ: number): Run => ({ ...fresh(), test: [[differ, same], [same, differ], [differ, same], [differ, same]] });
  return [START, ...SHARES.flatMap((spied) => [report(fresh(), spied), ...[[1, 0], [30, 10], [4000, 1000], [1000, 4000], [2600, 2400]].map(([a, b]) => report({ ...run(a, b), wrong: 1000, bits: 5000 }, spied))])];
};
