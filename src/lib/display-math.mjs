// Markdown plugin: a paragraph that holds one $$...$$ and nothing else is a display equation.
// remark-math reads $$ as display only when the dollars stand on their own lines.
export default function displayMath() {
  return (tree, file) => {
    const source = String(file);
    const visit = (node) => {
      const only = node.type === 'paragraph' && node.children.length === 1 ? node.children[0] : undefined;
      if (only?.type !== 'inlineMath' || !source.startsWith('$$', only.position.start.offset)) return node.children?.forEach(visit);
      const code = { type: 'element', tagName: 'code', properties: { className: ['language-math', 'math-display'] }, children: [{ type: 'text', value: only.value }] };
      Object.assign(node, { type: 'math', meta: null, value: only.value, data: { hName: 'pre', hChildren: [code] } });
      delete node.children;
    };
    visit(tree);
  };
}
