// Name the reason (#629): each line of the 3/4 bound of the CHSH game, and what breaks without a reason.
// Plans fixed in advance are [a0, a1, b0, b1]: Alice's answer to 0 and to 1, then Bob's.
const pairs = [[0, 0], [0, 1], [1, 0], [1, 1]];
const plans = Array.from({ length: 16 }, (_, i) => [3, 2, 1, 0].map(bit => (i >> bit) & 1));
const won = (a: number, b: number, x: number, y: number) => (a ^ b) === (x & y);
const wins = (plan: number[]) => pairs.filter(([x, y]) => won(plan[x], plan[2 + y], x, y)).length;

const counts = [...new Set(plans.map(wins))].sort();
const seeing = pairs.filter(([x, y]) => won(0, x & y, x, y)).length;
const chosen = pairs.filter(([x, y]) => plans.some(plan => won(plan[x], plan[2 + y], x, y))).length;

// The menu, in an order that is not the order of the lines.
const menu = [
  {
    name: 'Each of the four question pairs has chance 1/4',
    gives: 'turns 3 winning pairs out of 4 into a chance of 3/4',
    without: 'Without it, a referee could always ask (0, 0). The plan where both answer 0 then wins every round.',
  },
  {
    name: 'An average is never above the largest value',
    gives: 'carries a bound for each plan over to any mix of plans',
    without: `It is plain arithmetic, with nothing to drop: a plan wins ${counts.join(' or ')} of the 4 pairs, so a mix of plans wins between ${counts[0]}/4 and ${counts.at(-1)}/4.`,
  },
  {
    name: 'No talking: each answer uses only its own question and the plan',
    gives: 'lets each answer depend only on its own question and the plan',
    without: `Without it, Bob could see x. He answers x AND y and Alice answers 0: they win ${seeing} of the 4 question pairs.`,
  },
  {
    name: 'The plan does not depend on the questions',
    gives: 'gives every question pair the same chances p(λ) of the plans',
    without: `Without it, the plan could depend on the question pair, while the pairs stay random with chance 1/4 each. Use for each pair a plan that wins it: ${chosen} of 4.`,
  },
  {
    name: 'Parity: the four winning rules cannot all hold',
    gives: 'shows that no single plan wins all four question pairs',
    without: 'It is not a choice that you can drop. Write a0 for Alice’s answer to 0, and so on. To win all four pairs needs a0 ⊕ b0 = 0, a0 ⊕ b1 = 0, a1 ⊕ b0 = 0 and a1 ⊕ b1 = 1. The left sides add to 0 mod 2, the right sides to 1.',
  },
];

const lines = [
  { text: 'Alice answers a(x, λ) and Bob answers b(y, λ). Here x and y are the questions and λ is the shared plan.', answer: 2 },
  { text: 'No plan λ wins all four question pairs.', answer: 4 },
  { text: 'So each plan wins with chance at most 3/4.', answer: 0 },
  { text: 'Each plan λ has the same chance p(λ) under every question pair.', answer: 3 },
  { text: 'So a mix of plans also wins with chance at most 3/4.', answer: 1 },
];

export const nameReason = {
  title: 'Name the reason',
  task: 'These lines prove that no plan made in advance wins the CHSH game with a chance above 3/4. The questions are x and y, the answers a and b. a ⊕ b is 0 when the two answers are equal and 1 when they differ. x AND y is 1 only when both questions are 1. So the players win when a ⊕ b = x AND y. The shared plan is λ, and p(λ) is the chance of that plan. a(x, λ) is Alice’s answer, set by her question x and the plan; b(y, λ) is Bob’s. Parity means even or odd. Mod 2 keeps only that: 0 for even, 1 for odd. For each line, pick what allows it. After each check you see what rests on your pick.',
  reasons: menu.map(reason => reason.name),
  without: menu.map(reason => reason.without),
  lines,
  messages: lines.map((line, i) => menu.map((reason, j) =>
    `${j === line.answer ? `Right. That reason ${reason.gives}.` : `Not the reason for line ${i + 1}. That one ${reason.gives}.`}\n${reason.without}`)),
};
