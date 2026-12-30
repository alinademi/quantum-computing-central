import test from 'node:test';
import assert from 'node:assert/strict';
import { lessonFaq } from './faq.ts';

const myth = (claim: string) => ({ claim, truth: 'The truth.' });

test('a lesson gives two questions built from its title, answer and myth', () => {
  assert.deepEqual(lessonFaq('Bell states', 'They are entangled.', myth('H is random.')), [
    { q: 'What does the Bell states lesson teach?', a: 'They are entangled.' },
    { q: 'Is this true? H is random.', a: 'The truth.' },
  ]);
});

test('a title that starts with an article reads with one article only', () => {
  const question = (name: string) => lessonFaq(name, 'a', myth('b.'))[0].q;
  assert.equal(question('The measurement problem'), 'What does the measurement problem lesson teach?');
  assert.equal(question('A short history'), 'What does the short history lesson teach?');
  assert.equal(question('An example'), 'What does the example lesson teach?');
  assert.equal(question('Theory of angles'), 'What does the Theory of angles lesson teach?');
});

test('the claim is kept as written, with its own capital and ending', () => {
  for (const c of ['A conscious observer helps.', 'Is it fast?', 'It is fast!', 'no ending']) assert.equal(lessonFaq('X', 'a', myth(c))[1].q, `Is this true? ${c}`);
});

test('empty text is rejected', () => {
  assert.throws(() => lessonFaq('', 'a', myth('b.')));
  assert.throws(() => lessonFaq('X', ' ', myth('b.')));
  assert.throws(() => lessonFaq('X', 'a', { claim: 'b.', truth: '' }));
});
