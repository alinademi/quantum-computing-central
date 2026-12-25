import test from 'node:test';
import assert from 'node:assert/strict';
import { bstate, bits, ccx, cx, runOps } from '../sims/gate-lab.ts';
import { orderSteps } from './uncomputation.ts';

// Built here on its own: state vectors on six wires a, b, c, h, k, o (a is the leftmost bit).
const gate = { A: ccx(0, 1, 3), B: ccx(3, 2, 4), C: cx(4, 5) } as const;
const end = (order: string, abc: string) => {
  const state = runOps(bstate(abc + '000'), [...order].map(k => gate[k as keyof typeof gate]));
  return bits(6)[state.findIndex(a => Math.hypot(a.re, a.im) > 0.5)];
};
const orders = (cards: string): string[] => cards === '' ? [''] :
  [...new Set([...cards].flatMap((card, i) => orders(cards.slice(0, i) + cards.slice(i + 1)).map(rest => card + rest)))];
const firstFault = (order: string) => {
  for (const abc of bits(3)) {
    const got = end(order, abc), want = abc + '00' + (abc === '111' ? '1' : '0');
    for (const [i, wire] of [[3, 'h'], [4, 'k'], [5, 'o']] as const)
      if (got[i] !== want[i]) return { start: `a=${abc[0]}, b=${abc[1]} and c=${abc[2]}`, end: `${wire} ends as ${got[i]}` };
  }
};

test('Given the five cards, then every one of their 30 different orders has a message', () => {
  assert.equal(orders('AABBC').length, 30);
  assert.deepEqual(Object.keys(orderSteps.results).sort(), orders('AABBC').sort());
});

test('Given each order on all 8 inputs, then only one is right and each other names its first fault', () => {
  assert.deepEqual(orders('AABBC').filter(order => !firstFault(order)), ['ABCBA']);
  assert.equal(orderSteps.answer, 'ABCBA');
  for (const order of orders('AABBC')) {
    const message = orderSteps.results[order], fault = firstFault(order);
    if (!fault) assert.match(message, /^Right\./);
    else assert.ok(message.startsWith(`Not yet. With ${fault.start}, ${fault.end},`), `${order}: ${message}`);
  }
});

test('Given two orders worked by hand, then the message names that input and wire', () => {
  assert.equal(orderSteps.results.ABCAB, 'Not yet. With a=1, b=1 and c=1, k ends as 1, but it must end as 0.');
  assert.equal(orderSteps.results.CBABA, 'Not yet. With a=1, b=1 and c=1, k ends as 1, but it must end as 0.');
});

test('Given the start order, then it uses the same cards and is not already right', () => {
  assert.equal([...orderSteps.start].sort().join(''), 'AABBC');
  assert.notEqual(orderSteps.start, orderSteps.answer);
});

test('Given the card texts, then each names the wires of its gate', () => {
  assert.deepEqual(orderSteps.cards, {
    A: 'Toffoli: controls a and b, target h',
    B: 'Toffoli: controls h and c, target k',
    C: 'CNOT: control k, target o',
  });
});
