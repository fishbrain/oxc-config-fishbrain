import type { OxlintConfig } from 'oxlint';

import { baseRules } from './rules/base.ts';
import { vitestRules } from './rules/test.ts';

export const TEST_FILES = ['**/__tests__/**/*.{ts,tsx}', '**/*.{spec,test}.{ts,tsx}'];
export const JS_FILES = ['**/*.{js,jsx,mjs,cjs}'];

export const base: OxlintConfig = {
  plugins: ['eslint', 'typescript', 'import', 'vitest'],
  categories: { correctness: 'error' },
  options: { typeAware: true },
  ignorePatterns: JS_FILES,
  rules: baseRules,
  overrides: [{ files: TEST_FILES, rules: vitestRules }],
};
