import assert from 'node:assert/strict';
import test from 'node:test';
import { newTab } from './new-tab.ts';

const note = '<span class="visually-hidden"> (opens in a new tab)</span>';

test('Given a link to another site, then it opens in a new tab and says so', () => {
  assert.equal(newTab('<a class="x" href="https://arxiv.org/abs/1#s2">A <em>paper</em></a>.'), `<a class="x" href="https://arxiv.org/abs/1#s2" target="_blank" rel="noopener">A <em>paper</em>${note}</a>.`);
  assert.equal(newTab('<a href="http://a.org">a</a>, <a href="/map/">b</a>'), `<a href="http://a.org" target="_blank" rel="noopener">a${note}</a>, <a href="/map/">b</a>`);
});

test('Given a link that already has a target or rel, then each stands once', () => {
  assert.equal(newTab('<a href="https://a.org" rel="noopener" target="_self">a</a>'), `<a href="https://a.org" target="_blank" rel="noopener">a${note}</a>`);
});

test('Given a link within the site, then it stays', () => {
  const html = '<a href="/learn/qubit/">Qubit</a> <a href="#lab">Lab</a> <a href="https://quantumcomputingcentral.com/map/">Map</a> <abbr>https://a.org</abbr>';
  assert.equal(newTab(html), html);
});
