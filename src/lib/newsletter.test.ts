import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { kitForm, outcome } from './newsletter.ts';

test('Given the form address, then the security rules open exactly its host, to scripts and to forms', () => {
  const { origin } = new URL(kitForm), config = readFileSync('astro.config.mjs', 'utf8');
  assert.ok(config.includes(`"connect-src 'self' ${origin}"`));
  assert.ok(config.includes(`"form-action 'self' ${origin}"`));
  assert.ok(readFileSync('public/_headers', 'utf8').includes(`form-action 'self' ${origin};`));
});

test('Given an answer of Kit, then only a taken address counts as done', () => {
  assert.deepEqual(outcome({ status: 'success' }), { done: true });
  for (const answer of [{}, { status: 'failed' }, { status: 'quarantined' }]) assert.deepEqual(outcome(answer), { failed: true });
});

test('Given a check by Kit, then only a page of Kit is followed', () => {
  const ask = (url: string) => outcome({ status: 'quarantined', url });
  for (const url of ['https://app.kit.com/forms/1/guard', 'https://app.convertkit.com/g']) assert.deepEqual(ask(url), { check: url });
  for (const url of ['http://app.kit.com/g', 'https://notkit.com/g', 'https://kit.com.example.com/g', 'javascript:alert(1)', '/g', '']) assert.deepEqual(ask(url), { failed: true }, url);
});
