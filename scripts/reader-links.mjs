// Reader links of word pages and blog posts, and of the help in a lesson's labs. The other links of
// lessons are listed by lesson-links.mjs, which a lesson test imports, so it is kept apart. Reads the content folder's path on
// stdin: an argument would also start the command line part of lesson-links.mjs.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseFrontmatter } from '@astrojs/markdown-remark';
import { createProcessor } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import { lessonLinks } from './lesson-links.mjs';

// A .md file is plain Markdown: braces and <url> are not JSX there.
const markdown = createProcessor({ format: 'md', remarkPlugins: [remarkMath, remarkGfm] });

function markdownLinks(text) {
  const tree = markdown.parse(text.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, s => s.replace(/[^\n]/g, '')));
  const definitions = new Map();
  const nodes = [];
  const visit = node => { nodes.push(node); (node.children ?? []).forEach(visit); };
  visit(tree);
  for (const n of nodes)
    if (n.type === 'definition' && !definitions.has(n.identifier)) definitions.set(n.identifier, n.url);
  return nodes.flatMap(n => {
    const line = n.position?.start.line;
    if (n.type === 'link') return [{ line, link: n.url, kind: 'markdown' }];
    if (n.type === 'linkReference') return [{ line, link: definitions.get(n.identifier) ?? null, kind: 'reference' }];
    if (n.type === 'html')
      return [...n.value.matchAll(/<a\s[^>]*?href\s*=\s*["']([^"']*)["']/g)].map(m => ({ line, link: m[1], kind: 'jsx' }));
    return [];
  });
}

const mdx = createProcessor({ format: 'mdx', remarkPlugins: [remarkMath, remarkGfm] });

/** Every string inside a piece of code. */
function strings(code) {
  if (!code || typeof code !== 'object') return [];
  if (code.type === 'Literal') return typeof code.value === 'string' ? [code.value] : [];
  if (code.type === 'TemplateElement') return [code.value.cooked];
  return Object.values(code).flatMap(strings);
}

// The attributes of a Lab hold [word](link) inside their strings.
function labLinks(text) {
  const tree = mdx.parse(text.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, s => s.replace(/[^\n]/g, '')));
  const visit = node => [...(node.name === 'Lab' ? node.attributes.flatMap(a => strings(a.value?.data?.estree)).flatMap(s =>
    [...s.matchAll(/\[[^\]]*\]\(([^()\s]+)\)/g)].map(m => ({ line: node.position.start.line, link: m[1], kind: 'lab' }))) : []),
    ...(node.children ?? []).flatMap(visit)];
  return visit(tree);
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

const content = readFileSync(0, 'utf8').trim();
const links = [];
// The file types Astro loads from each folder.
for (const [folder, type] of [['words', /\.md$/], ['posts', /\.mdx?$/], ['stops', /\.mdx$/]]) {
  const dir = join(content, folder);
  if (!existsSync(dir)) continue;
  for (const name of readdirSync(dir, { recursive: true }).filter(f => type.test(f)).sort()) {
    const file = folder === 'stops' ? name : `${folder}/${name}`;
    try {
      const text = readFileSync(join(dir, name), 'utf8');
      const found = folder === 'stops' ? labLinks(text) : name.endsWith('.mdx') ? lessonLinks(text) : markdownLinks(text);
      for (const { line, link, kind } of [...(folder === 'words' ? sourceLinks(text) : []), ...found])
        links.push({ where: `${file}:${line}`, file, link, kind });
    } catch (e) {
      throw new Error(`${join(dir, name)}: ${e.message}`);
    }
  }
}
console.log(JSON.stringify(links));
