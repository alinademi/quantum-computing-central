// Parse the same MDX and math syntax as Astro, using its installed parser
// dependencies. A regex would miss reference links, nested URLs and JSX links.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseFrontmatter } from '@astrojs/markdown-remark';
import { createProcessor } from '@mdx-js/mdx';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';

const parser = createProcessor({ remarkPlugins: [remarkMath, remarkGfm] });
// Word pages and some posts are plain Markdown, where braces and <url> are not JSX.
const markdown = createProcessor({ format: 'md', remarkPlugins: [remarkMath, remarkGfm] });

// Math nodes are parsed by the same remark-math plugin as the site. Do not
// match ordinary prose or code. These are TeX commands, not variable names.
// Skip prose in escaped TeX text groups, including nested and escaped braces.
function withoutTextGroups(value) {
  const pieces = [];
  let from = 0;
  for (const match of value.matchAll(/(?<!\\)\\(?:text|textrm|textbf|textit|mathrm|operatorname)\s*\{/g)) {
    if (match.index < from) continue;
    const open = match.index + match[0].length - 1;
    let depth = 1, end = open + 1;
    for (; end < value.length && depth; end++) {
      if (value[end] === '\\') { end++; continue; }
      if (value[end] === '{') depth++;
      else if (value[end] === '}') depth--;
    }
    if (depth !== 0) continue;
    pieces.push(value.slice(from, match.index), ' '.repeat(end - match.index));
    from = end;
  }
  pieces.push(value.slice(from));
  return pieces.join('');
}

export function bareMathCommands(text) {
  const tree = parser.parse(text.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, s => s.replace(/[^\n]/g, '')));
  const issues = [];
  function visit(node) {
    if (node.type === 'math' || node.type === 'inlineMath') {
      const math = withoutTextGroups(node.value);
      for (const m of math.matchAll(/(?<![\\A-Za-z])(?:qquad|quad|frac|dfrac|tfrac|sqrt|mathbb|mathsf|mathbf|mathrm|mathcal|langle|rangle|cdot|otimes|oplus|infty|ldots|cdots|operatorname|(?:begin|end)(?=\s*\{)|overline|dagger|text|theta|phi|preceq)(?![A-Za-z])/g))
        issues.push({ line: node.position.start.line, command: m[0] });
      // Catch the common merged exponent spellings e^{itheta} and e^{iphi}.
      for (const m of math.matchAll(/(?<![\\A-Za-z])i(theta|phi)(?![A-Za-z])/g))
        issues.push({ line: node.position.start.line, command: m[1] });
    }
    for (const child of node.children ?? []) visit(child);
  }
  visit(tree);
  return issues;
}

export function lessonLinks(text, processor = parser) {
  // Remove YAML while preserving line numbers.
  text = text.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, s => s.replace(/[^\n]/g, ''));
  const tree = processor.parse(text);
  const definitions = new Map();
  const visit = (node, fn) => {
    fn(node);
    for (const child of node.children ?? []) visit(child, fn);
  };
  visit(tree, node => {
    if (node.type === 'definition' && !definitions.has(node.identifier)) definitions.set(node.identifier, node.url);
  });
  const links = [];
  const add = (node, link, kind) => links.push({ line: node.position.start.line, link, kind });
  visit(tree, node => {
    if (node.type === 'link') add(node, node.url, 'markdown');
    if (node.type === 'linkReference') add(node, definitions.get(node.identifier) ?? null, 'reference');
    // Raw HTML in a .md file.
    if (node.type === 'html')
      for (const m of node.value.matchAll(/<a\s[^>]*?href\s*=\s*["']([^"']*)["']/g)) add(node, m[1], 'jsx');
    if (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') {
      // Lab renders its source as an anchor too.
      const name = node.name === 'Lab' ? 'source' : 'href';
      const attr = node.attributes.find(a => a.name === name);
      if (attr) {
        const expression = attr.value?.data?.estree?.body[0]?.expression;
        const link = typeof attr.value === 'string' ? attr.value
          : expression?.type === 'Literal' && typeof expression.value === 'string' ? expression.value
          : null;
        add(node, link, 'jsx');
      }
      // A spread on an anchor or Lab may hide an unchecked link.
      if (['a', 'Lab'].includes(node.name) && node.attributes.some(a => a.type === 'mdxJsxExpressionAttribute'))
        add(node, null, 'jsx');
    }
  });
  return links;
}

// A word page lists its reading links in the frontmatter.
function sourceLinks(text) {
  const lines = text.split('\n');
  let from = 0;
  return (parseFrontmatter(text).frontmatter.sources ?? []).map(({ link }) => {
    const at = lines.findIndex((l, i) => i >= from && l.includes(link));
    from = at + 1;
    return { line: at + 1, link: link ?? null, kind: 'source' };
  });
}

// The content folders with reader links, with the file types Astro loads from each.
const folders = [['stops', /\.mdx$/, ''], ['words', /\.md$/, 'words/'], ['posts', /\.mdx?$/, 'posts/']];

const content = process.argv[2];
if (content) {
  const links = [];
  for (const [folder, type, prefix] of folders) {
    const dir = join(content, folder);
    if (!existsSync(dir)) continue;
    for (const name of readdirSync(dir, { recursive: true }).filter(f => type.test(f)).sort()) {
      const path = join(dir, name);
      const file = prefix + name;
      try {
        const text = readFileSync(path, 'utf8');
        const found = lessonLinks(text, name.endsWith('.mdx') ? parser : markdown);
        for (const { line, link, kind } of [...(folder === 'words' ? sourceLinks(text) : []), ...found])
          links.push({ where: `${file}:${line}`, file, link, kind });
      } catch (e) {
        throw new Error(`${path}: ${e.message}`);
      }
    }
  }
  console.log(JSON.stringify(links));
}
