// The build fails if a built page still points at a lesson that has no page. An Astro integration.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deadLessons } from './plain-links.ts';

export default {
  name: 'link-guard',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      const hasPage = (id) => existsSync(join(root, 'learn', id, 'index.html'));
      const dead = readdirSync(root, { recursive: true }).filter((f) => /\.(html|json|xml)$/.test(f))
        .flatMap((f) => deadLessons(readFileSync(join(root, f), 'utf8'), hasPage).map((id) => `${f}: ${id}`));
      if (dead.length) throw new Error(`link to a lesson that is not out:\n${dead.join('\n')}`);
    },
  },
};
