// Finish the example (#629): factoring from the order, with more left open in each round.
// From round 2 on, neither x − 1 nor x + 1 divides N, so a shortcut past the gcd gives no factor.
import type { Blank, Round } from './blanks.ts';

const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
/** The powers a, a², ... mod N up to 1; a and N must share no factor. */
const powers = (a: number, N: number) => { const list = [a % N]; while (list.at(-1) !== 1) list.push((list.at(-1)! * a) % N); return list; };
const values = (N: number, a: number) => {
  const list = powers(a, N), r = list.length, x = list[r / 2 - 1];
  if (r % 2) throw new Error(`Odd order: ${a} mod ${N}`);
  return { r, x, list, low: gcd(x - 1, N), high: gcd(x + 1, N), shown: `The powers of ${a} mod ${N} are ${list.join(', ')}. So r = ${r}.` };
};
// r / 2 is 2 in every round here, so the texts can write a² for a to the power r / 2.
const half = (N: number, a: number) => { const v = values(N, a); if (v.r !== 4) throw new Error('The texts need r = 4'); return v; };

const rBlank = (N: number, a: number): Blank => {
  const { r } = half(N, a);
  return {
    label: 'r', answers: [r],
    rules: [
      { is: 0, say: 'Every number to the power 0 is 1. r is the first power above 0 that gives 1.' },
      { multipleOf: r, say: 'The power is 1 there, but a smaller one works. r is the smallest.' },
    ],
    other: `${a} to the power {v} is not 1 mod ${N}. Keep multiplying until the power is 1.`,
  };
};
const xBlank = (N: number, a: number): Blank => {
  const { r, x } = half(N, a);
  return {
    label: 'x', answers: [x],
    rules: [
      { modulo: N, is: x, say: `Reduce mod ${N}: x is the remainder, from 0 to ${N - 1}.` },
      { is: a, say: `${a} is a itself. x is a to the power r/2, here ${a}².` },
      { is: r / 2, say: `${r / 2} is r/2. x is a power of a: ${a}² mod ${N}.` },
    ],
    other: `{v} is not ${a}² mod ${N}. Square ${a} and take the remainder after dividing by ${N}.`,
  };
};
const factorBlanks = (N: number, a: number): Blank[] => {
  const { x, low, high } = half(N, a);
  const rules = [
    { is: x, say: `{v} is x itself. Take gcd(x − 1, ${N}) and gcd(x + 1, ${N}).` },
    { is: x - 1, say: `{v} is x − 1. It does not divide ${N}: take its gcd with ${N}.` },
    { is: x + 1, say: `{v} is x + 1. It does not divide ${N}: take its gcd with ${N}.` },
    { is: 1, say: '1 divides every number, so it splits nothing.' },
    { is: N, say: `${N} is N itself, not a smaller factor.` },
  ];
  return ['first factor', 'second factor'].map(label => ({ label, answers: [low, high], rules, other: `{v} does not divide ${N}.` }));
};

/** A round with boxes to fill: `open` names what is left open before the two factors. */
function fill(N: number, a: number, given: string[], open: ('r' | 'x')[]): Round {
  const { r, x, low, high } = half(N, a);
  const before = open.map(name => name === 'r' ? rBlank(N, a) : xBlank(N, a));
  const why = `gcd(${x - 1}, ${N}) = ${low} and gcd(${x + 1}, ${N}) = ${high}`;
  return {
    title: '', given: [`N = ${N}, a = ${a}.`, ...given],
    blanks: [...before, ...factorBlanks(N, a)],
    distinct: { boxes: [before.length, before.length + 1], say: 'You typed the same factor twice. The two gcds give two different factors.' },
    done: `Right. x = ${a}² mod ${N} = ${x}, so ${N} = ${low} × ${high}: ${why}. N divides (x − 1)(x + 1) but neither bracket, so each gcd is a real factor.`,
    solution: `r = ${r}, x = ${x}, and ${why}.`,
  };
}

function worked(N: number, a: number): Round {
  const { x, low, high, shown } = half(N, a);
  const lines = [`N = ${N}, a = ${a}.`, shown, `x = ${a}^(r/2) mod ${N} = ${a}² mod ${N} = ${x}.`,
    `gcd(${x} − 1, ${N}) = ${low} and gcd(${x} + 1, ${N}) = ${high}.`, `So ${N} = ${low} × ${high}.`];
  return { title: 'worked for you', given: lines, blanks: [], done: '', solution: `${N} = ${low} × ${high}.` };
}

function fails(N: number, a: number): Round {
  const { x, low, high, shown } = half(N, a);
  if (x !== N - 1) throw new Error('This round needs x = −1');
  const gcds = `gcd(${x - 1}, ${N}) = ${low} and gcd(${x + 1}, ${N}) = ${high}`;
  return {
    title: 'what now?', given: [`N = ${N}, a = ${a}.`, shown, `x = ${a}² mod ${N} = ${x}.`], blanks: [], done: '',
    choices: [
      { text: 'Pick another a', say: `Right. x = ${x} is −1 mod ${N}, so x + 1 = ${N} and this a splits nothing. Another a can work.` },
      { text: 'Use the two gcds anyway', say: `They give ${gcds}. Neither one splits ${N}.` },
      { text: `Stop: ${N} must be prime`, say: `${N} = 5 × 13, so it is not prime. Only this choice of a failed.` },
    ],
    solution: `Pick another a: ${gcds}.`,
  };
}

const two = half(35, 8), three = half(39, 5);
export const finishExample = {
  title: 'Finish the example',
  task: 'To factor N, take an a that shares no factor with N. Its order r is the smallest power above 0 with a^r mod N = 1. If r is even, set x = a^(r/2) mod N and take gcd(x − 1, N) and gcd(x + 1, N). If r is odd, there is no x: pick another a. Round 1 is worked for you. Each round after it leaves more to you.',
  rounds: [
    worked(15, 7),
    fill(35, 8, [two.shown, `x = 8² mod 35 = ${two.x}.`, 'Type the two gcds, in either order.'], []),
    fill(39, 5, [`The order of 5 mod 39 is r = ${three.r}.`, 'Type x, then the two factors.'], ['x']),
    fill(55, 12, ['Type r, x and the two factors.'], ['r', 'x']),
    fails(65, 8),
  ].map((round, i) => ({ ...round, title: `Round ${i + 1} of 5${round.title && ': ' + round.title}` })),
};
