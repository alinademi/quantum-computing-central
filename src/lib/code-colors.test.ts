import test from 'node:test';
import assert from 'node:assert/strict';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { shikiConfig } from './shiki-options.mjs';

const luminance = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a: string, b: string) => { const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };

// The languages the lessons use, each with a comment.
const samples = [
  '```python\n# a comment\nfrom a import b\nx = f(1, "two", key=None)  # another\n```',
  '```llvm\n; a comment\ndefine i64 @main() #0 {\n  %q = call ptr @f(i64 1)  ; another\n  ret i64 0\n}\n```',
];

test('Given code samples with comments, then every text color is at least 4.5:1 on the code background', async () => {
  const processor = await createMarkdownProcessor({ shikiConfig });
  for (const sample of samples) {
    const { code } = await processor.render(sample);
    const background = code.match(/background-color:(#[0-9a-f]{6})/i)![1];
    const colors = [...code.matchAll(/(?<![-\w])color:(#[0-9a-f]{6})/gi)].map((m) => m[1]);
    assert.ok(colors.length > 4, code);
    for (const color of colors) assert.ok(contrast(color, background) >= 4.5, `${color} on ${background}: ${contrast(color, background).toFixed(2)}`);
  }
});
