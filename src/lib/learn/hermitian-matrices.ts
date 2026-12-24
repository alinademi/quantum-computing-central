// Break the claim (#629): find matrices that make a claim false, or say that none can.
// All entries are Gaussian integers [re, im], so every product and sum is exact.
type Entry = [number, number];
type Matrix = Entry[][];

const menu: Record<string, Matrix> = {
  I: [[[1, 0], [0, 0]], [[0, 0], [1, 0]]],
  X: [[[0, 0], [1, 0]], [[1, 0], [0, 0]]],
  Y: [[[0, 0], [0, -1]], [[0, 1], [0, 0]]],
  Z: [[[1, 0], [0, 0]], [[0, 0], [-1, 0]]],
  D: [[[1, 0], [0, 0]], [[0, 0], [2, 0]]],
  W: [[[2, 0], [0, 1]], [[0, -1], [2, 0]]],
  T: [[[1, 0], [1, 0]], [[0, 0], [2, 0]]],
};

const times = (a: Matrix, b: Matrix): Matrix => a.map(row => [0, 1].map((j): Entry =>
  row.reduce(([re, im], [x, y], k): Entry => [re + x * b[k][j][0] - y * b[k][j][1], im + x * b[k][j][1] + y * b[k][j][0]], [0, 0] as Entry)));
const plus = (a: Matrix, b: Matrix): Matrix => a.map((row, i) => row.map(([re, im], j): Entry => [re + b[i][j][0], im + b[i][j][1]]));
const isHermitian = (m: Matrix) => m.every((row, i) => row.every(([re, im], j) => re === m[j][i][0] && im === 0 - m[j][i][1]));

const entry = ([re, im]: Entry): string => {
  const minus = (n: number) => String(n).replace('-', '−');
  if (!im) return minus(re);
  const size = Math.abs(im) === 1 ? 'i' : `${Math.abs(im)}i`;
  return re ? `${minus(re)} ${im < 0 ? '−' : '+'} ${size}` : (im < 0 ? '−' : '') + size;
};
const rows = (m: Matrix) => m.map(row => row.map(entry));
const spoken = (m: Matrix) => `rows ${rows(m).map(row => `(${row.join(', ')})`).join(' and ')}`;

const all = Object.keys(menu);
const hermitian = all.filter(name => isHermitian(menu[name]));
const pairs = (say: (a: Matrix, b: Matrix) => string) =>
  Object.fromEntries(hermitian.flatMap(a => hermitian.map(b => [`${a},${b}`, say(menu[a], menu[b])])));

export const breakClaim = {
  title: 'Break the claim',
  task: 'Is each claim true? To show that a claim is false, pick matrices from this list that break it. If you think none can, say so. A† is the conjugate transpose of A, and A is Hermitian when A† = A.',
  matrices: all.map(name => ({ name, rows: rows(menu[name]) })),
  claims: [
    {
      text: 'If A and B are Hermitian, then AB is Hermitian.',
      boxes: ['A', 'B'], names: hermitian,
      messages: pairs((a, b) => {
        const ab = times(a, b);
        return isHermitian(ab)
          ? `Not broken. AB has ${spoken(ab)}, which is Hermitian: here AB = BA, so (AB)† = BA = AB. Try two matrices that do not commute.`
          : `Yes, this breaks it. AB has ${spoken(ab)}. A and B are Hermitian, so (AB)† = BA, and here BA is not AB.`;
      }),
      noneLabel: 'No pair can break it',
      none: 'A pair can break it. Try X and Z.',
      why: 'False. (AB)† = B†A† = BA, so AB is Hermitian only when AB = BA. X and Z break the claim.',
    },
    {
      text: 'If all eigenvalues of A are real, then A is Hermitian.',
      boxes: ['A'], names: all,
      messages: Object.fromEntries(all.map(name => [name, isHermitian(menu[name])
        ? `Not broken. ${name} is Hermitian, so it cannot show that the claim is false.`
        : `Yes, this breaks it. The eigenvalues of ${name} are ${entry(menu[name][0][0])} and ${entry(menu[name][1][1])}, both real, but ${name}† is not ${name}.`])),
      noneLabel: 'No matrix can break it',
      none: 'One matrix here breaks it. Try a triangular matrix that is not diagonal: its eigenvalues are its diagonal entries.',
      why: 'False. T is triangular, so its eigenvalues are 1 and 2. They are real, but T† is not T. The true direction is the other one: a Hermitian matrix has real eigenvalues.',
    },
    {
      text: 'If A and B are Hermitian, then A + B is Hermitian.',
      boxes: ['A', 'B'], names: hermitian,
      messages: pairs((a, b) => `This pair keeps it. A + B has ${spoken(plus(a, b))}, which is Hermitian. Every pair does, because (A + B)† = A† + B† = A + B.`),
      noneLabel: 'No pair can break it',
      none: 'Yes: (A + B)† = A† + B† = A + B, so no pair can break it.',
      why: 'True. (A + B)† = A† + B† = A + B.',
    },
  ],
};
