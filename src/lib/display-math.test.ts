import test from 'node:test';
import assert from 'node:assert/strict';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkMdx from 'remark-mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import displayMath from './display-math.mjs';

/** The kinds of the formula nodes left after the plugin, in order. */
function kinds(source: string): string[] {
  const processor = unified().use(remarkParse).use(remarkMdx).use(remarkMath).use(displayMath);
  const found: string[] = [];
  const visit = (node: any) => {
    if (node.type === 'math' || node.type === 'inlineMath') found.push(node.type);
    node.children?.forEach(visit);
  };
  visit(processor.runSync(processor.parse(source), source));
  return found;
}

test('Given a paragraph that holds one $$ formula and nothing else, then it is display math', () => {
  for (const source of ['$$a+b$$', 'Before.\n\n$$ a+b $$\n\nAfter.', '- $$a$$', '<Depth level="x">\n\n$$a$$\n\n</Depth>']) {
    assert.deepEqual(kinds(source), ['math'], source);
  }
});

test('Given anything else in the paragraph, or single dollars, then the formula stays inline', () => {
  for (const source of ['$a+b$', 'Let $$a$$', '$$a$$ holds.', '- so $$a$$', '**Rule:** $$a$$']) {
    assert.deepEqual(kinds(source), ['inlineMath'], source);
  }
  for (const source of ['$$a$$ $$b$$', '$$a$$\n$$b$$']) assert.deepEqual(kinds(source), ['inlineMath', 'inlineMath'], source);
});

test('Given a one-line $$ formula, when the page is rendered, then KaTeX marks it as a block equation', async () => {
  const processor = await createMarkdownProcessor({ remarkPlugins: [remarkMath, displayMath], rehypePlugins: [rehypeKatex] });
  const { code } = await processor.render('$$a+b$$\n\nText $$c$$ text.');
  assert.equal(code.match(/<math[^>]*display="block"/g)?.length, 1, code);
  assert.equal(code.match(/<math/g)?.length, 2, code);
});
