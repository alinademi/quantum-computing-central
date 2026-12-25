// Put the steps in order (#629): o = a AND b AND c with two helpers that must end at 0.
// Every order is run on all 8 inputs at build time, so no message is typed by hand.
const wires = ['a', 'b', 'c', 'h', 'k', 'o'];
const gates = {
  A: { text: 'Toffoli: controls a and b, target h', controls: [0, 1], target: 3 },
  B: { text: 'Toffoli: controls h and c, target k', controls: [3, 2], target: 4 },
  C: { text: 'CNOT: control k, target o', controls: [4], target: 5 },
};
type Card = keyof typeof gates;
const cardsUsed = 'AABBC';

function message(order: string): string {
  for (let input = 0; input < 8; input++) {
    const [a, b, c] = input.toString(2).padStart(3, '0').split('').map(Number);
    const bit = [a, b, c, 0, 0, 0];
    for (const card of order) {
      const gate = gates[card as Card];
      if (gate.controls.every(i => bit[i])) bit[gate.target] ^= 1;
    }
    const want = [a, b, c, 0, 0, a & b & c];
    const i = bit.findIndex((v, k) => v !== want[k]);
    if (i >= 0) return `Not yet. With a=${a}, b=${b} and c=${c}, ${wires[i]} ends as ${bit[i]}, but it must end as ${want[i]}.`;
  }
  return 'Right. For all 8 inputs, h and k end at 0 and o is a AND b AND c.';
}

const orders = (rest: string): string[] => rest === '' ? [''] :
  [...new Set([...rest].flatMap((card, i) => orders(rest.slice(0, i) + rest.slice(i + 1)).map(end => card + end)))];

export const orderSteps = {
  title: 'Put the steps in order',
  task: 'Make o = a AND b AND c. The inputs are a, b and c. The helpers h and k and the output o start at 0. At the end, h and k must be 0 again. Use only these five gates, each card once. A Toffoli flips its target when both of its controls are 1. A CNOT flips its target when its control is 1.',
  cards: Object.fromEntries(Object.entries(gates).map(([key, gate]) => [key, gate.text])),
  start: 'CBABA',
  answer: 'ABCBA',
  results: Object.fromEntries(orders(cardsUsed).map(order => [order, message(order)])),
  why: 'Put a AND b into h, then use h to put a AND b AND c into k. Copy k into o. Then undo k while h still holds a AND b, and undo h last. The second Toffoli of each pair undoes the first, because its controls still hold the same values. No other order of these cards works.',
};
