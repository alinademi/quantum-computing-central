// Three toy public-key systems, small enough to break by trying every value: textbook RSA, Diffie-Hellman and
// Diffie-Hellman on an elliptic curve. Trying every value is only the toy's method. Shor's algorithms work another way.
import { makeGuess } from '../guess.ts';
import { InputError, numericInput, type MathLab } from './math-lab.ts';

export const RSA = { p: 5, q: 11, e: 3 } as const;
export const DH = { p: 23, g: 5, bob: 15 } as const;
/** y² = x³ + ax + b (mod p). G has order 19. */
export const CURVE = { p: 17, a: 2, b: 2, G: [5, 1], bob: 3 } as const;
/** The hidden numbers the lab accepts. */
export const RANGES = { rsa: [0, 54], dh: [1, 21], curve: [1, 18] } as const;

/** A point on the curve; null is the point at infinity. */
export type Point = readonly [number, number] | null;

const mod = (a: number, n: number) => ((a % n) + n) % n;

function power(base: number, exponent: number, n: number): number {
  let result = 1;
  for (let i = 0; i < exponent; i++) result = (result * base) % n;
  return result;
}

/** The d with a·d ≡ 1 (mod n), by the extended Euclidean algorithm. */
export function inverse(a: number, n: number): number {
  let [r0, r1, t0, t1] = [n, mod(a, n), 0, 1];
  while (r1) {
    const k = Math.floor(r0 / r1);
    [r0, r1, t0, t1] = [r1, r0 - k * r1, t1, t0 - k * t1];
  }
  if (r0 !== 1) throw new Error(a + ' has no inverse mod ' + n);
  return mod(t0, n);
}

/** The smallest divisor above 1, found by trying 2, 3, 4 and so on. */
export function factor(n: number): { p: number; q: number; tries: number } {
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return { p: d, q: n / d, tries: d - 1 };
  throw new Error(n + ' has no divisor to find');
}

export function add(P: Point, Q: Point): Point {
  if (!P) return Q;
  if (!Q) return P;
  const [x1, y1] = P, [x2, y2] = Q, { p, a } = CURVE;
  if (x1 === x2 && mod(y1 + y2, p) === 0) return null;
  const slope = x1 === x2 ? (3 * x1 * x1 + a) * inverse(2 * y1, p) : (y2 - y1) * inverse(x2 - x1, p);
  const x3 = mod(slope * slope - x1 - x2, p);
  return [x3, mod(slope * (x1 - x3) - y1, p)];
}

/** kP: P added k times. */
export function times(k: number, P: Point): Point {
  let sum: Point = null;
  for (let i = 0; i < k; i++) sum = add(sum, P);
  return sum;
}

const point = (P: Point) => (P ? '(' + P[0] + ', ' + P[1] + ')' : 'the point at infinity');

/** The smallest x ≥ 1 that fits, found by trying 1, 2, 3 and so on. */
function search(fits: (x: number) => boolean): number {
  for (let x = 1; x < 100; x++) if (fits(x)) return x;
  throw new Error('no value fits');
}

const tries = (n: number) => n + (n === 1 ? ' try' : ' tries');
const TOY = ' Trying every value is the toy’s method. Shor’s algorithm works another way: it finds a hidden repeating pattern.';

type Story = { sees: string; step: string; arithmetic: string; gets: string; check: string };

function rsa(m: number): Story {
  const { p, q, e } = RSA, N = p * q, c = power(m, e, N);
  const found = factor(N), phi = (found.p - 1) * (found.q - 1), d = inverse(e, phi), opened = power(c, d, N);
  return {
    sees: 'N = ' + N + ', e = ' + e + ', locked message c = ' + c,
    step: N + ' = ' + found.p + ' × ' + found.q + ', after ' + tries(found.tries) + ' at dividing.' + TOY,
    arithmetic: 'd = ' + d + ', because ' + e + ' × ' + d + ' leaves 1 when divided by (' + found.p + ' − 1) × (' + found.q + ' − 1) = ' + phi,
    gets: c + '^' + d + ' mod ' + N + ' = ' + opened,
    check: opened === m ? 'Alice’s hidden message was ' + m + ': Eve has it.' : 'No match.',
  };
}

