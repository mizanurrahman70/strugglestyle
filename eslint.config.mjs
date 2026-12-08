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
