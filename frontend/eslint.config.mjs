import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

export default defineConfig([
  ...nextVitals,
  {
    rules: {
      // Project rule: no hand-written source file over 250 lines.
      'max-lines': ['error', { max: 250 }],
      // Project rule: one React component per file.
      'react/no-multi-comp': ['error', { ignoreStateless: false }],
    },
  },
  {
    // Content data files are exempt from the line limit (design D11).
    files: ['data/**'],
    rules: { 'max-lines': 'off' },
  },
  {
    // Section components may be rendered by the editor in the browser too (spec: cms-site-integration), so they
    // never import server-only code directly; the server-side reads live in services/.
    files: ['components/sections/**'],
    rules: { 'no-restricted-imports': ['error', { paths: [{ name: 'server-only', message: 'Sections render in the editor too: keep server-only code in services/.' }] }] },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'node_modules/**',
    'legacy/**',
    'openspec/**',
    'scripts/assets/**',
    'public/**',
  ]),
]);