function dh(a: number): Story {
  const { p, g, bob } = DH, A = power(g, a, p), B = power(g, bob, p);
  const x = search((n) => power(g, n, p) === A), key = power(B, x, p);
  return {
    sees: 'p = ' + p + ', g = ' + g + ', Alice sends A = ' + A + ', Bob sends B = ' + B,
    step: g + '^' + x + ' mod ' + p + ' = ' + A + ', so x = ' + x + ', after ' + tries(x) + '.' + TOY,
    arithmetic: 'She raises Bob’s number B to the power x.',
    gets: B + '^' + x + ' mod ' + p + ' = ' + key,
    check: key === power(A, bob, p) ? 'Bob computes the key ' + power(A, bob, p) + ' from A: Eve has it.' : 'No match.',
  };
}

function curve(k: number): Story {
  const { G, bob } = CURVE, A = times(k, G), B = times(bob, G);
  const x = search((n) => point(times(n, G)) === point(A)), key = times(x, B), shared = times(bob, A);
  return {
    sees: 'P = ' + point(G) + ' on y² = x³ + 2x + 2 (mod 17), Alice sends A = ' + point(A) + ', Bob sends B = ' + point(B),
    step: x + 'P = ' + point(A) + ', so x = ' + x + ', after ' + tries(x) + '.' + TOY,
    arithmetic: 'She adds up x copies of Bob’s point B.',
    gets: x + ' × ' + point(B) + ' = ' + point(key),
    check: point(key) === point(shared) ? 'Bob computes the key point ' + point(shared) + ' from A: Eve has it.' : 'No match.',
  };
}

const STORIES = { rsa, dh, curve } as const;

export const mathLab: MathLab = {
  controls: [
    { key: 'system', label: 'System to break', initial: 'rsa', options: [
      { value: 'rsa', label: 'RSA: a locked message' },
      { value: 'dh', label: 'Diffie-Hellman: an agreed key' },
      { value: 'curve', label: 'Elliptic curve: an agreed key' }] },
    { key: 'hidden', label: 'Alice’s hidden number', initial: '9', hint: 'RSA: the message, 0 to 54. Diffie-Hellman: 1 to 21. Elliptic curve: 1 to 18.' },
  ],
  run: ({ system, hidden }) => {
    const name = system as keyof typeof STORIES, [low, high] = RANGES[name];
    const text = numericInput(hidden), n = Number(text);
    if (!/^\d{1,2}$/.test(text) || n < low || n > high)
      throw new InputError('Alice’s hidden number: enter a whole number from ' + low + ' to ' + high + '.');
    const story = STORIES[name](n);
    return [
      { label: 'What Eve sees', value: story.sees },
      { label: 'Toy step: find the hard number', value: story.step },
      { label: 'Eve’s ordinary arithmetic', value: story.arithmetic },
      { label: 'What Eve gets', value: story.gets },
      { label: 'Check', value: story.check },
    ];
  },
};

// The answer is computed: does B^x give the key for every pair of secrets, with x found from A alone?
const secrets = Array.from({ length: RANGES.dh[1] }, (_, i) => i + 1);
const enough = secrets.every((a) => {
  const A = power(DH.g, a, DH.p), x = search((n) => power(DH.g, n, DH.p) === A);
  return secrets.every((b) => power(power(DH.g, b, DH.p), x, DH.p) === power(A, b, DH.p));
});
export const guess = makeGuess({
  question: 'Diffie-Hellman: Eve sees p, g, A and B. A computer hands her a number x with g^x = A (mod p). What else does she need to get the shared key?',
  choices: ['Bob’s secret number b', 'Nothing more: she computes B^x (mod p)', 'A second hard calculation, on B'],
  answer: enough ? 1 : 0,
  why: 'B^x = (g^x)^b = A^b, which is the key. Choose Diffie-Hellman in the lab: Eve’s last step uses only B, x and p.',
});
